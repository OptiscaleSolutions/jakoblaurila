/* global VERSION */ // '3d' = den vanliga sidan (alltid 3D), 'hybrid' = provversionen (3D eller film efter enhet). Sätts av bygget.
// Sidans motor: språk, sidor, avsnitt som byter text när man scrollar, nedräkning och kopplingen till scenerna: 3D på enheter som orkar, annars färdig film.
import { TX, UI } from './texts.js';
import { CONFIG } from './config.js';
import { initForm, formLang, setClip } from './form.js';
import { PAGES, ALIAS, stig, tolka } from './vagar.js';
import { valj, valt, minns } from './lage.js';
import { Film } from './film.js';
import { Hylla } from './hylla.js';
import { Hjul } from './hjul.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, flat = () => root.classList.contains('flat');
const BASE = new URL('../', import.meta.url).href, HERE = location.href, PATHS = root.dataset.vag === '1'; // PATHS: egna adresser (domänen), annars #-länkar
const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* privat läge */ } }, load = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
let lang = 'sv', page = null, stage = null, film = null, hylla = null, lage = '', secs = [], busy = false;
const article = p => $(`article[data-page="${p}"]`);

/* ---------- språk: all text kommer från texts.js, sidan har den svenska inbakad från början */
const tx = k => TX[lang][k] ?? TX.sv[k], put = (e, s) => { if (e.textKey !== s) { if (e.innerHTML !== s) e.innerHTML = s; e.textKey = s; } };
function texts(r) {
  $$('[data-t]', r).forEach(e => put(e, tx(e.dataset.t).replace('{epost}', CONFIG.epost)));
  $$('[data-ta]', r).forEach(e => { const k = e.dataset.ta, v = k === 'menu' ? UI[lang].menu : tx(k); if (e.tagName === 'IMG') e.alt = v; else e.setAttribute('aria-label', v); });
  $$('[data-vaalit]', r).forEach(a => { a.href = UI[lang].vaalit; }); if (CONFIG.kandidatnummer) $$('[data-num]', r).forEach(e => { e.textContent = UI[lang].num(CONFIG.kandidatnummer); });
  $$('[data-mail]', r).forEach(a => { a.href = 'mailto:' + CONFIG.epost; }); $$('[data-mailtext]', r).forEach(a => { a.textContent = CONFIG.epost; });
  $$('img.still', r).forEach(i => { for (const k of ['src', 'srcset']) { const v = i.getAttribute(k), n = v.replace(/scen-(rosta|pedersore)(-fi|-en)?/g, `scen-$1${lang === 'sv' ? '' : '-' + lang}`); if (n !== v) i.setAttribute(k, n); } }); // skyltarna i stillbilderna
  if (PATHS) $$('[data-p]', r).forEach(a => { a.href = BASE + stig(a.dataset.p, lang); });
}
function setLang(l, keep) {
  hjul.stopp();
  lang = l; root.lang = l; if (keep) save('lang', l); $$('[data-lang]').forEach(b => { if (b.dataset.lang === l) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); texts(document); formLang(l); count(); head();
  if (stage) { stage.texts = UI[l]; if (stage.loaded) stage.setTexts(UI[l]); } if (film) film.satSprak(l); knapp(); if (keep && PATHS) hist('replaceState', BASE + stig(route().raw, l)); measure();
}
function head() { // titel, beskrivning och adress följer med när man byter sida eller språk
  const p = page || 'start', n = route().klipp ? tx('k.t') : UI[lang].title[p], set = (s, a, v) => { const e = $(s); if (e) e.setAttribute(a, v); }; document.title = n; set('meta[name=description]', 'content', UI[lang].desc[p]);
  if (PATHS) $$('[data-lang]').forEach(a => { a.href = BASE + stig(p, a.dataset.lang); });
  if (PATHS) { set('link[rel=canonical]', 'href', CONFIG.adress + stig(p, lang)); ['sv', 'fi', 'en'].forEach(l => set(`link[hreflang=${l}]`, 'href', CONFIG.adress + stig(p, l))); set('link[hreflang=x-default]', 'href', CONFIG.adress + stig(p, 'sv')); }
}

/* ---------- nedräkning, efter finsk tid */
const HEL = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit' }), VAL = new Date(CONFIG.valdag);
function count() {
  const dag = d => { const p = HEL.format(d).split('-'); return Date.UTC(p[0], p[1] - 1, p[2]); }, over = VAL < Date.now(), n = Math.round((dag(VAL) - dag(new Date())) / 864e5), U = UI[lang];
  $$('[data-left]').forEach(e => { e.textContent = over ? U.over : U.left(n); }); $$('[data-days]').forEach(e => { e.hidden = over || n < 1; e.textContent = n; }); $$('[data-daystext]').forEach(e => { e.textContent = over ? U.over : n < 1 ? U.today : U.days(n); });
}

/* ---------- sidor */
function route() {
  let raw; if (PATHS) raw = tolka(location.pathname.slice(new URL(BASE).pathname.length)).p; else { try { raw = decodeURIComponent(location.hash.slice(1)); } catch (e) { raw = ''; } }
  const a = ALIAS[raw], p = a ? a[0] : PAGES.includes(raw) ? raw : 'start'; return { p, raw: a ? raw : p, to: a ? a[1] : null, klipp: raw === 'klipp' };
}
const hist = (m, url) => { try { history[m]({ y: m === 'pushState' ? undefined : scrollY }, '', url); } catch (e) { /* inbäddad sida */ } };
let sy; const keepY = () => { clearTimeout(sy); hist('replaceState'); }; // minns var på sidan man var, så att Bakåt leder tillbaka dit
function visit(p) { closeMenu(); if (p === 'hang-med' && open.klipp) { keepY(); location.assign(BASE + stig(p, lang)); return; } if (p === page) { top(); return; } keepY(); hist('pushState', BASE + stig(p, lang)); go(); }
const top = () => { hjul.stopp(); scrollTo({ top: 0, behavior: flat() ? 'auto' : 'smooth' }); }, frames = n => new Promise(f => { const k = () => n-- > 0 ? requestAnimationFrame(k) : f(); k(); setTimeout(f, 400); });

function open(p) { // undersidorna ligger som mallar på domänen och tas fram först när de behövs
  let A = article(p); const t = !A && $(`template[data-page="${p}"]`); if (t) { A = t.content.firstElementChild; rebase(A); t.replaceWith(A); texts(A); }
  if (p === 'hang-med' && !open.form) { open.form = true; open.klipp = route().klipp; if (open.klipp) { for (const [f, t2] of [['nav.hang', 'k.h1'], ['h.h1b', 'k.h1b'], ['h.lead', 'k.lead']]) { const e = $(`[data-t="${f}"]`, A); if (e) e.dataset.t = t2; } texts(A); } initForm({ url: (p2, l) => CONFIG.adress + stig(p2, l), changed() { requestAnimationFrame(() => { measure(); if (stage && stage.loaded) stage.measure(); if (hylla) hylla.matt(); }); }, sent() { if (flat()) return; if (lage === 'film') hylla.fira(); else if (stage) stage.celebrate(3.4); }, copy }); formLang(lang); } if (t) count(); return A;
}
function rebase(r) { $$('img', r).forEach(i => { for (const a of ['srcset', 'src']) { const v = i.getAttribute(a); if (v) i.setAttribute(a, v.split(',').map(s => { const [u, w] = s.trim().split(/\s+/); return new URL(u, HERE).href + (w ? ' ' + w : ''); }).join(',')); } }); }

async function go(first) {
  hjul.stopp();
  const r = route(), y = history.state && history.state.y; clearTimeout(sy); if (r.p === 'hang-med' && open.form && open.klipp !== r.klipp) { location.reload(); return; } /* klippsidan och den vanliga har olika formulär */ if (r.p === 'hang-med') open(r.p); if (r.klipp) setClip(true);
  if (PATHS) { const l = tolka(location.pathname.slice(new URL(BASE).pathname.length)).l; if (l !== lang) setLang(l); }
  if (r.p === page) { if (r.to && !y) jump(r.to); else if (!first) scrollTo({ top: y || 0, behavior: flat() || y ? 'auto' : 'smooth' }); return; }
  if (busy) return; const w = $('#wipe'); closeMenu(); if (!first && !flat()) { busy = true; w.className = 'in'; await new Promise(f => setTimeout(f, 330)); }
  const A = open(r.p); page = r.p; $$('article[data-page]').forEach(e => { e.hidden = e !== A; }); $$('nav a:not([data-lang])').forEach(e => { if ((e.dataset.p || e.hash.slice(1)) === page) e.setAttribute('aria-current', 'page'); else e.removeAttribute('aria-current'); });
  root.dataset.page = page; head(); scrollTo(0, y || 0); collect(); mount(); if (r.to && !y) jump(r.to, true); update();
  if (first) return; const h1 = $('h1', A); h1.tabIndex = -1; h1.focus({ preventScroll: true }); if (!busy) return;
  await frames(2); w.className = 'out'; setTimeout(() => { w.className = ''; busy = false; if (route().p !== page) go(); }, 440); // svepet lyfts först när den nya sidan är ritad
}
function jump(id, now) { const e = $('#p-' + id); if (e) { hjul.stopp(); scrollTo({ top: e.getBoundingClientRect().top + scrollY, behavior: now || flat() ? 'auto' : 'smooth' }); } }
const liten = () => innerWidth < 900;
function mount(visa = true) {
  if (flat()) return; if (lage === 'film') { if (!film) return; if (page === 'start') { hylla.stopp(); film.start($$('.beat', article(page))); measure(); } else { film.stopp(); hylla.start(article(page)); } root.classList.add('live'); return; }
  if (!stage || !stage.loaded) return; if (page === 'start') stage.road($$('.s', article(page)), UI[lang]); else shelves(); if (visa) root.classList.add('live');
}
function shelves() { stage.shelf($$('[data-ledge]', article(page)).filter(e => e.offsetWidth > 0).map(e => { const row = e.closest('.row') || e.parentElement, right = !liten() && (row.classList.contains('r') || row.classList.contains('pic')); return { el: e, target: row.querySelector('h1,h2,h3,legend,.lb,dt,.pts li,.chk') || row, color: e.dataset.color, prop: e.dataset.prop, side: right ? -1 : 1 }; })); }

/* ---------- avsnitten på startsidan */
const road = $('#vag'), km = $('#km'), bug = $('.bug'); let roadW = 0, lastKm = null, lastBug = null, lastTone = null, filmTon = 'dark', fot = 1e9, lastLyft = 0;
function collect() { secs = $$(page === 'start' ? '.s' : '.sec', article(page)).map(e => ({ e, beats: $$('.beat', e), on: -1 })); measure(); }
function measure() { secs.forEach(s => { s.a = s.e.getBoundingClientRect().top + scrollY; s.h = s.e.offsetHeight; }); fot = $('footer').getBoundingClientRect().top + scrollY; roadW = road.clientWidth; }
function update() {
  const y = scrollY, vh = innerHeight, f1 = lage === 'film' && page === 'start' && !flat(); let tone = 'dark'; if (f1) tone = y + 34 >= fot ? 'dark' : filmTon; else for (const s of secs) if (y + 34 >= s.a) tone = s.e.dataset.tone; if (tone !== lastTone) root.dataset.tone = lastTone = tone; root.classList.toggle('moved', y > 60);
  const lyft = f1 ? Math.max(0, Math.round(y + vh - fot)) : 0; if (lyft !== lastLyft) { lastLyft = lyft; root.style.setProperty('--lyft', -lyft + 'px'); } // i filmläget skjuter sidfoten upp den sista texten, i stället för att täcka knapparna
  if (f1 || page !== 'start' || flat() || !secs.length) return; const port = innerWidth / vh < 1.02; let cur = null;
  for (const s of secs) {
    const pin = Math.max(1, s.h - vh), p = Math.min(1, Math.max(0, (y - s.a) / pin)), n = s.beats.length, k = Math.min(n - 1, Math.floor(p * n * .999)); if (k !== s.on) { s.beats.forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('up', i < k); }); s.on = k; }
    const gl = (1 - 2 * Math.min(1, p * n - k)) * vh * (port ? .03 : .05), b = s.beats[k]; if (b.gl !== gl) { b.gl = gl; b.style.translate = `0 ${gl.toFixed(1)}px`; } // varje liten scroll syns, också medan texten står på plats
    if (y >= s.a - vh * .62 && y < s.a + s.h - vh * .55) cur = s; const f = port ? Math.min(1, Math.max(0, 1 - ((y - s.a - s.h + vh) / vh - .05) / .27)) : 1; if (f !== (s.f ?? 1)) { s.f = f; s.beats[0].parentElement.style.opacity = f === 1 ? '' : f; }
  }
  if (stage && cur) stage.setBeat(cur.beats[cur.on].querySelector('h1,h2')); const l = secs[secs.length - 1], tot = Math.max(1, l.a + l.h - vh), q = Math.min(1, Math.max(0, y / tot)), v = secs[secs.length - 2]; vid(q, (v.a + (v.h - vh) * .3) / tot, (l.a - vh * .35) / tot);
}
function vid(q, qr = 12 / 13, qs = 12.6 / 13) { // hur långt på vägen: kilometerskylten och nyckelpigan
  const x = Math.round((roadW - 184) * q * 2) / 2, kq = q >= qs ? 0 : Math.max(1, Math.round(470 * (1 - q / qr))); // 1 km vid valskyltarna, framme på trappan
   if (x !== lastBug) bug.style.transform = `translate3d(${lastBug = x}px,0,0)`; if (kq + lang !== lastKm) { lastKm = kq + lang; km.textContent = UI[lang].km(kq); }
}
// vilken text man är vid, och scrolläget för en text: används när versionen byts mitt på vägen och när man tabbar till en gömd knapp
const alla = () => $$('.beat', article('start')), nuText = () => Math.max(0, lage === 'film' && film ? Math.round(film.g) : alla().findIndex(b => { const s = secs.find(s => s.beats.includes(b)); return s && scrollY < s.a + s.h - innerHeight * .5 && b.classList.contains('on'); }));
const textY = i => { if (lage === 'film') return film.y(i); const b = alla()[i], s = secs.find(s => s.beats.includes(b)); return s ? s.a + (s.h - innerHeight) * (i ? (s.beats.indexOf(b) + .5) / s.beats.length : 0) : 0; };
let moved = false; const flush = () => { if (moved) { moved = false; update(); } };
const hjul = new Hjul({ // mushjulet: ett hack för varje text på startsidan, långa steg på de andra sidorna
  ledig: () => !busy && !flat() && !root.classList.contains('menu') && (page !== 'start' || (secs.length > 0 && (lage !== 'film' || !!film))),
  texter: () => page === 'start' ? alla().map((b, i) => textY(i)) : null,
  framme: i => lage === 'film' ? film.framme(i) : !stage || stage.framme(),
  resa: (r, takt) => { if (lage === 'film' && film) film.resa(r, takt); else if (stage) stage.resa(r, r && page === 'start' ? alla().map((b, i) => textY(i)) : null); },
  flyttat: () => { moved = true; flush(); },
});
addEventListener('scroll', () => { clearTimeout(sy); if (!busy) sy = setTimeout(keepY, 180); if (!moved) { moved = true; requestAnimationFrame(flush); } }, { passive: true });
document.addEventListener('focusin', e => { const b = e.target.matches?.('a,button') && e.target.closest('.beat'); if (!b || b.classList.contains('on') || flat() || !(film || stage)) return; hjul.stopp(); scrollTo(0, textY(alla().indexOf(b))); });
// platsen på startsidan sparas när fönstret börjar ändra storlek, så att man är kvar vid samma text efteråt. Små höjdändringar är telefonens adressfält och räknas inte
let rz, plats = null, rw = innerWidth, rh = innerHeight;
addEventListener('resize', () => { if (plats === null && page === 'start' && !flat() && secs.length) plats = lage === 'film' ? (film ? film.g : 0) : nuText(); clearTimeout(rz); rz = setTimeout(() => { if (!liten()) closeMenu(); if (stage && stage.loaded && !flat()) { const c = $('#scen'); if (c.clientWidth !== stage.W || Math.abs(c.clientHeight - stage.H) > 2) { if (page !== 'start') shelves(); else stage.size(); } } if (lage === 'film' && film && !flat()) { if (page === 'start') film.matt(); else hylla.matt(); } measure();
  if (plats !== null && page === 'start' && !flat() && (innerWidth !== rw || Math.abs(innerHeight - rh) > 140)) scrollTo(0, lage === 'film' ? film.y(plats) : textY(plats));
  plats = null; rw = innerWidth; rh = innerHeight; update(); }, 120); });
