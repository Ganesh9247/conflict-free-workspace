// client/src/components/NodeItem.jsx
import React from 'react';
import { useWorkspaceStore } from '../state/useWorkspaceStore';
import { sendOperation } from '../state/websocketClient';

const USER_ID = 'user-A';

export default function NodeItem({ node }) {
  const applyOperationOptimistic = useWorkspaceStore(
    (s) => s.applyOperationOptimistic
  );

  function deleteThisNode(e) {
    e.stopPropagation();
    console.log('Deleting node from NodeItem:', {
      id: node._id,
      type: node.type,
      title: node.title
    });

    const op = {
      type: 'DELETE_NODE',
      clientId: `del-${node._id}`,
      nodeId: node._id
    };

    applyOperationOptimistic(op);
    sendOperation(op, USER_ID);
  }

  const isFolder = node.type === 'folder';

  return (
    <div
      style={{
        position: 'absolute',
        left: node.x,
        top: node.y,
        width: 150,
        padding: 8,
        borderRadius: 8,
        background: isFolder ? '#facc15' : '#e5e7eb',
        border: '1px solid rgba(15,23,42,0.45)',
        fontSize: 12,
        color: '#000',
        boxShadow: '0 10px 24px rgba(15,23,42,0.35)',
        cursor: 'default'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 6
        }}
      >
        <span
          style={{
            fontWeight: 600,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {node.title}
        </span>
        <button
          type="button"
          onClick={deleteThisNode}
          style={{
            border: 'none',
            background: 'transparent',
            color: '#991b1b',
            fontSize: 11,
            cursor: 'pointer',
            padding: 0,
            lineHeight: 1
          }}
          title="Delete this node"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
