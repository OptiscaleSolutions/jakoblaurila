// Startsidans film. Allt är färdigritat: besökarens dator spelar bara upp korta filmer och räknar ingen 3D.
// Ett klipp per text: [färden dit 0–T, styrs av scrollen fram och tillbaka] [landningen T–A] [slingan A–N, går av sig själv när man är framme].
import { KLIPP } from './klipp.js';

const HALL = .2, FPS = 30, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mjuk = (a, b, x) => { const u = clamp((x - a) / Math.max(1e-6, b - a), 0, 1); return u * u * (3 - 2 * u); };
const BRED = 1.92, SMAL = 780 / 1474; // filmernas mått, liggande och stående

export class Film {
  // el: behållaren; fil(namn): adress till en film eller bild; beats: textrutorna; ton(t): mörk eller ljus text i sidhuvudet; vid(g): hur långt man har kommit
  constructor(el, { fil, ton, vid }) {
    Object.assign(this, { el, fil, ton, vid, lager: new Map(), blobbar: new Map(), g: 0, nu: null, z: 1, pa: false, beats: [], sprak: 'sv', forst: true, lugn: false });
    const c = navigator.connection; this.snal = !!(c && (c.saveData || /2g/.test(c.effectiveType || '')));
    addEventListener('scroll', () => this.scroll(), { passive: true });
    addEventListener('touchstart', () => { this.finger = true; }, { passive: true }); for (const h of ['touchend', 'touchcancel']) addEventListener(h, e => { this.finger = e.touches.length > 0; this.vila(); }, { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.paus(); else this.kor(); });
  }

  /* ---------- av och på */
  start(beats) { this.beats = beats; this.pa = true; this.el.hidden = false; this.txt = beats.map(b => { b.style.cssText = ''; b.classList.remove('on'); return ''; }); this.matt(); const u = this.u(); this.g = u; this.y0 = scrollY; this.fart = 0; if (Math.round(u)) this.forst = false; this.kor(); }
  stopp() { this.pa = false; this.paus(); this.el.hidden = true; clearTimeout(this.vt); }
  paus() { cancelAnimationFrame(this.raf); this.raf = 0; for (const l of this.lager.values()) { if (l.spelar) { l.x = l.v.currentTime; l.spelar = false; } l.v.pause(); } }
  satSprak(l) { if (l === this.sprak) return; this.sprak = l; for (const [k, a] of this.lager) if (this.namn(k) !== a.namn) this.slapp(k); if (this.pa) this.kor(); }
  matt() { // vilken film som passar skärmen och var den ska ligga
    const W = this.W = this.el.clientWidth || innerWidth, H = this.H = this.el.clientHeight || innerHeight, a = W / H, form = a < .64 ? 'P' : 'L', lage = a < .64 ? 'smal' : a < 1.02 ? 'topp' : a < 1.72 ? 'mitt' : 'full';
    if (lage !== this.lage) { this.lage = lage; this.el.dataset.lage = lage; } if (form !== this.form) { this.form = form; for (const k of [...this.lager.keys()]) this.slapp(k); } for (const [k, l] of this.lager) this.plats(k, l);
    const s = this.beats[0] && this.beats[0].closest('.s'); this.S = s ? Math.max(1, s.offsetHeight) : 1; if (this.pa) this.kor();
  }
  plats(k, l) {
    const { W, H, lage } = this, hoger = KLIPP[k].sida === 'right'; let w, h, x, y;
    if (lage === 'smal') { w = Math.max(W, H * SMAL) * 1.04; h = w / SMAL; x = (W - w) / 2; y = -(.04 * h + Math.max(0, h * .96 - H) * .3); } else if (lage === 'topp') { h = H * .54; w = h * BRED; x = clamp(W / 2 - (hoger ? .285 : .715) * w, W - w, 0); y = 0; } else if (lage === 'mitt') { w = W * 1.08; h = w / BRED; x = hoger ? -W * .06 : W - w; y = H - h; } else { w = Math.max(W, H * BRED); h = w / BRED; x = (W - w) / 2; y = -(h - H) * .5; }
    l.ram.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;
  }

