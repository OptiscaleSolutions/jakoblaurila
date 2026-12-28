// Bygger 3D-versionen som filmerna ritas från: node bygg3d.mjs → dist/artefakt. Besökarna får aldrig den här koden.
import { build } from 'esbuild'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const HAR = import.meta.dirname, KALLA = path.resolve(HAR, '../..'), SAJT = KALLA + '/sajt', SRC = HAR + '/.arbete', UT = HAR + '/dist';
// texterna och bilderna kommer från den riktiga sidan, så att skyltarna i filmen alltid har rätt text
fs.rmSync(SRC, { recursive: true, force: true }); fs.cpSync(HAR + '/sajt', SRC, { recursive: true }); for (const f of ['texts', 'formtexts', 'config', 'form', 'vagar']) fs.cpSync(`${SAJT}/js/${f}.js`, `${SRC}/js/${f}.js`); fs.cpSync(SAJT + '/fonts', SRC + '/fonts', { recursive: true }); fs.mkdirSync(SRC + '/img'); for (const f of fs.readdirSync(SAJT + '/img', { withFileTypes: true })) if (f.isFile()) fs.cpSync(`${SAJT}/img/${f.name}`, `${SRC}/img/${f.name}`);
const sha = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 8), las = f => fs.readFileSync(path.join(SRC, f)), skriv = (d, f, b) => { const p = path.join(UT, d, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, b); };
fs.rmSync(UT, { recursive: true, force: true });

/* ---- filer som är lika i båda */
const DATA = {}; const gemensam = {};
for (const n of ['jakke', 'people', 'drones', 'glyphs']) { const b = las(`data/${n}.json`); DATA[n] = `data/${n}-${sha(b)}.json`; gemensam[DATA[n]] = b; }
const r = await build({ entryPoints: { app: SRC + '/js/app.js' }, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020', outdir: '/js', write: false, metafile: true, legalComments: 'none', entryNames: '[name]-[hash]', chunkNames: 'scen-[hash]', external: ['./texts.js', './formtexts.js', './config.js'], nodePaths: [KALLA + '/node_modules'], define: { JAKKE: JSON.stringify(DATA.jakke), PEOPLE: JSON.stringify(DATA.people), DRONES: JSON.stringify(DATA.drones), GLYPHS: JSON.stringify(DATA.glyphs) } });
let APP, SCEN; for (const f of r.outputFiles) { const n = 'js/' + path.basename(f.path); gemensam[n] = Buffer.from(f.contents); if (n.startsWith('js/app')) APP = n; else if (!SCEN || f.contents.length > gemensam[SCEN].length) SCEN = n; }
const css = las('css/site.css'), CSS = `css/site-${sha(css)}.css`; gemensam[CSS] = css;
for (const f of ['texts.js', 'formtexts.js', 'config.js']) gemensam['js/' + f] = las('js/' + f);
for (const d of ['img', 'fonts']) for (const f of fs.readdirSync(path.join(SRC, d))) gemensam[`${d}/${f}`] = las(`${d}/${f}`);
gemensam['js/licenser.txt'] = Buffer.from('three.js (https://threejs.org)\n\n' + fs.readFileSync(KALLA + '/node_modules/three/LICENSE', 'utf8') + '\n\nfflate (https://github.com/101arrowz/fflate)\n\n' + fs.readFileSync(KALLA + '/node_modules/fflate/LICENSE', 'utf8'));
for (const f in gemensam) skriv('artefakt', f, gemensam[f]);

/* ---- startskriptet: visar allt utan 3D om webbläsaren vill ha det lugnt eller om något går fel, annars hämtas 3D-delen direkt */
const start = `(function(d){var h=d.documentElement,b=(d.currentScript.getAttribute('data-b')||'');h.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('flat');else [['modulepreload','${SCEN}'],['preload','${DATA.jakke}'],['preload','${DATA.people}']].forEach(function(x){var l=d.createElement('link');l.rel=x[0];if(x[0]=='preload')l.as='fetch';l.crossOrigin='anonymous';l.href=b+x[1];d.head.appendChild(l)});addEventListener('load',function(){setTimeout(function(){if(window.appKlar)return;h.classList.add('flat');[].forEach.call(d.querySelectorAll('article[hidden]'),function(a){a.hidden=false})},1500)})})(document)`;
const grund = las('index.html').toString().replace('/*start*/', () => start).replace('src="js/app.js"', `src="${APP}"`).replace('href="css/site.css"', `href="${CSS}"`).replace(/<link rel="stylesheet"/, `<link rel="modulepreload" href="${APP}"><link rel="modulepreload" href="js/texts.js"><link rel="modulepreload" href="js/formtexts.js"><link rel="modulepreload" href="js/config.js">\n<link rel="stylesheet"`);
skriv('artefakt', 'index.html', grund);

fs.rmSync(SRC, { recursive: true, force: true }); console.log('klart: film/3d/dist/artefakt');
