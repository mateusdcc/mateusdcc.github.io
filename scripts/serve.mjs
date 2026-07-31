import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const port = Number(process.env.PORT ?? 4173);
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

export function contentType(path) {
  return mimeTypes[extname(path)] ?? 'application/octet-stream';
}

function decodedPath(requestPath) {
  try {
    return decodeURIComponent(requestPath);
  } catch {
    return null;
  }
}

export function safeAssetPath(requestPath) {
  const decoded = decodedPath(requestPath);
  if (!decoded) return null;
  const segments = decoded.split('/').filter(Boolean);
  if (segments.includes('..')) return null;
  return join('dist', ...(segments.length ? segments : ['index.html']));
}

function send(response, status, body, type = 'text/plain; charset=utf-8') {
  response.writeHead(status, { 'content-type': type });
  response.end(body);
}

async function serveRequest(request, response) {
  const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
  const path = safeAssetPath(pathname);
  if (!path) return send(response, 400, 'Bad request');
  try {
    const body = await readFile(path);
    return send(response, 200, body, contentType(path));
  } catch {
    return send(response, 404, 'Not found');
  }
}

export function startServer() {
  const server = createServer((request, response) => void serveRequest(request, response));
  server.listen(port, '127.0.0.1', () => console.log(`portfolio http://127.0.0.1:${port}`));
  return server;
}

function isDirectRun() {
  const entry = process.argv[1];
  return Boolean(entry && import.meta.url === pathToFileURL(entry).href);
}

if (isDirectRun()) startServer();