  /* ---------- scroll → plats på vägen (0 = första texten, 1 = andra …) */
  u() { return clamp(scrollY / this.S, 0, KLIPP.length - 1); }
  scroll() { if (!this.pa) return; const d = scrollY - this.y0; if (d) this.dir = d > 0 ? 1 : -1; this.y0 = scrollY; this.kor(); this.vila(); }
  vila() { // stannar man mitt emellan två texter springer han klart åt samma håll
    clearTimeout(this.vt); this.vt = setTimeout(() => { if (!this.pa || this.finger || document.hidden) return; const u = scrollY / this.S; if (u > KLIPP.length - 1 || Math.abs(u - Math.round(u)) <= HALL) return; scrollTo({ top: Math.round((this.dir < 0 ? Math.floor(u) + HALL * .5 : Math.ceil(u) - HALL * .5) * this.S), behavior: 'smooth' }); }, 480);
  }
  zon(g) { const k = Math.round(g), e = g - k; if (Math.abs(e) <= HALL + 1e-6) return { k, hall: true, t: 0 }; const m = 1 - 2 * HALL, n = e > 0 ? k + 1 : k, v = e > 0 ? (e - HALL) / m : 1 - (-e - HALL) / m; return { k: n, hall: false, t: clamp(v, 0, 1) * KLIPP[n].T }; }

  /* ---------- varje bildruta, bara så länge något ändras */
  kor() { if (!this.raf && this.pa && !document.hidden) { this.sist = performance.now(); this.raf = requestAnimationFrame(t => this.steg(t)); } }
  steg(nu) {
    this.raf = 0; const dt = clamp((nu - this.sist) / 1000, .001, .05); this.sist = nu; const u = this.u(), fart = Math.abs(u - (this.u0 ?? u)) / dt; this.u0 = u; this.fart += (fart - this.fart) * .35;
    let d = u - this.g; if (Math.abs(d) > 1.3) { if (this.fart < 5) { this.g = d > 0 ? Math.ceil(u - HALL - 1e-6) - 1 + HALL + .002 : u; this.forst = false; } } else this.g += d * (1 - Math.exp(-dt * 10)); d = u - this.g; if (Math.abs(d) < .0004) this.g = u;
    const q = this.zon(this.g), K = KLIPP[q.k], l = this.hamta(q.k), klar = this.driv(l, K, q, dt); this.visa(l, K, q, klar, nu); this.text(q.k, l.x); this.vid(this.g);
    if (this.g !== u || !q.hall || this.nu !== l || l.x < K.A || !l.film) this.raf = requestAnimationFrame(t => this.steg(t)); // framme: filmen går själv, inget mer att göra
  }
  driv(l, K, q, dt) { // för klippet till rätt ställe; svarar om en bild från rätt ställe är framme
    const v = l.v; if (l.x === null) l.x = q.hall ? (q.k === 0 && this.forst ? 0 : K.A) : q.t;
    if (q.hall) {
      if (q.k === 0) this.forst = false;
      if (!l.redo) { l.x = Math.min(K.A, l.x + dt); return false; }
      if (l.spelar) { if (!v.seeking) l.x = v.currentTime; return true; }
      if (this.lugn) { l.x = K.A; if (!v.seeking && Math.abs(v.currentTime - l.x) > .05) v.currentTime = l.x; return !v.seeking; }
      if (v.seeking) return false; if (Math.abs(v.currentTime - l.x) > .05) { v.currentTime = l.x; return false; }
      l.spelar = true; const p = v.play(); if (p) p.catch(e => { l.spelar = false; if (e.name === 'NotAllowedError') this.lugn = true; }); return true;
    }
    if (l.spelar) { v.pause(); l.spelar = false; l.x = Math.min(v.currentTime, K.A); }
    l.x += clamp(q.t - l.x, -7 * dt, 9 * dt); if (!l.redo) return false; const mal = (Math.round(l.x * FPS) + .5) / FPS; if (!v.seeking && Math.abs(v.currentTime - mal) > .6 / FPS) { v.currentTime = mal; return Math.abs(v.currentTime - mal) < .2; } return !v.seeking || l === this.nu;
  }
  visa(l, K, q, klar, nu) {
    if (klar && !l.film) { l.film = true; if (l === this.nu) { if (q.hall && !l.spelar) return; l.el.classList.add('film'); } }
    if (l === this.nu) { if (l.film && klar) l.el.classList.add('film'); return; }
    if (!l.vantat) l.vantat = nu; if (!klar) { if (nu - l.vantat < 220 || !l.bildklar || (!q.hall && q.t < K.T * .55)) return; }
    const gammal = this.nu; this.nu = l; l.vantat = 0; l.el.classList.toggle('film', klar); l.el.style.zIndex = ++this.z; l.el.classList.add('pa');
    if (gammal) setTimeout(() => { if (this.nu !== gammal) { gammal.el.classList.remove('pa'); if (gammal.spelar) { gammal.spelar = false; gammal.v.pause(); } gammal.x = null; } }, 200);
    for (const k of [...this.lager.keys()]) if (Math.abs(k - q.k) > 1 && this.lager.get(k) !== gammal && this.lager.get(k) !== l) this.slapp(k);
    this.el.dispatchEvent(new CustomEvent('klipp', { detail: q.k })); clearTimeout(this.ft); this.ft = setTimeout(() => this.forhand(q.k), 60);
  }
  text(k, x) { // texterna fälls in och ut av samma rörelse som filmen
    const K = KLIPP[k], M = K[this.form], ut = k ? mjuk(M.ut[0], M.ut[1], x) : 1, inn = k ? mjuk(M.in[0], M.in[1], x) : 1;
    this.beats.forEach((b, i) => { const o = i === k ? inn : i === k - 1 ? 1 - ut : 0, s = o >= 1 ? 'opacity:1;transform:none' : o <= 0 ? '' : `opacity:${o.toFixed(3)};transform:perspective(1100px) ${i === k ? `rotateX(${(-58 * (1 - o)).toFixed(1)}deg) translateY(${(40 * (1 - o)).toFixed(1)}px)` : `rotateX(${(52 * (1 - o)).toFixed(1)}deg) translateY(${(-40 * (1 - o)).toFixed(1)}px);transform-origin:50% 100%`}`; if (this.txt[i] !== s) { b.style.cssText = this.txt[i] = s; b.classList.toggle('on', o > .55); } });
    const byt = k && x < M.ton ? k - 1 : k; if (byt !== this.tonK) { this.tonK = byt; const B = KLIPP[byt]; this.ton(B.ton); this.el.style.setProperty('--over', B.f[0]); }
    const mark = k && x < M.ut[1] ? k - 1 : k; if (mark !== this.markK) { this.markK = mark; this.el.style.setProperty('--under', KLIPP[mark].f[1]); }
  }

