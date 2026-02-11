// server/src/services/graphService.js
const Node = require('../models/Node');
const ChangeLog = require('../models/ChangeLog');
const { nextVersion } = require('./historyService');

// CREATE_NODE with Lost & Found logic
async function handleCreateNode(nodeDto, userId, workspaceId) {
  let parentId = nodeDto.parentId;

  if (parentId) {
    const parent = await Node.findById(parentId).lean();
    if (!parent || parent.isDeleted) {
      // parent missing or deleted -> Lost & Found
      parentId = null;
      nodeDto.lostAndFound = true;
    }
  }

  const node = await Node.create({
    ...nodeDto,
    workspaceId,
    parentId
  });

  const version = await nextVersion(workspaceId);
  await ChangeLog.create({
    workspaceId,
    nodeId: node._id,
    type: 'create',
    payload: node.toObject(),
    userId,
    version,
    at: new Date()
  });

  return node;
}

// DELETE_NODE: soft delete node + its children
async function handleDeleteNode(nodeId, userId, workspaceId) {
  const node = await Node.findOne({ _id: nodeId, workspaceId });
  if (!node) return null;

  // mark node as deleted
  node.isDeleted = true;
  node.deletedAt = new Date();
  await node.save();

  // optionally: mark all descendants as deleted too
  await Node.updateMany(
    { workspaceId, parentId: nodeId },
    { $set: { isDeleted: true, deletedAt: new Date() } }
  );

  const version = await nextVersion(workspaceId);
  await ChangeLog.create({
    workspaceId,
    nodeId: node._id,
    type: 'delete',
    payload: { _id: node._id },
    userId,
    version,
    at: new Date()
  });

  return node;
}

// MOVE_NODE: change parentId (no conflict resolution yet)
async function handleMoveNode(nodeId, newParentId, userId, workspaceId) {
  const node = await Node.findOne({ _id: nodeId, workspaceId });
  if (!node) return null;

  // if newParentId is provided but parent is missing/deleted -> Lost & Found
  let parentId = newParentId;
  if (parentId) {
    const parent = await Node.findById(parentId).lean();
    if (!parent || parent.isDeleted) {
      parentId = null;
      node.lostAndFound = true;
    } else {
      node.lostAndFound = false;
    }
  } else {
    node.lostAndFound = false;
  }

  node.parentId = parentId;
  await node.save();

  const version = await nextVersion(workspaceId);
  await ChangeLog.create({
    workspaceId,
    nodeId: node._id,
    type: 'move',
    payload: { _id: node._id, parentId },
    userId,
    version,
    at: new Date()
  });

  return node;
}

module.exports = {
  handleCreateNode,
  handleDeleteNode,
  handleMoveNode
};
