// WebSocket hub on /ws. Every connected screen (doctor tabs, displays) gets every broadcast.
import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ noServer: true });

export function attachWebSocket(httpServer, { onConnect } = {}) {
  httpServer.on("upgrade", (req, socket, head) => {
    if (new URL(req.url, "http://localhost").pathname !== "/ws") return socket.destroy();
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit("connection", ws, req));
  });

  wss.on("connection", async (ws) => {
    ws.isAlive = true;
    ws.on("pong", () => { ws.isAlive = true; });
    if (onConnect) send(ws, await onConnect());
  });

  // Heartbeat: ping every 30 s and drop sockets that did not answer the last ping.
  const timer = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.isAlive) { ws.terminate(); continue; }
      ws.isAlive = false;
      ws.ping();
    }
  }, 30_000);
  wss.on("close", () => clearInterval(timer));
}

export function broadcast(message) {
  const data = JSON.stringify(message);
  for (const ws of wss.clients) if (ws.readyState === ws.OPEN) ws.send(data);
}

export function clientCount() {
  return wss.clients.size;
}

function send(ws, message) {
  if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(message));
}
