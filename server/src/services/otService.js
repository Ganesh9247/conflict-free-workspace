// server/src/services/otService.js
const {
  handleCreateNode,
  handleDeleteNode,
  handleMoveNode
} = require('./graphService');

async function applyOperationWithConflict(op, userId, workspaceId) {
  switch (op.type) {
    case 'CREATE_NODE':
      return handleCreateNode(op.node, userId, workspaceId);

    case 'DELETE_NODE':
      return handleDeleteNode(op.nodeId, userId, workspaceId);

    case 'MOVE_NODE':
      return handleMoveNode(op.nodeId, op.newParentId, userId, workspaceId);

    default:
      console.warn('Unknown op type', op.type);
      return null;
  }
}

module.exports = {
  applyOperationWithConflict
};
