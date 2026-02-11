// server/src/utils/constants.js

// WebSocket message types
const WS_MESSAGE_TYPES = {
  OP_APPLIED: 'OP_APPLIED',
  ERROR: 'ERROR'
};

// Supported operation types for OT / syncing
const OP_TYPES = {
  CREATE_NODE: 'CREATE_NODE',
  UPDATE_NODE: 'UPDATE_NODE',
  DELETE_NODE: 'DELETE_NODE',
  MOVE_NODE: 'MOVE_NODE'
};

// Node types used in Node model
const NODE_TYPES = {
  FOLDER: 'folder',
  FILE: 'file',
  NOTE: 'note'
};

// Change log types
const CHANGE_TYPES = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  MOVE: 'move',
  RESTORE: 'restore'
};

// Default workspace constants
const DEFAULT_WORKSPACE_ID = 'default-workspace';

// Export everything
module.exports = {
  WS_MESSAGE_TYPES,
  OP_TYPES,
  NODE_TYPES,
  CHANGE_TYPES,
  DEFAULT_WORKSPACE_ID
};
