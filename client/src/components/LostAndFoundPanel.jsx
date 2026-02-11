// client/src/components/LostAndFoundPanel.jsx
import React from 'react';
import { useWorkspaceStore } from '../state/useWorkspaceStore';

export default function LostAndFoundPanel() {
  // read once, do NOT subscribe in render
  const nodesMap = useWorkspaceStore.getState().nodes;
  const nodes = Object.values(nodesMap || {});
  const lost = nodes.filter((n) => n.lostAndFound);

  if (!lost.length) return null;

  return (
    <div
      style={{
        position: 'absolute',
        right: 8,
        top: 48,
        padding: 8,
        background: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: 4,
        maxWidth: 200,
        fontSize: 12
      }}
    >
      <strong>Lost &amp; Found</strong>
      <ul style={{ paddingLeft: 16, margin: '4px 0 0' }}>
        {lost.map((n) => (
          <li key={n._id}>{n.title}</li>
        ))}
      </ul>
    </div>
  );
}
