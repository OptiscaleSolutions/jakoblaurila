// Sidans motor: språk, sidor, nedräkning och kopplingen till filmen (startsidan) och Jakke på hyllorna (undersidorna).
import { TX, UI } from './texts.js';
import { CONFIG } from './config.js';
import { initForm, formLang, setClip } from './form.js';
import { PAGES, ALIAS, stig, tolka } from './vagar.js';
import { Film } from './film.js';
import { Hylla } from './hylla.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, flat = () => root.classList.contains('flat');
const BASE = new URL('../', import.meta.url).href, HERE = location.href, PATHS = root.dataset.vag === '1'; // PATHS: egna adresser (domänen), annars #-länkar
const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* privat läge */ } }, load = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
let lang = 'sv', page = null, film = null, hylla = null, secs = [], busy = false;
const article = p => $(`article[data-page="${p}"]`);

/* ---------- språk: all text kommer från texts.js, sidan har den svenska inbakad från början */
const tx = k => TX[lang][k] ?? TX.sv[k], put = (e, s) => { if (e.textKey !== s) { if (e.innerHTML !== s) e.innerHTML = s; e.textKey = s; } };
function texts(r) {
  $$('[data-t]', r).forEach(e => put(e, tx(e.dataset.t).replace('{epost}', CONFIG.epost)));
  $$('[data-ta]', r).forEach(e => { const k = e.dataset.ta, v = k === 'menu' ? UI[lang].menu : tx(k); if (e.tagName === 'IMG') e.alt = v; else e.setAttribute('aria-label', v); });
  $$('[data-vaalit]', r).forEach(a => { a.href = UI[lang].vaalit; }); if (CONFIG.kandidatnummer) $$('[data-num]', r).forEach(e => { e.textContent = UI[lang].num(CONFIG.kandidatnummer); });
  $$('[data-mail]', r).forEach(a => { a.href = 'mailto:' + CONFIG.epost; }); $$('[data-mailtext]', r).forEach(a => { a.textContent = CONFIG.epost; });
  if (PATHS) $$('[data-p]', r).forEach(a => { a.href = BASE + stig(a.dataset.p, lang); });
}
function setLang(l, keep) {
  lang = l; root.lang = l; if (keep) save('lang', l); $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l)); texts(document); formLang(l); count(); head();
  if (film) film.satSprak(l); if (keep && PATHS) hist('replaceState', BASE + stig(route().raw, l)); measure();
}
function head() { // titel, beskrivning och adress följer med när man byter sida eller språk
  const p = page || 'start', n = UI[lang].title[p], set = (s, a, v) => { const e = $(s); if (e) e.setAttribute(a, v); }; document.title = p === 'start' ? n : `${n} – Jakob Laurila`; set('meta[name=description]', 'content', UI[lang].desc[p]);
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
function visit(p) { closeMenu(); if (p === page) { top(); return; } keepY(); hist('pushState', BASE + stig(p, lang)); go(); }
const top = () => scrollTo({ top: 0, behavior: flat() ? 'auto' : 'smooth' }), frames = n => new Promise(f => { const k = () => n-- > 0 ? requestAnimationFrame(k) : f(); k(); setTimeout(f, 400); });

function open(p) { // undersidorna ligger som mallar på domänen och tas fram först när de behövs
  let A = article(p); const t = !A && $(`template[data-page="${p}"]`); if (t) { A = t.content.firstElementChild; rebase(A); t.replaceWith(A); texts(A); }
  if (p === 'hang-med' && !open.form) { open.form = true; initForm({ url: (p2, l) => CONFIG.adress + stig(p2, l), changed() { requestAnimationFrame(() => { measure(); if (hylla) hylla.matt(); }); }, sent() { if (hylla && !flat()) hylla.fira(); }, copy }); formLang(lang); } if (t) count(); return A;
}
function rebase(r) { $$('img', r).forEach(i => { for (const a of ['srcset', 'src']) { const v = i.getAttribute(a); if (v) i.setAttribute(a, v.split(',').map(s => { const [u, w] = s.trim().split(/\s+/); return new URL(u, HERE).href + (w ? ' ' + w : ''); }).join(',')); } }); }

async function go(first) {
  const r = route(), y = history.state && history.state.y; clearTimeout(sy); if (r.p === 'hang-med') open(r.p); if (r.klipp) setClip(true);
  if (PATHS) { const l = tolka(location.pathname.slice(new URL(BASE).pathname.length)).l; if (l !== lang) setLang(l); }
  if (r.p === page) { if (r.to && !y) jump(r.to); else if (!first) scrollTo({ top: y || 0, behavior: flat() || y ? 'auto' : 'smooth' }); return; }
  if (busy) return; const w = $('#wipe'); closeMenu(); if (!first && !flat()) { busy = true; w.className = 'in'; await new Promise(f => setTimeout(f, 330)); }
  const A = open(r.p); page = r.p; $$('article[data-page]').forEach(e => { e.hidden = e !== A; }); $$('nav a').forEach(e => { if ((e.dataset.p || e.hash.slice(1)) === page) e.setAttribute('aria-current', 'page'); else e.removeAttribute('aria-current'); });
  root.dataset.page = page; head(); if (flat()) stills(A); scrollTo(0, y || 0); collect(); mount(); if (r.to && !y) jump(r.to, true); update();
  if (first) return; const h1 = $('h1', A); h1.tabIndex = -1; h1.focus({ preventScroll: true }); if (!busy) return;
  await frames(2); w.className = 'out'; setTimeout(() => { w.className = ''; busy = false; if (route().p !== page) go(); }, 440); // svepet lyfts först när den nya sidan är ritad
}
function jump(id, now) { const e = $('#p-' + id); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY, behavior: now || flat() ? 'auto' : 'smooth' }); }
const liten = () => innerWidth < 900;
function mount() { if (!film || flat()) return; if (page === 'start') { hylla.stopp(); film.start($$('.beat', article(page))); } else { film.stopp(); hylla.start(article(page)); } root.classList.add('live'); }

