// Byggklossar för 3D-världen: sammanslagna geometrier med vertexfärger, 3D-bokstäver och tryckta ytor.
import * as T from 'three';

export const PAL = { navy: '#0F1A33', blue: '#007AC9', clear: '#00ADEF', light: '#94CAED', pale: '#C7DFF4', white: '#FFFFFF', amber: '#FFB81C', orange: '#FF8A1F', red: '#C8412B', night: '#0A1226' };
const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3();
export const at = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => new T.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), typeof s === 'number' ? _s.set(s, s, s) : _s.set(...s));

// en del = geometri + färg + placering
export function part(geo, color, m) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone(); if (m) g.applyMatrix4(m);
  const n = g.attributes.position.count, c = new Float32Array(n * 3), k = new T.Color(color);
  for (let i = 0; i < n; i++) { c[i * 3] = k.r; c[i * 3 + 1] = k.g; c[i * 3 + 2] = k.b; }
  g.setAttribute('color', new T.BufferAttribute(c, 3)); if (m && m.determinant() < 0) flip(g); return g;
}
function flip(g) { for (const k of Object.keys(g.attributes)) { const a = g.attributes[k], s = a.itemSize, A = a.array; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < s; j++) { const t = A[(i + 1) * s + j]; A[(i + 1) * s + j] = A[(i + 2) * s + j]; A[(i + 2) * s + j] = t; } } }
export function merge(list, keep = ['position', 'normal', 'color']) {
  const g = new T.BufferGeometry(); let n = 0; for (const x of list) n += x.attributes.position.count;
  for (const k of keep) { const s = list[0].attributes[k].itemSize, A = new Float32Array(n * s); let o = 0; for (const x of list) { A.set(x.attributes[k].array, o); o += x.attributes[k].array.length; } g.setAttribute(k, new T.BufferAttribute(A, s)); }
  return g;
}
export function rbox(w, h, d, r = .05, seg = 3) { // rundad låda: de yttersta stegen blir hörnradie, mittrutan sträcks
  const n = seg * 2 + 1, g = new T.BoxGeometry(1, 1, 1, n, n, n), p = g.attributes.position, q = g.attributes.normal, half = [w / 2 - r, h / 2 - r, d / 2 - r], o = new T.Vector3();
  for (let i = 0; i < p.count; i++) {
    const j = [p.getX(i), p.getY(i), p.getZ(i)].map(t => Math.round((t + .5) * n)), c = j.map(k => k <= seg ? (k - seg) / seg : (k - seg - 1) / seg), s = j.map(k => k <= seg ? -1 : 1);
    o.set(...c.map(t => Math.tan(t * Math.PI / 4))); if (o.lengthSq() < 1e-9) o.set(q.getX(i), q.getY(i), q.getZ(i)); o.normalize();
    p.setXYZ(i, s[0] * half[0] + o.x * r, s[1] * half[1] + o.y * r, s[2] * half[2] + o.z * r); q.setXYZ(i, o.x, o.y, o.z);
  }
  return g;
}
export const cyl = (r1, r2, h, n = 24, open = false) => new T.CylinderGeometry(r1, r2, h, n, 1, open), box = (w, h, d) => new T.BoxGeometry(w, h, d), ball = (r, a = 20, b = 14) => new T.SphereGeometry(r, a, b);
export function gable(w, h, d) { // sadeltak, nock längs x
  const g = new T.BufferGeometry(), a = w / 2, b = d / 2, P = [[-a, 0, b], [a, 0, b], [a, h, 0], [-a, h, 0], [-a, 0, -b], [a, 0, -b]], F = [[0, 1, 2], [0, 2, 3], [5, 4, 3], [5, 3, 2], [1, 5, 2], [4, 0, 3], [0, 4, 5], [0, 5, 1]];
  const v = []; F.forEach(f => f.forEach(i => v.push(...P[i]))); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}

// 3D-bokstäver ur Open Sans Condensed ExtraBold (versalhöjd = 1)
let GL = null; export const setGlyphs = g => { GL = g; };
export function shapes(ch) {
  const g = GL[ch] || GL[' '], p = new T.ShapePath(); for (const c of g.c) { if (c[0] === 'M') p.moveTo(c[1], c[2]); else if (c[0] === 'L') p.lineTo(c[1], c[2]); else if (c[0] === 'Q') p.quadraticCurveTo(c[1], c[2], c[3], c[4]); else if (c[0] === 'C') p.bezierCurveTo(...c.slice(1)); }
  p.subPaths.forEach(s => s.closePath && s.autoClose); return p.toShapes(false);
}
export const letterW = ch => (GL[ch] || GL[' ']).w;
export function letter(ch, h = 1, depth = .3, bevel = .02, curve = 6) { // centrerad i x, står på y=0
  const g = new T.ExtrudeGeometry(shapes(ch), { depth: depth / h, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * .7, bevelSegments: 2, curveSegments: curve }); g.translate(-letterW(ch) / 2, 0, -depth / h / 2); g.scale(h, h, h); return g;
}
export function word(str, h, depth, color, bevel = .02, gap = 0) { let x = 0; const L = []; for (const ch of str) { const w = letterW(ch) * h; if (ch !== ' ') L.push(part(letter(ch, h, depth, bevel), color, at(x + w / 2, 0, 0))); x += w + gap; } const g = merge(L); g.translate(-(x - gap) / 2, 0, 0); g.userData = { w: x }; return g; }

// tryckta ytor
export function print(w, h, draw, { mip = true } = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = mip; if (!mip) t.minFilter = T.LinearFilter; t.userData = { redraw: f => { x.clearRect(0, 0, w, h); f(x, w, h); t.needsUpdate = true; } }; return t; }
export const CF = (px, wt = 800) => `${wt} condensed ${px}px "Open Sans", "Arial Narrow", sans-serif`, AF = px => `400 ${px}px "Abril Fatface", Georgia, serif`;
export const loadImg = src => new Promise((r, j) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => r(i)); i.onerror = j; i.src = src; });

export const vmat = (o = {}) => new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, envMapIntensity: .5, ...o });
export const mesh = (g, m, cast = true, recv = true) => { const x = new T.Mesh(g, m); x.castShadow = cast; x.receiveShadow = recv; return x; };
export const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
