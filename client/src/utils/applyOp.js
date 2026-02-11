// client/src/utils/applyOp.js

export function applyOpLocally(nodes, op) {
  const copy = { ...nodes };

  switch (op.type) {
    case 'CREATE_NODE': {
      const node = op.node;
      copy[node._id] = node;
      if (node.parentId && copy[node.parentId]) {
        copy[node.parentId] = {
          ...copy[node.parentId],
          childrenIds: [
            ...(copy[node.parentId].childrenIds || []),
            node._id
          ]
        };
      }
      break;
    }

    case 'DELETE_NODE': {
      const node = copy[op.nodeId];
      if (!node) break;
      delete copy[op.nodeId];
      if (node.parentId && copy[node.parentId]) {
        copy[node.parentId] = {
          ...copy[node.parentId],
          childrenIds: (copy[node.parentId].childrenIds || []).filter(
            (id) => id !== op.nodeId
          )
        };
      }
      break;
    }

    // You can add UPDATE_NODE, MOVE_NODE later
    default:
      break;
  }

  return copy;
}
