// Bygger filen som klistras in på script.google.com: kod.gs med crm.html inuti. Kör: node bygg.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const har = path.dirname(fileURLToPath(import.meta.url)), fil = n => path.join(har, n);
const RAD = "const SIDA = '';  // byggs in av bygg.mjs";

const kod = fs.readFileSync(fil('kod.gs'), 'utf8');
if (kod.split(RAD).length !== 2) throw new Error('Raden "' + RAD + '" ska finnas exakt en gång i kod.gs');

const finns = fs.existsSync(fil('crm.html'));
const sida = finns ? fs.readFileSync(fil('crm.html'), 'utf8') : '<!doctype html><title>Kampanj-CRM</title><p>Sidan är inte klar än.</p>\n';
const text = sida.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${').replace(/\r/g, '\\r');
const ut = kod.replace(RAD, () => 'const SIDA = `' + text + '`;');

// Kontroller: filen går att läsa som JavaScript, och sidan är exakt likadan inuti den.
const mapp = fs.mkdtempSync(path.join(os.tmpdir(), 'crm-'));
try {
  const prov = path.join(mapp, 'kod.js');
  fs.writeFileSync(prov, ut);
  execFileSync(process.execPath, ['--check', prov], { stdio: 'inherit' });
  const ctx = vm.createContext({});
  vm.runInContext(ut, ctx);
  if (vm.runInContext('SIDA', ctx) !== sida) throw new Error('Sidan blev inte likadan i den byggda filen');
} finally { fs.rmSync(mapp, { recursive: true, force: true }); }

fs.writeFileSync(fil('kampanj-crm.gs'), ut);
console.log('kampanj-crm.gs klar: ' + Math.round(Buffer.byteLength(ut) / 1024) + ' kB' + (finns ? '' : ' (crm.html saknas, en tom sida är inbyggd)'));
