// client/src/state/websocketClient.js
import { useWorkspaceStore } from './useWorkspaceStore';
import { applyOpLocally } from '../utils/applyOp';

let socket;

export function connectWebSocket(workspaceId, userId) {
  socket = new WebSocket(`ws://localhost:4000?workspaceId=${workspaceId}`);

  socket.onopen = () => {
    // mark connected
    useWorkspaceStore.setState({ connected: true });

    // send any pending ops that were queued while "offline"
    const state = useWorkspaceStore.getState();
    state.pendingOps.forEach((op) => {
      socket.send(JSON.stringify({ op, userId }));
    });
    useWorkspaceStore.setState({ pendingOps: [] });
  };

  socket.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === 'OP_APPLIED') {
      const { op } = msg;
      useWorkspaceStore.setState((state) => ({
        nodes: applyOpLocally(state.nodes, op)
      }));
    }
  };

  socket.onclose = () => {
    useWorkspaceStore.setState({ connected: false });
  };
}

// called by UI when user performs an operation
export function sendOperation(op, userId) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    // queue ops while "offline"
    useWorkspaceStore.setState((state) => ({
      pendingOps: [...state.pendingOps, op]
    }));
    return;
  }
  socket.send(JSON.stringify({ op, userId }));
}
