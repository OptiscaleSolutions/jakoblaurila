// Startsidans film. Allt är färdigritat: besökarens dator spelar bara upp korta filmer och räknar ingen 3D.
// Ett klipp per text: [färden dit 0–T, styrs av scrollen fram och tillbaka] [landningen T–A] [slingan A–N, går av sig själv när man är framme].
import { KLIPP } from './klipp.js';

const HALL = .2, FART = .30, STANNA = .45, KANT = .04, UPP = 2.6, // skärmhöjder scroll per filmsekund, och hur länge man står kvar vid varje text
  FPS = 30, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mjuk = (a, b, x) => { const u = clamp((x - a) / Math.max(1e-6, b - a), 0, 1); return u * u * (3 - 2 * u); };
const BRED = 1.92, SMAL = 780 / 1474; // filmernas mått, liggande och stående

export class Film {
  // el: behållaren; fil(namn): adress till en film eller bild; beats: textrutorna; ton(t): mörk eller ljus text i sidhuvudet; vid(g): hur långt man har kommit
  // fore(nu): körs först i varje bildruta, så att mushjulet flyttar sidan innan filmen läser av den
  constructor(el, { fil, ton, vid, fore }) {
    const kam = document.createElement('div'); kam.className = 'kam'; el.append(kam); Object.assign(this, { fore, hjul: 0, mix: 0, tak2: UPP, el, kam, fil, ton, vid, lager: new Map(), blobbar: new Map(), g: 0, nu: null, z: 1, pa: false, beats: [], sprak: 'sv', forst: true, lugn: false });
    const c = navigator.connection; this.snal = !!(c && c.saveData); const px = innerWidth * (devicePixelRatio || 1); this.tak = px < 700 ? 0 : px <= 1440 ? 1 : 2; this.niva = c && ((c.effectiveType && c.effectiveType !== '4g') || c.downlink < 4) ? 0 : this.tak; this.sok = [];
    // spardata: bara bilder. Annars tre storlekar: 0 små filmer (långsamt nät, liten skärm), 1 mellan (vanlig bärbar dator), 2 stora. Är datorn trög går den ner ett steg
    addEventListener('scroll', () => this.scroll(), { passive: true }); for (const h of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(h, () => { this.auto = null; }, { passive: true });
    addEventListener('touchstart', () => { this.finger = true; }, { passive: true }); for (const h of ['touchend', 'touchcancel']) addEventListener(h, e => { this.finger = e.touches.length > 0; this.vila(); }, { passive: true });
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.paus(); else this.kor(); });
    this.vaken = performance.now(); setInterval(() => { if (this.pa && !this.sover && performance.now() - this.vaken > 45e3) { this.paus(); this.sover = true; } }, 5e3); // ingen rör sidan: filmen pausar, så att datorn får vila
    for (const h of ['scroll', 'pointermove', 'touchstart', 'keydown']) addEventListener(h, () => { this.vaken = performance.now(); if (this.sover) { this.sover = false; this.kor(); } }, { passive: true });
  }

  /* ---------- av och på */
  start(beats) { this.beats = beats; this.pa = true; this.el.hidden = false; this.txt = beats.map(b => { b.style.cssText = ''; b.classList.remove('on'); return ''; }); this.nu = null; this.matt(); const u = this.u(); this.g = u; this.y0 = scrollY; this.fart = 0; if (Math.round(u)) this.forst = false; this.kor(); }
  stopp() { this.pa = false; this.auto = null; this.paus(); this.el.hidden = true; this.el.classList.remove('pa'); for (const l of this.lager.values()) l.el.classList.remove('pa'); this.nu = null; clearTimeout(this.vt); }
  paus() { cancelAnimationFrame(this.raf); this.raf = 0; for (const l of this.lager.values()) { if (l.spelar) { l.x = l.v.currentTime; l.spelar = false; } l.v.pause(); } }
  satSprak(l) { if (l === this.sprak) return; this.sprak = l; for (const [k, a] of this.lager) if (this.namn(k) !== a.namn) this.slapp(k); if (this.pa) this.kor(); }
  matt() { // vilken film som passar skärmen och var den ska ligga
    const W = this.W = this.el.clientWidth || innerWidth, H = this.H = this.el.clientHeight || innerHeight, a = W / H, form = a < .64 ? 'P' : 'L', lage = a < .64 ? 'smal' : a < 1.02 ? 'topp' : a < 1.72 ? 'mitt' : 'full';
    if (lage !== this.lage) { this.lage = lage; this.el.dataset.lage = lage; } if (form !== this.form) { this.form = form; for (const k of [...this.lager.keys()]) this.slapp(k); } for (const [k, l] of this.lager) this.plats(k, l);
    this.vag(); if (this.pa) this.kor();
  }
  vag() { // hur långt man scrollar: a[k]–b[k] är platsen där man står vid text k, däremellan springer han
    const p = this.beats[0] && this.beats[0].closest('.pin'), vh = this.vh = Math.max(1, p ? p.offsetHeight : innerHeight), n = KLIPP.length, a = this.a = [0], b = this.b = [.3]; for (let k = 1; k < n; k++) { a[k] = b[k - 1] + Math.max(.5, KLIPP[k].T * FART); b[k] = a[k] + (k === n - 1 ? .35 : STANNA); }
    let k = 0; for (const s of new Set(this.beats.map(x => x.closest('.s')))) { const m = this.beats.filter(x => s.contains(x)).length, slut = k + m < n ? a[k + m] : b[n - 1] + 1; s.style.setProperty('--h', (slut - a[k]).toFixed(4)); k += m; }
  }
  y(u) { const k = Math.round(u), e = u - k, { a, b } = this; let v; if (Math.abs(e) <= HALL + 1e-6) v = k ? a[k] + (e + HALL) / (2 * HALL) * (b[k] - a[k]) : Math.max(0, e) / HALL * b[0]; else { const n = e > 0 ? k + 1 : k, q = e > 0 ? (e - HALL) / (1 - 2 * HALL) : 1 - (-e - HALL) / (1 - 2 * HALL); v = b[n - 1] + q * (a[n] - b[n - 1]); } return v * this.vh; }
  plats(k, l) {
    const { W, H, lage } = this, hoger = KLIPP[k].sida === 'right'; let w, h, x, y;
    if (lage === 'smal') { w = Math.max(W, H * SMAL) * 1.04; h = w / SMAL; x = (W - w) / 2; y = -(.04 * h + Math.max(0, h * .96 - H) * .3); } else if (lage === 'topp') { h = H * .54; w = h * BRED; x = clamp(W / 2 - (hoger ? .285 : .715) * w, W - w, 0); y = 0; } else if (lage === 'mitt') { w = W * 1.08; h = w / BRED; x = hoger ? -W * .06 : W - w; y = H - h; } else { w = Math.max(W, H * BRED); h = w / BRED; x = (W - w) / 2; y = -(h - H) * .5; }
    l.ram.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;
  }

  /* ---------- scroll → plats på vägen (0 = första texten, 1 = andra …) */
  u() { const v = Math.max(0, scrollY) / this.vh, { a, b } = this, n = a.length; for (let k = 0; k < n; k++) { if (v <= b[k]) return v >= a[k] ? (k ? k - HALL + (v - a[k]) / (b[k] - a[k]) * 2 * HALL : v / b[0] * HALL) : k - 1 + HALL + (v - b[k - 1]) / (a[k] - b[k - 1]) * (1 - 2 * HALL); } return n - 1 + HALL; }
  scroll() { if (!this.pa || this.auto) { if (this.pa) this.kor(); return; } const d = scrollY - this.y0; if (d) this.dir = d > 0 ? 1 : -1; this.y0 = scrollY; this.kor(); this.vila(); }
  vila() { // stannar man mitt emellan två texter springer han klart åt samma håll
    clearTimeout(this.vt); this.vt = setTimeout(() => { if (!this.pa || this.finger || document.hidden) return; const u = this.u(); if (Math.abs(u - Math.round(u)) <= HALL) return; this.auto = { mal: this.y(this.dir < 0 ? Math.floor(u) + HALL * .7 : Math.ceil(u) - HALL * .7), y: scrollY, s: scrollY, v: 0 }; this.kor(); }, 650);
  }
  // mushjulet springer från mitten av en text till mitten av nästa. Då går nästan hela sträckan åt till springturen, så att han börjar springa genast
  resa(r, takt = 1) { this.hjul = r; this.tak2 = UPP * Math.min(takt, 1.3); if (!r || !this.pa) return; this.auto = null; clearTimeout(this.vt); const u = this.u(); if (Math.abs(u - Math.round(u)) < .03) this.mix = 1; this.kor(); }
  rakt() { const Y = scrollY, n = KLIPP.length, m = 1 - 2 * HALL; for (let k = 0; k < n - 1; k++) { const a = this.y(k), b = this.y(k + 1), p = (Y - a) / (b - a); if (Y < b) return k + (p < KANT ? Math.max(0, p) / KANT * HALL : p > 1 - KANT ? 1 - (1 - p) / KANT * HALL : HALL + (p - KANT) / (1 - 2 * KANT) * m); } return this.u(); }
  framme(k) { const l = this.nu; return !!l && l === this.lager.get(k) && (!l.film || l.x > KLIPP[k].T - .1); }
  zon(g) { const k = Math.round(g), e = g - k; if (Math.abs(e) <= HALL + 1e-6) return { k, hall: true, t: 0 }; const m = 1 - 2 * HALL, n = e > 0 ? k + 1 : k, v = e > 0 ? (e - HALL) / m : 1 - (-e - HALL) / m; return { k: n, hall: false, t: clamp(v, 0, 1) * KLIPP[n].T }; }

  /* ---------- varje bildruta, bara så länge något ändras */
  kor() { if (!this.raf && this.pa && !document.hidden && !this.sover) { this.sist = performance.now(); this.raf = requestAnimationFrame(t => this.steg(t)); } }
  steg(nu) {
    this.raf = 0; const dt = clamp((nu - this.sist) / 1000, .001, .05); this.sist = nu; if (this.fore) this.fore(nu); if (this.auto && Math.abs(scrollY - this.auto.s) > 3) this.auto = null; // någon drar i rullisten
    if (this.auto) { const A = this.auto, d = A.mal - A.y, max = this.vh * FART * 1.5; A.v += (Math.sign(d) * Math.min(max, Math.abs(d) * 3 + 30) - A.v) * (1 - Math.exp(-dt * 6)); A.y += A.v * dt; if (Math.abs(d) < 3) this.auto = null; else { scrollTo(0, A.y); A.s = scrollY; } }
    this.mix = clamp(this.mix + (this.hjul ? dt / .15 : -dt / .3), 0, 1); const u = this.mix ? this.u() + (this.rakt() - this.u()) * this.mix : this.u(), fart = Math.abs(u - (this.u0 ?? u)) / dt; this.u0 = u; this.fart += (fart - this.fart) * .35;
    let d = u - this.g; if (Math.abs(d) > 1.3) { if (this.fart < 5) { this.g = d > 0 ? Math.ceil(u - HALL - 1e-6) - 1 + HALL + .002 : u; this.forst = false; } } else this.g += d * (1 - Math.exp(-dt * (this.hjul && this.mix === 1 ? 45 : 10))); d = u - this.g; if (Math.abs(d) < .0004) this.g = u;
    const q = this.zon(this.g), K = KLIPP[q.k], l = this.hamta(q.k), klar = this.driv(l, K, q, dt); this.visa(l, K, q, klar, nu); this.text(q.k, l.x); this.kamera(q); this.vid(this.g);
    if (this.sover) return; if (this.auto || this.hjul || this.mix || this.g !== u || !q.hall || this.nu !== l || l.x < K.A || !l.film) this.raf = requestAnimationFrame(t => this.steg(t)); // framme: filmen går själv, inget mer att göra
  }
  driv(l, K, q, dt) { // för klippet till rätt ställe; svarar om en bild från rätt ställe är framme
    const v = l.v; if (l.x === null) l.x = q.hall ? (q.k === 0 && this.forst ? 0 : K.A) : q.t;
    if (q.hall) {
      if (q.k === 0) this.forst = false;
      if (!l.redo) { l.x = Math.min(K.A, l.x + dt); return false; }
      if (l.spelar) { if (!v.seeking) l.x = v.currentTime; this.takt(l, Math.max(1, 1 + (K.T - l.x) * 6)); return true; }
      if (this.lugn) { l.x = K.A; if (!v.seeking && Math.abs(v.currentTime - l.x) > .05) v.currentTime = l.x; return !v.seeking; }
      if (v.seeking) return false; if (Math.abs(v.currentTime - l.x) > .05) { v.currentTime = l.x; return false; }
      l.spelar = true; const p = v.play(); if (p) p.catch(e => { l.spelar = false; if (e.name === 'NotAllowedError') this.lugn = true; }); return true;
    }
    if (this.hjul > 0 && l.redo && !this.lugn) return this.spela(l, q, v);
    if (l.spelar) { v.pause(); l.spelar = false; l.x = Math.min(v.currentTime, K.A); }
    if (this.hjul < 0 && q.t > l.x) return !v.seeking || l === this.nu;
    l.x += clamp(q.t - l.x, -7 * dt, 9 * dt); if (!l.redo) return false; const mal = (Math.round(l.x * FPS) + .5) / FPS; if (!v.seeking && Math.abs(v.currentTime - mal) > .6 / FPS) { v.currentTime = mal; return Math.abs(v.currentTime - mal) < .2; } return !v.seeking || l === this.nu;
  }
  spela(l, q, v) { // framåt med mushjulet: filmen spelas på riktigt, lite snabbare, i stället för att bläddras fram bild för bild. Det orkar också en svag dator
    if (v.seeking) return l === this.nu; const efter = q.t - v.currentTime;
    if (Math.abs(efter) > (l.spelar ? 1.8 : .5)) { v.currentTime = l.x = q.t; return l === this.nu; }
    this.takt(l, 1 + efter * 8); if (!l.spelar) { l.spelar = true; const p = v.play(); if (p) p.catch(e => { l.spelar = false; if (e.name === 'NotAllowedError') this.lugn = true; }); } l.x = v.currentTime; return true;
  }
  takt(l, t) { t = Math.round(clamp(t, .6, this.tak2) * 5) / 5; if (l.takt !== t) l.v.playbackRate = l.takt = t; }
  visa(l, K, q, klar, nu) {
    if (klar && !l.film) { l.film = true; if (l === this.nu) { if (q.hall && !l.spelar) return; l.el.classList.add('film'); } }
    if (l === this.nu) { if (l.film && klar) l.el.classList.add('film'); return; }
    if (!l.vantat) l.vantat = nu; if (!klar) { if (nu - l.vantat < 220 || !l.bildklar || (!q.hall && q.t < K.T * .55)) return; }
    const gammal = this.nu; this.nu = l; l.vantat = 0; l.el.classList.toggle('film', klar); l.el.style.zIndex = ++this.z; l.el.classList.add('pa'); this.el.classList.add('pa');
    if (gammal) setTimeout(() => { if (this.nu !== gammal) { gammal.el.classList.remove('pa'); if (gammal.spelar) { gammal.spelar = false; gammal.v.pause(); } gammal.x = null; } }, 200);
    for (const k of [...this.lager.keys()]) if (Math.abs(k - q.k) > 1 && this.lager.get(k) !== gammal && this.lager.get(k) !== l) this.slapp(k);
    this.el.dispatchEvent(new CustomEvent('klipp', { detail: q.k })); clearTimeout(this.ft); this.ft = setTimeout(() => this.forhand(q.k), 60);
  }
  kamera(q) { // sidan står aldrig still: även framme vid en text gör varje liten scroll att texten glider och kameran går närmare
    const e = this.g - Math.round(this.g), z = q.hall ? (e / HALL + 1) / 2 : 1 - q.t / KLIPP[q.k].T, t = `scale(${(1 + .07 * z).toFixed(4)})`; if (t !== this.kt) this.kam.style.transform = this.kt = t;
    const o = this.lage === 'smal' || this.lage === 'topp' ? 34 + 'vw' : KLIPP[q.k].sida === 'right' ? '30%' : '70%', u = `${o} ${this.lage === 'smal' ? 30 : 55}%`; if (u !== this.ko && z < .02) this.kam.style.transformOrigin = this.ko = u;
  }
  glid(i) { const h = clamp((this.g - i) / HALL, -2, 2); return ((i === KLIPP.length - 1 ? 1 : 0) - h) * this.vh * (this.lage === 'smal' ? .035 : .06); } // den sista texten slutar på sin vanliga plats, så att sidfoten inte skjuter in knapparna under sidhuvudet
  text(k, x) { // texterna fälls in och ut av samma rörelse som filmen
    const K = KLIPP[k], M = K[this.form], ut = k ? mjuk(M.ut[0], M.ut[1], x) : 1, inn = k ? mjuk(M.in[0], M.in[1], x) : 1;
    this.beats.forEach((b, i) => { const o = i === k ? inn : i === k - 1 ? 1 - ut : 0, gl = o > 0 ? this.glid(i) : 0, s = o >= 1 ? `opacity:1;transform:translateY(${gl.toFixed(1)}px)` : o <= 0 ? '' : `opacity:${o.toFixed(3)};transform:perspective(1100px) ${i === k ? `rotateX(${(-58 * (1 - o)).toFixed(1)}deg) translateY(${(40 * (1 - o) + gl).toFixed(1)}px)` : `rotateX(${(52 * (1 - o)).toFixed(1)}deg) translateY(${(-40 * (1 - o) + gl).toFixed(1)}px);transform-origin:50% 100%`}`; if (this.txt[i] !== s) { b.style.cssText = this.txt[i] = s; b.classList.toggle('on', o > .55); } });
    const byt = k && x < M.ton ? k - 1 : k; if (byt !== this.tonK) { this.tonK = byt; const B = KLIPP[byt]; this.ton(B.ton); this.el.style.setProperty('--over', B.f[0]); }
    const mark = k && x < M.ut[1] ? k - 1 : k; if (mark !== this.markK) { this.markK = mark; this.el.style.setProperty('--under', KLIPP[mark].f[1]); }
  }

  /* ---------- hämta: det klipp man ser först, sedan grannarna */
  namn(k) { const K = KLIPP[k], s = this.sprak, l = K.sprak && K.sprak[s]; const b = `${this.form}-${String(k).padStart(2, '0')}`; return l && (this.fil(`${b}-${l}.mp4`) || this.fil(`${b}-${l}-m.mp4`)) ? `${b}-${l}` : b; }
  hamta(k) {
    let l = this.lager.get(k); if (l) return l; const el = document.createElement('div'), ram = document.createElement('div'), b = new Image(), v = document.createElement('video'), namn = this.namn(k); el.className = 'lager'; ram.className = 'ram'; b.alt = ''; b.decoding = 'async'; Object.assign(v, { muted: true, defaultMuted: true, playsInline: true, preload: 'auto', disableRemotePlayback: true }); v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.tabIndex = -1;
    l = { el, ram, v, b, namn, x: null, spelar: false, redo: false, film: false, bildklar: false }; this.lager.set(k, l); this.plats(k, l); ram.append(b, v); el.append(ram); this.kam.append(el);
    b.onload = () => { l.bildklar = true; this.kor(); }; b.src = this.fil(namn + (k === 0 && this.forst ? '-f' : '') + '.webp'); if (b.complete && b.naturalWidth) l.bildklar = true;
    v.addEventListener('ended', () => { if (l.spelar) { v.currentTime = KLIPP[k].A + .01; const p = v.play(); if (p) p.catch(() => { l.spelar = false; }); } });
    // hinner datorn inte med att hoppa i filmen får den mindre filmer härnäst
    v.addEventListener('seeking', () => { l.st = performance.now(); }); v.addEventListener('seeked', () => { if (!l.spelar && l.st) { const S = this.sok; S.push(performance.now() - l.st); if (S.length > 16) { S.shift(); if (this.tak && S.reduce((a, b) => a + b) / 16 > 60) { this.tak--; this.niva = Math.min(this.niva, this.tak); S.length = 0; } } } this.kor(); });
    v.addEventListener('loadeddata', () => { l.redo = true; this.kor(); });
    v.addEventListener('error', () => { if (v.src.startsWith('blob:') && !l.rak) { l.rak = true; v.src = this.adress(namn); } else { l.redo = false; l.film = false; el.classList.remove('film'); } });
    if (!this.snal) this.ladda(namn).then(u => { if (this.lager.get(k) !== l) return; v.src = u; v.load(); setTimeout(() => { if (!l.redo && this.lager.get(k) === l && v.readyState < 2) { const p = v.play(); if (p) p.then(() => { if (!l.spelar) v.pause(); }).catch(() => {}); } }, 700); }).catch(() => {});
    return l;
  }
  // går det långsammare än 450 kB/s hämtas de små filmerna härnäst
  adress(namn) { return (this.niva === 0 && this.fil(namn + '-s.mp4')) || (this.niva < 2 && this.fil(namn + '-m.mp4')) || this.fil(namn + '.mp4') || this.fil(namn + '-m.mp4'); }
  ladda(namn) { let p = this.blobbar.get(namn); if (!p) { const t = performance.now(); p = fetch(this.adress(namn)).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b => { const s = performance.now() - t; if (b.byteLength > 2e5 && s > 60) this.niva = b.byteLength / s < 450 ? 0 : this.tak; return URL.createObjectURL(new Blob([b], { type: 'video/mp4' })); }); p.catch(() => this.blobbar.delete(namn)); this.blobbar.set(namn, p); } return p; }
  async forhand(k) { const n = KLIPP.length, s = this.sprak, ok = () => this.pa && s === this.sprak && this.nu === this.lager.get(k); for (const j of [k + 1, k - 1]) { if (!ok()) return; if (j < 0 || j >= n) continue; const l = this.hamta(j); if (!this.snal) try { await this.ladda(l.namn); } catch (e) { return; } } if (ok() && k + 2 < n && !this.snal && scrollY > 20) this.ladda(this.namn(k + 2)).catch(() => {}); }
  slapp(k) { const l = this.lager.get(k); if (!l) return; this.lager.delete(k); if (this.nu === l) this.nu = null; l.v.pause(); l.v.removeAttribute('src'); l.v.load(); l.el.remove(); }
}
