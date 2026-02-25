const http = require('http');
const fs = require('fs');
const path = require('path');

const { PORT, PUBLIC_DIR } = require('./config/env');
const { getContentType } = require('./utils/contentType');
const logger = require('./utils/logger');

const server = http.createServer((req, res) => {

  const start = Date.now();

  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

  res.on('finish', () => {
    const durationMs = Date.now() - start;
    logger.log(req.method, req.url, res.statusCode, durationMs);
  });

  let filePath;

  if (req.url === '/') {
    filePath = path.join(PUBLIC_DIR, 'index.html');
  } else if (req.url === '/about') {
    filePath = path.join(PUBLIC_DIR, 'about.html');
  } else {
    filePath = path.join(PUBLIC_DIR, req.url);
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('Not found');
    } else {
      res.statusCode = 200;
      res.setHeader('Content-Type', getContentType(filePath));
      res.end(content);
    }
  });
 
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});



