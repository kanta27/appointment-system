// Browser-only stand-in for the Node server, used when the app is served as static files
// (GitHub Pages has no server). It applies the same rules as src/queue/*: validation,
// daily A-001 numbering, at most one "called" row. Data lives in this browser's localStorage,
// and open tabs stay in sync through BroadcastChannel. The real app runs on server.js.
const KEY = "keshavsoft-queue-demo";
const channel = "BroadcastChannel" in window ? new BroadcastChannel("keshavsoft-queue") : null;
const listeners = new Set();

const NAME_RE = /^[A-Za-z][A-Za-z .]{1,49}$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const save = (rows) => localStorage.setItem(KEY, JSON.stringify(rows));
const fail = (message, status, fields) => Promise.reject(Object.assign(new Error(message), { status, fields }));

function emit(msg) {
  channel?.postMessage(msg);
  listeners.forEach((fn) => fn(msg)); // the tab that made the change hears it too, like the server's broadcast
}
const today = () => load().filter((r) => r.date === todayKey()).sort((a, b) => a.sequence - b.sequence);
const current = () => load().find((r) => r.status === "called") ?? null;

function update(rows, id, patch) {
  const row = rows.find((r) => String(r.id) === String(id));
  if (!row) throw Object.assign(new Error("Appointment not found."), { status: 404 });
  return Object.assign(row, patch);
}
function callAppointment(id) {
  const rows = load();
  const now = new Date().toISOString();
  rows.filter((r) => r.status === "called" && String(r.id) !== String(id))
    .forEach((r) => Object.assign(r, { status: "completed", completedAt: now }));
  const appointment = update(rows, id, { status: "called", calledAt: now, completedAt: null });
  save(rows);
  return appointment;
}
const run = (fn) => new Promise((resolve) => resolve(fn())); // turn thrown errors into rejections

export const demoApi = {
  today: async () => today(),
  current: async () => current(),
  register(patientNameRaw, mobileRaw) {
    const patientName = String(patientNameRaw ?? "").trim().replace(/\s+/g, " ");
    const mobile = String(mobileRaw ?? "").trim();
    const fields = {};
    if (patientName.length < 2 || patientName.length > 50) fields.patientName = "Name must be 2 to 50 characters.";
    else if (!NAME_RE.test(patientName)) fields.patientName = "Use letters, spaces and dots only.";
    if (!MOBILE_RE.test(mobile)) fields.mobile = "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.";
    if (Object.keys(fields).length) return fail(Object.values(fields)[0], 400, fields);

    const rows = load();
    const sequence = rows.filter((r) => r.date === todayKey()).reduce((m, r) => Math.max(m, r.sequence || 0), 0) + 1;
    const appointment = {
      id: Date.now(), appointmentNo: `A-${String(sequence).padStart(3, "0")}`, sequence, date: todayKey(),
      patientName, mobile, status: "waiting", createdAt: new Date().toISOString(), calledAt: null, completedAt: null
    };
    rows.push(appointment);
    save(rows);
    emit({ type: "registered", appointment, current: current() });
    return Promise.resolve(appointment);
  },
  call: (id) => run(() => {
    const appointment = callAppointment(id);
    emit({ type: "called", appointment, current: appointment });
    return appointment;
  }),
  next: () => run(() => {
    const waiting = today().find((r) => r.status === "waiting");
    if (!waiting) throw Object.assign(new Error("No one is waiting."), { status: 404 });
    const appointment = callAppointment(waiting.id);
    emit({ type: "called", appointment, current: appointment });
    return appointment;
  }),
  setStatus: (id, status) => run(() => {
    if (!["waiting", "called", "completed"].includes(status)) throw Object.assign(new Error("Unknown status."), { status: 400 });
    let appointment;
    if (status === "called") appointment = callAppointment(id);
    else {
      const rows = load();
      appointment = update(rows, id, status === "completed"
        ? { status, completedAt: new Date().toISOString() }
        : { status, calledAt: null, completedAt: null });
      save(rows);
    }
    emit({ type: status === "called" ? "called" : "updated", appointment, current: current() });
    return appointment;
  })
};

// Same shape as connectLive() in socket.js, fed by BroadcastChannel instead of a WebSocket.
export function connectDemo({ onMessage, onState }) {
  const handle = (msg) => Promise.resolve().then(() => onMessage(msg)).catch((err) => console.warn("Update failed:", err.message));
  listeners.add(handle);
  channel?.addEventListener("message", (e) => handle(e.data));
  // Fallback for browsers without BroadcastChannel: another tab writing localStorage.
  if (!channel) window.addEventListener("storage", (e) => { if (e.key === KEY) handle({ type: "updated", current: current() }); });
  onState?.("live");
}

// A small note so a visitor knows this copy runs in the browser, not on the Node server.
export function showDemoNote() {
  if (document.body.dataset.screen === "display") return;
  const note = document.createElement("p");
  note.className = "demo-note";
  note.innerHTML = "<span>Demo mode: this hosted copy runs in your browser and keeps data on this device. Open the front desk and display in the same browser to see live calls. The full Node.js server version is in the repository.</span>"
    + '<button type="button" class="demo-note-close" aria-label="Dismiss demo note">OK</button>';
  note.querySelector("button").addEventListener("click", () => { note.remove(); sessionStorage.setItem("demo-note-closed", "1"); });
  if (!sessionStorage.getItem("demo-note-closed")) document.body.append(note);
}
