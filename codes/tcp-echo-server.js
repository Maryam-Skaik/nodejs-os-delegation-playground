// tcp-echo-server.js
const net = require('net');

const server = net.createServer((socket) => {
  console.log('New client connected');

  socket.on('data', (buf) => {
    // Echo back
    socket.write(buf);
  });

  socket.on('close', () => {
    console.log('Client disconnected');
  });

  socket.on('error', (err) => {
    console.error('Socket error:', err);
  });
});

server.listen(9000, () => console.log('Echo server listening on 9000'));

