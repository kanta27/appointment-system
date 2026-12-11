// Entry point: one Hono app serving the generated CRUD API, our queue routes,
// the static screens and a WebSocket hub, all on one port.
import os from "node:os";
import { Hono } from "hono";
import { logger } from "hono/logger";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import generatedApi from "./generated/api/routes.js"; // KeshavSoft json-api-builder output
import { createStore } from "./src/queue/store.js";
import { createQueueRoutes } from "./src/queue/routes.js";
import { attachWebSocket } from "./src/realtime/ws.js";

const PORT = Number(process.env.PORT ?? 3000);
const app = new Hono();
app.use("*", logger());

// 1. Generated CRUD: /api/v1/appointments (list, create, read, update, delete).
//    Mounted on its own app so the queue layer can call it in-process.
const crud = new Hono().route("/api", generatedApi);
app.route("/", crud);

// 2. Queue rules: /api/v1/queue/*
const store = createStore(crud);
app.route("/api/v1/queue", createQueueRoutes(store));

// 3. Static screens: /, /doctor/, /display/
app.use("/*", serveStatic({ root: "./public" }));

// 4. HTTP server + WebSocket on /ws. New sockets get a snapshot of the current call.
const server = serve({ fetch: app.fetch, port: PORT, hostname: "0.0.0.0" }, () => {
  const lan = Object.values(os.networkInterfaces()).flat()
    .filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
  console.log(`\nClinic queue running`);
  console.log(`  Doctor : http://localhost:${PORT}/doctor/`);
  console.log(`  Display: http://localhost:${PORT}/display/`);
  for (const ip of lan) console.log(`  LAN    : http://${ip}:${PORT}/display/  (open on any TV or phone on this Wi-Fi)`);
  console.log("");
});

attachWebSocket(server, {
  onConnect: async () => ({
    type: "snapshot",
    current: (await store.list()).find((r) => r.status === "called") ?? null
  })
});
