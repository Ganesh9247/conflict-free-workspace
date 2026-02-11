const mongoose = require('mongoose');

const ChangeLogSchema = new mongoose.Schema(
  {
    workspaceId: { type: String, index: true },
    nodeId: { type: String, index: true },
    type: {
      type: String,
      enum: ['create', 'update', 'delete', 'move', 'restore'],
      required: true
    },
    payload: { type: Object, default: {} }, // snapshot of new state or diff
    userId: { type: String },
    version: { type: Number, index: true }, // monotonic per workspace
    at: { type: Date, index: true }
  },
  { timestamps: false }
);

module.exports = mongoose.model('ChangeLog', ChangeLogSchema);
