import http from 'http';
import app from './app.js';
import { initSocket } from './socket/index.js';

const PORT = 4000;

const server = http.createServer(app);

// initialize socket
initSocket(server);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
