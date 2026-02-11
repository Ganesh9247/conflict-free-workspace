// server/src/websocket.js
const WebSocket = require('ws');
const { applyOperationWithConflict } = require('./services/otService');

const clientsByWorkspace = new Map(); // workspaceId -> Set<ws>

function setupWebSocket(server) {
  const wss = new WebSocket.Server({ server });

  wss.on('connection', (ws, req) => {
    const url = new URL(req.url, 'http://localhost');
    const workspaceId = url.searchParams.get('workspaceId');

    if (!clientsByWorkspace.has(workspaceId)) {
      clientsByWorkspace.set(workspaceId, new Set());
    }
    clientsByWorkspace.get(workspaceId).add(ws);

    ws.on('message', async (data) => {
      try {
        const msg = JSON.parse(data.toString());
        const { op, userId } = msg;

        const result = await applyOperationWithConflict(op, userId, workspaceId);

        const payload = JSON.stringify({ type: 'OP_APPLIED', op, result });
        for (const client of clientsByWorkspace.get(workspaceId) || []) {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(payload);
          }
        }
      } catch (err) {
        console.error('WS error:', err);
      }
    });

    ws.on('close', () => {
      const set = clientsByWorkspace.get(workspaceId);
      if (set) set.delete(ws);
    });
  });
}

module.exports = { setupWebSocket };
