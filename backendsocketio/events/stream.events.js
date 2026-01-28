export const registerStreamEvents = (io, socket) => {
  socket.on('start-stream', () => {
    let count = 0;

    const interval = setInterval(() => {
      count++;

      socket.emit('stream-data', {
        message: `Live update ${count}`,
        time: new Date().toLocaleTimeString()
      });

      if (count === 5) {
        clearInterval(interval);
        socket.emit('stream-end');
      }
    }, 2000);
  });
};
