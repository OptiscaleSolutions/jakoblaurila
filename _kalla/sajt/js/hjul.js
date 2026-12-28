// Mushjulet. På startsidan räcker ett hack för att springa till nästa text, på de andra sidorna är varje hack ett långt, mjukt steg.
// Styrplattor, pekskärmar och allt annat som scrollar lämnas helt i fred, och det avbryter hjulets rörelse genast.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

const VID = .24, // så nära en text (i skärmhöjder) räknas man som framme vid den
  TID = [.4, .7, .5, 2.1], // en springtur tar .4 + .7 sekunder per skärmhöjd, minst .5 och högst 2.1
  GAS = .2, BROMS = .36, // så stor del av tiden går åt till att få upp farten och till att bromsa in
  STEG = .36, MINST = 220, MJUK = 15, // långa steg på undersidorna: del av skärmhöjden, minst så många bildpunkter, och hur snabbt de går
  PAUS = .6; // den som fortsätter rulla saktar in så här länge vid varje text, så att den hinner läsas

/* ---------- mushjul eller styrplatta? Osäkert räknas som styrplatta */
const MAC = /mac/i.test(navigator.userAgentData?.platform || navigator.platform || ''), WIN = /win/i.test(navigator.userAgentData?.platform || navigator.platform || '');
export function ettHjul(e, mac = MAC, win = WIN) {
  if (e.deltaMode) return true;
  if (e.deltaX || !e.deltaY) return false;
  const d = Math.abs(e.deltaY), w = Math.abs(e.wheelDeltaY || 0), hack = d / 4.000244140625;
  // en Mac räknar hjulets hack i just den här enheten
  if (d % 1 && Math.abs(hack - Math.round(hack)) < 1e-4) return true;
  if (!w || w % 120) return false;
  // styrplattor kan råka ge jämna 120: på Mac är det alltid tre gånger deltaY, i Windows lika mycket som deltaY
  return !(mac && Math.abs(w - 3 * d) < 1) && !(win && Math.abs(w - d) < .05);
}
export class Sort { // minns vad de senaste händelserna kom från
  constructor() { this.platta = -1e9; this.rad = 0; }
  hjul(e, t = performance.now()) {
    if (!ettHjul(e)) { this.platta = t; this.rad = 0; return false; }
    if (e.deltaMode) return true;
    // enstaka jämna hack mitt i en svepning hör till styrplattan
    return t - this.platta > 1000 || ++this.rad > 2;
  }
}

function kanRulla(e, r) { // en textruta eller lista under pekaren som själv kan rulla åt det hållet
  for (; e && e !== document.body && e !== document.documentElement; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY) && (r > 0 ? e.scrollTop + e.clientHeight < e.scrollHeight - 1 : e.scrollTop > 0)) return true;
  return false;
}