new ResizeObserver(() => { measure(); if (stage && stage.loaded) stage.measure(); if (hylla && lage === 'film' && page !== 'start') hylla.matt(); }).observe($('main'));

/* ---------- meny, delning och klick */
const menu = $('#menyknapp'), bakom = v => { $('main').inert = $('footer').inert = v; }; // det som ligger bakom menyn går inte att nå med tangenterna
 function closeMenu() { if (!root.classList.contains('menu')) return; menu.setAttribute('aria-expanded', 'false'); root.classList.remove('menu'); bakom(false); }
menu.addEventListener('click', () => { const o = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', o); root.classList.toggle('menu', o); bakom(o); if (o) setTimeout(() => $('nav a').focus({ preventScroll: true }), 60); }); addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu')) { closeMenu(); menu.focus(); } });
const toast = s => { const e = $('#toast'); e.textContent = s; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => { e.className = ''; }, 2200); };
async function copy(s) { try { await navigator.clipboard.writeText(s); } catch (e) { const i = document.createElement('textarea'); i.value = s; i.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(i); i.select(); document.execCommand('copy'); i.remove(); } toast(UI[lang].copied); }
document.addEventListener('click', e => {
  const a = e.target.closest('a,button,label,input,summary'); if (!a) { if (flat()) return; if (lage === 'film') hylla.peta(e.clientX, e.clientY); else if (stage) stage.poke(e.clientX, e.clientY); return; } const d = a.dataset, vanligt = !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
  // språken är vanliga länkar för sökmotorerna, men byter språk på stället när man trycker
  if (d.lang) { if (vanligt || !PATHS) { e.preventDefault(); setLang(d.lang, true); closeMenu(); } return; }
  if (d.byt !== undefined) { byt(lage === 'film' ? '3d' : 'film', true); return; }
  if (d.skip !== undefined) { e.preventDefault(); const h = $('h1', article(page)); h.tabIndex = -1; h.focus(); return; }
  if (d.go) { e.preventDefault(); jump(d.go); return; }
  if (d.share) { const s = UI[lang].votemsg + ' ' + CONFIG.adress + stig('rosta', lang); if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: s }).catch(x => { if (x.name !== 'AbortError') copy(s); }); else copy(s); return; }
  if (d.p && PATHS && vanligt) { e.preventDefault(); visit(d.p); return; }
  if (!PATHS && vanligt && (a.getAttribute('href') || '')[0] === '#') { closeMenu(); keepY(); if (a.hash === location.hash && route().p === page) { e.preventDefault(); top(); } }
});
addEventListener('pointermove', e => { if (stage) Object.assign(stage.pointer, { x: e.clientX / innerWidth * 2 - 1, y: e.clientY / innerHeight * 2 - 1, t: stage.t, fine: e.pointerType === 'mouse' }); }, { passive: true });
if (PATHS) addEventListener('popstate', () => go()); else addEventListener('hashchange', () => go()); addEventListener('pagehide', () => { if (!busy) keepY(); });

