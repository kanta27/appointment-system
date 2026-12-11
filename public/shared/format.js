// Small display helpers shared by both screens.
export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

// 9848012345 -> 98480•••45 (one bullet per hidden digit)
export function maskMobile(mobile = "") {
  const m = String(mobile);
  return m.length === 10 ? `${m.slice(0, 5)}•••${m.slice(8)}` : m;
}

export function timeOf(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

export function longDate(date = new Date()) {
  return date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export const STATUS_LABEL = { waiting: "Waiting", called: "Called", completed: "Completed" };

// "A-004" -> "A 0 0 4" so speech reads each character.
export function spokenNumber(no = "") {
  return String(no).replace("-", "").split("").join(" ");
}
