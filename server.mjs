import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, extname, sep } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.mid': 'audio/midi' };
const port = Number(process.env.PORT || 5173);

createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname === '/favicon.svg' ? 'public/favicon.svg' : pathname.slice(1);
    const path = resolve(root, relative);
    if (!path.startsWith(root) || relative.split(sep).some((part) => part.startsWith('.')) || !['index.html', 'public', 'src'].includes(relative.split('/')[0])) {
      response.writeHead(404).end('Introuvable');
      return;
    }
    const content = await readFile(path);
    response.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    response.end(content);
  } catch {
    response.writeHead(404).end('Introuvable');
  }
}).listen(port, '127.0.0.1', () => console.log(`Brass de pouet → http://localhost:${port}`));
