// Jakke i 3D: laddar figuren, klär den med skuggning (stickad väst, blommig skjorta, kort hår) och animerar den.
// Koordinater: y uppåt, +z mot tittaren när han står vänd framåt, +x är hans vänstra sida.
import * as T from 'three';

const V3 = T.Vector3, Q = T.Quaternion, D2R = Math.PI / 180;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const lin = h => { const c = new T.Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
const v3s = a => `vec3(${a.map(x => x.toFixed(5)).join(',')})`;

// ------------------------------------------------------------------ material
const M = { HEAD: 0, HAIR: 1, EYE: 2, LID: 3, BROW: 4, MOUTH: 5, TEETH: 6, TONGUE: 7, SHIRT: 8, COLLAR: 9, VEST: 10, HAND: 11, TROU: 12, SHOE: 13, SOLE: 14, WATCH: 15, LASH: 16 };
const SH = [.178, 1.272, -.008], EYE = [.064, 1.615, .103];

function dress(mat, d, shells) {
  const [HX, HN, HT] = d.frame;
  mat.onBeforeCompile = s => {
    s.uniforms.uTime = mat.userData.time; s.uniforms.uRim = mat.userData.rim; s.uniforms.uFlash = mat.userData.flash;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 aC; attribute float aM; varying vec4 vC; flat varying float vM; varying vec3 vB; varying float vS;
uniform float uTime;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vC = aC; vM = aM; vB = position; vS = 0.;
${shells ? `{ float k = float(gl_InstanceID + 1) / ${shells.toFixed(1)}; vS = k; float topp = aC.g; float dens = aC.r;
  float L = mix(.0042, .0150, topp) * smoothstep(.02, .55, dens); vec3 nn = normalize(normal + vec3(0., .10, .34) * topp * k);
  transformed += nn * L * k; }` : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vC; flat varying float vM; varying vec3 vB; varying float vS; uniform float uTime; uniform vec3 uRim; uniform float uFlash;
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
const vec3 HX=${v3s(HX)}, HN=${v3s(HN)}, HT=${v3s(HT)}, SHO=${v3s(SH)}, EYC=${v3s(EYE)};
vec2 armUV(vec3 b){ vec3 q = vec3(abs(b.x), b.yz) - SHO; float t = dot(q, HX); vec3 o = q - HX*t; return vec2(atan(dot(o,HT), -dot(o,HN)) * .062, t); }
vec3 floral(vec2 uv){ vec3 paper = ${lin('#E9EFFC')}, a = ${lin('#4469C4')}, b2 = ${lin('#7FA4EA')}, c2 = ${lin('#22346E')}, avg = ${lin('#BCCBEE')};
  vec2 g = uv / .0150; float fw = max(length(dFdx(g)), length(dFdy(g))); vec3 col = paper; float w = clamp(fw, .02, .5);
  for (int k = 0; k < 3; k++) { vec2 q = g * (k == 2 ? 1.9 : 1.) + vec2(float(k) * .5, float(k) * .37); vec2 id = floor(q), f = fract(q) - .5;
    float r1 = h12(id + float(k) * 17.), r2 = h12(id.yx + 5.3 + float(k)); f -= (vec2(r1, r2) - .5) * .42; float an = atan(f.y, f.x), r = length(f);
    float shape = k == 2 ? r - .17 : r - (.215 + .105 * cos(5. * an + r1 * 6.283)); float ink = smoothstep(w * .6, -w * .6, shape) * step(k == 2 ? .30 : .12, r2);
    vec3 ic = k == 0 ? mix(a, c2, step(.72, r1)) : k == 1 ? b2 : mix(c2, a, r1); col = mix(col, ic, ink * .95);
    if (k == 0) col = mix(col, paper, smoothstep(w * .5, -w * .5, r - .055) * ink); }
  return mix(col, avg, smoothstep(.16, .55, fw)); }
float jH = 0., jRough = .8, jMetal = 0., jSkin = 0., jEye = 0., jSheen = 0.;
vec3 pN(vec3 sp, vec3 sn, vec2 dH){ vec3 sx = dFdx(sp), sy = dFdy(sp); vec3 r1 = cross(sy, sn), r2 = cross(sn, sx); float det = dot(sx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dH.x * r1 + dH.y * r2); return normalize(abs(det) * sn - g); }
`)
      .replace('#include <color_fragment>', `{
  vec3 b = vB; vec3 c = vec3(1.); float m = vM; vec3 skin = ${lin('#F2C4B0')};
  if (m < .5 || m == 11. || m == 3.) { skin = mix(skin, ${lin('#E99487')}, vC.r * (m < .5 ? .62 : .5)); skin = mix(skin, ${lin('#CF7470')}, vC.g * .62); c = skin; jRough = .56; jSkin = 1.;
    if (m == 3.) c = mix(c, ${lin('#D99F8E')}, .35); }
  else if (m == 1.) { float dir = n3(vec3(b.x * 260., b.y * 60., b.z * 90.)); vec3 hair = mix(${lin('#7C6149')}, ${lin('#B4956F')}, .25 + .75 * dir); hair = mix(hair, ${lin('#A08263')}, .35);
    hair = mix(mix(hair, skin, .30), hair, vC.g); c = mix(skin, hair, smoothstep(.0, .62, vC.r)); jRough = .72; jSheen = .5;
    ${shells ? `float t = vS; vec3 q = b - vec3(0., .0, .014) * t * vC.g; float a1 = n3(q * vec3(330., 230., 330.)); float a2 = h13(floor(q * 420.)); float str = mix(a1, a2, .35);
      if (str < mix(.18, .80, t) || vC.r < .10 + .5 * t * (1. - a1)) discard; c = mix(hair * .74, hair * 1.22, t * .9 + a2 * .1);` : ''} }
  else if (m == 2.) { vec3 e = normalize(b - vec3(sign(b.x) * EYC.x, EYC.yz)); float r = acos(clamp(e.z, -1., 1.)), an = atan(e.y, e.x); float w = fwidth(r);
    c = mix(${lin('#FBFBFA')}, ${lin('#F0CFC8')}, smoothstep(.65, 1.15, r)); float iris = smoothstep(.545 + w, .545 - w, r); float ray = .5 + .5 * sin(an * 21. + 3. * sin(an * 5.));
    vec3 ic = mix(${lin('#4E7F9E')}, ${lin('#A9CBDD')}, smoothstep(.52, .25, r) * (.45 + .55 * ray)); ic = mix(ic, ${lin('#1F3C52')}, smoothstep(.43, .54, r)); ic = mix(ic, ${lin('#8E8B6A')}, smoothstep(.32, .23, r) * .35);
    c = mix(c, ic, iris); c = mix(c, vec3(.006, .007, .012), smoothstep(.245 + w, .245 - w, r)); jRough = .08; jEye = 1.; }
  else if (m == 4.) { c = mix(${lin('#85664A')}, ${lin('#A98766')}, n3(vec3(b.x * 420., b.y * 260., 1.))); jRough = .85; }
  else if (m == 5.) { c = ${lin('#5E1B22')}; jRough = .5; }
  else if (m == 6.) { c = ${lin('#FFFDF8')}; jRough = .22; }
  else if (m == 7.) { c = ${lin('#D86A6E')}; jRough = .38; }
  else if (m == 8. || m == 9.) { vec2 uv = m == 9. ? vec2(atan(b.x, b.z + .03) * .10, length(vec2(b.x, b.z + .03)) * .6 + b.y) : (abs(b.x) > .212 && b.y > .9) ? armUV(b) : vec2(atan(b.x, b.z + .01) * .17, b.y);
    c = floral(uv); jRough = .82; jSheen = .25; }
  else if (m == 10.) { float an = atan(b.x, b.z + .01); vec2 uv = vec2(an * .175, b.y); float cu = fract(uv.x / .0088) - .5; float st = cos(6.2832 * (uv.y / .0074 + abs(cu) * 1.15)) * .5 + cos(6.2832 * cu) * .75;
    float hem = vC.r * (1. - vC.g) * (1. - vC.b); float rib = 0.; if (vC.g > .5) { float sd = sign(b.x); rib = (b.y * .905 + abs(b.x) * .425); } else if (vC.b > .5) { vec3 q = vec3(abs(b.x) - .222, b.y - 1.262, b.z + .01); rib = atan(q.z, q.y - q.x * .45) * .075; } else rib = uv.x;
    float ribh = cos(6.2832 * rib / .0098); float k = step(.5, vC.r); float fw = max(length(dFdx(uv)), length(dFdy(uv))) / .0088; float fade = 1. - smoothstep(.28, .62, fw);
    jH = mix(st * .00042, ribh * .0011, k) * fade; vec3 navy = ${lin('#212A47')}; c = mix(navy, navy * .72, mix(.5 - .4 * st, .5 - .5 * ribh, k) * fade * .8 + .25 * (1. - fade)); jRough = .92; jSheen = 1.; }
  else if (m == 12.) { c = ${lin('#2B2F3B')}; jRough = .78; jSheen = .7; float tw = sin((b.x + b.y * 1.4) * 1900.); jH = tw * .00006 * (1. - smoothstep(.0004, .0012, length(fwidth(b)))); }
  else if (m == 13.) { c = ${lin('#F7F8FA')}; jRough = .42; }
  else if (m == 14.) { c = ${lin('#E4E9F0')}; jRough = .6; if (abs(b.y - .0245) < .0016) c *= .82; }
  else if (m == 15.) { c = ${lin('#C9D2DC')}; jRough = .26; jMetal = .92; }
  else if (m == 16.) { c = ${lin('#5B4033')}; jRough = .8; }
  diffuseColor.rgb = c; }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = jRough;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = jMetal;')
      .replace('#include <normal_fragment_maps>', `if (jH != 0. || vM == 10.) normal = pN(-vViewPosition, normal, vec2(dFdx(jH), dFdy(jH)));`)
      .replace('#include <emissivemap_fragment>', `{ vec3 vv = normalize(vViewPosition); float fr = pow(1. - clamp(dot(normal, vv), 0., 1.), 3.2); float up = .5 + .5 * normal.y;
  totalEmissiveRadiance += uRim * fr * (.35 + .65 * up) * (1. - jEye) * mix(.35, 1., vC.a);
  totalEmissiveRadiance += diffuseColor.rgb * vec3(.20, .055, .035) * jSkin * (.35 + .65 * fr);
  totalEmissiveRadiance += diffuseColor.rgb * jSheen * fr * .55;
  if (jEye > .5) { float g = dot(normal, normalize(vec3(-.42, .50, .76))); totalEmissiveRadiance += vec3(1.) * smoothstep(.972, .980, g) + vec3(.35) * smoothstep(.986, .992, dot(normal, normalize(vec3(.38, -.30, .87)))); }
  totalEmissiveRadiance += vec3(uFlash); }`)
      .replace('#include <aomap_fragment>', `{ float ao = mix(.30, 1., vC.a); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(.72, 1., ao); }`);
  };
  mat.customProgramCacheKey = () => 'jakke' + shells;
}

// ------------------------------------------------------------------ run cycle (0 = left foot strikes)
const PH = [0, .12, .25, .36, .48, .60, .74, .86, .94];
const K = {
  thigh: [34, 16, -8, -27, -10, 26, 60, 56, 43], knee: [14, 40, 32, 13, 66, 112, 100, 46, 16],
  foot: [6, 14, 14, -30, -24, -8, 4, 8, 9], toe: [0, 0, 14, 26, 4, 0, 0, 0, 0]
};
function cyc(a, p) { // periodic Catmull-Rom on uneven keys
  p -= Math.floor(p); const n = PH.length; let i = n - 1; for (let k = 0; k < n; k++) if (p < PH[k]) { i = k - 1; break; } if (i < 0) i = n - 1;
  const at = k => PH[((k % n) + n) % n] + Math.floor(k / n), v = k => a[((k % n) + n) % n];
  const t0 = at(i - 1), t1 = at(i), t2 = at(i + 1), t3 = at(i + 2), u = (p - t1) / (t2 - t1), h = t2 - t1;
  const m1 = (v(i + 1) - v(i - 1)) / (t2 - t0) * h, m2 = (v(i + 2) - v(i)) / (t3 - t1) * h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * v(i) + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * v(i + 1) + (u3 - u2) * m2;
}
const HANDS = { // curl in degrees: thumb, index, middle, ring, little (two joints each)
  relax: [8, 14, 16, 24, 22, 30, 26, 34, 30, 38], fist: [34, 42, 72, 84, 76, 88, 78, 90, 78, 90], point: [40, 48, -3, 3, 80, 94, 84, 96, 84, 96],
  open: [-16, -6, -5, 5, -3, 5, -1, 6, 2, 8], run: [24, 34, 54, 66, 58, 70, 60, 72, 62, 74], grip: [30, 40, 58, 70, 60, 74, 60, 74, 60, 74], thumb: [-26, -10, 80, 94, 84, 96, 86, 96, 86, 96]
};

export class Jakke {
  constructor(d, { shells = 12, shadow = true } = {}) {
    this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body); this.d = d;
    // geometry
    const n = d.v, { P, N, I, C, SI, SW } = d, aM = new Float32Array(n), range = {};
    for (const [name, a, c] of d.parts) { range[name] = [a * 3, c * 3]; for (let i = a * 3; i < (a + c) * 3; i++) aM[I[i]] = M[name]; }
    const attr = g => { g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('aC', new T.BufferAttribute(C, 4, true)); g.setAttribute('aM', new T.BufferAttribute(aM, 1));
      g.setAttribute('skinIndex', new T.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(SW, 4, true)); return g; };
    const g = attr(new T.BufferGeometry()); g.setIndex(new T.BufferAttribute(I, 1));
    // skeleton: every bone keeps world-aligned axes in the bind pose
    this.b = {}; const bones = []; d.bones.forEach(([name, par, x, y, z]) => { const o = new T.Bone(); o.name = name; const q = par < 0 ? [0, 0, 0] : d.bones[par].slice(2); o.position.set(x - q[0], y - q[1], z - q[2]); o.userData.p0 = o.position.clone(); if (par >= 0) bones[par].add(o); bones.push(o); this.b[name] = o; });
    this.body.add(bones[0]); this.bones = bones; const sk = new T.Skeleton(bones); this.skeleton = sk;
    const share = { time: { value: 0 }, rim: { value: new T.Color(.10, .22, .42) }, flash: { value: 0 } }; this.u = share;
    const mk = sh => { const m = new T.MeshStandardMaterial({ roughness: .8, envMapIntensity: .55 }); Object.assign(m.userData, share); dress(m, d, sh); return m; };
    this.mat = mk(0); const mesh = new T.SkinnedMesh(g, this.mat); mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = shadow; this.body.add(mesh); this.body.updateMatrixWorld(true); mesh.bind(sk); this.mesh = mesh;
    if (shells) { const h = attr(new T.InstancedBufferGeometry()); h.instanceCount = shells; h.setIndex(new T.BufferAttribute(I.slice(range.HAIR[0], range.HAIR[0] + range.HAIR[1]), 1)); const hm = new T.SkinnedMesh(h, mk(shells)); hm.frustumCulled = false; hm.receiveShadow = shadow; this.body.add(hm); hm.bind(sk, mesh.bindMatrix); this.hair = hm; }
    // constants
    const f = d.frame.map(a => new V3(...a)); this.HX = f[0]; this.HN = f[1]; this.HT = f[2];
    this.SH = new V3(...SH); this.basis0 = { L: new T.Matrix4().makeBasis(f[0], f[1], f[2]).invert(), R: null }; const mx = v => new V3(-v.x, v.y, v.z); this.mx = mx;
    this.basis0.R = new T.Matrix4().makeBasis(mx(f[0]), mx(f[1]), mx(f[2])).invert(); // left-handed basis, only used in pairs
    const P0 = nme => new V3(...d.bones.find(b => b[0] === nme).slice(2)); this.L1 = P0('upL').distanceTo(P0('foreL')); this.L2 = P0('foreL').distanceTo(P0('handL'));
    this.fing = { L: [], R: [] }; const fn = ['th', 'ix', 'md', 'rg', 'pk'];
    for (const s of ['L', 'R']) d.finger.forEach((F, i) => { for (let k = 0; k < 2; k++) { const dir = new V3(...F[k + 1]).sub(new V3(...F[k])).normalize(); let ax = dir.clone().cross(this.HN).normalize(); if (s === 'R') ax = new V3(ax.x, -ax.y, -ax.z); this.fing[s].push([this.b[fn[i] + (k + 1) + s], ax]); } });
    // state
    this.phase = 0; this.t = 0; this.run = 0; this.speed = 0; this.lean = 0; this.turn = 0; this.brake = 0; this.air = 0; this.crouch = 0; this.blinkT = 1.5; this.blink = 0; this.smileJaw = 0; this.browUp = 0;
    this.hand = { L: HANDS.relax.slice(), R: HANDS.relax.slice() }; this.handGoal = { L: 'relax', R: 'relax' };
    this.arm = { L: { w: 0, goal: 0, p: new V3(), pole: new V3(.25, -.8, -.55), k: 9 }, R: { w: 0, goal: 0, p: new V3(), pole: new V3(-.25, -.8, -.55), k: 9 } };
    this.look = { p: new V3(0, 1.5, 5), w: 1, yaw: 0, pitch: 0, ey: 0, ep: 0 }; this.wave = 0; this.waveGoal = 0; this.cheer = 0; this.cheerGoal = 0; this.sac = new V3(); this.sacT = 0; this.twist = 0; this.pose = { ride: 0, rideGoal: 0 }; this.lift = 0;
  }
  // skelettets hjälpare
  e(name, x, y, z, w = 1) { const q = _q1.setFromEuler(_e.set(x * D2R, y * D2R, z * D2R, 'YXZ')); const o = this.b[name].quaternion; w >= 1 ? o.copy(q) : o.slerp(q, w); }
  aim(side, p, w = 1, hand = 'point') { const a = this.arm[side]; a.p.copy(p); a.goal = w; if (w > 0) this.handGoal[side] = hand; else this.handGoal[side] = 'relax'; }
  relaxArms() { for (const s of ['L', 'R']) { this.arm[s].goal = 0; this.handGoal[s] = 'relax'; } }

  update(dt, t) {
    dt = Math.min(dt, .05); this.t += dt; const b = this.b, tt = this.t; this.u.time.value = tt;
    const sp = Math.abs(this.speed), runGoal = smooth(.15, 2.2, sp); this.run = damp(this.run, runGoal, runGoal > this.run ? 12 : 9, dt); const R = this.run;
    const cad = clamp(1.35 + sp * .20, 1.35, 3.6); this.phase += dt * cad * (this.speed < -.01 ? -1 : 1) * (R > .02 ? 1 : 0); const ph = this.phase;
    this.wave = damp(this.wave, this.waveGoal, 8, dt); this.cheer = damp(this.cheer, this.cheerGoal, 9, dt); this.pose.ride = damp(this.pose.ride, this.pose.rideGoal, 6, dt); const ride = this.pose.ride;
    const breathe = Math.sin(tt * 1.9), sway = Math.sin(tt * .8), I = 1 - R, amp = lerp(.72, 1.12, smooth(2, 11, sp)), air = this.air, sk = this.brake, cr = this.crouch;
    // ben
    for (const s of ['L', 'R']) {
      const m = s === 'L' ? 1 : -1, p = ph + (s === 'L' ? 0 : .5);
      let th = cyc(K.thigh, p) * amp * R, kn = Math.max(4, cyc(K.knee, p) * lerp(.8, 1.05, amp)) * R, ft = cyc(K.foot, p) * R, toe = cyc(K.toe, p) * R, ab = 0;
      // idle: easy stance with weight on one leg
      th += I * (s === 'L' ? 5 + sway * 1.5 : -3 + sway * 1.2); kn += I * (s === 'L' ? 9 - sway * 2 : 4 + sway * 1.5); ft += I * (s === 'L' ? 3 : 6) * .8; ab += I * 5;
      if (sk > .001) { th = lerp(th, s === 'L' ? 52 : 10, sk); kn = lerp(kn, s === 'L' ? 18 : 62, sk); ft = lerp(ft, s === 'L' ? 16 : 34, sk); ab = lerp(ab, 9, sk); }
      if (cr > .001) { th = lerp(th, 62, cr); kn = lerp(kn, 104, cr); ft = lerp(ft, 42, cr); ab = lerp(ab, 10, cr); }
      if (air > .001) { th = lerp(th, s === 'L' ? 62 : -18, air); kn = lerp(kn, s === 'L' ? 82 : 58, air); ft = lerp(ft, -24, air); ab = lerp(ab, 10, air); }
      if (ride > .001) { const q = Math.sin(tt * 9 + (s === 'L' ? 0 : Math.PI)); th = lerp(th, 16 + q * 20, ride); kn = lerp(kn, 34 + Math.max(0, q) * 34, ride); ft = lerp(ft, 14, ride); ab = lerp(ab, 13, ride); }
      this.e('thigh' + s, -th, m * 3 * I, m * ab); this.e('shin' + s, kn, 0, 0); this.e('foot' + s, -ft, 0, -m * ab * .8); this.e('toe' + s, -toe, 0, 0);
    }
    // bål
    const s1 = Math.sin(ph * 2 * Math.PI + .9), roll = Math.sin(ph * 2 * Math.PI + .3) * 4.5 * R, lean = lerp(this.lean, -17, sk) + R * lerp(5, 15, smooth(1.5, 10, sp)) + cr * 26 - air * 5;
    this.e('hips', lean * .35, -s1 * 9 * R + sway * 2 * I, roll + sway * 1.6 * I); this.e('spine', lean * .35 + breathe * .5 * I, s1 * 8 * R, -roll * .6 - sway * 1.8 * I); this.e('chest', lean * .3 - breathe * .9 * I - this.cheer * 8, s1 * 12 * R + this.twist, -roll * .35 + sway * .5 * I);
    // armar
    for (const s of ['L', 'R']) {
      const m = s === 'L' ? 1 : -1, sw = Math.sin((ph + (s === 'L' ? .5 : 0)) * 2 * Math.PI + 1.25), run = R * (1 - sk * .8);
      let fx = lerp(4 + breathe * .8, sw * 46 * amp - 8, run), low = lerp(36 - breathe * .7, 34, run), el = lerp(16, 92 + sw * 13, run), yaw = lerp(4, 16, run);
      fx = lerp(fx, 20, sk * .8); low = lerp(low, -6, sk * .8); el = lerp(el, 40, sk * .8);
      if (air > .001) { fx = lerp(fx, s === 'L' ? -30 : 48, air); low = lerp(low, -26, air); el = lerp(el, 46, air); }
      if (cr > .001) { fx = lerp(fx, -34, cr); low = lerp(low, 26, cr); el = lerp(el, 30, cr); }
      if (ride > .001) { const q = Math.sin(tt * 4.6 + m); fx = lerp(fx, 6 + q * 7, ride); low = lerp(low, -34 + q * 9 * m, ride); el = lerp(el, 24, ride); yaw = lerp(yaw, 0, ride); }
      _qa.setFromEuler(_e.set(-fx * D2R, m * yaw * D2R * .4, -m * low * D2R, 'YXZ')); let ax = _v1.copy(this.HN); if (m < 0) ax.set(ax.x, -ax.y, -ax.z); _qb.setFromAxisAngle(ax, el * D2R * 1); this.b['clav' + s].quaternion.identity();
      if (m < 0) { _qb.setFromAxisAngle(_v1.set(this.HN.x, -this.HN.y, -this.HN.z), el * D2R); }
      // cheer: both arms high
      if (this.cheer > .002) { const c = this.cheer, q = Math.sin(tt * 11 + (m > 0 ? 0 : .6)) * 7; _qc.setFromEuler(_e.set(-14 * D2R, 0, m * (112 + q) * D2R, 'YXZ')); _qa.slerp(_qc, c); _qd.setFromAxisAngle(ax, 34 * D2R); _qb.slerp(_qd, c); this.e('clav' + s, 0, 0, m * 16 * c); }
      b['up' + s].quaternion.copy(_qa); b['fore' + s].quaternion.copy(_qb); b['hand' + s].quaternion.identity();
    }
    this.e('neck', -lean * .32 + this.cheer * -6, -s1 * 5 * R, roll * .4); this.e('head', -lean * .34, -s1 * 4 * R, roll * .25 + sway * 1.1 * I);
    // höjd: lägsta foten ska nå marken, med svävfas när han springer
    this.body.position.y = 0; this.root.updateWorldMatrix(true, false); this.body.updateMatrixWorld(true); const inv = _m1.copy(this.root.matrixWorld).invert(); let low = 9;
    for (const s of ['L', 'R']) for (const [bn, o] of SOLE) { _v1.set(o[0] * (s === 'L' ? 1 : -1), o[1], o[2]).applyMatrix4(b[bn + s].matrixWorld).applyMatrix4(inv); low = Math.min(low, _v1.y); }
    const fl = Math.max(0, Math.sin((ph * 2 - .32) * 2 * Math.PI)) * .085 * R * amp * (1 - sk); this.body.position.y = -low + fl + this.lift; this.body.updateMatrixWorld(true);
    // armar mot mål (peka, dra, hålla)
    for (const s of ['L', 'R']) { const a = this.arm[s]; a.w = damp(a.w, a.goal, a.goal > a.w ? a.k : 10, dt); if (a.w > .003) this.reach(s, a); }
    if (this.wave > .003) { const q = Math.sin(tt * 9); _w.p.set(-.40 + q * .075, .545 - Math.abs(q) * .012, .16).applyMatrix4(b.chest.matrixWorld); _w.w = this.wave; this.reach('R', _w); }
    this.gaze(dt, sp); this.fingers(dt, R); this.face(dt);
    this.body.updateMatrixWorld(true);
  }
  reach(s, a) {
    const m = s === 'L' ? 1 : -1, clav = this.b['clav' + s], up = this.b['up' + s], fore = this.b['fore' + s], hand = this.b['hand' + s];
    // nyckelbenet hjälper till uppåt
    _m2.copy(this.b.chest.matrixWorld).invert(); _v1.copy(a.p).applyMatrix4(_m2); const S0 = _v2.copy(clav.userData.p0).add(up.userData.p0); _v3.copy(_v1).sub(S0).normalize(); this.e('clav' + s, 0, m * _v3.z * -8, m * clamp(_v3.y * 20 + 4, -6, 22) , a.w); clav.updateMatrixWorld(true);
    _m2.copy(clav.matrixWorld).invert(); const D = _v1.copy(a.p).applyMatrix4(_m2).sub(up.userData.p0); let d = D.length(); D.divideScalar(d); d = clamp(d, .16, (this.L1 + this.L2) * .992);
    const P = _v2.set(a.pole.x, a.pole.y, a.pole.z); P.addScaledVector(D, -P.dot(D)).normalize(); const cA = clamp((this.L1 * this.L1 + d * d - this.L2 * this.L2) / (2 * this.L1 * d), -1, 1), sA = Math.sqrt(1 - cA * cA);
    const U = _v3.copy(D).multiplyScalar(cA).addScaledVector(P, sA).normalize(), W = _v4.copy(D).multiplyScalar(d).addScaledVector(U, -this.L1).normalize(); const ang = Math.acos(clamp(U.dot(W), -1, 1));
    const Tn = _v5.copy(P).negate().addScaledVector(U, P.dot(U)).normalize(), Nn = _v6.copy(U).cross(Tn); if (m < 0) Nn.negate();
    _m3.makeBasis(U, Nn, Tn).multiply(this.basis0[s]); _qa.setFromRotationMatrix(_m3); up.quaternion.slerp(_qa, a.w);
    _v6.copy(this.HN); if (m < 0) _v6.set(_v6.x, -_v6.y, -_v6.z); _qb.setFromAxisAngle(_v6, ang); fore.quaternion.slerp(_qb, a.w);
    _v6.copy(this.HX); if (m < 0) _v6.x *= -1; _qc.setFromAxisAngle(_v6, m * (a.twist ?? -34) * D2R * -1); hand.quaternion.slerp(_qc, a.w); clav.updateMatrixWorld(true);
  }
  gaze(dt, sp) {
    const L = this.look, neck = this.b.neck, head = this.b.head; neck.updateWorldMatrix(false, true); _m2.copy(this.b.chest.matrixWorld).invert(); _v1.copy(L.p).applyMatrix4(_m2); _v2.set(0, .49, .02); _v1.sub(_v2);
    let y = Math.atan2(_v1.x, Math.max(_v1.z, -.2 + .001)), p = Math.atan2(_v1.y, Math.hypot(_v1.x, _v1.z)); if (_v1.z < 0) y = clamp(y, -1.2, 1.2); y = clamp(y, -1.15, 1.15) * L.w; p = clamp(p, -.62, .75) * L.w;
    L.yaw = damp(L.yaw, y, 7, dt); L.pitch = damp(L.pitch, p, 7, dt); const w = L.w;
    _qa.setFromEuler(_e.set(-L.pitch * .32, L.yaw * .36, 0, 'YXZ')); neck.quaternion.slerp(_qa, w * .85); _qa.setFromEuler(_e.set(-L.pitch * .46, L.yaw * .46, -L.yaw * .06, 'YXZ')); head.quaternion.slerp(_qa, w * .9); neck.updateMatrixWorld(true);
    // ögonen leder, med små ryck
    this.sacT -= dt; if (this.sacT < 0) { this.sacT = .5 + Math.random() * 1.8; this.sac.set((Math.random() - .5) * .10, (Math.random() - .5) * .05, 0); }
    _m2.copy(head.matrixWorld).invert(); _v1.copy(L.p).applyMatrix4(_m2); _v1.y -= .19; const ey = clamp(Math.atan2(_v1.x, Math.max(_v1.z, .25)) + this.sac.x, -.44, .44) * w, ep = clamp(Math.atan2(_v1.y, Math.hypot(_v1.x, _v1.z)) + this.sac.y, -.30, .26) * w;
    L.ey = damp(L.ey, ey, 22, dt); L.ep = damp(L.ep, ep, 22, dt); for (const s of ['L', 'R']) this.b['eye' + s].quaternion.setFromEuler(_e.set(-L.ep, L.ey, 0, 'YXZ'));
  }
  fingers(dt, R) {
    for (const s of ['L', 'R']) { const h = this.hand[s], g = HANDS[this.cheer > .4 ? 'fist' : s === 'R' && this.wave > .3 ? 'open' : this.arm[s].goal > .2 ? this.handGoal[s] : this.air > .4 ? 'open' : R > .35 ? 'run' : this.handGoal[s] === 'point' ? 'relax' : this.handGoal[s]] || HANDS.relax;
      for (let i = 0; i < 10; i++) { h[i] = damp(h[i], g[i], 13, dt); const [bn, ax] = this.fing[s][i]; bn.quaternion.setFromAxisAngle(ax, h[i] * D2R); } }
  }
  face(dt) {
    this.blinkT -= dt; if (this.blinkT < 0) { this.blinkT = Math.random() < .18 ? .22 : 1.8 + Math.random() * 3.4; this.blink = 1; } this.blink = Math.max(0, this.blink - dt * 7.5); const c = Math.sin(clamp(this.blink, 0, 1) * Math.PI), sq = clamp(this.cheer * .22 + this.pose.ride * .1, 0, .4);
    for (const s of ['L', 'R']) { this.e('lid' + s, 74 * Math.max(c, sq), 0, 0); const br = this.b['brow' + s]; br.position.copy(br.userData.p0); br.position.y += .0095 * this.browUp - .004 * c; }
    this.e('jaw', this.smileJaw * 9 + Math.sin(this.t * 1.9) * .4 + this.cheer * 9, 0, 0);
  }
  // punkt i världen för en fingertopp (används av effekter)
  tip(s, out) { return out.set(0, 0, 0).applyMatrix4(this.b['ix2' + s].matrixWorld); }
}
const _w = { w: 0, p: new V3(), pole: new V3(-.75, -.62, -.05), twist: 62 };
const SOLE = [['foot', [0, -.090, -.075]], ['foot', [.02, -.088, .06]], ['toe', [0, -.032, .045]], ['toe', [0, -.030, 0]]];
const _q1 = new Q(), _qa = new Q(), _qb = new Q(), _qc = new Q(), _qd = new Q(), _e = new T.Euler(), _v1 = new V3(), _v2 = new V3(), _v3 = new V3(), _v4 = new V3(), _v5 = new V3(), _v6 = new V3(), _m1 = new T.Matrix4(), _m2 = new T.Matrix4(), _m3 = new T.Matrix4();
export { clamp, lerp, smooth, HANDS };
