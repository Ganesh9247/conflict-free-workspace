// client/src/state/useWorkspaceStore.js
import { create } from 'zustand';
import { applyOpLocally } from '../utils/applyOp';

export const useWorkspaceStore = create((set, get) => ({
  // nodes stored as an object map: id -> node
  nodes: {},
  pendingOps: [],
  connected: false,

  // nodesArray is the raw array returned by /tree
  setNodes(nodesArray) {
    const map = {};

    if (!Array.isArray(nodesArray)) {
      // defensive: keep store stable if API ever returns something unexpected
      set({ nodes: map });
      return;
    }

    for (const n of nodesArray) {
      if (!n || !n._id) continue;

      // base node (root or child)
      map[n._id] = {
        ...n,
        // ensure childrenIds exists so applyOpLocally doesn't crash
        childrenIds: Array.isArray(n.childrenIds) ? n.childrenIds : []
      };

      // include descendants if present
      if (Array.isArray(n.descendants)) {
        for (const d of n.descendants) {
          if (!d || !d._id) continue;

          map[d._id] = {
            ...d,
            childrenIds: Array.isArray(d.childrenIds) ? d.childrenIds : []
          };
        }
      }
    }

    set({ nodes: map });
  },

  applyOperationOptimistic(op) {
    set((state) => ({
      nodes: applyOpLocally(state.nodes, op),
      pendingOps: [...state.pendingOps, op]
    }));
  },

  confirmOperation(op) {
    set((state) => ({
      pendingOps: state.pendingOps.filter((p) => p.clientId !== op.clientId)
    }));
  }
}));
