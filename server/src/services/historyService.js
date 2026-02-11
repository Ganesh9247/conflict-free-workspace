const ChangeLog = require('../models/ChangeLog');
const Node = require('../models/Node');

async function nextVersion(workspaceId) {
  const last = await ChangeLog
    .findOne({ workspaceId })
    .sort({ version: -1 })
    .lean();
  return last ? last.version + 1 : 1;
}

async function buildSnapshotAt(workspaceId, at) {
  const logs = await ChangeLog
    .find({ workspaceId, at: { $lte: at } })
    .sort({ version: 1 })
    .lean();

  const nodesMap = new Map();

  for (const log of logs) {
    const { nodeId, type, payload } = log;
    if (type === 'create' || type === 'update' || type === 'move' || type === 'restore') {
      nodesMap.set(nodeId, { ...(nodesMap.get(nodeId) || {}), ...payload });
    } else if (type === 'delete') {
      nodesMap.delete(nodeId);
    }
  }

  return Array.from(nodesMap.values());
}

async function getSnapshotHandler(req, res) {
  const { workspaceId } = req.params;
  const { at } = req.query; // ISO date string
  const date = new Date(at);
  const nodes = await buildSnapshotAt(workspaceId, date);
  res.json({ nodes });
}

module.exports = { nextVersion, buildSnapshotAt, getSnapshotHandler };
