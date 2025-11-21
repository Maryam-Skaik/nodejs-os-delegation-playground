// tcp-client-stress.js
const net = require('net');

const NUM_CLIENTS = 200; // number of parallel clients
const MESSAGES_PER_CLIENT = 20;

function createClient(id) {
  const client = net.createConnection({ port: 9000 }, () => {
    console.log(`Client ${id} connected`);

    for (let i = 0; i < MESSAGES_PER_CLIENT; i++) {
      const message = `Hello from client ${id}, message ${i}`;
      client.write(message);
    }
  });

  client.on('data', (data) => {
    // Received echo from server
    // console.log(`Client ${id} received: ${data.toString()}`);
  });

  client.on('end', () => {
    console.log(`Client ${id} disconnected`);
  });

  client.on('error', (err) => {
    console.error(`Client ${id} error:`, err);
  });

  // Automatically close after all messages sent
  setTimeout(() => client.end(), 2000);
}

// Spawn multiple clients
for (let i = 0; i < NUM_CLIENTS; i++) {
  createClient(i);
}

