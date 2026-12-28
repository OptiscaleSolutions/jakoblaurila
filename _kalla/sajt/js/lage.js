// Vilken version passar enheten? '3d' ritas av besökarens dator, 'film' är samma springtur färdigritad.
const save = v => { try { localStorage.setItem('version', v); } catch (e) { /* privat läge */ } }, load = () => { try { return localStorage.getItem('version') || ''; } catch (e) { return ''; } }, DYGN = 864e5;

export const minns = (lage, val) => save(val ? lage + '!' : `${lage}:${Date.now()}`); // val: besökaren har valt själv
export const valt = () => load().endsWith('!');
export function valj() {
  const q = fraga(); if (q === '3d' || q === 'film') { minns(q, true); return q; }
  const s = load(), m = s.match(/^(3d|film)(!|:(\d+))$/); if (m && (m[2] === '!' || Date.now() - m[3] < 30 * DYGN)) return m[1];
  const lage = prova(); minns(lage); return lage;
}
const fraga = () => new URLSearchParams(location.search).get('version'), mjukvara = gl => { const d = gl.getExtension('WEBGL_debug_renderer_info'); return /swiftshader|llvmpipe|software|basic render/i.test(String(gl.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : gl.RENDERER))); };
// den vanliga sidan: 3D om det finns ett grafikkort. Annars skulle processorn få rita allt, så då visas samma sida med stillbilder
export function kan3d() {
  if (fraga() === '3d') return true;
  let gl; try { gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); return !!gl && !mjukvara(gl); } catch (e) { return false; } finally { if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
function prova() { // en bråkdels sekund: kan webbläsaren 3D, ritar grafikkortet (inte processorn), och är det snabbt nog?
  const n = navigator, mobil = matchMedia('(pointer: coarse)').matches; if ((n.hardwareConcurrency || 8) < (mobil ? 4 : 6) || (n.deviceMemory || 8) < (mobil ? 4 : 8)) return 'film'; // filmen är alltid lättast, så 3D är bara för enheter med gott om kraft
  let gl; try { const c = document.createElement('canvas'); c.width = c.height = 512; gl = c.getContext('webgl2', { antialias: false, depth: false, failIfMajorPerformanceCaveat: true, powerPreference: 'high-performance' }); if (!gl) return 'film';
    if (mjukvara(gl)) return 'film';
    const ms = tid(gl); return ms > 0 && ms < (mobil ? 14 : 8) ? '3d' : 'film';
  } catch (e) { return 'film'; } finally { if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
export function tid(gl) { // hur många millisekunder ett bestämt räknearbete tar för grafikkortet
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;uniform float a;out vec4 c;void main(){vec4 v=vec4(gl_FragCoord.xy*.01,a,1.);for(int i=0;i<220;i++)v=fract(v.yzwx*1.37+v*v.zwxy*.71+.13);c=v;}']]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return -1; gl.useProgram(p); const u = gl.getUniformLocation(p, 'a'), px = new Uint8Array(4); let b = 1e9;
  for (let i = 0; i < 5; i++) { const t = performance.now(); gl.uniform1f(u, i * .1); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const ms = performance.now() - t; if (i) b = Math.min(b, ms); if (i && ms > 80) break; } return b;
}