/* ---------- start */
const still = () => { root.classList.add('flat'); root.classList.remove('live'); $$('.beat').forEach(b => { b.style.translate = ''; b.parentElement.style.opacity = ''; }); measure(); };
try { history.scrollRestoration = 'manual'; } catch (e) { /* gammal webbläsare */ }
if (PATHS) { rebase(document); $$('link[rel*=icon],link[rel=manifest]').forEach(l => { l.href = l.href; }); // adresserna ska hålla också när man har bytt sida
  let gammal = ''; try { gammal = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* trasig länk */ } const q = new URLSearchParams(location.search), w = tolka(location.pathname.slice(new URL(BASE).pathname.length)), l = UI[q.get('lang')] ? q.get('lang') : w.p === 'start' && w.l === 'sv' && !gammal && UI[load('lang')] ? load('lang') : w.l, p = PAGES.includes(gammal) || ALIAS[gammal] ? gammal : w.p;
  if (l !== w.l || p !== w.p) hist('replaceState', BASE + stig(p, l)); setLang(l); } else { const l = new URLSearchParams(location.search).get('lang') || load('lang'); setLang(UI[l] ? l : 'sv'); }
if (article('hang-med')) open('hang-med');

/* de två versionerna: 3D ritas av besökarens dator, filmen är samma springtur färdigritad */
function knapp() { const b = $('[data-byt]'); if (b) { b.hidden = VERSION === '3d' || flat() || !lage; if (b.hidden) return; b.textContent = lage ? UI[lang].byt[lage] : ''; } }
function satLage(m) { lage = m; root.classList.toggle('film', m === 'film'); knapp(); }
function filmen() {
  if (VERSION === '3d') return;
  if (!film) { const fil = n => FILMER[n] && BASE + FILMER[n]; film = new Film($('#film'), { fil, ton: t => { filmTon = t; update(); }, vid: g => vid(Math.min(1, Math.max(0, g / (film.beats.length - 1)))), fore: nu => hjul.ram(nu) }); hylla = new Hylla($('#jakke'), n => BASE + (n.startsWith('h-') ? HYLLOR : FIGUR)[n]); film.satSprak(lang); if (window.stilla) window.film = film; }
}
async function tredje() {
  let shown = false; const tm = setTimeout(() => { shown = true; }, 500), sag = s => { const L = $('#laddar'); if (L && L.textContent !== s) L.textContent = s; }, visa = p => { if (shown) sag(UI[lang].load(Math.round(p * 100))); };
  try {
    const { Stage } = await import('./stage.js'), st = new Stage($('#scen')); st.texts = UI[lang]; await st.load(p => visa(p * .7)); if (page === 'start') await st.forbered(UI[lang], p => visa(.7 + p * .3)); return st;
  } finally { clearTimeout(tm); sag(''); }
}
async function visa3d(st, nu) { // den som själv har valt 3D får behålla den, även om det hackar
  stage = st; window.scen = st; mount(false); if (nu) st.step(1 / 60); else await st.redo(); root.classList.add('live'); update(); st.fore = nu => { hjul.ram(nu); flush(); }; if (VERSION !== '3d') st.segt = () => { if (lage === '3d' && !valt()) byt('film'); }; if (!window.stilla) st.start(); window.klar = true; if (VERSION === '3d') save('grafik', '1');
  if (!st.varm) (window.requestIdleCallback || (f => setTimeout(f, 1200)))(() => st.forbered(UI[lang])); // står man på en undersida förbereds startsidan i bakgrunden
}
let byter = false;
async function byt(m, val) { if (VERSION === '3d') return; // byter version där man är; val: besökaren tryckte på knappen, annars hackade 3D:n
  if (byter || m === lage) return; byter = true; hjul.stopp(); const i = page === 'start' ? nuText() : -1, y = scrollY, ny = () => { collect(); mount(false); if (i >= 0) { scrollTo(0, textY(i)); if (m === 'film') film.start(alla()); } else scrollTo(0, y); update(); };
  try {
    if (m === 'film') { filmen(); const g = stage; stage = null; if (g) g.stop(); satLage('film'); ny(); const stad = () => { if (g) slackt(g); }; if (i >= 0) { film.el.addEventListener('klipp', stad, { once: true }); setTimeout(stad, 4000); } else stad(); } else {
      const L = $('#toast'), t = setInterval(() => { L.textContent = $('#laddar').textContent || UI[lang].load(0); L.className = 'on'; }, 150); let st; try { st = await tredje(); } finally { clearInterval(t); L.className = ''; }
      film.stopp(); hylla.stopp(); $$('.beat').forEach(b => { b.style.cssText = ''; b.gl = null; }); root.classList.remove('live'); satLage('3d'); stage = st; collect(); if (i >= 0) scrollTo(0, textY(i)); await visa3d(st, true);
    }
    minns(m, val);
  } catch (e) { console.error(e); if (m === '3d') { satLage('film'); minns('film', false); } } byter = false;
}
function slackt(g) { if (g.slackt) return; g.slackt = true; try { g.r.dispose(); g.r.forceContextLoss(); } catch (e) { /* redan borta */ } const c = $('#scen'), n = c.cloneNode(false); n.removeAttribute('style'); n.className = ''; c.replaceWith(n); } // lämnar tillbaka grafikminnet
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ritad'))); // först nu syns texterna längre ner, så att inget hoppar när sidan öppnas
satLage(flat() ? '' : VERSION === '3d' ? '3d' : valj()); if (lage === 'film') filmen(); go(true); window.appKlar = true; setInterval(count, 6e4); document.fonts && document.fonts.ready.then(() => { if (lage === 'film' && page === 'start') film.matt(); measure(); update(); });
if (flat()) still(); else if (lage === 'film') window.klar = true; else tredje().then(visa3d).catch(e => { console.error(e); if (stage) stage.stop(); stage = null; if (VERSION === '3d') { lage = ''; still(); window.klar = true; return; } filmen(); satLage('film'); minns('film', false); collect(); mount(); update(); window.klar = true; });
