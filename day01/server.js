const http = require('http');

const server = http.createServer((request, response) => {
  console.log('Request received for:', request.url);

  if (request.url === '/products') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify([
      { name: 'Royal Oud', price: 4500 },
      { name: 'Amber Night', price: 3800 },
      { name: 'Falcon', price: 2500 }
    ]));
  } else if (request.url === '/about') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ name: 'Muazzam Ali' }));
  } else {
    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('Nothing here');
  }
});

server.listen(4000, () => {
  console.log('Server running at http://localhost:4000');
});