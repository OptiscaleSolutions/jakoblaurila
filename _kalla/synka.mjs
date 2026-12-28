// Skriver in de svenska texterna från texts.js och formtexts.js i index.html, så att källfilen inte har gamla texter kvar: node synka.mjs
import fs from 'node:fs';
const SRC = import.meta.dirname + '/sajt/', mod = async f => import('data:text/javascript;base64,' + fs.readFileSync(SRC + f).toString('base64'));
const { TX } = await mod('js/texts.js'), { T, K } = await mod('js/formtexts.js');
let s = fs.readFileSync(SRC + 'index.html', 'utf8'), n = 0;
for (const [attr, karta] of [['data-t', TX.sv], ['data-f', T.sv], ['data-k', K.sv]]) s = s.replace(new RegExp(`(<(\\w+)\\b[^>]*\\s${attr}="([^"]+)"[^>]*>)([\\s\\S]*?)(</\\2>)`, 'g'), (hel, a, tagg, nyckel, inne, z) => { const v = karta[nyckel]; if (typeof v !== 'string' || v === inne) return hel; n++; return a + v + z; });
fs.writeFileSync(SRC + 'index.html', s); console.log(n, 'texter uppdaterade');
