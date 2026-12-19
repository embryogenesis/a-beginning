// SPDX-License-Identifier: AGPL-3.0-or-later
// A static file server for looking at the prototype in a browser:
//   node tools/serve.mjs [port]      then open http://localhost:8137/
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { ROOT, resolveRequest } from './lib/site.mjs';

const port = Number(process.argv[2] ?? 8137);
createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  // a directory without its closing slash (/3-the-egg): send the browser to the slash, as a static host does
  const r = resolveRequest(ROOT, u.pathname, { redirectDirs: true });
  if (r.status === 403) { res.writeHead(403); return res.end(); }
  if (r.status === 301) { res.writeHead(301, { location: r.location + u.search }); return res.end(); }
  if (!r.file) { res.writeHead(404); return res.end('not found'); }
  try {
    const body = await readFile(r.file);
    res.writeHead(200, { 'content-type': r.type, 'cache-control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/`));
