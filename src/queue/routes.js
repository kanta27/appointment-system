// /api/v1/queue/* : the business rules (numbers, calling, status) on top of the generated CRUD.
// Rule: status moves waiting -> called -> completed, and at most one appointment is "called".
import { Hono } from "hono";
import { validatePatient } from "./validate.js";
import { nextNumber, todayKey } from "./numbering.js";
import { broadcast } from "../realtime/ws.js";

const STATUSES = ["waiting", "called", "completed"];

export function createQueueRoutes(store) {
  const queue = new Hono();

  // Run queue changes one at a time, so two quick clicks can't create duplicate
  // numbers or two "called" rows (the JSON file has no locking of its own).
  let chain = Promise.resolve();
  const serial = (fn) => (chain = chain.then(fn, fn));

  const today = async () =>
    (await store.list()).filter((r) => r.date === todayKey()).sort((a, b) => a.sequence - b.sequence);
  const current = async () => (await store.list()).find((r) => r.status === "called") ?? null;

  async function callAppointment(id) {
    const now = new Date().toISOString();
    const target = await store.read(id);
    for (const row of await store.list()) {
      if (row.status === "called" && String(row.id) !== String(target.id)) {
        await store.update(row.id, { status: "completed", completedAt: now });
      }
    }
    return store.update(target.id, { status: "called", calledAt: now, completedAt: null });
  }

  queue.post("/register", async (c) => {
    const { value, errors } = validatePatient(await c.req.json().catch(() => ({})));
    if (errors) return c.json({ error: Object.values(errors)[0], fields: errors }, 400);

    const appointment = await serial(async () => {
      const { sequence, appointmentNo } = nextNumber(await store.list());
      return store.create({
        appointmentNo, sequence, date: todayKey(), ...value,
        status: "waiting", createdAt: new Date().toISOString(), calledAt: null, completedAt: null
      });
    });
    broadcast({ type: "registered", appointment, current: await current() });
    return c.json(appointment, 201);
  });

  queue.get("/today", async (c) => c.json(await today()));
  queue.get("/current", async (c) => c.json(await current()));

  queue.post("/call/:id", async (c) => {
    const appointment = await serial(() => callAppointment(c.req.param("id")));
    broadcast({ type: "called", appointment, current: appointment });
    return c.json(appointment);
  });

  queue.post("/next", async (c) => {
    const appointment = await serial(async () => {
      const next = (await today()).find((r) => r.status === "waiting");
      return next ? callAppointment(next.id) : null;
    });
    if (!appointment) return c.json({ error: "No one is waiting." }, 404);
    broadcast({ type: "called", appointment, current: appointment });
    return c.json(appointment);
  });

  queue.patch("/status/:id", async (c) => {
    const { status } = await c.req.json().catch(() => ({}));
    if (!STATUSES.includes(status)) return c.json({ error: `Status must be one of ${STATUSES.join(", ")}.` }, 400);
    const id = c.req.param("id");

    const appointment = await serial(() => {
      if (status === "called") return callAppointment(id);
      const now = new Date().toISOString();
      return store.update(id, status === "completed"
        ? { status, completedAt: now }
        : { status, calledAt: null, completedAt: null });
    });
    broadcast({ type: status === "called" ? "called" : "updated", appointment, current: await current() });
    return c.json(appointment);
  });

  queue.onError((err, c) => c.json({ error: err.message }, err.status ?? 500));
  return queue;
}
