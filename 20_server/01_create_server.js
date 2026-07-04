const http = require('http');
const server = http.createServer((req, res) => {
 
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  
  res.end('Hello, World!\n');
});

// Define the port to listen on const PORT = 3000;

// Start the server and listen on the specified port
server.listen(PORT, 'localhost', () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});