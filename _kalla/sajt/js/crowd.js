// Folket som hänger på: enkla figurer i samma stil som Jakke, ritade i ett svep och animerade i shadern.
import * as T from 'three';
import { rnd } from './parts.js';
import { bytes } from './data.js';
const TOP = ['#007AC9', '#FFFFFF', '#FFB81C', '#94CAED', '#0F1A33', '#00ADEF', '#FF8A1F', '#C7DFF4', '#C8412B', '#2E6FB5'], BOT = ['#22305A', '#3A4767', '#1B2137', '#6C7A99', '#2C3E6B', '#8A6B52'],
  SKIN = ['#F2C4B0', '#E3A988', '#C98A64', '#9A6240', '#6E4630', '#F0CDB8', '#B87850'], HAIR = ['#2A1D18', '#5A3B28', '#A5784C', '#D9B777', '#1A1A20', '#8C4A2B', '#C9CED8'], HAT = ['#FFB81C', '#C8412B', '#007AC9', '#FFFFFF'];

export class Crowd {
  constructor(data, n, seed = 7) {
    this.group = new T.Group(); this.n = n; const R = rnd(seed); this.u = { uRun: { value: 1 }, uPh: { value: 0 }, uCheer: { value: 0 }, uT: { value: 0 } };
    const mat = new T.MeshStandardMaterial({ roughness: .78, envMapIntensity: .5 }); mat.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec2 aPL; attribute vec3 iTop, iBot, iSkin, iHair; attribute vec2 iPh; varying vec3 vCol; uniform float uRun, uPh, uCheer, uT;
vec3 rX(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(p.x, c*p.y - s*p.z, s*p.y + c*p.z); } vec3 rZ(vec3 p, float a){ float c = cos(a), s = sin(a); return vec3(c*p.x - s*p.y, s*p.x + c*p.y, p.z); }
void limb(inout vec3 p, inout vec3 n){ float L = aPL.y, ph = (uPh * iPh.y + iPh.x) * 6.2832, sw = sin(ph), hop = uCheer * (.5 + .5 * sin(uT * 8. + iPh.x * 40.));
  if (L > .5 && L < 2.5) { float g = L < 1.5 ? 1. : -1.; vec3 sh = vec3(g*.165, 1.115, 0.), el = vec3(g*.225, .9, -.01); float b = smoothstep(.94, .86, p.y); float hh = fract(iPh.x * 7.3 + g * .31), up = step(.20, hh) * smoothstep(hh * .75, hh * .75 + .22, uCheer);
    float e = -(1.45 * uRun * (1. - up) + .12) * b; p = rX(p - el, e) + el; n = rX(n, e); float a = g * sw * .85 * uRun * (1. - up) - up * .22; p = rX(p - sh, a); n = rX(n, a); float z = g * up * (2.52 + .16 * sin(uT * 9. + iPh.x * 30. + g)); p = rZ(p, z) + sh; n = rZ(n, z); }
  else if (L > 2.5 && L < 4.5) { float g = L < 3.5 ? 1. : -1.; vec3 h = vec3(g*.085, .72, 0.), k = vec3(g*.09, .40, .01); float b = smoothstep(.44, .36, p.y); float kn = (.25 + 1.25 * max(0., sin(ph * 1. + (g > 0. ? 0. : 3.1416) - 1.1))) * uRun * b; p = rX(p - k, kn) + k; n = rX(n, kn);
    float a = -g * sw * .80 * uRun - .12 * uRun; p = rX(p - h, a) + h; n = rX(n, a); }
  float ln = .13 * uRun; p = rX(p, ln); n = rX(n, ln); p.y += abs(cos(ph)) * .075 * uRun + hop * .16; }`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(normal); vec3 lp = position; limb(lp, objectNormal);').replace('#include <begin_vertex>', `vec3 transformed = lp;
  float P0 = aPL.x; vCol = P0 < .5 ? iSkin : P0 < 1.5 ? iHair : P0 < 2.5 ? iTop : P0 < 3.5 ? iBot : P0 < 4.5 ? vec3(.86, .88, .92) : vec3(.05, .035, .04);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCol;').replace('#include <color_fragment>', 'diffuseColor.rgb = vCol;')
        .replace('#include <emissivemap_fragment>', '{ float fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); totalEmissiveRadiance += diffuseColor.rgb * fr * .45; }');
    }; this.mat = mat;
    this.items = []; this.sets = data.map((d, k) => {
      const cnt = Math.ceil((n - k) / data.length), g = new T.InstancedBufferGeometry(), pu = new Uint16Array(bytes(d.p).buffer), N8 = new Int8Array(bytes(d.n).buffer), P = new Float32Array(d.v * 3), N = new Float32Array(d.v * 3);
      for (let i = 0; i < d.v * 3; i++) { P[i] = d.box[i % 3] + pu[i] / 65535 * d.box[3 + i % 3]; N[i] = N8[i] / 127; }
      g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('aPL', new T.BufferAttribute(new Float32Array(bytes(d.a)), 2)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i).buffer), 1));
      const cols = { iTop: TOP, iBot: BOT, iSkin: SKIN, iHair: k === 2 ? HAT : HAIR }; const c = new T.Color(); for (const [nm, pal] of Object.entries(cols)) { const A = new Float32Array(cnt * 3); for (let i = 0; i < cnt; i++) { c.set(pal[Math.floor(R() * pal.length)]); A.set([c.r, c.g, c.b], i * 3); } g.setAttribute(nm, new T.InstancedBufferAttribute(A, 3)); }
      const ph = new Float32Array(cnt * 2); for (let i = 0; i < cnt; i++) { ph[i * 2] = R(); ph[i * 2 + 1] = 1; } g.setAttribute('iPh', new T.InstancedBufferAttribute(ph, 2));
      const m = new T.InstancedMesh(g, mat, cnt); m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true;
      m.customDepthMaterial = null; this.group.add(m); for (let i = 0; i < cnt; i++) this.items.push({ m, i, s: .86 + R() * .24, x: 0, y: -50, z: 0, r: 0, a: 0, k: R() }); return m;
    });
    // samma rörelse i skuggan
    const dm = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }); dm.onBeforeCompile = s => { Object.assign(s.uniforms, this.u); const src = /attribute vec2 aPL[\s\S]*?hop \* \.16; }/; let code = ''; const tmp = { vertexShader: '#include <common>', fragmentShader: '', uniforms: {} }; mat.onBeforeCompile(tmp); code = (tmp.vertexShader.match(src) || [''])[0].replace('varying vec3 vCol; ', ''); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + code).replace('#include <begin_vertex>', 'vec3 lp = position, ln0 = normal; limb(lp, ln0); vec3 transformed = lp;'); }; this.sets.forEach(m => { m.customDepthMaterial = dm; });
    this.items.sort((a, b) => a.k - b.k); this._o = new T.Object3D();
  }
  set(it, x, y, z, r) { it.x = x; it.y = y; it.z = z; it.r = r; }
  flush() { const o = this._o; for (const it of this.items) { o.position.set(it.x, it.y, it.z); o.rotation.y = it.r; o.scale.setScalar(it.s); o.updateMatrix(); it.m.setMatrixAt(it.i, o.matrix); } for (const m of this.sets) m.instanceMatrix.needsUpdate = true; }
}
