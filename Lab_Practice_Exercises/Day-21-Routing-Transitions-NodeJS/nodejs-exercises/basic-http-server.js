// Exercise 4: Basic Node.js server using the built-in http module
const http = require('http');

const PORT = 3001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(
    `Hello from Basic Node.js HTTP Server!\n` +
    `Requested URL: ${req.url}\n` +
    `HTTP Method: ${req.method}\n` +
    `Timestamp: ${new Date().toISOString()}\n`
  );
});

server.listen(PORT, () => {
  console.log(`[Exercise 4] Basic HTTP server running at http://localhost:${PORT}`);
});