export class Hjul {
  // ledig(): får hjulet styra nu? texter(): scrolläget för varje text på startsidan, annars null. framme(i): har han hunnit fram till texten?
  // resa(r, takt): säger till filmen att hjulet kör (r = riktning, 0 = klart). flyttat(): sidan har flyttats den här bildrutan
  constructor({ ledig, texter, framme, resa, flyttat }) {
    Object.assign(this, { ledig, texter, framme, resa, flyttat, lage: '', sort: new Sort() });
    addEventListener('wheel', e => this.vid(e), { passive: false });
    addEventListener('keydown', e => this.tangent(e));
    addEventListener('touchstart', () => this.stopp(), { passive: true });
    addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button === 1 || e.clientX >= document.documentElement.clientWidth) this.stopp(); }, { passive: true });
    addEventListener('resize', () => this.stopp());
  }

  vid(e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented || !e.deltaY) return;
    if (!this.sort.hjul(e)) { this.stopp(); return; }
    const r = e.deltaY > 0 ? 1 : -1; if (!e.cancelable || !this.ledig() || (window.visualViewport && visualViewport.scale > 1.01) || kanRulla(e.target, r)) { this.stopp(); return; }
    e.preventDefault(); const w = Math.abs(e.wheelDeltaY || 0); this.hack(r, e.deltaMode === 2 ? 2 : w && !(w % 120) ? clamp(w / 120, 1, 4) : 1);
  }
  tangent(e) { // Page Down, Page Up och mellanslag går också från text till text
    const k = e.key, r = k === 'PageDown' || (k === ' ' && !e.shiftKey) ? 1 : k === 'PageUp' || k === ' ' ? -1 : 0;
    if (r && !e.ctrlKey && !e.metaKey && !e.altKey && !e.defaultPrevented && this.ledig() && this.texter() && !e.target.closest?.('input,textarea,select,[contenteditable]' + (k === ' ' ? ',button,summary' : ''))) { e.preventDefault(); this.hack(r, 1); return; }
    if (!['Shift', 'Control', 'Alt', 'Meta'].includes(k)) this.stopp();
  }

  /* ---------- ett hack: r = riktning, n = antal hack på en gång */
  hack(r, n) {
    if (this.lage && Math.abs(scrollY - this.s) > 2) this.stopp();
    const Y = this.texter(); if (!Y) { this.steg(r, n); return; }
    const y = this.lage ? this.y : scrollY, sist = Y.length - 1, igang = this.lage === 'resa';
    if (igang && r === this.r) {
      this.takt += (1.5 - this.takt) * (1 - .7 ** n); // varje hack till ger lite mer fart
      if (!this.vilar && this.t > .6 && (y - this.fran) / (this.mal - this.fran) > .5) this.mer = n; // och sent på turen betyder det en text till
      this.resa(r, this.takt); return;
    }
    // vänder man mitt i en tur går det tillbaka till texten man kom ifrån
    const marg = this.lage ? 4 : VID * innerHeight; let i = -1;
    if (r > 0) i = Y.findIndex(v => v > y + marg); else { for (let k = 0; k <= sist; k++) if (Y[k] < y - marg) i = k; if (i < 0) { if (y < 1) return; i = 0; } }
    if (i < 0) { this.steg(r, n); return; }
    this.takt = 1; for (let k = 1; k < n; k++) this.takt += (1.5 - this.takt) * .3;
    this.till(i, Y[i], r, igang ? -.3 * this.v : 0);
  }
  till(i, mal, r, v) { // börja springa till text i
    if (!this.lage) this.y = scrollY; Object.assign(this, { i, mal, r, fran: this.y, t: 0, mer: 0, vilar: null });
    const D = Math.abs(mal - this.y), T = clamp(TID[0] + TID[1] * D / innerHeight, TID[2], TID[3]); this.V = D / (T * (1 - (GAS + BROMS) / 2)); this.A = this.V / (GAS * T); this.B = this.V / (BROMS * T);
    this.v = v < 0 ? v : Math.max(v, .18 * this.V); this.borja('resa'); this.resa(r, this.takt);
  }
  steg(r, n) { // ett långt steg
    const max = document.documentElement.scrollHeight - innerHeight, nytt = this.lage !== 'steg'; if (this.lage === 'resa') this.resa(0); if (nytt) { this.y = this.lage ? this.y : scrollY; this.mal = this.y; this.v = 0; }
    if (nytt || r !== this.r) { this.r = r; this.v = 0; this.mal = this.y; }
    const mal = clamp(this.mal + r * n * Math.max(MINST, STEG * innerHeight), this.y - 2.5 * innerHeight, this.y + 2.5 * innerHeight); this.mal = clamp(mal, 0, max); if (Math.abs(this.mal - this.y) < 1) { this.stopp(); return; }
    this.borja('steg');
  }
  borja(lage) { const ny = !this.lage; this.lage = lage; if (!ny) return; this.s = scrollY; this.ny = true; this.nu = 0; cancelAnimationFrame(this.raf); const f = nu => { this.raf = 0; if (!this.lage) return; this.raf = requestAnimationFrame(f); this.ram(nu); }; this.raf = requestAnimationFrame(f); }
  stopp() { if (!this.lage) return; const l = this.lage; this.lage = ''; this.v = 0; cancelAnimationFrame(this.raf); this.raf = 0; if (l === 'resa') this.resa(0); }

  /* ---------- en bildruta. Den som ritar (3D eller film) anropar själv först, så att bild och text aldrig är en ruta isär */
  ram(nu) {
    if (!this.lage || nu === this.nu) return; let dt = this.ny ? .016 : clamp((nu - this.nu) / 1000, .001, .1); this.ny = false; this.nu = nu;
    if (Math.abs(scrollY - this.s) > 2) { this.stopp(); return; } // något annat scrollar
    let klar = false;
    if (this.lage === 'steg') { // dämpad fjäder utan översväng
      const e = Math.exp(-MJUK * dt), d = this.y - this.mal, c = this.v + MJUK * d; this.y = this.mal + (d + c * dt) * e; this.v = (this.v - MJUK * c * dt) * e; if (Math.abs(this.mal - this.y) < .5) { this.y = this.mal; klar = true; }
    } else {
      this.t += dt; const k = this.takt, V = this.V * k, A = this.A * k * k, B = this.B * k * k;
      while (dt > 0 && !klar) { // små delsteg: lika lång tur på en dator som bara hinner 16 bilder i sekunden
        const h = Math.min(dt, .004); dt -= h; if (this.vilar) { const p = this.vilar; p.t += h; const q = p.max * Math.min(1, p.t / PAUS); this.y = p.y + this.r * q; if (p.t < PAUS || (p.t < 1.4 && !this.framme(p.i))) continue; this.vilar = null; this.v = .18 * V; }
        const kvar = (this.mal - this.y) * this.r, topp = Math.min(V, Math.sqrt(2 * B * Math.max(0, kvar))); this.v = this.v < 0 ? this.v + 4 * A * h : this.v < topp ? Math.min(topp, this.v + A * h) : topp; this.y += this.r * this.v * h;
        if (kvar - this.v * h < .5) { this.y = this.mal; klar = !this.vidare(); break; }
      }
    }
    scrollTo(0, this.y); this.s = scrollY; if (klar) this.stopp(); this.flyttat();
  }
  vidare() { // framme. Rullar man fortfarande fortsätter turen till nästa text, efter en kort inbromsning
    const n = this.mer, Y = this.texter(), i = this.i, j = i + this.r; if (!n || !Y || j < 0) return false;
    if (j >= Y.length) { this.steg(this.r, n); return true; }
    const takt = 1 + (this.takt - 1) * .5; this.till(j, Y[j], this.r, 0); this.takt = takt; this.vilar = { i, t: 0, y: this.y, max: .03 * Math.abs(this.mal - this.y) }; return true;
  }
}