  /* ---------- hämta: det klipp man ser först, sedan grannarna */
  namn(k) { const K = KLIPP[k], s = this.sprak, l = K.sprak && K.sprak[s]; return `${this.form}-${String(k).padStart(2, '0')}${l ? '-' + l : ''}`; }
  hamta(k) {
    let l = this.lager.get(k); if (l) return l; const el = document.createElement('div'), ram = document.createElement('div'), b = new Image(), v = document.createElement('video'), namn = this.namn(k); el.className = 'lager'; ram.className = 'ram'; b.alt = ''; b.decoding = 'async'; Object.assign(v, { muted: true, defaultMuted: true, playsInline: true, preload: 'auto', disableRemotePlayback: true }); v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.tabIndex = -1;
    l = { el, ram, v, b, namn, x: null, spelar: false, redo: false, film: false, bildklar: false }; this.lager.set(k, l); this.plats(k, l); ram.append(b, v); el.append(ram); this.el.append(el);
    b.onload = () => { l.bildklar = true; this.kor(); }; b.src = this.fil(namn + (k === 0 && this.forst ? '-f' : '') + '.webp'); if (b.complete && b.naturalWidth) l.bildklar = true;
    v.addEventListener('ended', () => { if (l.spelar) { v.currentTime = KLIPP[k].A + .01; const p = v.play(); if (p) p.catch(() => { l.spelar = false; }); } });
    v.addEventListener('seeked', () => this.kor()); v.addEventListener('loadeddata', () => { l.redo = true; this.kor(); });
    v.addEventListener('error', () => { if (v.src.startsWith('blob:') && !l.rak) { l.rak = true; v.src = this.fil(namn + '.mp4'); } else { l.redo = false; l.film = false; el.classList.remove('film'); } });
    if (!this.snal) this.ladda(namn).then(u => { if (this.lager.get(k) !== l) return; v.src = u; v.load(); setTimeout(() => { if (!l.redo && this.lager.get(k) === l && v.readyState < 2) { const p = v.play(); if (p) p.then(() => { if (!l.spelar) v.pause(); }).catch(() => {}); } }, 700); }).catch(() => {});
    return l;
  }
  ladda(namn) { let p = this.blobbar.get(namn); if (!p) { p = fetch(this.fil(namn + '.mp4')).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b => URL.createObjectURL(new Blob([b], { type: 'video/mp4' }))); p.catch(() => this.blobbar.delete(namn)); this.blobbar.set(namn, p); } return p; }
  async forhand(k) { const n = KLIPP.length, s = this.sprak, ok = () => this.pa && s === this.sprak && this.nu === this.lager.get(k); for (const j of [k + 1, k - 1]) { if (!ok()) return; if (j < 0 || j >= n) continue; const l = this.hamta(j); if (!this.snal) try { await this.ladda(l.namn); } catch (e) { return; } } if (ok() && k + 2 < n && !this.snal) this.ladda(this.namn(k + 2)).catch(() => {}); }
  slapp(k) { const l = this.lager.get(k); if (!l) return; this.lager.delete(k); if (this.nu === l) this.nu = null; l.v.pause(); l.v.removeAttribute('src'); l.v.load(); l.el.remove(); }
}
