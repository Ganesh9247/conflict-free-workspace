// server/src/controllers/historyController.js
const { buildSnapshotAt, getWorkspaceVersions } = require('../services/historyService');

/**
 * GET /api/workspaces/:workspaceId/snapshot?at=ISO_DATE
 * Returns the graph state at a specific time.
 */
async function getSnapshot(req, res) {
  try {
    const { workspaceId } = req.params;
    const { at } = req.query;

    if (!at) {
      return res.status(400).json({ error: 'Query param "at" (ISO date) is required' });
    }

    const date = new Date(at);
    if (isNaN(date.getTime())) {
      return res.status(400).json({ error: 'Invalid date format in "at"' });
    }

    const nodes = await buildSnapshotAt(workspaceId, date);
    return res.json({ nodes });
  } catch (err) {
    console.error('getSnapshot error:', err);
    return res.status(500).json({ error: 'Failed to build snapshot' });
  }
}

/**
 * GET /api/workspaces/:workspaceId/versions
 * Optional helper to list versions/timestamps for time-travel slider.
 */
async function listVersions(req, res) {
  try {
    const { workspaceId } = req.params;
    const versions = await getWorkspaceVersions(workspaceId);
    return res.json({ versions });
  } catch (err) {
    console.error('listVersions error:', err);
    return res.status(500).json({ error: 'Failed to load versions' });
  }
}

module.exports = {
  getSnapshot,
  listVersions
};
