// Ritar 3D-scenen till en egen yta och lägger sedan upp den färdiga bilden på duken i ett enda svep.
// Webbläsarens inbyggda kantutjämning och djupminne gav trasiga block i figuren på en del datorers grafikkort.
// Här används de inte: kanterna mjukas i sista steget, och duken får aldrig en halvfärdig bild.
import * as T from 'three';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';

export class Bild {
  constructor() {
    const t = this.yta = new T.WebGLRenderTarget(2, 2, { samples: 0, stencilBuffer: false, depthTexture: new T.DepthTexture(2, 2, T.FloatType), minFilter: T.LinearFilter, magFilter: T.LinearFilter, colorSpace: T.SRGBColorSpace, internalFormat: 'RGBA8' });
    t.isXRRenderTarget = true; // färgerna räknas som på duken (ton och sRGB), inte som i ett mellansteg
    const u = this.u = { tDiffuse: { value: t.texture }, resolution: { value: new T.Vector2(1, 1) } }; let fs = FXAAShader.fragmentShader;
    const a = fs.indexOf('float SampleLuminance( sampler2D tex2D, vec2 uv ) {'), b = fs.indexOf('}', a); if (a < 0) throw new Error('fxaa');
    fs = fs.slice(0, a) + 'float SampleLuminance( sampler2D tex2D, vec2 uv ) { vec4 c = texture2D( tex2D, uv ); return dot( c.rgb, vec3( 0.3, 0.59, 0.11 ) ) + ( 1. - c.a ) * 1.6; ' + fs.slice(b); // genomskinligt räknas som ljusare än allt, så att figurens kant alltid mjukas
    this.scen = new T.Scene(); this.kam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); const q = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, vertexShader: FXAAShader.vertexShader, fragmentShader: fs, depthTest: false, depthWrite: false, blending: T.NoBlending, toneMapped: false })); q.frustumCulled = false; this.scen.add(q);
  }
  storlek(r) { const v = r.getDrawingBufferSize(new T.Vector2()); if (v.x === this.yta.width && v.y === this.yta.height) return; this.yta.setSize(v.x, v.y); this.u.resolution.value.set(1 / v.x, 1 / v.y); }
  rita(r, scen, kam) { r.setRenderTarget(this.yta); r.render(scen, kam); r.setRenderTarget(null); r.render(this.scen, this.kam); }
}
