const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const port = Number(process.env.PORT || 4173);
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4'};
http.createServer((req, res) => {
  let filename;
  try {
    const url = new URL(req.url, 'http://localhost');
    filename = path.resolve(root, '.' + decodeURIComponent(url.pathname === '/' ? '/demo/index.html' : url.pathname));
    if (filename !== root && !filename.startsWith(root + path.sep)) throw new Error('Invalid path');
  } catch { res.writeHead(400); res.end('Bad request'); return; }
  fs.readFile(filename, (error, data) => {
    if (error) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, {'Content-Type':mime[path.extname(filename)] || 'application/octet-stream', 'Cache-Control':'no-store'});
    res.end(data);
  });
}).listen(port, '127.0.0.1', () => console.log(`Local demo: http://127.0.0.1:${port}/ — Ctrl+C to stop`));
