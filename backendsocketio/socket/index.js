// import { Server } from 'socket.io';
// import { registerStreamEvents } from '../events/stream.events.js';

// export const initSocket = (server) => {
//   const io = new Server(server, {
//     cors: {
//       origin: 'http://localhost:3000'
//     }
//   });

//   io.on('connection', (socket) => {
//     console.log('Client connected:', socket.id);

//     registerStreamEvents(io, socket);

//     socket.on('disconnect', () => {
//       console.log('Client disconnected:', socket.id);
//     });
//   });
// };

import { Server } from 'socket.io';
import { registerTaskEvents } from '../events/task.events.js';

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: 'http://localhost:3000' }
  });

  io.on('connection', (socket) => {
    console.log('Connected:', socket.id);
    registerTaskEvents(socket);
  });
};
