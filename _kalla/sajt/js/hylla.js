// Jakke och hyllorna på undersidorna. Färdiga bilder: hyllorna är stillbilder, Jakke en liten slinga som hoppar till den hylla man läser vid.
const lerp = (a, b, u) => a + (b - a) * u, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), FARG = ['#FFB81C', '#007AC9', '#FFFFFF', '#94CAED', '#00ADEF'];

export class Hylla {
  constructor(el, bild) { // el: #jakke, bild(namn): adress
    this.el = el; this.bild = bild; this.kropp = el.firstElementChild; this.pa = false; this.nu = -1; this.H = []; this.data = {}; addEventListener('scroll', () => this.snart(), { passive: true });
  }
  start(A) { this.A = A; this.pa = true; this.nu = -1; this.flyger = null; this.el.style.visibility = 'hidden'; this.matt(); this.hamta('luft'); this.snart(); }
  stopp() { this.pa = false; this.el.style.visibility = 'hidden'; if (this.flyger) { this.flyger.cancel(); this.flyger = null; } }
  matt() { // var hyllorna ligger och vilka bilder de ska ha
    if (!this.pa) return; const W = document.documentElement.clientWidth, y = scrollY, liten = innerWidth < 900 || W / innerHeight < 1.02; this.k = innerWidth < 900 || liten ? clamp(W * .1518, 53, 85) : clamp(W * .094, 100, 140); this.el.style.setProperty('--k', this.k + 'px'); this.pekar = innerWidth < 900 ? 'ner' : 'peka';
    this.H = [...this.A.querySelectorAll('[data-ledge]')].filter(e => e.offsetWidth > 0).map(e => { const row = e.closest('.row') || e.parentElement, h = innerWidth >= 900 && (row.classList.contains('r') || row.classList.contains('pic')), s = h ? -1 : 1, d = e.dataset, r = e.getBoundingClientRect(), t = (row.querySelector('h1,h2,h3,legend,.lb,dt,.pts li,.chk') || row).getBoundingClientRect();
      let i = e.querySelector('.hylla'); if (!i) { i = new Image(); i.className = 'hylla'; i.alt = ''; i.width = 864; i.height = 972; i.decoding = 'async'; e.append(i); } const namn = `h-${d.color.slice(1)}${d.prop ? '-' + d.prop + (s < 0 ? '-v' : '') : ''}`; if (i.dataset.namn !== namn) { i.dataset.namn = namn; i.src = this.bild(namn); } e.style.setProperty('--k', this.k + 'px');
      return { e, i, x: r.left + r.width / 2 + s * (d.prop ? .3 * this.k : 0), y: r.bottom + y, vand: innerWidth < 900 ? (t.left + Math.min(t.width, W * .7) / 2 < r.left + r.width / 2 ? -1 : 1) : s }; });
    if (this.nu >= 0 && !this.flyger) { const h = this.H[Math.min(this.nu, this.H.length - 1)]; if (h) this.stall(h.x, h.y); }
  }
  snart() { if (this.pa && !this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.valj(); }); }
  valj() { // hyllan närmast ögonhöjd, med lite tröghet så att han inte hoppar fram och tillbaka
    if (!this.pa || this.flyger || !this.H.length) return; const Y = scrollY, m = innerHeight * (innerWidth < 900 ? .46 : .6); let b = 0, bd = 1e9; this.H.forEach((h, i) => { const d = Math.abs(h.y - Y - m) * (i === this.nu ? .72 : 1); if (d < bd) { bd = d; b = i; } }); if (b !== this.nu) this.hoppa(b);
  }
  stall(x, y) { this.p = { x, y }; this.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; }
  hoppa(i) {
    const h = this.H[i], Y = scrollY, a = this.p, nara = this.nu >= 0 && a && Math.abs(a.y - h.y) < innerHeight * 1.5, x0 = nara ? a.x : h.x, y0 = nara ? a.y : Math.min(h.y - 2.4 * this.k, Y - 40), hojd = nara ? (h.y > y0 ? .55 : .9) * this.k : 0, dist = Math.hypot(h.x - x0, h.y - y0) / this.k, ms = 1000 * (nara ? clamp(.4 + dist * .055, .46, .95) : .56), f = []; this.nu = i;
    for (let j = 0; j <= 16; j++) { const u = j / 16, v = !nara ? u * u : h.y > y0 ? lerp(u, u * u, .55) : u * u; f.push({ transform: `translate3d(${lerp(x0, h.x, u).toFixed(1)}px,${(lerp(y0, h.y, v) - 4 * hojd * u * (1 - u)).toFixed(1)}px,0)` }); }
    this.vand = h.vand; this.pose('luft'); this.hamta(this.namnet()); this.el.classList.add('luft'); this.el.style.visibility = 'visible'; const an = this.flyger = this.el.animate(f, { duration: ms, fill: 'both' }); this.stall(h.x, h.y);
    an.onfinish = () => { an.cancel(); if (this.flyger !== an) return; this.flyger = null; this.landa(i); };
  }
  landa(i) {
    const h = this.H[i]; if (!h || !this.pa) return; this.el.classList.remove('luft'); this.stall(h.x, h.y); this.vand = h.vand; this.pose(this.namnet());
    this.kropp.animate([{ transform: 'scale(1.09,.86)' }, { transform: 'scale(.97,1.03)', offset: .55 }, { transform: 'none' }], { duration: 300, easing: 'ease-out' }); h.i.animate([{ transform: 'none' }, { transform: `translateY(${this.k * .07}px)`, offset: .3 }, { transform: 'none' }], { duration: 360, easing: 'ease-out' });
    for (let j = 0; j < 6; j++) this.flaga(h.x, h.y, (j % 2 ? 1 : -1) * (.3 + Math.random() * .5) * this.k, -(.08 + Math.random() * .22) * this.k, 'damm', 420); this.snart();
  }
  flaga(x, y, dx, dy, klass, ms) { const d = document.createElement('i'); d.className = klass; d.style.cssText = `left:${x}px;top:${y - this.k * .06}px`; this.el.parentNode.append(d); d.animate([{ transform: 'translate(-50%,-50%) scale(.5)', opacity: .8 }, { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.25)`, opacity: 0 }], { duration: ms, easing: 'cubic-bezier(.1,.7,.3,1)' }).onfinish = () => d.remove(); }

  /* bilderna hämtas en gång; varje byte får en egen kopia, så att slingan börjar från början */
  hamta(p) { return this.data[p] || (this.data[p] = fetch(this.bild(p)).then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); }).catch(() => null)); }
  async pose(p) {
    if (this.namn === p) return; this.namn = p; const b = await this.hamta(p); if (this.namn !== p) return; const i = new Image(), u = b && URL.createObjectURL(b); i.alt = ''; i.width = 540; i.height = 540; i.src = u || this.bild(p); try { await i.decode(); } catch (e) { if (u) i.src = this.bild(p); }
    if (u) setTimeout(() => URL.revokeObjectURL(u), 4000); if (this.namn === p) this.kropp.replaceChildren(i);
  }
  namnet() { return this.pekar + (this.vand < 0 ? '-v' : ''); }
  hopp() { const h = this.k * .36; this.kropp.animate([{ transform: 'none', easing: 'cubic-bezier(.2,.6,.4,1)' }, { transform: `translateY(${-h}px)`, easing: 'cubic-bezier(.6,0,.8,.4)' }, { transform: 'none' }], { duration: 480 }); }
  jubla(s) { if (!this.pa || this.flyger) return; clearTimeout(this.jt); this.pose('jubla'); this.hopp(); this.jt = setTimeout(() => { if (this.namn === 'jubla') this.pose(this.namnet()); }, s * 1000); }
  fira() { // formuläret är skickat
    if (!this.pa) return; setTimeout(() => { this.matt(); this.jubla(3.4); for (const t of [900, 1800]) setTimeout(() => this.pa && this.hopp(), t); const c = document.createElement('div'); c.className = 'konfetti'; const x = this.p ? this.p.x : innerWidth / 2, y = this.p ? this.p.y - scrollY - this.k * 1.3 : innerHeight / 2; document.body.append(c);
      for (let i = 0; i < 80; i++) { const e = document.createElement('i'), a = -Math.PI / 2 + (Math.random() - .5) * 2.3, v = (1.2 + Math.random() * 2.6) * this.k, dx = Math.cos(a) * v, dy = Math.sin(a) * v, r = Math.random() * 720 - 360; e.style.cssText = `left:${x}px;top:${y}px;background:${FARG[i % FARG.length]}`; c.append(e); e.animate([{ transform: 'none', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' }, { transform: `translate(${dx}px,${dy}px) rotate(${r * .5}deg)`, opacity: 1, offset: .35, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${dx * 1.35}px,${dy + 3.4 * this.k}px) rotate(${r}deg)`, opacity: 0 }], { duration: 1700 + Math.random() * 1100, fill: 'both' }); } setTimeout(() => c.remove(), 3000); }, 380);
  }
  peta(x, y) { if (!this.pa || this.nu < 0) return; const b = this.kropp.getBoundingClientRect(); if (x > b.left + b.width * .2 && x < b.right - b.width * .35 && y > b.top && y < b.bottom) this.jubla(1.6); }
}
