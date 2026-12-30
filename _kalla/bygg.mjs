// Bygger sidan: cd _kalla && npm ci && node bygg.mjs
// Samma källa ger två versioner: den vanliga sidan i roten (alltid 3D, dist/doman) och provversionen i prov/ (3D eller film efter enhet, dold för Google, dist/prov).
// dist/artefakt är provversionen som en enda sida med #-länkar.
import { build } from 'esbuild'; import { parseHTML } from 'linkedom'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { graf, sidkarta, datumen, delningsbild } from './sok.mjs';
const HAR = import.meta.dirname, SRC = HAR + '/sajt', UT = HAR + '/dist', ROT = path.dirname(HAR), LANGS = ['sv', 'fi', 'en'];
const sha = b => crypto.createHash('sha256').update(b).digest('hex').slice(0, 8), las = f => fs.readFileSync(path.join(SRC, f)), skriv = (d, f, b) => { const p = path.join(UT, d, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, b); };
fs.rmSync(UT, { recursive: true, force: true });
for (const V of ['3d', 'hybrid']) await bygg(V);
rot();

async function bygg(V) {
const PROV = V === 'hybrid', DOM = PROV ? 'prov' : 'doman';

/* ---- filer som är lika i båda */
const DATA = {}; const gemensam = {};
for (const n of ['jakke', 'people', 'drones', 'glyphs']) { const b = las(`data/${n}.json`); DATA[n] = `data/${n}-${sha(b)}.json`; gemensam[DATA[n]] = b; }
const FILMER = {}, HYLLOR = {}, FIGUR = {};
// filmerna och bilderna får namn efter innehållet, så att webbläsaren kan spara dem länge och ändå märker när de byts
const lagg = (dir, ut, karta, nyckel) => { for (const f of fs.readdirSync(path.join(SRC, dir)).sort()) { const b = las(`${dir}/${f}`), [, n, e] = f.match(/^(.*)(\.\w+)$/); karta[nyckel(n, e)] = `${ut}/${n}-${sha(b)}${e}`; gemensam[`${ut}/${n}-${sha(b)}${e}`] = b; } };
if (PROV) { lagg('film', 'film', FILMER, (n, e) => n + e); lagg('img/h', 'img/h', HYLLOR, n => n); lagg('img/jakke', 'img/jakke', FIGUR, n => n); }
const r = await build({ entryPoints: { app: SRC + '/js/app.js' }, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2020', outdir: '/js', write: false, metafile: true, legalComments: 'none', entryNames: '[name]-[hash]', chunkNames: 'scen-[hash]', external: ['./texts.js', './formtexts.js', './config.js'], nodePaths: [HAR + '/node_modules'], define: { VERSION: JSON.stringify(V), JAKKE: JSON.stringify(DATA.jakke), PEOPLE: JSON.stringify(DATA.people), DRONES: JSON.stringify(DATA.drones), GLYPHS: JSON.stringify(DATA.glyphs), FILMER: JSON.stringify(FILMER), HYLLOR: JSON.stringify(HYLLOR), FIGUR: JSON.stringify(FIGUR) } });
let APP, SCEN; for (const f of r.outputFiles) { const n = 'js/' + path.basename(f.path); gemensam[n] = Buffer.from(f.contents); if (n.startsWith('js/app')) APP = n; else if (!SCEN || f.contents.length > gemensam[SCEN].length) SCEN = n; }
const css = las('css/site.css'), CSS = `css/site-${sha(css)}.css`; gemensam[CSS] = css;
for (const f of ['texts.js', 'formtexts.js', 'config.js']) gemensam['js/' + f] = las('js/' + f);
for (const d of ['img', 'fonts']) for (const f of fs.readdirSync(path.join(SRC, d), { withFileTypes: true })) if (f.isFile()) gemensam[`${d}/${f.name}`] = las(`${d}/${f.name}`);
gemensam['js/licenser.txt'] = Buffer.from('three.js (https://threejs.org)\n\n' + fs.readFileSync(HAR + '/node_modules/three/LICENSE', 'utf8') + '\n\nfflate (https://github.com/101arrowz/fflate)\n\n' + fs.readFileSync(HAR + '/node_modules/fflate/LICENSE', 'utf8'));
// på domänen får textfilerna namn efter innehållet, annars visar webbläsaren sparad gammal text efter en ändring
const doman = { ...gemensam }, BYT = {}; for (const f of ['texts', 'formtexts', 'config']) { const a = `js/${f}.js`, b = `js/${f}-${sha(doman[a])}.js`; doman[b] = doman[a]; delete doman[a]; BYT[a] = b; }
let ak = doman[APP].toString(); for (const a in BYT) { const x = `./${a.slice(3)}`; if (!ak.includes(x)) throw new Error('hittar inte ' + x); ak = ak.replaceAll(x, `./${BYT[a].slice(3)}`); } delete doman[APP]; BYT[APP] = `js/app-${sha(ak)}.js`; doman[BYT[APP]] = Buffer.from(ak);
if (PROV) for (const f in gemensam) skriv('artefakt', f, gemensam[f]); for (const f in doman) skriv(DOM, f, doman[f]);

/* ---- startskriptet: visar allt utan rörelse om webbläsaren vill ha det lugnt eller om något går fel. Annars hämtas delarna till den version som enheten fick sist: 3D eller film */
// den vanliga sidan: 3D om det finns ett grafikkort. Annars skulle processorn få rita allt, så då visas samma sida med stillbilder. ?version=3d visar 3D ändå.
// 3D-delen hämtas i förväg först när vi vet att enheten har ett grafikkort (sparat från förra besöket)
const forladda = PROV ? `else if(v.indexOf('film')==0||(!v&&((n.hardwareConcurrency||8)<4||(n.deviceMemory||8)<4))){if(h.getAttribute('data-page')=='start'&&!(location.hash.length>1&&location.hash!='#start')&&!(s&&s.y>300)){var l=innerWidth/innerHeight<.64,px=innerWidth*(devicePixelRatio||1),m=px<700||(c&&((c.effectiveType&&c.effectiveType!='4g')||c.downlink<4));p=[['preload',l?'${FILMER['P-00-f.webp']}':'${FILMER['L-00-f.webp']}','image']];if(!(c&&c.saveData))p.push(['preload',m?(l?'${FILMER['P-00-s.mp4'] || FILMER['P-00.mp4']}':'${FILMER['L-00-s.mp4'] || FILMER['L-00-m.mp4']}'):(l?'${FILMER['P-00.mp4']}':px<=1440?'${FILMER['L-00-m.mp4']}':'${FILMER['L-00.mp4'] || FILMER['L-00-m.mp4']}'),'fetch'])}}else if(v)p=[['modulepreload','${SCEN}'],['preload','${DATA.jakke}','fetch'],['preload','${DATA.people}','fetch']];` : `else{var g='';try{g=localStorage.getItem('grafik')||''}catch(e){}if(!g&&q!='3d'){var w=null;try{w=d.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:true});if(w){var i=w.getExtension('WEBGL_debug_renderer_info');if(/swiftshader|llvmpipe|software|basic render/i.test(w.getParameter(i?i.UNMASKED_RENDERER_WEBGL:w.RENDERER)))w=null}}catch(e){w=null}if(!w){h.classList.add('flat');if(h.getAttribute('data-page')=='start'){var o=d.createElement('link');o.rel='preload';o.as='image';o.imageSrcset=b+'img/scen-affisch-800.webp 800w,'+b+'img/scen-affisch.webp 1200w';o.imageSizes='(max-aspect-ratio:102/100) 92vw, 44vw';o.setAttribute('fetchpriority','high');d.head.appendChild(o)}}}if(g)p=[['modulepreload','${SCEN}'],['preload','${DATA.jakke}','fetch'],['preload','${DATA.people}','fetch']]}`;
const start = `(function(d){var h=d.documentElement,b=(d.currentScript.getAttribute('data-b')||''),n=navigator,c=n.connection,s=history.state,v='',p=[];h.classList.add('js');try{v=localStorage.getItem('version')||''}catch(e){}var q=(location.search.match(/[?&]version=(3d|film)/)||[])[1];if(q)v=q;if(matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('flat');${forladda}p.forEach(function(x){var l=d.createElement('link');l.rel=x[0];if(x[2])l.as=x[2];if(x[2]!='image')l.crossOrigin='anonymous';l.href=b+x[1];d.head.appendChild(l)});addEventListener('load',function(){setTimeout(function(){if(window.appKlar)return;h.classList.add('flat');[].forEach.call(d.querySelectorAll('article[hidden]'),function(a){a.hidden=false})},1500)})})(document)`;
const grund = las('index.html').toString().replace('/*start*/', () => start).replace('src="js/app.js"', `src="${APP}"`).replace('href="css/site.css"', `href="${CSS}"`).replace(/<link rel="stylesheet"/, `<link rel="modulepreload" href="${APP}"><link rel="modulepreload" href="js/texts.js"><link rel="modulepreload" href="js/formtexts.js"><link rel="modulepreload" href="js/config.js">\n<link rel="stylesheet"`)
  // stillbilderna som visas i stället för 3D eller film. De hämtas bara när de syns
  .replace(/(<section class="s[ "][^>]*data-scene="(\w+)"[^>]*>\s*<div class="pin">)/g, (_, a, n) => `${a}<img class="still" loading="lazy"${n === 'affisch' ? ' fetchpriority="high"' : ''} src="img/scen-${n}.webp" srcset="img/scen-${n}-800.webp 800w,img/scen-${n}.webp 1200w" sizes="(max-aspect-ratio:102/100) 92vw, 44vw" width="1200" height="900" data-ta="scen.${n}" alt="">`);
if (PROV) skriv('artefakt', 'index.html', grund);

/* ---- domänen: en färdig sida per adress och språk */
const mod = async f => import('data:text/javascript;base64,' + Buffer.from(las(f)).toString('base64'));
const { TX, UI } = await mod('js/texts.js'), { T, K } = await mod('js/formtexts.js'), { CONFIG } = await mod('js/config.js'), { PAGES, SLUG, ALIAS, stig } = await mod('js/vagar.js');
const A = CONFIG.adress, LOC = { sv: 'sv_FI', fi: 'fi_FI', en: 'en_GB' }, urls = [], andrad = datumen(ROT, CONFIG.adress);
const hashes = new Set([`'sha256-${crypto.createHash('sha256').update(start).digest('base64')}'`]);
function sida(l, raw) {
  const p = ALIAS[raw] ? ALIAS[raw][0] : raw, { document: d } = parseHTML(grund), q = (s, r = d) => [...r.querySelectorAll(s)], h = d.documentElement, adr = stig(raw, l), up = '../'.repeat(adr.split('/').length - 1);
  h.setAttribute('lang', l); h.setAttribute('data-vag', '1'); h.setAttribute('data-page', p); const S = TX[l];
  if (raw === 'klipp') { const v = d.querySelector('article[data-page="hang-med"]'); for (const [a, b] of [['nav.hang', 'k.h1'], ['h.h1b', 'k.h1b'], ['h.lead', 'k.lead']]) v.querySelector(`[data-t="${a}"]`).setAttribute('data-t', b); }
  q('[data-t]').forEach(e => { e.innerHTML = (S[e.dataset.t] ?? TX.sv[e.dataset.t]).replace('{epost}', CONFIG.epost); }); q('[data-ta]').forEach(e => { const k = e.dataset.ta, v = k === 'menu' ? UI[l].menu : S[k] ?? TX.sv[k]; e.setAttribute(e.tagName === 'IMG' ? 'alt' : 'aria-label', v); });
  q('[data-f]').forEach(e => { if (typeof T[l][e.dataset.f] === 'string') e.textContent = T[l][e.dataset.f]; }); q('[data-k]').forEach(e => { if (typeof K[l][e.dataset.k] === 'string') e.textContent = K[l][e.dataset.k]; }); q('[data-vaalit]').forEach(e => e.setAttribute('href', UI[l].vaalit)); q('[data-daystext]').forEach(e => { e.textContent = UI[l].days(2); });
  q('[data-lang]').forEach(b => { const x = b.dataset.lang; b.setAttribute('href', (up + stig(p, x)) || './'); if (x === l) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  q('a[href^="#"]').forEach(a => { const x = a.getAttribute('href').slice(1); if (a.dataset.go) a.setAttribute('href', '#p-' + a.dataset.go); else if (PAGES.includes(x)) { a.setAttribute('data-p', x); a.setAttribute('href', (up + stig(x, l)) || './'); if (x === p && a.closest('nav')) a.setAttribute('aria-current', 'page'); } });
  if (l !== 'sv') q('img.still').forEach(i => { if (/scen-(rosta|pedersore)/.test(i.getAttribute('src'))) for (const k of ['src', 'srcset']) i.setAttribute(k, i.getAttribute(k).replace(/scen-(rosta|pedersore)/g, `scen-$1-${l}`)); }); // skyltarna är på sidans språk
  // bara den egna sidan ligger synlig i koden, de andra som mallar
  q('article[data-page]').forEach(a => { if (a.dataset.page === p) { a.removeAttribute('hidden'); const i = a.querySelector('.sec.top img'); if (i) { i.removeAttribute('loading'); i.setAttribute('fetchpriority', 'high'); } return; } });
  for (const a of q('article[data-page]')) if (a.dataset.page !== p) a.setAttribute('data-mall', '1');
  // sökmotorer och delning
  const t = raw === 'klipp' ? S['k.t'] : UI[l].title[p], ds = UI[l].desc[p], url = A + stig(p, l), m = (s, v) => { const e = d.querySelector(s); if (!e) throw new Error(s); e.setAttribute('content', v); };
  d.querySelector('title').textContent = t; m('meta[name=description]', ds); d.querySelector('meta[name="claude:search"]').remove(); m('meta[property="og:title"]', p === 'start' ? `${S['hero.h1']} – Jakob Laurila` : t); m('meta[property="og:description"]', ds); m('meta[property="og:url"]', url); m('meta[property="og:image"]', A + `img/dela${l === 'sv' ? '' : '-' + l}.jpg`);
  // provversionen är dold för Google: bara noindex, inga uppgifter som pekar på den vanliga sidan
  const datum = PROV ? '' : andrad(stig(p, l), d), bildtext = delningsbild(l).replace(/"/g, '&quot;');
  const sok = PROV ? '' : `<link rel="canonical" href="${url}">` + (ALIAS[raw] ? '' : LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${A + stig(p, x)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${A + stig(p, 'sv')}">`) + '\n';
  const ld = PROV ? '' : `<script type="application/ld+json">${JSON.stringify(graf({ p, l, A, S, U: raw === 'klipp' ? { ...UI[l], title: { ...UI[l].title, [p]: t } } : UI[l], stig, CONFIG, LANGS, datum }))}</script>\n`;
  const head = `${sok}<meta property="og:site_name" content="Jakob Laurila"><meta property="og:locale" content="${LOC[l]}">${LANGS.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${LOC[x]}">`).join('')}<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${bildtext}"><meta name="twitter:image:alt" content="${bildtext}">\n<link rel="manifest" href="manifest.webmanifest">\n${ld}`;
  let s = d.toString(); s = s.replace('<link rel="icon"', () => head + '<link rel="icon"'); s = s.replace(/(<meta charset="[^"]+">)/i, `$1<meta name="robots" content="${PROV ? 'noindex' : 'max-image-preview:large'}">`);
let nm = 0; s = s.replace(/<article ([^>]*data-mall="1"[^>]*)>([\s\S]*?)<\/article>/g, (_, attr, inn) => { nm++; const n = attr.match(/data-page="([^"]+)"/)[1]; return `<template data-page="${n}"><article${(' ' + attr).replace(' data-mall="1"', '')}>${inn}</article></template>`; }); if (nm !== PAGES.length - 1) throw new Error('mallar ' + nm);
  s = s.replace(/<script type="module">const h=self\.claude[\s\S]*?<\/script>/, ''); if (/self\.claude|claude:/.test(s)) throw new Error('claude kvar');
  for (const a in BYT) s = s.replaceAll(`"${a}"`, `"${BYT[a]}"`);
  // filadresser relativt den här sidans läge
  s = s.replace(/(\s(?:src|href)=")((?:css|js|img|fonts)\/|manifest\.)/g, (_, a, b) => a + up + b).replace(/srcset="([^"]+)"/g, (_, v) => `srcset="${v.split(',').map(x => up + x.trim()).join(', ')}"`).replace(/<script>\(function/, `<script data-b="${up}">(function`);
  if (!ALIAS[raw]) urls.push({ p, l, datum }); skriv(DOM, adr + 'index.html', s.startsWith('<!') ? s : '<!DOCTYPE html>\n' + s);
}
for (const l of LANGS) for (const p of [...PAGES, ...Object.keys(ALIAS)]) sida(l, p);

if (!PROV) {
skriv(DOM, 'sitemap.xml', sidkarta(urls, A, stig, LANGS));
skriv(DOM, 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${A}sitemap.xml\n`);
}
skriv(DOM, 'manifest.webmanifest', JSON.stringify({ name: 'Jakob Laurila', short_name: 'Jakob Laurila', description: UI.sv.desc.start, lang: 'sv', start_url: './', scope: './', display: 'minimal-ui', background_color: '#0F1A33', theme_color: '#0F1A33', icons: [{ src: 'img/ikon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'img/ikon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 1));
skriv(DOM, 'img/ikon-512.png', fs.readFileSync(HAR + '/ikon-512.png'));
if (!PROV) {
const csp = `default-src 'self'; script-src 'self' ${[...hashes].join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self'; connect-src 'self' https://script.google.com https://script.googleusercontent.com; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'`;
const sak = { 'Content-Security-Policy': csp, 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Strict-Transport-Security': 'max-age=31536000' };
const ar = 'public, max-age=31536000, immutable', dag = 'public, max-age=86400, stale-while-revalidate=604800';
const evig = [CSS, ...Object.keys(gemensam).filter(f => /^js\/(app|scen)-/.test(f)), ...Object.values(DATA)].map(f => BYT[f] || f);
skriv(DOM, '_headers', `# Inställningar för Netlify och Cloudflare Pages\n/*\n${Object.entries(sak).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n\n${evig.map(f => `/${f}\n  Cache-Control: ${ar}`).join('\n')}\n/fonts/*\n  Cache-Control: ${ar}\n/film/*\n  Cache-Control: ${ar}\n/img/h/*\n  Cache-Control: ${ar}\n/img/jakke/*\n  Cache-Control: ${ar}\n/img/*\n  Cache-Control: ${dag}\n`);
skriv(DOM, '_redirects', ['fi', 'en'].flatMap(l => Object.entries(SLUG[l]).filter(([p, s]) => s && !Object.values(SLUG.sv).includes(s) && p !== 'start').map(([p, s]) => `/${s}  /${stig(p, l)}  301`)).join('\n') + '\n');
skriv(DOM, '.htaccess', `# Inställningar för vanliga webbhotell (Apache)\nErrorDocument 404 /404.html\nAddDefaultCharset utf-8\n<IfModule mod_mime.c>\n  AddType text/javascript .js\n  AddType image/webp .webp\n  AddType video/mp4 .mp4\n  AddType font/woff2 .woff2\n  AddType application/manifest+json .webmanifest\n</IfModule>\n<IfModule mod_deflate.c>\n  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml application/manifest+json\n</IfModule>\n<IfModule mod_headers.c>\n${Object.entries(sak).filter(([k]) => k !== 'Strict-Transport-Security').map(([k, v]) => `  Header set ${k} "${v}"`).join('\n')}\n  <FilesMatch "\\.(html|js)$">\n    Header set Cache-Control "no-cache"\n  </FilesMatch>\n  <FilesMatch "-[0-9A-Za-z]{8}\\.(js|css|json|mp4|webp)$|\\.woff2$">\n    Header set Cache-Control "${ar}"\n  </FilesMatch>\n  <FilesMatch "\\.(webp|png|jpg|svg)$">\n    Header set Cache-Control "${dag}"\n  </FilesMatch>\n</IfModule>\n`);
// adresserna utgår från <base>, så att sidan fungerar både på domänen och på github.io/jakoblaurila/
const lankar = l => PAGES.map((p, i) => `<li><a href="${stig(p, l) || './'}">${TX[l][`ft.l${i}`]}</a></li>`).join('');
// adresser skrivna med å, ä och ö leder till den riktiga sidan. Förhandsbilden i WhatsApp och andra appar följer med
const PRICKAR = { 'hjärtefrågor': 'hjartefragor', 'rösta': 'rosta', 'häng-med': 'hang-med', 'formulär': 'formular', 'fi/äänestä': 'fi/aanesta' };
for (const [fran, till] of Object.entries(PRICKAR)) {
  const sida = fs.readFileSync(path.join(UT, DOM, till, 'index.html'), 'utf8'), meta = (sida.match(/<title>[^<]*<\/title>|<meta (?:property="og:|name="twitter:|name="description")[^>]*>/g) || []).join('\n');
  skriv(DOM, fran.normalize('NFC') + '/index.html', `<!DOCTYPE html>\n<html lang="${till.startsWith('fi/') ? 'fi' : 'sv'}"><head><meta charset="utf-8">\n${meta}\n<link rel="canonical" href="${sida.match(/rel="canonical" href="([^"]+)"/)[1]}"><script>location.replace('/${till}/' + location.search + location.hash)</script><meta http-equiv="refresh" content="0;url=/${till}/"></head><body><a href="/${till}/">jakoblaurila.fi/${till}</a></body></html>\n`);
}
skriv(DOM, '404.html', `<!DOCTYPE html>
<html lang="sv" data-page="404"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Sidan finns inte – Jakob Laurila</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0F1A33"><base href="/"><script>if(location.pathname.indexOf('/jakoblaurila/')==0)document.querySelector('base').href='/jakoblaurila/';(function(){try{var n=function(x){return x.normalize('NFD').replace(/[^a-zA-Z/]/g,'').toLowerCase().replace(/^\\/+|\\/+$/g,'')},v=n(decodeURIComponent(location.pathname)),l=${JSON.stringify(Object.keys(SLUG).flatMap(l => Object.keys(SLUG[l]).filter(p => p !== 'start').map(p => stig(p, l))))};for(var i=0;i<l.length;i++)if(n(l[i])===v){location.replace('/'+l[i]+location.search+location.hash);break}}catch(e){}})()</script><link rel="icon" href="img/ikon-48.png" type="image/png"><link rel="stylesheet" href="${CSS}"></head>
<body style="background:var(--blue);color:#fff;min-height:100vh"><header><a class="flag" href="./" aria-label="Jakob Laurila, till startsidan"><img src="img/logo-vit.svg" width="453" height="180" alt="Jakob Laurila"></a></header>
<main style="padding:170px max(20px,5.4vw) 60px;max-width:56em"><h1 style="font-size:clamp(42px,6vw,92px)">Här tar vägen slut</h1><p style="margin:1em 0 0;font-size:1.15em">Sidan finns inte, eller så har den flyttat. Här hittar du allt på jakoblaurila.fi:</p>
<ul class="sidor" style="margin-top:.8em">${lankar('sv')}</ul>
<div lang="fi"><p style="margin-top:2.2em">Sivua ei löydy. Kaikki sivut suomeksi:</p><ul class="sidor" style="margin-top:.5em">${lankar('fi')}</ul></div>
<div lang="en"><p style="margin-top:2.2em">This page doesn’t exist. All pages in English:</p><ul class="sidor" style="margin-top:.5em">${lankar('en')}</ul></div></main></body></html>
`);
}
const kb = f => Math.round(gemensam[f].length / 1024), mb = x => (Object.keys(gemensam).filter(f => x.test(f)).reduce((a, f) => a + gemensam[f].length, 0) / 1e6).toFixed(1); console.log(DOM, '|', APP, kb(APP), 'kB |', SCEN, kb(SCEN), 'kB | film', mb(/^film/), 'MB, svenska liggande', mb(/^film\/L-\d\d-[0-9a-f]{8}\./), 'stående', mb(/^film\/P-\d\d-[0-9a-f]{8}\./), 'små', mb(/-s-[0-9a-f]{8}\.mp4/), '| filer', Object.keys(gemensam).length + 1, '/', fs.readdirSync(`${UT}/${DOM}`, { recursive: true }).length);
}

/* ---- lägg de färdiga sidorna i projektets rot, där GitHub Pages läser dem: den vanliga sidan i roten och provversionen i prov/ */
function rot() {
  const BEHALL = new Set(['.git', '.gitignore', '_kalla', '_config.yml', 'CNAME', 'README.md', 'CLAUDE.md']), BARA_ANDRA = new Set(['.htaccess', '_headers', '_redirects']);
  for (const f of fs.readdirSync(ROT)) if (!BEHALL.has(f)) fs.rmSync(path.join(ROT, f), { recursive: true, force: true });
  for (const f of fs.readdirSync(UT + '/doman')) if (!BARA_ANDRA.has(f)) fs.cpSync(path.join(UT, 'doman', f), path.join(ROT, f), { recursive: true });
  fs.cpSync(UT + '/prov', ROT + '/prov', { recursive: true });
  if (!fs.existsSync(ROT + '/prov/index.html')) throw new Error('prov/ saknas');
}
