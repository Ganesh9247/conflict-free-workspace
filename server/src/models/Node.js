// server/src/models/Node.js
const mongoose = require('mongoose');

const NodeSchema = new mongoose.Schema(
  {
    _id: { type: String }, // use uuid from client

    workspaceId: { type: String, index: true },

    // basic info
    type: {
      type: String,
      enum: ['folder', 'file', 'note'],
      default: 'note'
    },
    title: { type: String, default: '' },
    content: { type: String, default: '' },

    // tree relationship
    parentId: { type: String, index: true, default: null },
    childrenIds: { type: [String], index: true, default: [] },

    // layout on canvas
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },

    // soft delete + Lost & Found
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
    lostAndFound: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Node', NodeSchema);
