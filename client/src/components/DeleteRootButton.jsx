// client/src/components/DeleteRootButton.jsx
import React from 'react';
import { useWorkspaceStore } from '../state/useWorkspaceStore';
import { sendOperation } from '../state/websocketClient';

const WORKSPACE_ID = 'default-workspace';
const USER_ID = 'user-A';

export default function DeleteRootButton() {
  const nodes = useWorkspaceStore((s) => s.nodes);
  const applyOperationOptimistic = useWorkspaceStore(
    (s) => s.applyOperationOptimistic
  );

  function deleteRoot() {
    console.log('All nodes in store:', nodes); // debug

    const allNodes = Object.values(nodes || {});

    // root = top-level folder, not deleted
    const root = allNodes.find(
      (n) => n.type === 'folder' && n.parentId === null && !n.isDeleted
    );

    if (!root) {
      console.warn('No root folder to delete');
      return;
    }

    console.log('Deleting root candidate:', root);

    const op = {
      type: 'DELETE_NODE',
      clientId: `del-${root._id}`,
      nodeId: root._id
    };

    applyOperationOptimistic(op);
    sendOperation(op, USER_ID);
  }

  return (
    <button onClick={deleteRoot} style={{ marginLeft: 8 }}>
      Delete Root (User A)
    </button>
  );
}