/* ---------- avsnitten på startsidan */
const road = $('#vag'), km = $('#km'), bug = $('.bug'); let roadW = 0, lastKm = null, lastBug = null, lastTone = null, filmTon = 'dark', fot = 1e9, lastLyft = 0;
function collect() { secs = $$(page === 'start' ? '.s' : '.sec', article(page)).map(e => ({ e })); measure(); }
function measure() { secs.forEach(s => { s.a = s.e.getBoundingClientRect().top + scrollY; }); fot = $('footer').getBoundingClientRect().top + scrollY; roadW = road.clientWidth; }
function update() {
  const y = scrollY, pa = page === 'start' && !flat(); let tone = 'dark'; if (pa) tone = y + 34 >= fot ? 'dark' : filmTon; else for (const s of secs) if (y + 34 >= s.a) tone = s.e.dataset.tone; if (tone !== lastTone) root.dataset.tone = lastTone = tone; root.classList.toggle('moved', y > 60);
  const lyft = pa ? Math.max(0, Math.round(y + innerHeight - fot)) : 0; if (lyft !== lastLyft) { lastLyft = lyft; root.style.setProperty('--lyft', -lyft + 'px'); } // sidfoten skjuter upp den sista texten och filmen, i stället för att täcka knapparna
}
function vid(g) { // hur långt på vägen: kilometerskylten och nyckelpigan
  const q = Math.min(1, Math.max(0, g / (film.beats.length - 1))), x = Math.round((roadW - 184) * q * 2) / 2, kq = Math.round(470 * (1 - q)); if (x !== lastBug) bug.style.transform = `translate3d(${lastBug = x}px,0,0)`; if (kq + lang !== lastKm) { lastKm = kq + lang; km.textContent = UI[lang].km(kq); }
}
let moved = false; const flush = () => { if (moved) { moved = false; update(); } };
addEventListener('scroll', () => { clearTimeout(sy); if (!busy) sy = setTimeout(keepY, 180); if (!moved) { moved = true; requestAnimationFrame(flush); } }, { passive: true });
document.addEventListener('focusin', e => { const b = e.target.matches?.('a,button') && e.target.closest('.beat'); if (!b || b.classList.contains('on') || flat() || !film) return; const i = film.beats.indexOf(b); if (i >= 0) scrollTo(0, i * film.S); });
const mattOm = () => { measure(); if (film && !flat()) { if (page === 'start') film.matt(); else hylla.matt(); } update(); };
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (!liten()) closeMenu(); mattOm(); }, 120); });
new ResizeObserver(() => { measure(); if (hylla && page !== 'start') hylla.matt(); }).observe($('main'));

