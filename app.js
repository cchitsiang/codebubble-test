// Simple test app
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from CodeBubble test server\n');
});

const PORT = process.env.PORT || 3456;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
