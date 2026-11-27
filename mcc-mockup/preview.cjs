const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const name = url.pathname === '/' ? '/mcc-mockup/index.html' : url.pathname;
  const file = path.resolve(root, '.' + decodeURIComponent(name));
  if (!file.startsWith(root + path.sep)) {res.writeHead(403);res.end();return;}
  fs.readFile(file, (error, data) => {
    if(error){res.writeHead(404);res.end('Not found');return;}
    res.setHeader('Content-Type', ({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.txt':'text/plain; charset=utf-8'})[path.extname(file)]||'application/octet-stream');
    res.end(data);
  });
}).listen(4317,'127.0.0.1',()=>console.log('Local preview: http://127.0.0.1:4317/mcc-mockup/index.html'));
