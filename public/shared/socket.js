import { DEMO } from "./api.js";
import { connectDemo } from "./demo-store.js";

// Live updates from /ws with automatic reconnect (1 s, 2 s, 4 s ... up to 10 s).
// If WebSocket is unavailable or keeps failing, fall back to polling via onPoll every 3 s.
export function connectLive({ onMessage, onReconnect, onPoll, onState }) {
  if (DEMO) return connectDemo({ onMessage, onState }); // static host: no server to connect to
  let socket = null;
  let delay = 1000;
  let failures = 0;
  let pollTimer = null;
  let everConnected = false;

  const setState = (s) => onState?.(s);
  // Server may be down while we retry: log failed refreshes instead of throwing.
  const safe = (fn) => () => Promise.resolve().then(fn).catch((err) => console.warn("Refresh failed:", err.message));
  const poll = safe(onPoll);
  const reconnect = safe(onReconnect);

  function startPolling() {
    if (pollTimer || !onPoll) return;
    setState("polling");
    poll();
    pollTimer = setInterval(poll, 3000);
  }
  function stopPolling() {
    clearInterval(pollTimer);
    pollTimer = null;
  }

  function open() {
    if (!("WebSocket" in window)) return startPolling();
    const url = (location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws";
    try { socket = new WebSocket(url); } catch { return startPolling(); }

    socket.addEventListener("open", () => {
      stopPolling();
      setState("live");
      delay = 1000;
      failures = 0;
      if (everConnected && onReconnect) reconnect(); // refetch so no call is missed while offline
      everConnected = true;
    });
    socket.addEventListener("message", (event) => {
      let msg;
      try { msg = JSON.parse(event.data); } catch { return console.warn("Bad message", event.data); }
      Promise.resolve().then(() => onMessage(msg)).catch((err) => console.warn("Update failed:", err.message));
    });
    socket.addEventListener("close", () => {
      failures += 1;
      if (failures >= 3) startPolling(); else setState("offline");
      setTimeout(open, delay);
      delay = Math.min(delay * 2, 10000);
    });
  }

  open();
}
