// Provserver för CRM:et: node prov.mjs [port]  ->  http://localhost:8401/  (se kommentaren i prov.html för ?tom=1, ?fel=1, ?langsam=1 …)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const har = path.dirname(fileURLToPath(import.meta.url)), kalla = path.dirname(har);
const filer = { '/': [har, 'prov.html'], '/prov.html': [har, 'prov.html'], '/fejk.js': [har, 'fejk.js'], '/data.js': [har, 'data.js'], '/kod.gs': [kalla, 'kod.gs'], '/crm.html': [kalla, 'crm.html'], '/kampanj-crm.gs': [kalla, 'kampanj-crm.gs'] };
const typ = { '.html': 'text/html', '.js': 'text/javascript', '.gs': 'text/plain' };
const port = Number(process.argv[2]) || 8401;
http.createServer((q, s) => {
  const f = filer[new URL(q.url, 'http://x').pathname], hel = f && path.join(...f);
  if (!hel || !fs.existsSync(hel)) { s.writeHead(404); return s.end(); }
  s.writeHead(200, { 'Content-Type': typ[path.extname(hel)] + '; charset=utf-8', 'Cache-Control': 'no-store' });
  fs.createReadStream(hel).pipe(s);
}).listen(port, '127.0.0.1', () => console.log('http://localhost:' + port + '/'));
