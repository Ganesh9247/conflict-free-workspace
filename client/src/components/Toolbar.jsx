// client/src/components/Toolbar.jsx
import React from 'react';
import { v4 as uuid } from 'uuid';
import { useWorkspaceStore } from '../state/useWorkspaceStore';
import { sendOperation } from '../state/websocketClient';
import { getDefaultNodePosition } from '../utils/layout';
import DeleteRootButton from './DeleteRootButton';

const WORKSPACE_ID = 'default-workspace';
const USER_ID = 'user-1';

export default function Toolbar() {
  const applyOperationOptimistic = useWorkspaceStore(
    (s) => s.applyOperationOptimistic
  );

  function createNode(type) {
    const id = uuid();
    const { x, y } = getDefaultNodePosition();

    const op = {
      type: 'CREATE_NODE',
      clientId: id,
      node: {
        _id: id,
        workspaceId: WORKSPACE_ID,
        type,
        title: type === 'folder' ? 'New Folder' : 'New File',
        content: '',
        parentId: null,
        childrenIds: [],
        x,
        y,
        isDeleted: false,
        lostAndFound: false
      }
    };

    applyOperationOptimistic(op);
    sendOperation(op, USER_ID);
  }

  return (
    <div className="toolbar-root">
      <button
        className="toolbar-button"
        onClick={() => createNode('folder')}
      >
        <span className="icon">📁</span>
        Folder
      </button>
      <button className="toolbar-button" onClick={() => createNode('file')}>
        <span className="icon">📄</span>
        File
      </button>
      <button className="toolbar-button danger">
        <DeleteRootButton />
      </button>
    </div>
  );
}
