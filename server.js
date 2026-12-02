const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json'
};

const server = http.createServer((req, res) => {
  const queryStart = req.url.indexOf('?');
  const query = queryStart < 0 ? '' : req.url.slice(queryStart);
  let reqUrl = queryStart < 0 ? req.url : req.url.slice(0, queryStart);
  const legacyRoute = /^\/(index|what-we-build|build-with-us|our-work|whats-next)\.html$/.exec(reqUrl);
  if (legacyRoute) {
    const route = legacyRoute[1] === 'index' ? '/' : `/${legacyRoute[1]}`;
    res.writeHead(308, { Location: route + query });
    res.end();
    return;
  }
  if (/^\/(what-we-build|build-with-us|our-work|whats-next)$/.test(reqUrl)) {
    reqUrl += '.html';
  }
  if (reqUrl === '/' || reqUrl === '') {
    reqUrl = '/index.html';
  }

  const filePath = path.join(__dirname, 'dist', reqUrl);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });

    fs.createReadStream(filePath).pipe(res);
  });
});

function startServer(port = 3001) {
  server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} in use, trying ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

if (require.main === module) {
  startServer(process.env.PORT || 3001);
}

module.exports = { server, startServer };

