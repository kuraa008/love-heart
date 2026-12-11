// Запуск: node server.js  ->  http://localhost:5200
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5200;
const PAGE = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url !== '/' && url !== '/index.html') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }
  fs.readFile(PAGE, (err, html) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('index.html не найден');
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Love Heart: http://localhost:${PORT}`));
