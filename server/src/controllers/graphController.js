const Node = require('../models/Node');

async function getWorkspaceTree(req, res) {
  const { workspaceId } = req.params;

  const pipeline = [
    { $match: { workspaceId, isDeleted: false } },
    {
      $graphLookup: {
        from: 'nodes',
        startWith: '$_id',
        connectFromField: '_id',
        connectToField: 'parentId',
        as: 'descendants',
        restrictSearchWithMatch: { isDeleted: false }
      }
    },
    {
      $project: {
        _id: 1,
        parentId: 1,
        title: 1,
        type: 1,
        x: 1,
        y: 1,
        descendants: {
          _id: 1,
          parentId: 1,
          title: 1,
          type: 1,
          x: 1,
          y: 1
        }
      }
    }
  ];

  const roots = await Node.aggregate(pipeline);
  res.json(roots);
}

module.exports = { getWorkspaceTree };
