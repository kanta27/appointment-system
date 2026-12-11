// Regenerates generated/ from api-spec/ using KeshavSoft's JSON API Builder.
// Never edit generated/ by hand: change api-spec/input and rerun `npm run build:api`.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import build from "json-api-builder-orchestrator";                    // stage 8: runs stages 1-6
import { validateConfiguration } from "json-api-builder-validation"; // stage 7 (pre-flight)

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientRoot = path.join(root, "api-spec");
const sourceRoot = path.join(clientRoot, "input", "source-of-truth");
const templatePath = path.join(sourceRoot, "templates");
const outputRoot = path.join(root, "generated");
const dataFile = path.join(outputRoot, "data", "appointments.json");
const tree = JSON.parse(fs.readFileSync(path.join(sourceRoot, "tree.json"), "utf8"));

// 1. Pre-flight: check api.json, tree.json and the seed data with KeshavSoft's validator.
const config = validateConfiguration({ clientRoot });
console.log("[validate] config OK, port", config.port);

// Keep existing appointments across rebuilds (the builder copies input/data over output/data).
const saved = fs.existsSync(dataFile) ? fs.readFileSync(dataFile, "utf8") : null;
fs.rmSync(outputRoot, { recursive: true, force: true });

// 2. Generate: folders -> files -> ESTree content -> hook routes -> app.js -> CRUD endpoints.
const result = build({ tree, outputRoot, clientRoot, templatePath, sourceRoot });
if (saved) fs.writeFileSync(dataFile, saved);
console.log("[build] generated", path.relative(root, result.outputRoot));

// 3. Post-build: every expected file exists, JS passes `node --check`, JSON parses.
//    (Same checks as json-api-builder-validation's verifyGeneratedApp; see README "Known limits"
//    for why we run them on our own file list.)
const required = [
  "app.js",
  "api/routes.js",
  "api/v1/routes.js",
  "api/v1/appointments/end-points.js",
  ...["list", "create", "read", "update", "delete"].map((op) => `api/v1/appointments/handlers/${op}.js`),
  "data/appointments.json"
];
const problems = [];
for (const rel of required) {
  const file = path.join(outputRoot, rel);
  if (!fs.existsSync(file)) { problems.push(`missing ${rel}`); continue; }
  if (rel.endsWith(".js")) {
    const check = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
    if (check.status !== 0) problems.push(`syntax error in ${rel}: ${check.stderr}`);
  } else {
    try { JSON.parse(fs.readFileSync(file, "utf8")); } catch { problems.push(`bad JSON in ${rel}`); }
  }
}
if (problems.length) {
  console.error("[verify] FAILED\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`[verify] PASSED: ${required.length} files checked`);
