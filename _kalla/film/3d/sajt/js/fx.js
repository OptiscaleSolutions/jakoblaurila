// Små effekter: damm när han bromsar, gnistor från myntet och konfetti.
import * as T from 'three';
import { PAL, rnd } from './parts.js';
const R = rnd(99), O = new T.Object3D(), C = new T.Color(), ZERO = new T.Matrix4().makeScale(0, 0, 0);
class Pool {
  constructor(geo, mat, n, color) { this.m = new T.InstancedMesh(geo, mat, n); this.m.frustumCulled = false; this.a = []; for (let i = 0; i < n; i++) { this.a.push({ t: 9, l: 1 }); this.m.setMatrixAt(i, ZERO); if (color) this.m.setColorAt(i, C.set(color)); } this.i = 0; this.live = 0; this.m.visible = false; }
  add(o, col) { const i = this.i = (this.i + 1) % this.a.length; Object.assign(this.a[i], { t: 0, l: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, s: .1, rx: R() * 6, ry: R() * 6, w: R() * 6 - 3, floor: .01 }, o); if (col) { this.m.setColorAt(i, C.set(col)); this.m.instanceColor.needsUpdate = true; } this.live = 2; this.m.visible = true; }
  step(dt, f) { if (this.live <= 0) { this.m.visible = false; return; } let any = false; this.a.forEach((p, i) => { p.t += dt; if (p.t >= p.l) { this.m.setMatrixAt(i, ZERO); return; } any = true; f(p, dt); O.updateMatrix(); this.m.setMatrixAt(i, O.matrix); }); this.m.instanceMatrix.needsUpdate = true; if (!any) this.live -= 1; }
}
export class Fx {
  constructor(scene) {
    this.dustP = new Pool(new T.IcosahedronGeometry(1, 2), new T.MeshStandardMaterial({ color: '#fff', roughness: 1, transparent: true, opacity: .82, envMapIntensity: 1 }), 34); this.sparkP = new Pool(new T.OctahedronGeometry(1, 0), new T.MeshBasicMaterial({ toneMapped: false }), 40, '#FFD977'); this.confP = new Pool(new T.PlaneGeometry(1, .62), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: .7 }), 200, '#fff');
    this.confP.m.castShadow = false; this.shake = 0; scene.add(this.dustP.m, this.sparkP.m, this.confP.m);
  }
  dust(x, y, z, n = 6, pow = 1) { for (let i = 0; i < n; i++) { const a = R() * 6.28, v = (.5 + R() * 1.1) * pow; this.dustP.add({ x: x + Math.cos(a) * .12, y: y + .06, z: z + Math.sin(a) * .12, vx: Math.cos(a) * v, vy: .35 + R() * .7, vz: Math.sin(a) * v, g: -.2, s: (.07 + R() * .11) * pow, l: .42 + R() * .36 }); } }
  spark(x, y, z, col, s = .05) { this.sparkP.add({ x, y, z, vx: (R() - .5) * 1.4, vy: .8 + R() * 1.6, vz: .6 + R(), g: 2.4, s: s * (.6 + R()), l: .5 + R() * .5 }, col); }
  impact(k = 1) { this.shake = Math.max(this.shake, k); }
  confetti(x, y, z, n = 120, w = 3) { const c = [PAL.amber, PAL.blue, '#fff', PAL.light, PAL.clear, PAL.orange]; for (let i = 0; i < n; i++) this.confP.add({ x: x + (R() - .5) * w, y: y + R() * .8, z: z + (R() - .5) * w * .6, vx: (R() - .5) * 3.4, vy: 3 + R() * 4.5, vz: (R() - .5) * 3 + .8, g: 4.6, drag: 1.5, s: .07 + R() * .07, l: 3 + R() * 2.2, w: R() * 14 - 7, floor: -99 }, c[i % 6]); }
  get lever() { return this.dustP.live > 0 || this.sparkP.live > 0 || this.confP.live > 0; }
  flytta(dy) { for (const q of [this.dustP, this.sparkP, this.confP]) if (q.live > 0) for (const p of q.a) { p.y += dy; if (p.floor > -90) p.floor += dy; } } // undersidorna: följer med sidan när man scrollar
  update(dt) {
    this.shake = Math.max(0, this.shake - dt * 2.4);
    this.dustP.step(dt, (p, d) => { p.x += p.vx * d; p.y += p.vy * d; p.z += p.vz * d; const f = Math.exp(-3.2 * d); p.vx *= f; p.vz *= f; const u = p.t / p.l; O.position.set(p.x, p.y, p.z); O.scale.setScalar(p.s * (u < .25 ? .4 + u * 2.6 : 1.05) * (1 - Math.max(0, (u - .45) / .55) ** 1.4)); O.rotation.set(p.rx, p.ry, 0); });
    this.sparkP.step(dt, (p, d) => { p.vy -= p.g * d; p.x += p.vx * d; p.y = Math.max(.02, p.y + p.vy * d); p.z += p.vz * d; const u = p.t / p.l; O.position.set(p.x, p.y, p.z); O.scale.set(p.s * .5 * (1 - u), p.s * 1.5 * (1 - u), p.s * .5 * (1 - u)); O.rotation.set(0, p.ry + p.t * 8, 0); });
    this.confP.step(dt, (p, d) => { p.vy -= p.g * d; const f = Math.exp(-(p.drag || 0) * d); p.vx *= f; p.vz *= f; p.vy = Math.max(p.vy * Math.exp(-.9 * d), -1.5); p.x += (p.vx + Math.sin(p.t * 5 + p.rx) * .35) * d; p.y += p.vy * d; p.z += p.vz * d; O.position.set(p.x, p.y, p.z); const e = Math.min(1, (p.l - p.t) * 2.5); O.scale.setScalar(p.s * e); O.rotation.set(p.rx + p.t * p.w, p.ry + p.t * 3, p.t * p.w * .5); });
  }
}
