// Hämtar figurens data och packar upp den. Filen görs av build/verktyg/packa_jakke.py: varje hörn sparas som
// skillnaden mot grannarna i samma triangel, och allt är komprimerat.
import { inflateSync } from 'fflate';
export const BASE = new URL('../', import.meta.url).href; // sidans rot, oavsett vilken undersida man står på
export const bytes = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };

export async function hamta(url, framsteg) {
  const r = await fetch(new URL(url, BASE)); if (!r.ok) throw new Error(url + ' ' + r.status);
  if (!r.body || !framsteg) return r.json();
  const rd = r.body.getReader(), delar = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; delar.push(value); n += value.length; framsteg(n); }
  const u = new Uint8Array(n); let o = 0; for (const p of delar) { u.set(p, o); o += p.length; }
  return JSON.parse(new TextDecoder().decode(u));
}

export function packaUpp(d) {
  const V = d.v, NI = d.t * 3, raw = inflateSync(bytes(d.z), { out: new Uint8Array(d.raw) });
  const p0 = NI * 2, p1 = p0 + V * 3, n0 = p1 + V * 3, c0 = n0 + V * 2, s0 = c0 + V * 4, w0 = s0 + V * 4;
  const I = new Uint16Array(NI), Q = new Int32Array(V * 3), O = new Uint8Array(V * 2), P = new Float32Array(V * 3), N = new Float32Array(V * 3), C = new Uint8Array(V * 4), SI = new Uint8Array(V * 4), SW = new Uint8Array(V * 4);
  const max = (1 << d.bits) - 1; let hw = 0;
  for (let t = 0; t < NI; t += 3) {
    let k0 = -1, k1 = -1; // hörn i triangeln som redan är kända
    for (let k = 0; k < 3; k++) {
      const code = raw[t + k] | raw[NI + t + k] << 8; let v;
      if (code) v = hw - code; else {
        v = hw++; const two = k1 >= 0, q = two ? k1 : k0 >= 0 ? k0 : v - 1;
        for (let a = 0; a < 3; a++) { const z = raw[p0 + a * V + v] | raw[p1 + a * V + v] << 8, e = two ? (Q[k0 * 3 + a] + Q[k1 * 3 + a]) >> 1 : q >= 0 ? Q[q * 3 + a] : 0; Q[v * 3 + a] = e + ((z >>> 1) ^ -(z & 1)); }
        for (let a = 0; a < 2; a++) { const e = two ? (O[k0 * 2 + a] + O[k1 * 2 + a]) >> 1 : q >= 0 ? O[q * 2 + a] : 0; O[v * 2 + a] = e + raw[n0 + a * V + v]; }
        for (let a = 0; a < 4; a++) { const e = two ? (C[k0 * 4 + a] + C[k1 * 4 + a]) >> 1 : q >= 0 ? C[q * 4 + a] : 0; C[v * 4 + a] = e + raw[c0 + a * V + v]; SI[v * 4 + a] = (q >= 0 ? SI[q * 4 + a] : 0) + raw[s0 + a * V + v]; }
        let sum = 0; for (let a = 1; a < 4; a++) { const w = SW[v * 4 + a] = (q >= 0 ? SW[q * 4 + a] : 0) + raw[w0 + (a - 1) * V + v]; sum += SW[v * 4 + a]; void w; } SW[v * 4] = 255 - sum;
      }
      I[t + k] = v; if (k0 < 0) k0 = v; else if (k1 < 0) k1 = v;
    }
  }
  for (let v = 0; v < V; v++) {
    for (let a = 0; a < 3; a++) P[v * 3 + a] = d.box[a] + Q[v * 3 + a] / max * d.box[3 + a];
    let x = O[v * 2] / 127.5 - 1, y = O[v * 2 + 1] / 127.5 - 1; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const u = x; x = (1 - Math.abs(y)) * (u >= 0 ? 1 : -1); y = (1 - Math.abs(u)) * (y >= 0 ? 1 : -1); }
    const l = 1 / Math.hypot(x, y, z); N[v * 3] = x * l; N[v * 3 + 1] = y * l; N[v * 3 + 2] = z * l;
  }
  return Object.assign(d, { P, N, C, I, SI, SW, z: null });
}
