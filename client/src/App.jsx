// client/src/App.jsx
import React, { useEffect } from 'react';
import './App.css';
import { useWorkspaceStore } from './state/useWorkspaceStore';
import MindMapCanvas from './components/MindMapCanvas';
import TimeTravelSlider from './components/TimeTravelSlider';
import Toolbar from './components/Toolbar';
import LostAndFoundPanel from './components/LostAndFoundPanel';
import { connectWebSocket } from './state/websocketClient';

const WORKSPACE_ID = 'default-workspace';
const USER_ID = 'user-1';

export default function App() {
  const setNodes = useWorkspaceStore((s) => s.setNodes);

  useEffect(() => {
    async function loadInitialTree() {
      try {
        const res = await fetch(
          `http://localhost:4000/api/workspaces/${WORKSPACE_ID}/tree`
        );
        const data = await res.json();
        setNodes(data);
      } catch (err) {
        console.error('Failed to load tree', err);
      }
    }

    loadInitialTree();
    connectWebSocket(WORKSPACE_ID, USER_ID);
  }, [setNodes]);

  const minTime = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const maxTime = new Date();

  return (
    <div className="app-root">
      <header className="app-header">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <h1 className="app-title">Conflict‑Free Workspace</h1>
          <span className="app-badge">Realtime · CRDT‑style</span>
        </div>
        <div className="app-header-right">
          <div className="time-travel-shell">
            <TimeTravelSlider
              workspaceId={WORKSPACE_ID}
              minTime={minTime}
              maxTime={maxTime}
            />
          </div>
        </div>
      </header>

      <Toolbar />

      <main className="app-main">
        <div className="canvas-shell">
          <MindMapCanvas />
        </div>
        <div className="lost-panel-shell">
          <LostAndFoundPanel />
        </div>
      </main>
    </div>
  );
}
