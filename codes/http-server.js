const http = require('http');

const server = http.createServer((req, res) => {
  // simulate some work
  setTimeout(() => {
    res.end(`Hello! You requested ${req.url}`);
  }, 100);
});

server.listen(3000, () => {
  console.log('HTTP server listening on port 3000');
});
