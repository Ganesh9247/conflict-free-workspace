// server/src/models/Edge.js
const mongoose = require('mongoose');

const EdgeSchema = new mongoose.Schema(
  {
    _id: { type: String }, // uuid

    workspaceId: { type: String, index: true },

    // connection between two nodes
    fromNodeId: { type: String, index: true, required: true },
    toNodeId: { type: String, index: true, required: true },

    // optional styling
    label: { type: String, default: '' },
    color: { type: String, default: '#9ca3af' },
    thickness: { type: Number, default: 2 },

    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Edge', EdgeSchema);
