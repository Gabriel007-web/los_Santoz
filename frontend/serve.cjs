const { createServer } = require('node:http');
const { createReadStream } = require('node:fs');
const { stat } = require('node:fs/promises');
const { resolve, extname, sep } = require('node:path');

const types = new Map([
  ['.html', 'text/html'], ['.css', 'text/css'], ['.js', 'text/javascript'], ['.mjs', 'text/javascript'],
  ['.svg', 'image/svg+xml'], ['.jpg', 'image/jpeg'],
  ['.webp', 'image/webp'], ['.png', 'image/png'], ['.woff2', 'font/woff2']
]);

createServer(async (request, response) => {
  const root = __dirname;
  try {
    const route = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, route === '/' ? 'index.html' : '.' + route);
    const type = types.get(extname(file));
    if (!file.startsWith(root + sep) || !type || !(await stat(file)).isFile()) {
      response.writeHead(404).end();
      return;
    }

    response.setHeader('Content-Type', type.startsWith('text/') ? type + '; charset=utf-8' : type);
    if (request.method === 'HEAD') {
      response.end();
      return;
    }
    createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch {
    response.writeHead(404).end();
  }
}).listen(5600, '127.0.0.1', () => {
  console.log('http://localhost:5600/');
});

