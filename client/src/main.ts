// client/src/main.ts
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // or './style.css' if you prefer

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