/* ---------- meny, delning och klick */
const menu = $('#menyknapp'); function closeMenu() { if (!root.classList.contains('menu')) return; menu.setAttribute('aria-expanded', 'false'); root.classList.remove('menu'); }
menu.addEventListener('click', () => { const o = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', o); root.classList.toggle('menu', o); }); addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu')) { closeMenu(); menu.focus(); } });
const toast = s => { const e = $('#toast'); e.textContent = s; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => { e.className = ''; }, 2200); };
async function copy(s) { try { await navigator.clipboard.writeText(s); } catch (e) { const i = document.createElement('textarea'); i.value = s; i.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(i); i.select(); document.execCommand('copy'); i.remove(); } toast(UI[lang].copied); }
document.addEventListener('click', e => {
  const a = e.target.closest('a,button,label,input,summary'); if (!a) { if (hylla && !flat()) hylla.peta(e.clientX, e.clientY); return; } const d = a.dataset, vanligt = !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);
  if (d.lang) setLang(d.lang, true);
  if (d.skip !== undefined) { e.preventDefault(); const h = $('h1', article(page)); h.tabIndex = -1; h.focus(); return; }
  if (d.go) { e.preventDefault(); jump(d.go); return; }
  if (d.share) { const s = UI[lang].votemsg + ' ' + CONFIG.adress + stig('rosta', lang); if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: s }).catch(x => { if (x.name !== 'AbortError') copy(s); }); else copy(s); return; }
  if (d.p && PATHS && vanligt) { e.preventDefault(); visit(d.p); return; }
  if (!PATHS && vanligt && (a.getAttribute('href') || '')[0] === '#') { closeMenu(); keepY(); if (a.hash === location.hash && route().p === page) { e.preventDefault(); top(); } }
});
if (PATHS) addEventListener('popstate', () => go()); else addEventListener('hashchange', () => go()); addEventListener('pagehide', () => { if (!busy) keepY(); });

/* ---------- start */
const stills = A => { $$('.s', A).forEach(s => { if (!s.querySelector('.still')) { const i = new Image(); i.className = 'still'; i.width = 1200; i.height = 900; i.alt = ''; i.loading = 'lazy'; i.src = `${BASE}img/scen-${s.dataset.scene}.webp`; s.querySelector('.pin').prepend(i); } }); };
const still = () => { root.classList.add('flat'); root.classList.remove('live'); stills(document); measure(); };
try { history.scrollRestoration = 'manual'; } catch (e) { /* gammal webbläsare */ }
if (PATHS) { rebase(document); $$('link[rel*=icon],link[rel=manifest]').forEach(l => { l.href = l.href; }); // adresserna ska hålla också när man har bytt sida
  let gammal = ''; try { gammal = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* trasig länk */ } const q = new URLSearchParams(location.search), w = tolka(location.pathname.slice(new URL(BASE).pathname.length)), l = UI[q.get('lang')] ? q.get('lang') : w.p === 'start' && w.l === 'sv' && !gammal && UI[load('lang')] ? load('lang') : w.l, p = PAGES.includes(gammal) || ALIAS[gammal] ? gammal : w.p;
  if (l !== w.l || p !== w.p) hist('replaceState', BASE + stig(p, l)); setLang(l); } else { const l = new URLSearchParams(location.search).get('lang') || load('lang'); setLang(UI[l] ? l : 'sv'); }
if (article('hang-med')) open('hang-med');
if (flat()) still(); else { const fil = n => BASE + FILMER[n]; film = new Film($('#film'), { fil, ton: t => { filmTon = t; update(); }, vid }); hylla = new Hylla($('#jakke'), n => BASE + (n.startsWith('h-') ? HYLLOR : FIGUR)[n]); film.satSprak(lang); if (window.stilla) window.film = film; }
go(true); window.appKlar = window.klar = true; setInterval(count, 6e4); document.fonts && document.fonts.ready.then(() => mattOm());
