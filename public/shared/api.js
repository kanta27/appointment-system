// fetch wrapper for the queue API. Throws an Error carrying the server's message and field errors.
// On a static host (GitHub Pages, or ?demo in the URL) there is no server, so the same calls
// go to demo-store.js, which runs the queue rules in the browser.
import { demoApi, showDemoNote } from "./demo-store.js";

export const DEMO = location.hostname.endsWith("github.io") || new URLSearchParams(location.search).has("demo");

async function request(method, path, body) {
  const res = await fetch(`/api/v1/queue${path}`, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || `Request failed (${res.status})`), { status: res.status, fields: data.fields });
  return data;
}

const serverApi = {
  today: () => request("GET", "/today"),
  current: () => request("GET", "/current"),
  register: (patientName, mobile) => request("POST", "/register", { patientName, mobile }),
  call: (id) => request("POST", `/call/${id}`),
  next: () => request("POST", "/next"),
  setStatus: (id, status) => request("PATCH", `/status/${id}`, { status })
};

export const api = DEMO ? demoApi : serverApi;
if (DEMO) showDemoNote();
