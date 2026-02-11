// client/src/components/MindMapCanvas.jsx
import React, { useRef, useState, useEffect } from 'react';
import { useWorkspaceStore } from '../state/useWorkspaceStore';
import { getVisibleNodes } from '../utils/virtualization';
import NodeItem from './NodeItem';

export default function MindMapCanvas() {
  const containerRef = useRef(null);
  const nodesMap = useWorkspaceStore((s) => s.nodes);
  const nodes = Object.values(nodesMap);
  const [viewport, setViewport] = useState({
    x: 0,
    y: 0,
    width: 800,
    height: 600
  });

  useEffect(() => {
    function updateSize() {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setViewport((v) => ({ ...v, width: rect.width, height: rect.height }));
    }
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const visibleNodes = getVisibleNodes(nodes, viewport);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '100%',
        // dark radial background so white nodes pop
        background:
          'radial-gradient(circle at center, #020617 0, #000000 60%)'
      }}
    >
      {visibleNodes.map((n) => (
        <NodeItem key={n._id} node={n} />
      ))}
    </div>
  );
}
