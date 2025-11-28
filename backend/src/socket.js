const { Server } = require('socket.io');
let io;

function initSocket(server) {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL,  // MUST MATCH FRONTEND EXACTLY
      methods: ['GET', 'POST'],
      credentials: true
    }
  });

  io.on('connection', socket => {
    console.log('Socket connected:', socket.id);

    socket.on('joinProject', projectId => {
      socket.join(`project:${projectId}`);
      socket.projectId = projectId;
    });

    socket.on('taskMoved', payload => {
      socket.to(`project:${payload.projectId}`).emit('taskMoved', payload);
    });

    socket.on('disconnect', () => console.log('Socket disconnected', socket.id));
  });
}

function getIO() {
  return io;
}

module.exports = { initSocket, getIO };
