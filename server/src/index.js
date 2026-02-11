// server/src/index.js
const express = require('express');
const http = require('http');
const cors = require('cors'); // <-- add this
const { connectMongo } = require('./utils/mongoConnection');
const { setupWebSocket } = require('./websocket');
const { getWorkspaceTree } = require('./controllers/graphController');
const { getSnapshot, listVersions } = require('./controllers/historyController');

const app = express();

// enable CORS for all origins (dev only)
app.use(cors()); // <-- this line is required [web:20][web:22]
app.use(express.json());

app.get('/api/workspaces/:workspaceId/tree', getWorkspaceTree);
app.get('/api/workspaces/:workspaceId/snapshot', getSnapshot);
app.get('/api/workspaces/:workspaceId/versions', listVersions);

const server = http.createServer(app);
setupWebSocket(server);

connectMongo().then(() => {
  server.listen(4000, () => {
    console.log('Server running on http://localhost:4000');
  });
});
