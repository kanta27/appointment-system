// Thin client for the KeshavSoft-generated CRUD endpoints.
// The queue layer never touches appointments.json itself: every read and write
// goes through /api/v1/appointments via Hono's in-process app.request().
const BASE = "/api/v1/appointments";

export function createStore(app) {
  async function call(method, path = "", body) {
    const res = await app.request(BASE + path, {
      method,
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json();
    if (!res.ok) throw Object.assign(new Error(data.error || `CRUD ${method} failed`), { status: res.status });
    return data;
  }

  return {
    list: () => call("GET"),
    read: (id) => call("GET", `/${id}`),
    create: (row) => call("POST", "", row),
    update: (id, patch) => call("PUT", `/${id}`, patch),
    remove: (id) => call("DELETE", `/${id}`)
  };
}
