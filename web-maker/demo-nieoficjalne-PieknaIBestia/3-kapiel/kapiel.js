// Kąpiel (WebGL2): piana z tysięcy kęp bąbelków, krople jak soczewki, para i lustro wody.
// Jeden wspólny kontekst rysuje wszystkie sceny, gotowa klatka trafia na zwykłe płótno 2D.
// Pracuje tylko scena najbliżej środka ekranu, pozostałe pokazują ostatnią klatkę.
// Każda kępa to osobny kawałek z wysokością: strumień ją spycha, kępy wpadają na siebie, spiętrzają się, spływają i pękają.
const los = (a = 1, b = 0) => b + Math.random() * (a - b), ogr = (x, a, b) => Math.min(b, Math.max(a, x)), gladko = (a, b, x) => { const t = ogr((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
const NAROZE = 'const vec2 Q[4] = vec2[4](vec2(-1,-1), vec2(1,-1), vec2(-1,1), vec2(1,1));'
// 1. Atlas: siedem kęp z drobnych kulek i jedna duża bańka
const VA = `#version 300 es
precision highp float; layout(location=0) in vec4 a; layout(location=1) in vec4 b; out vec2 q; out vec4 k; flat out float fl; ${NAROZE}
void main(){ q = Q[gl_VertexID]; k = b; fl = a.w; gl_Position = vec4(a.xy + q * a.z * vec2(.5, 1.), 0., 1.); }`
const FA = `#version 300 es
precision highp float; in vec2 q; in vec4 k; flat in float fl; out vec4 o;
void main(){ float r = dot(q, q); if (r > 1.) discard; float z = sqrt(1. - r), h = k.z + z * k.w; vec3 kop = normalize(vec3(k.xy, .75)), n = fl > .1 ? vec3(q, z) : normalize(vec3(q, z) * .25 + kop); o = vec4(n.xy * .5 + .5, h, fl > .1 ? fl : 1.); gl_FragDepth = 1. - h; }`
// 2. Piana do bufora: normalna, wysokość, rodzaj (1 kępa, 0,5 bańka)
const VP = `#version 300 es
precision highp float; layout(location=0) in vec4 a; layout(location=1) in vec4 b; uniform vec2 uRes; out vec2 u, q; flat out vec4 k; flat out vec2 cs; ${NAROZE}
void main(){ q = Q[gl_VertexID]; float c = cos(b.y), s = sin(b.y); cs = vec2(c, s); vec2 p = a.xy + mat2(c, s, -s, c) * q * a.z; float t = b.x; u = (vec2(mod(t, 4.), floor(t / 4.)) + q * .5 + .5) / vec2(4., 2.); k = vec4(a.w, a.z, t, b.z); gl_Position = vec4(p / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`
const FP = `#version 300 es
precision highp float; in vec2 u, q; flat in vec4 k; flat in vec2 cs; uniform sampler2D uA; out vec4 o;
void main(){ vec4 t = texture(uA, u); if (t.a < .4) discard; vec2 n = t.xy * 2. - 1.; n = mat2(cs.x, cs.y, -cs.y, cs.x) * n; float h = k.x + t.z * k.y * .62; o = vec4(n, h, k.z > 6.5 ? .5 + .09 * k.w : max(t.a, .66)); gl_FragDepth = clamp(1. - h / 260., 0., 1.); }`
// 3. Krople do bufora: położenie w soczewce, promień, maska
const VK = `#version 300 es
precision highp float; layout(location=0) in vec4 a; layout(location=1) in vec4 b; uniform vec2 uRes; out vec2 q; flat out float r; flat out float sm; ${NAROZE}
void main(){ q = Q[gl_VertexID] * 1.15; r = a.z; sm = b.x; vec2 w = vec2(1., 1. + a.w); vec2 d = q * w * a.z; d.y -= a.w * a.z * .55; float c = cos(b.y), s = sin(b.y); d = mat2(c, s, -s, c) * d; gl_Position = vec4((a.xy + d) / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`
const FK = `#version 300 es
precision highp float; in vec2 q; flat in float r, sm; out vec4 o;
void main(){ vec2 p = q; float an = atan(p.y, p.x), w = 1. + .035 * sin(an * 2. + sm * 20.) + .03 * sin(an * 3. + sm * 47.); p.x /= mix(1., smoothstep(-1.9, .1, p.y), .6); float d = length(p) / w, a = 1. - smoothstep(1. - 1.4 / r, 1.02, d); if (a <= 0.) discard; o = vec4(p * a, r * a, a); }`
// 4. Składanie obrazu
const VS = `#version 300 es
${NAROZE} void main(){ gl_Position = vec4(Q[gl_VertexID], 0., 1.); }`
const FS = `#version 300 es
precision highp float;
uniform sampler2D uPi, uKr, uF1, uF2, uOd; uniform vec2 uRes; uniform float uSk, uT, uWoda, uPo, uMgla, uKlab; uniform vec4 uK1, uK2, uStr; uniform float uOy, uCiecie, uBrzeg; uniform vec2 uGest; uniform vec3 uT1, uT2; out vec4 o;
float gs(float a, float b, float x){ float t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }
vec4 pi_(vec2 p, float l){ return textureLod(uPi, vec2(p.x, uRes.y - p.y) / uRes, l); }
float sz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + 1., vec2(127.1, 311.7)))) * 43758.5); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
vec3 zdj(vec2 p, float l){
  float par = uMgla * (1. - gs(.15, .8, texture(uOd, p / uRes).r + (sz(p / 40.) - .5) * .12)); l += par * uGest.x;
  if (uBrzeg > -.5) return mix(uT1, uT2, gs(-.7, .7, p.y - uBrzeg - sin(p.x * .011 + uT * 1.1) * 1.6 - sin(p.x * .027 - uT * 1.7)));
  bool dr = uPo > .5 || p.y < uCiecie; vec3 a = vec3(0.);
  // Rozmycie za parą z kilku próbek, żeby nie było widać kwadratów
  float b1 = max(0., log2(float(textureSize(uF1, 0).x) / (uK1.z * uSk))), b2 = max(0., log2(float(textureSize(uF2, 0).x) / (uK2.z * uSk)));
  if (l > .03) { float r = (exp2(l) - 1.) * .66, w = max(0., l - 1.6); for (int i = 0; i < 9; i++) { float k = float(i) * 2.4; vec2 q = p + vec2(cos(k), sin(k)) * r * sqrt(float(i) / 8.); a += dr ? textureLod(uF2, (q - uK2.xy) / uK2.zw, b2 + w).rgb : textureLod(uF1, (q - uK1.xy) / uK1.zw, b1 + w).rgb; } a /= 9.; }
  else a = dr ? textureLod(uF2, (p - uK2.xy) / uK2.zw, b2).rgb : textureLod(uF1, (p - uK1.xy) / uK1.zw, b1).rgb;
  return mix(a, vec3(.9, .945, .955), par * (uGest.y + .1 * sz(p / 90.)));
}
float chm(vec2 q){ float s = 0., a = .5; mat2 M = mat2(.8, .6, -.6, .8) * 2.03; for (int i = 0; i < 5; i++){ s += a * sz(q); q = M * q + 3.7; a *= .5; } return s; }
float klab(vec2 p){ vec2 q = p / 230.; q.x -= uKlab * 3.4; q += .7 * vec2(sz(q * 1.7 + 4.), sz(q * 1.7 + 11.)); float n = chm(q + vec2(0., uT * .3)), x = p.x / uRes.x, f = uKlab * 3.9; return gs(-.3, .1, f - x - .6 + (n - .5) * .9) * gs(-.3, .1, x + 2.35 - f + (n - .5) * .9); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uSk - gl_FragCoord.y + uOy) / uSk;
  // Strumień prysznica marszczy wodę na szybie
  vec2 ds = p - uStr.xy; float ld = length(ds), sr = uStr.w * gs(uStr.z * 1.25, uStr.z * .2, ld), fa = 0.; vec2 zal = vec2(0.);
  if (sr > .01) { vec2 kier = ds / max(ld, 1.); float fz = fract(uT * 2.2), fy = fract(uT * 2.2 + .5), s1 = sz(p * .075 - kier * fz * 5.), s2 = sz(p * .075 - kier * fy * 5. + 31.), s3 = sz(p * .2 - vec2(0., uT * 14.)); fa = (mix(s1, s2, abs(fz * 2. - 1.)) * .75 + s3 * .35 - .52) * sr; zal = (kier * .6 + vec2(.2, .7)) * fa * 30.; }
  vec4 k = texture(uKr, vec2(p.x, uRes.y - p.y) / uRes); vec3 c = zdj(p + zal, 0.);
  c *= 1. - .22 * texture(uKr, vec2(p.x - 1.5, uRes.y - p.y + 3.) / uRes).a; c += max(0., fa) * .5 + sr * .025;
  if (k.a > .02) {
    vec2 q = k.xy / k.a; float d = min(length(q), 1.), r = k.z / k.a, dol = dot(q, normalize(vec2(.35, .9)));
    vec3 kr = zdj(p - q * r * (1.3 + 2.2 * d * d), .4);
    kr *= 1.03 - .42 * gs(.4, 1., d) * gs(-.1, .95, dol) - .12 * gs(.75, 1., d); kr += .2 * gs(.3, .9, d) * gs(.1, 1., -dol) + .1 * gs(.8, .1, length(q - vec2(.2, .45)));
    kr += gs(.3, .1, length((q - vec2(-.34, -.42)) * vec2(1., 1.25))) * gs(1.6, 3.5, r); c = mix(c, kr, k.a);
  }
  // Cień piany na zdjęciu
  float c1 = pi_(p - vec2(7., 11.), 3.).a, c2 = pi_(p - vec2(12., 26.), 5.).a; c *= 1. - .3 * gs(.1, .9, c1) - .2 * gs(.05, .8, c2);
  // Lustro wody
  float fl = uWoda + sin(p.x * .011 + uT * 1.1) * 2.4 + sin(p.x * .027 - uT * 1.7) * 1.3, pw = p.y - fl;
  if (pw > -1.) { vec3 w = vec3(.749, .902, .882); w -= .05 * gs(26., 0., pw); w += .16 * gs(2.6, .6, abs(pw - 1.4)); float cw = pi_(p - vec2(3., 12.), 3.5).a; w *= 1. - .16 * gs(.0, .8, cw); c = mix(c, w, gs(-1., .6, pw)); }
  // Piana
  vec4 f = pi_(p, 0.);
  if (f.a > .3) {
    float m = pi_(p, 4.3).a, hb = pi_(p, 4.6).z / max(pi_(p, 4.6).a, .05), e = 11., pok = gs(.3, .8, pi_(p, 1.2).a / max(f.a, .5));
    vec2 gr = vec2(pi_(p - vec2(e, 0.), 3.7).z - pi_(p + vec2(e, 0.), 3.7).z, pi_(p - vec2(0., e), 3.7).z - pi_(p + vec2(0., e), 3.7).z) / (2. * e);
    vec2 nf = f.xy * gs(.3, .55, f.a); float rr = min(length(nf), 1.), wolna = step(f.a, .62), bab = (1. - wolna) * gs(.97, .74, f.a);
    vec3 S = normalize(vec3(-.5, -.62, .62)), H = normalize(S + vec3(0., 0., 1.)), n = normalize(vec3(clamp(gr, -1.5, 1.5) * .72 + nf * .1 * (1. - wolna), .85));
    float dif = clamp(dot(n, S), 0., 1.), ao = clamp(1. + (f.z - hb) / 60., .74, 1.06), j = (dif * .84 + .25) * ao;
    vec3 pia = mix(vec3(.725, .815, .85), vec3(.905, .945, .955), gs(.1, .5, j)); pia = mix(pia, vec3(.995, .998, .995), gs(.48, .9, j));
    vec3 N = vec3(nf, sqrt(max(0., 1. - rr * rr))); float kr = gs(.7, .98, rr), sp = gs(.2, .07, length(nf - vec2(-.36, -.44))), pol = gs(.55, .85, rr) * gs(.2, .95, dot(nf, vec2(.55, .83)));
    float szk = wolna > .5 ? 1. - gs(.505, .575, f.a) : (1. - gs(.34, .8, m)) * (.45 + .55 * bab), sila = wolna > .5 ? 1. : bab * mix(.6, 1., 1. - gs(.55, .97, m));
    vec3 szklo = (pw > 0. ? vec3(.72, .88, .87) : zdj(p - nf * 10., .8)) * .93 + .06, baza = mix(pia * mix(vec3(1.), vec3(.9, .935, .95), sila * (1. - kr) * .8), szklo, szk * .86);
    baza += sila * (kr * mix(mix(.07, .2, wolna), .34, szk) + pol * mix(.05, .16, szk) + sp * mix(.22, .9, max(szk, wolna)));
    c = mix(c, baza, pok);
  }
  // Kłąb pary ze suszarki przechodzi przez cały kadr
  if (uKlab > .001 && uKlab < .999) { float k2 = klab(p); vec3 bi = mix(vec3(.905, .94, .95), vec3(1.), gs(.3, .68, chm(p / 260. - vec2(uKlab * 3.4, uT * .2)))); c = mix(c, bi, k2 * gs(3., -8., pw)); }
  o = vec4(c, 1.);
}`
// 5. Kłaczki po czesaniu
const VC = `#version 300 es
precision highp float; layout(location=0) in vec4 a; layout(location=1) in vec4 b; uniform vec2 uRes; out vec2 u; out float al; ${NAROZE}
void main(){ vec2 q = Q[gl_VertexID]; float c = cos(b.y), s = sin(b.y); u = (vec2(b.x, 0.) + q * .5 + .5) / vec2(4., 1.); al = b.z; gl_Position = vec4((a.xy + mat2(c, s, -s, c) * q * a.z) / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.); }`
const FC = `#version 300 es
precision mediump float; in vec2 u; in float al; uniform sampler2D uA; out vec4 o; void main(){ o = texture(uA, u) * al; }`

function program(gl, vs, fs) {
  const p = gl.createProgram()
  for (const [t, z] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, z); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s) }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n) }
  return { p, u }
}

const MAX = 7000, dane = new Float32Array(MAX * 8), wszystkie = []
let K0, aktywna = null
const wybierz = () => { let n = null, d = 1e9; for (const f of wszystkie) { const r = f.canvas.getBoundingClientRect(), q = Math.abs((r.top + r.bottom) / 2 - innerHeight / 2); if (r.bottom > 0 && r.top < innerHeight && q < d) { d = q; n = f } } if (n !== aktywna) { const s = aktywna; aktywna = n; s?.budz(); n?.budz() } }
addEventListener('scroll', wybierz, { passive: true })

function karta() {
  if (K0 !== undefined) return K0
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl) return K0 = null
  const k = { canvas, gl, brak: false }
  const zbuduj = () => {
    if (!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) throw new Error('brak bufora')
    const pAtlas = program(gl, VA, FA), pPiana = program(gl, VP, FP), pKrople = program(gl, VK, FK), pObraz = program(gl, VS, FS), pKlaki = program(gl, VC, FC)
    const pusty = gl.createVertexArray(), vao = gl.createVertexArray(), buf = gl.createBuffer()
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, dane.byteLength, gl.DYNAMIC_DRAW); for (let i = 0; i < 2; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16); gl.vertexAttribDivisor(i, 1) }
    const slij = (n) => { gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dane, 0, n * 8); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n) }
    const tex = (min = gl.LINEAR, mag = gl.LINEAR) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, min], [gl.TEXTURE_MAG_FILTER, mag], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t }
    const cel = (t, w, h, f, zGl = true) => { const b = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, b); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, f.m ? Math.floor(Math.log2(Math.max(w, h))) + 1 : 1, f.f, w, h); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); let d; if (zGl) { d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d) } return { b, t, d, w, h } }
    const zwolnij = (c) => { if (c) { gl.deleteFramebuffer(c.b); gl.deleteTexture(c.t); if (c.d) gl.deleteRenderbuffer(c.d) } }

    // Atlas kęp
    const atlas = cel(tex(gl.LINEAR_MIPMAP_LINEAR), 2048, 1024, { f: gl.RGBA8, m: true })
    {
      let n = 0; const kula = (t, x, y, r, z, kx, ky, amp, fl = 0) => dane.set([-1 + (t % 4 + 0.5 + x * 0.48) * 0.5, -1 + ((t / 4 | 0) + 0.5 + y * 0.48) * 1, r * 0.48, fl, kx, ky, z, amp], n++ * 8)
      for (let t = 0; t < 7; t++) {
        kula(t, 0, 0, 0.88, -0.02, 0, 0, 0.54)
        for (let i = 0; i < 30; i++) { const a = los(6.28), q = Math.sqrt(Math.random()) * 0.78, r = los(0.2, 0.1); kula(t, Math.cos(a) * q, Math.sin(a) * q, r, Math.sqrt(1 - q * q) * 0.54, Math.cos(a) * q, Math.sin(a) * q, r * 0.6) }
        const ma = []
        for (let i = 0; i < 1500; i++) { const a = los(6.28), q = Math.sqrt(Math.random()) * 0.93, r = Math.min(1 - q, t < 4 ? 0.026 + 0.075 * (1 - i / 1500) ** 5 : 0.035 + 0.25 * (1 - i / 1500) ** 6), x = Math.cos(a) * q, y = Math.sin(a) * q; if (r < 0.024 || ma.some((m) => Math.hypot(m[0] - x, m[1] - y) < (m[2] + r) * (t < 4 ? 0.8 : 0.9))) continue; if (t < 4 ? q + r > 0.87 : r < 0.05) continue; ma.push([x, y, r]); kula(t, x, y, r, Math.sqrt(1 - q * q) * 0.56 + 0.02, 0, 0, r * 0.6, 0.93 - 0.2 * gladko(0.04, 0.13, r)) }
      }
      kula(7, 0, 0, 0.97, 0, 0, 0, 0.95)
      gl.useProgram(pAtlas.p); gl.viewport(0, 0, 2048, 1024); gl.clearColor(0.5, 0.5, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.bindBuffer(gl.ARRAY_BUFFER, buf); slij(n); gl.bindTexture(gl.TEXTURE_2D, atlas.t); gl.generateMipmap(gl.TEXTURE_2D)
    }
    const tKlaki = tex(gl.LINEAR_MIPMAP_LINEAR)
    {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d'); x.lineCap = 'round'
      for (let t = 0; t < 4; t++) for (let w = 0; w < 2; w++) { x.shadowColor = w ? 'transparent' : 'rgba(20,40,50,.5)'; x.shadowBlur = 5; x.shadowOffsetX = 3; x.shadowOffsetY = 5; for (let i = 0; i < (w ? 420 : 90); i++) { const a = los(6.28), q = Math.random() ** 0.7 * (44 + 16 * Math.sin(a * 3 + t * 2)), X = t * 256 + 128 + Math.cos(a) * q * 1.15, Y = 128 + Math.sin(a) * q * (0.66 + t * 0.07), k = i % 3 ? a + 1.57 + los(1.1, -1.1) : los(6.28), l = i % 3 ? los(50, 16) : los(58, 26), z = los(1.7, 0.5), j = 205 + los(50) | 0; x.strokeStyle = `rgba(${j},${j},${j - 4},${los(0.95, 0.45)})`; x.lineWidth = los(1.7, 0.7); x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + Math.cos(k) * l * 0.6, Y + Math.sin(k) * l * 0.6, X + Math.cos(k + z) * l, Y + Math.sin(k + z) * l); x.stroke() } }
      gl.bindTexture(gl.TEXTURE_2D, tKlaki); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D)
    }
    Object.assign(k, { pPiana, pKrople, pObraz, pKlaki, pusty, slij, tex, cel, zwolnij, atlas, tKlaki })
  }
  try { zbuduj() } catch { return K0 = null }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); k.brak = true })
  canvas.addEventListener('webglcontextrestored', () => { k.brak = false; zbuduj(); wszystkie.forEach((f) => f.odbuduj()) })
  return K0 = k
}

const kolor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)

/**
 * kapiel(canvas, opcje) zwraca sterowanie albo null bez WebGL2. Sceny:
 * start: zdjecia [null, w wannie, po], uklad(W, H) → { woda, rama, zoom, pozycje }, krok(nazwa). Kroki: kapiel → suszenie → czesanie → koniec
 * szyba: zdjecia i pozycje, pokaz(i) zmywa stare zdjęcie falą piany
 * para: jedno zdjęcie za zaparowaną szybą, którą się wyciera
 * krople: jedno zdjęcie z kroplami do zdmuchnięcia
 * brzeg: piana na granicy dwóch teł, barwy [góra, dół], linia, gora(x) i dol(x) w px
 */
export function kapiel(canvas, o) {
  const k0 = karta()
  if (!k0) return null
  const { gl } = k0, ctx = canvas.getContext('2d'), scena = o.scena ?? 'start', barwy = o.barwy?.map(kolor)
  let { tex, cel, zwolnij, slij } = k0, fotki, tOd
  const zasoby = () => { ({ tex, cel, zwolnij, slij } = k0); bPiana = bKrople = null; fotki = (o.zdjecia ?? []).map((z) => { if (!z) return null; const t = tex(gl.LINEAR_MIPMAP_LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, z); gl.generateMipmap(gl.TEXTURE_2D); return t }); tOd = tex() }

  let W, H, sk, bPiana, bKrople, uk, K, R, rs, OW, OH, Od, tel, GW, GH, siat, kryte
  let krok = '', czas = 0, tk = 0, wsk = { x: 0, y: 0, vx: 0, vy: 0, t: -9, dol: false }, auto = null, koniecKroku = 0, postep = 0, pokazuj = 0, po = 0, mgla = 0, klab = 0, pelna = 0, banka = 0, rs0 = 0
  let pokrycie = 0, z1 = 1, z2 = 2, ciecie = -1e4, fala = null, czeka = -1, cisza = 0
  const piana = [], krople = [], klaki = []

  function bufory() { zwolnij(bPiana); zwolnij(bKrople); const s2 = sk;bPiana = cel(tex(gl.LINEAR_MIPMAP_LINEAR), W * s2 | 0, H * s2 | 0, { f: gl.RGBA16F, m: true }); bKrople = cel(tex(), W * s2 | 0, H * s2 | 0, { f: gl.RGBA16F }) }
  zasoby()
  function rozmiar() {
    const r = canvas.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); tel = innerWidth <= 700
    sk = tel ? ogr(devicePixelRatio || 1, 1.5, 2) : 1.5; bufory(); canvas.width = Math.round(W * sk); canvas.height = Math.round(H * sk)
    uk = o.uklad?.(W, H) ?? { woda: H + 80, rama: H, pozycje: o.pozycje ?? [[0.5, 0.5]] }; K = (o.zdjecia ?? []).map((z, i) => { if (!z) return; const s = Math.max(W / z.naturalWidth, uk.rama / z.naturalHeight) * (uk.zoom?.[i] ?? 1), w = z.naturalWidth * s, h = z.naturalHeight * s; return [(W - w) * uk.pozycje[i][0], (uk.rama - h) * uk.pozycje[i][1], w, h] })
    rs = tel ? 17 : scena === 'start' ? ogr(W / 44, 24, 34) : 24; R = tel ? 46 : scena === 'start' ? ogr(W / 18, 60, 84) : 62
    OW = Math.ceil(W / 12); OH = Math.ceil(H / 12); Od = new Float32Array(OW * OH); siat = rs * 1.25; GW = Math.ceil(W / siat) + 3; GH = Math.ceil(H / siat) + 3
  }
  // Gdzie jest piana (w ułamkach zdjęcia z wanny): pagórki na ciele i dookoła, czapa na głowie, pysk i ucho zawsze czyste
  const GORA = [[-0.3, 0.4], [0, 0.385], [0.07, 0.36], [0.15, 0.342], [0.22, 0.352], [0.28, 0.4], [0.34, 0.47], [0.61, 0.62], [0.655, 0.545], [0.71, 0.5], [0.79, 0.505], [0.86, 0.468], [0.93, 0.452], [1.3, 0.45]]
  const CZAPA = [[0.515, 0.392, 0.092, 0.03], [0.485, 0.37, 0.076, 0.03], [0.5, 0.345, 0.05, 0.026], [0.52, 0.325, 0.026, 0.018]]
  const PYSK = [[0.345, 0.425, 0.078], [0.4, 0.45, 0.08], [0.47, 0.475, 0.11], [0.51, 0.53, 0.105], [0.555, 0.59, 0.08], [0.58, 0.64, 0.06], [0.63, 0.44, 0.05], [0.7, 0.41, 0.06]]
  const uv = (x, y) => [(x - K[1][0]) / K[1][2], (y - K[1][1]) / K[1][3]]
  const tuPiana = (x, y) => {
    const [u, v] = uv(x, y), z = rs * 0.62 / K[1][2], f = Math.sin(u * 41) * 0.006 + Math.sin(u * 23 + 1) * 0.009
    for (const [a, b, c, d] of tel ? CZAPA.slice(0, 2) : CZAPA) if (Math.hypot((u - a) / c, (v - b) / d) < 1) return 0.4 + 0.25 * Math.min(1, (v - b) / d + 1)
    for (const [a, b, r] of PYSK) if (Math.hypot(u - a, (v - b) * 1.25) < r + z) return 0
    let i = 1; while (GORA[i][0] < u) i++; const [a, b] = [GORA[i - 1], GORA[i]], g = a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]) + f
    return v > g ? Math.min(1, 0.25 + (v - g) * 6) : 0
  }
  const nowa = (x, y, r, t) => ({ x, y, vx: 0, vy: 0, r, t, a: los(6.28), z: 0, zb: 0, mokra: 0, zycie: 1, cel: 0, czek: 0, y0: 0, wodna: false, na: 1 })

  function napien() {
    piana.length = 0; const s = rs * 0.74
    for (let y = -s; y < uk.woda + s * 0.3; y += s * 0.87) for (let x = -s * ((y / s | 0) % 2 ? 0.5 : 1); x < W + s; x += s) { const X = x + los(s * 0.45, -s * 0.45), Y = y + los(s * 0.45, -s * 0.45), p = nowa(X, Y, rs * los(1.25, 0.78), los(4) | 0); const g = tuPiana(X, Y); if (!g) continue; if (g < 0.42 || Math.random() < 0.05) p.t = 4 + (los(3) | 0); p.zb = rs * (0.4 + g * 1.5 + 1.5 * Math.sin(X / rs * 0.31 + Y / rs * 0.17) * Math.sin(Y / rs * 0.37 - X / rs * 0.12) * g + los(0.3)); piana.push(p) }
    // Duże, szkliste bańki: gęsto na brzegu piany, rzadziej na wierzchu
    for (let i = 0; i < (tel ? 1000 : 2000); i++) { const x = los(W), y = los(uk.woda), g = tuPiana(x, y), d = rs * 0.8; if (!g || Math.random() > (g < 0.4 || !tuPiana(x + d, y) || !tuPiana(x - d, y) || !tuPiana(x, y + d) ? 0.85 : 0.13)) continue; const p = nowa(x, y, rs * (0.1 + Math.random() ** 2.6 * 0.5), 7); p.zb = rs * (1.5 + g * 1.9 + los(0.5)); piana.push(p) }
    for (const p of piana) { p.y0 = p.y; p.z = p.zb }
    kolnierz(); pelna = 0
  }
  // Stały rząd piany na lustrze wody
  function kolnierz() { for (let x = 0; x < W; x += rs * 0.42) { const p = nowa(x + los(8), uk.woda + los(rs * 0.12, -rs * 0.1), rs * los(0.5, 0.22), Math.random() < 0.14 ? 7 : los(7) | 0); p.stala = true; p.na = 0.8; p.wodna = true; p.zb = los(6); p.y0 = p.y; piana.push(p) } }
  const kropla = (x, y, r) => { if (krople.length < (tel ? 420 : 950)) krople.push({ x, y, r, vx: 0, vy: 0, s: Math.random(), dl: 0, prog: los(1.5, 0.95) * (tel ? 6 : 8.4), slad: 0, zycie: 9 }) }
  const wielk = () => (tel ? 0.72 : 1) * (Math.random() < 0.14 ? los(12, 7) : 1.7 + Math.random() ** 1.8 * 5.2)
  function pokrop(n) { for (let i = 0; i < n; i++) kropla(los(W), los(uk.woda - 8), wielk()) }

  function idz(k) {
    if (k === krok) return
    krok = k; tk = 0; koniecKroku = 0; auto = null; postep = 0
    klab = 0; if (k !== 'suszenie') mgla = 0
    if (k === 'kapiel') { Od.fill(0); klaki.length = 0; po = 0; krople.length = 0; piana.length = 0; napien() }
    if (k === 'suszenie') { Od.fill(0); po = 0; klaki.length = 0; piana.forEach((p) => { if (!p.stala) p.mokra = 1 }); if (krople.length < (tel ? 200 : 420)) pokrop((tel ? 260 : 560) - krople.length) }
    if (k === 'czesanie') { Od.fill(1); po = 1; krople.length = 0; piana.forEach((p) => { if (!p.stala) p.mokra = 1 }); klaki.length = 0; for (let i = 0; i < (tel ? 40 : 58); i++) { const u = los(0.92, 0.08), x = u * W; klaki.push({ x, y: los(uk.woda - 60, uk.woda * 0.2), vx: 0, vy: 0, r: (tel ? 17 : 27) * los(1.3, 0.7), a: los(6), t: los(4) | 0, al: 0, pch: 0 }) } klaki.ile = klaki.length }
    if (k === 'koniec') { Od.fill(1); po = 1; krople.length = 0 }
    o.krok?.(k); budz()
  }

  const moc = () => auto ? 1 : wsk.dol ? 1 : ogr(1 - (czas - wsk.t - 0.1) / 0.25, 0, 1)
  function prowadz(dt) {
    if (auto) { auto.t += dt; const n = auto.p.length - 1, u = Math.min(auto.t / auto.ms, 1) * n, i = Math.min(n - 1, u | 0), f = u - i, x = auto.p[i][0] + (auto.p[i + 1][0] - auto.p[i][0]) * f, y = auto.p[i][1] + (auto.p[i + 1][1] - auto.p[i][1]) * f; wsk.vx = (x - wsk.x) / dt; wsk.vy = (y - wsk.y) / dt; wsk.x = x; wsk.y = y; wsk.t = czas; if (auto.t > auto.ms) { auto = null; if (!koniecKroku) { koniecKroku = tk; if (krok === 'kapiel') piana.forEach((p) => { p.mokra = 1 }) } } }
    else { wsk.vx *= Math.exp(-dt * 9); wsk.vy *= Math.exp(-dt * 9) }
  }
  // Krople: stoją, dopóki nie są za ciężkie, potem ściekają zrywami i zbierają inne
  function ruchKropli(dt, pow) {
    const Rp = R * 2
    for (let i = krople.length - 1; i >= 0; i--) {
      const k = krople[i]
      if (pow > 0) { const dx = k.x - wsk.x, dy = k.y - wsk.y, d = Math.hypot(dx, dy) || 1; if (d < Rp) { const q = (1 - d / Rp) * pow; k.vx += (dx / d * 5200 * q + wsk.vx * 6 * q) * dt; k.vy += (dy / d * 5200 * q + wsk.vy * 6 * q) * dt; k.r -= q * (k.r < 4 ? 7 : 3.4) * dt * (auto ? 1.9 : 1); k.dmuch = 1 } }
      if (koniecKroku && krok === 'suszenie') k.r -= dt * 6
      const wolna = k.r > k.prog; if (wolna) { k.vy += 420 * dt * (0.35 + 0.65 * Math.max(0, Math.sin(czas * 2.1 + k.s * 40))); k.vx += Math.sin(k.y * 0.05 + k.s * 30) * 40 * dt }
      const t = Math.exp(-dt * (k.dmuch ? 3.6 : 5)); k.vx *= t; k.vy *= t; const cz = Math.hypot(k.vx, k.vy)
      if (cz > 3) { k.x += k.vx * dt; k.y += k.vy * dt; k.slad += cz * dt; if (wolna && !pow && k.slad > los(34, 14)) { k.slad = 0; kropla(k.x + los(2, -2), k.y - k.r * 1.6, los(2.2, 0.9)); k.r -= 0.05 } for (const s of krople) if (s !== k && s.r < k.r && !s.zla) { const e = Math.hypot(s.x - k.x, s.y - k.y); if (e < k.r * 0.95) { k.r = Math.min(tel ? 11 : 15, Math.cbrt(k.r ** 3 + s.r ** 3)); s.zla = true } } }
      k.dl += (ogr(cz / 260, 0, 1.3) - k.dl) * Math.min(1, dt * 10); if (cz > 30) k.kat = Math.atan2(k.vy, k.vx) - Math.PI / 2; else k.kat = (k.kat || 0) * 0.9
      if (k.zla || k.r < 0.6 || k.y > uk.woda || k.x < -20 || k.x > W + 20 || k.y < -20) krople.splice(i, 1)
    }
  }
  function licz(dt) {
    tk += dt
    prowadz(dt)
    const m = moc(), jet = krok === 'kapiel' ? m : 0, zb = auto ? 1.9 : 1, Rj = R * zb * 1.15, sp = ogr(Math.hypot(wsk.vx, wsk.vy) / 900, 0, 1)
    if (krok === 'suszenie') mgla = Math.min(1, mgla + dt * 1.6)
    // Pojedyncze bańki odrywają się od piany i odlatują
    if ((krok === 'kapiel' || krok === 'suszenie') && (banka -= dt) < 0) { banka = los(0.9, 0.3); const g = piana[los(piana.length) | 0]; if (g && g.t < 7 && piana.length < 5000) { const b = nowa(g.x, g.y - rs * 0.4, rs * los(0.42, 0.14), 7); b.lata = los(6); b.z = rs * 4; b.zycie = 1.4; piana.push(b) } }

    // Piana: siatka sąsiadów, potem siły
    const kub = new Map(); for (const p of piana) if (p.t < 7 && !p.czek) { const k = (p.x / siat | 0) + 1 + ((p.y / siat | 0) + 1) * GW; const q = kub.get(k); if (q) q.push(p); else kub.set(k, [p]) }
    const tlum = Math.exp(-dt * 7), dolna = uk.woda - rs * 0.12, bylo = kryte, pod = (p) => { const i = (p.x / siat | 0) + 1 + (Math.max(0, p.y / siat | 0) + 1) * GW; return bylo[i] || bylo[i - 1] || bylo[i + 1] || bylo[i + GW] ? 1 : 0 }; kryte = new Uint8Array(GW * GH)
    for (let i = piana.length - 1; i >= 0; i--) {
      const p = piana[i]
      if (p.stala) { p.y = p.y0 + Math.sin(p.x * 0.011 + czas * 1.1) * 2.4 + Math.sin(p.x * 0.027 - czas * 1.7) * 1.3; const dx = p.x - wsk.x, d = Math.abs(dx); if (m > 0 && d < R && Math.abs(p.y - wsk.y) < R) p.vx += Math.sign(dx) * (1 - d / R) * 500 * dt; p.vx += ((p.x0 ??= p.x) - p.x) * 3 * dt; p.vx *= Math.exp(-dt * 2); p.x += p.vx * dt; p.a += p.vx * dt * 0.01; continue }
      if (p.lata !== undefined) { p.y -= (tel ? 26 : 40) * (0.6 + p.r / rs) * dt; p.x += Math.sin(czas * 1.3 + p.lata) * 14 * dt; p.zycie -= dt * 0.22; if (bylo) p.na += (pod(p) - p.na) * Math.min(1, dt * 9); const d = Math.hypot(p.x - wsk.x, p.y - wsk.y); if (p.zycie <= 0 || (m > 0.2 && d < R * 0.6)) piana.splice(i, 1); continue }
      const dx = p.x - wsk.x, dy = p.y - wsk.y, d = Math.hypot(dx, dy) || 1, wr = p.r + rs * 0.2
      if (jet > 0 && d < Rj + wr) {
        const q = ogr(1 - d / (Rj + wr), 0, 1) ** 0.7 * jet, sila = (tel ? 2600 : 4200) * (0.6 + sp * 0.6)
        p.vx += (dx / d * sila * q + wsk.vx * 5 * q) * dt; p.vy += (dy / d * sila * q + wsk.vy * 5 * q + 500 * q) * dt; p.mokra = Math.min(1, p.mokra + q * 9 * dt); p.zycie -= q * (auto ? 11 : 4) * dt; if (Math.random() < q * dt * 0.8) kropla(p.x + los(9, -9), p.y + los(9, -9), wielk()); if (p.t < 7 && Math.random() < q * dt * 2.2) { const b = nowa(p.x + los(rs, -rs), p.y + los(rs, -rs), rs * (0.08 + Math.random() ** 2 * 0.34), 7); b.vx = p.vx; b.vy = p.vy; b.mokra = 0.6; b.z = p.z + rs * 0.7; b.zb = rs; piana.push(b) }
      }
      let tlok = 0
      if (p.t < 7) { const a = (p.x / siat | 0) + 1, b = (p.y / siat | 0) + 1; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const l = kub.get(a + u + (b + v) * GW); if (l) for (const s of l) { if (s === p) continue; const ex = p.x - s.x, ey = p.y - s.y, e = Math.hypot(ex, ey) || 1, min = (p.r + s.r) * 0.36; if (e < min) { const f = (min - e); tlok += f; if (p.mokra > 0.02 || s.mokra > 0.02 || Math.hypot(s.vx, s.vy) > 20) { p.vx += ex / e * f * 90 * dt; p.vy += ey / e * f * 90 * dt } } } } }
      const cz = Math.hypot(p.vx, p.vy)
      if (p.mokra < 0.03 && cz < 14) { p.vx *= 0.7; p.vy *= 0.7 } else {
        p.vy += p.mokra * (koniecKroku || krok !== 'kapiel' ? 1500 : 250) * dt * (0.6 + p.r / rs * 0.5); p.vx *= tlum; p.vy *= tlum; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.vx * dt * 0.012
        if (p.mokra > 0) { p.zycie -= p.mokra * (p.t === 7 ? 0.5 : 0.09) * dt; if (!koniecKroku) p.mokra = Math.max(0, p.mokra - dt * 0.12) }
      }
      if (p.y > dolna) { p.y += (dolna - p.y) * Math.min(1, dt * 14); p.vy *= 0.6; p.zycie -= dt * los(1, 0.35); p.vx += los(60, -60) * dt }
      if (p.t === 7 && bylo) p.na += (pod(p) - p.na) * Math.min(1, dt * 12)
      const zc = p.zb * (p.mokra > 0.3 ? 0.4 : 1) + Math.min(tlok * 1.15, rs * 2.2); p.z += (zc - p.z) * Math.min(1, dt * 7)
      if (p.zycie <= 0 || p.x < -rs * 2 || p.x > W + rs * 2) { if (p.t < 7 && Math.random() < 0.3) { const q = nowa(p.x, p.y, rs * los(0.3, 0.1), 7); q.mokra = 1; q.zycie = 0.7; q.z = p.z; piana[i] = q } else piana.splice(i, 1); continue }
      if (p.t < 7 && p.zycie > 0.3) kryte[(p.x / siat | 0) + 1 + ((p.y / siat | 0) + 1) * GW] = 1
    }
    if (krok === 'kapiel') {
      const kol = Math.ceil(W / siat), wie = Math.floor((uk.woda - rs) / siat); let n = 0; for (let y = 1; y <= wie; y++) for (let x = 1; x <= kol; x++) n += kryte[x + y * GW]
      if (!pelna) { pelna = n; pokrycie = n / (kol * wie) } postep = 1 - n / pelna
      if (!koniecKroku && postep > 0.7 && !auto) { koniecKroku = tk; piana.forEach((p) => { p.mokra = 1 }) }
      if (koniecKroku && tk > koniecKroku + 1.3) idz('suszenie')
      if (jet > 0.3 && Math.random() < dt * 26) kropla(wsk.x + los(R * 1.6, -R * 1.6), wsk.y + los(R * 1.6, -R * 1.6), wielk())
    }

    const pow = krok === 'suszenie' ? m : 0, Rp = R * 2
    ruchKropli(dt, pow)
    if (krok === 'suszenie') {
      let s = 0, n = 0; for (let y = 0; y * 12 < uk.woda; y++) for (let x = 0; x < OW; x++) { const i = y * OW + x, X = x * 12 + 6, Y = y * 12 + 6; if (pow > 0) { const d = Math.hypot(X - wsk.x, Y - wsk.y) / (Rp * 1.75); if (d < 1) Od[i] = Math.min(1, Od[i] + (1 - d * d) ** 2 * pow * dt * (auto ? 12 : 6)) } if (koniecKroku) Od[i] = Math.min(1, Od[i] + dt * 0.95); s += Od[i] > 0.6 ? 1 : 0; n++ }
      postep = s / n; if (!koniecKroku && postep > 0.75 && !auto) koniecKroku = tk
      // Jeden ruch: para zasłania cały kadr, dopiero wtedy zmienia się zdjęcie
      if (koniecKroku && tk > koniecKroku + 0.25) { klab = Math.min(1, klab + dt / 1.2); if (klab > 0.5 && !po) { po = 1; mgla = 0; krople.length = 0 } if (po) mgla = 0; if (klab >= 1) idz('czesanie') }
    }
    if (krok === 'czesanie') {
      for (let i = klaki.length - 1; i >= 0; i--) {
        const k = klaki[i]; k.al = Math.min(1, k.al + dt * 2.4); const dx = k.x - wsk.x, dy = k.y - wsk.y, d = Math.hypot(dx, dy) || 1
        if (m > 0 && d < R * 0.85) { const q = 1 - d / (R * 0.85); k.vx += (wsk.vx * 16 * q + dx / d * 500 * q) * dt; k.vy += (wsk.vy * 16 * q + dy / d * 500 * q) * dt; k.pch += dt * (auto ? 40 : 0.6 + sp * 4) }
        if (k.pch > 0.35 || koniecKroku) k.vy += (koniecKroku ? 1300 : 420) * dt; const t = Math.exp(-dt * 2.6); k.vx *= t; k.vy *= t
        for (const s of klaki) if (s !== k) { const ex = k.x - s.x, ey = k.y - s.y, e = Math.hypot(ex, ey) || 1; if (e < (k.r + s.r) * 0.5) { k.vx += (s.vx - k.vx) * dt * 3; k.vx += ex / e * 40 * dt } }
        k.x = ogr(k.x + k.vx * dt, 6, W - 6); k.y += k.vy * dt; k.a += k.vx * dt * 0.02; if (k.y > uk.woda + k.r * 0.4) { k.al -= dt * 4; k.vy = 6; if (k.al <= 0) klaki.splice(i, 1) }
      }
      postep = 1 - klaki.length / klaki.ile; if (!koniecKroku && postep > 0.8 && !auto) koniecKroku = tk; if (!klaki.length) idz('koniec')
    }
    pokazuj += (jet - pokazuj) * Math.min(1, dt * 14)
  }

  // Szyba: pas piany zjeżdża z góry na dół, nad nim jest już nowe zdjęcie
  function zmyj(i) {
    if (fala) { czeka = i; return }
    if (i === z1) return
    if (aktywna !== ja || !widac) { z1 = i; rysuj(); return }
    z2 = i; piana.length = 0; krople.length = 0; const s = rs * 0.74, pas = H * 0.62; fala = { t: 0, pas }
    for (let y = -pas / 2; y < pas / 2; y += s * 0.87) for (let x = -s; x < W + s; x += s) { const br = pas / 2 - Math.abs(y) + 26 * Math.sin(x * 0.03 + (y > 0 ? 2 : 0)) - 22; if (br < 0) continue; const p = nowa(x + los(s * 0.45, -s * 0.45), 0, rs * los(1.25, 0.8), br < rs ? 4 + (los(3) | 0) : los(4) | 0); p.oy = y + los(s * 0.4, -s * 0.4); p.z = rs * (0.6 + Math.min(1.6, br / 40) + 0.8 * Math.sin(x * 0.05) * Math.sin(y * 0.06) + los(0.3)); piana.push(p) }
    for (let i = 0; i < 260; i++) { const g = Math.random() < 0.7, p = nowa(los(W), 0, rs * (0.1 + Math.random() ** 2.4 * 0.5), 7); p.oy = g ? (Math.random() < 0.5 ? -1 : 1) * (pas / 2 - los(34, 4)) : los(pas / 2, -pas / 2); p.z = rs * 3.4; piana.push(p) }
  }
  function liczSzybe(dt) {
    if (fala) {
      fala.t = Math.min(1, fala.t + dt / 0.85); const u = fala.t, y = -fala.pas / 2 - 40 + (H + fala.pas + 80) * (u * 0.55 + u * u * 0.45)
      for (const p of piana) p.y = y + p.oy * (1 + u * 0.12)
      ciecie = y; if (u >= 1) { z1 = z2; ciecie = -1e4; fala = null; piana.length = 0; pokrop(tel ? 16 : 26); if (czeka >= 0) { const n = czeka; czeka = -1; zmyj(n) } }
    }
    ruchKropli(dt, 0)
  }
  // Para: ślad jest czysty i powoli zachodzi, na jego brzegu zbierają się krople
  function liczPare(dt) {
    // Automat jest szybszy niż klatki, więc wyciera cały odcinek od poprzedniego miejsca
    const px = wsk.x, py = wsk.y, sam = !!auto; prowadz(dt); const m = moc(), Rp = R * (sam ? 1.35 : 1), wolno = dt / 12, ex = wsk.x - px, ey = wsk.y - py, e2 = ex * ex + ey * ey || 1
    for (let y = 0; y < OH; y++) for (let x = 0; x < OW; x++) { const i = y * OW + x; Od[i] = Math.max(0, Od[i] - wolno); if (m > 0) { const X = x * 12 + 6, Y = y * 12 + 6, q = sam ? ogr(((X - px) * ex + (Y - py) * ey) / e2, 0, 1) : 1, d = Math.hypot(X - px - ex * q, Y - py - ey * q) / Rp; if (d < 1) Od[i] = sam ? Math.max(Od[i], Math.min(1, (1 - d * d) * 3)) : Math.min(1, Od[i] + (1 - d * d) * m * dt * 14) } }
    const v = Math.hypot(wsk.vx, wsk.vy); if (m > 0 && v > 60 && krople.length < (tel ? 70 : 150) && Math.random() < dt * (auto ? 30 : 16)) { const s = Math.random() < 0.5 ? -1 : 1; kropla(wsk.x - wsk.vy / v * Rp * 0.85 * s, wsk.y + wsk.vx / v * Rp * 0.85 * s + 6, (tel ? 0.75 : 1) * los(7.5, 2.4)) }
    ruchKropli(dt, 0); for (const k of krople) if (k.r > 3) { const i = (k.y / 12 | 0) * OW + (k.x / 12 | 0); if (i >= 0 && i < Od.length) Od[i] = Math.max(Od[i], 0.7) }
  }
  function liczKrople(dt) {
    prowadz(dt); const m = moc(), pelno = tel ? 120 : 260; cisza = m > 0 ? 0 : cisza + dt
    if (cisza > 3 && krople.length < pelno && Math.random() < dt * 14) kropla(los(W), los(H), wielk())
    ruchKropli(dt, m)
  }
  // Brzeg: piana wraca na swoje miejsce, bańki pękają pod kursorem i odrastają
  function napienBrzeg() {
    piana.length = 0; const s = rs * 0.74, L = o.linia
    for (let x = -s; x < W + s; x += s) for (let y = L - o.gora(x); y < L + o.dol(x); y += s * 0.85) { const br = Math.min(y - L + o.gora(x), L + o.dol(x) - y), p = nowa(x + los(s * 0.4, -s * 0.4), y + los(s * 0.3, -s * 0.3), rs * los(1.2, 0.72), br < rs * 0.7 ? 4 + (los(3) | 0) : los(4) | 0); p.zb = rs * (0.5 + Math.min(1.5, br / 34) + 0.7 * Math.sin(x * 0.045) * Math.sin(y * 0.06 + x * 0.02) + los(0.3)); piana.push(p) }
    for (let i = 0; i < W * (tel ? 0.5 : 0.36); i++) { const x = los(W), gd = Math.random(), y = gd < 0.62 ? L + o.dol(x) - los(16, -5) : gd < 0.85 ? L - o.gora(x) + los(16, -5) : L + los(o.dol(x), -o.gora(x)), p = nowa(x, y, rs * (0.1 + Math.random() ** 2.4 * 0.55), 7); p.zb = rs * 3.2; piana.push(p) }
    for (const p of piana) { p.hx = p.x; p.hy = p.y; p.z = p.zb }
  }
  function liczBrzeg(dt) {
    const m = moc(), L = o.linia, r = canvas.getBoundingClientRect(), s = 0.3 + 0.7 * gladko(0, 1, (innerHeight - r.top) / innerHeight * 1.15)
    if ((banka -= dt) < 0) { banka = los(0.5, 0.15); const p = piana[los(piana.length) | 0]; if (p?.t === 7 && !p.czek) p.czek = los(4, 1.5) }
    for (const p of piana) {
      if (p.czek) { p.czek = Math.max(0, p.czek - dt); if (!p.czek) p.zycie = 0.02; continue }
      p.zycie = Math.min(1, p.zycie + dt * 1.6)
      const hy = p.hy > L ? L + (p.hy - L) * s : p.hy, dx = p.x - wsk.x, dy = p.y - wsk.y, d = Math.hypot(dx, dy) || 1; let ax = (p.hx - p.x) * 16, ay = (hy - p.y) * 16
      if (m > 0 && d < R * 1.1) { const q = (1 - d / R / 1.1) * m; ax += dx / d * 2600 * q + wsk.vx * 3 * q; ay += dy / d * 2600 * q + wsk.vy * 3 * q; if (p.t === 7 && d < R * 0.5 + p.r) p.czek = los(5, 2.5) }
      const t = Math.exp(-dt * 6); p.vx = (p.vx + ax * dt) * t; p.vy = (p.vy + ay * dt) * t; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.vx * dt * 0.01
    }
    wsk.vx *= Math.exp(-dt * 9); wsk.vy *= Math.exp(-dt * 9)
  }

  function rysuj() {
    if (k0.brak || !W) return
    if (!bPiana) bufory()
    const { canvas: g, pPiana, pKrople, pObraz, pKlaki, pusty, atlas, tKlaki } = k0, pw = canvas.width, ph = canvas.height
    if (g.width < pw || g.height < ph) { g.width = Math.max(g.width, pw); g.height = Math.max(g.height, ph) }
    // piana
    gl.bindFramebuffer(gl.FRAMEBUFFER, bPiana.b); gl.viewport(0, 0, bPiana.w, bPiana.h); gl.clearColor(0, 0, 0, 0); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    let n = 0; for (const p of piana) if (!p.czek && n < MAX) { const s = p.zycie >= 1 ? 1 : gladko(-0.1, 0.55, p.zycie); dane.set([p.x, p.y, p.r * s, p.z + 6, p.t, p.a, p.na, 0], n++ * 8) }
    gl.useProgram(pPiana.p); gl.uniform2f(pPiana.u.uRes, W, H); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlas.t); gl.uniform1i(pPiana.u.uA, 0); if (n) slij(n)
    gl.bindTexture(gl.TEXTURE_2D, bPiana.t); gl.generateMipmap(gl.TEXTURE_2D)
    // krople
    gl.bindFramebuffer(gl.FRAMEBUFFER, bKrople.b); gl.viewport(0, 0, bKrople.w, bKrople.h); gl.disable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT)
    n = 0; for (const k of krople) dane.set([k.x, k.y, k.r, k.dl, k.s, k.kat || 0, 0, 0], n++ * 8); gl.useProgram(pKrople.p); gl.uniform2f(pKrople.u.uRes, W, H); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); if (n) slij(n); gl.disable(gl.BLEND)
    // obraz
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, g.height - ph, pw, ph); gl.useProgram(pObraz.p); const u = pObraz.u;
    [bPiana.t, bKrople.t, fotki[z1] ?? atlas.t, fotki[z2] ?? fotki[z1] ?? atlas.t, tOd].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t) }); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, OW, OH, 0, gl.RED, gl.FLOAT, Od);
    ['uPi', 'uKr', 'uF1', 'uF2', 'uOd'].forEach((x, i) => gl.uniform1i(u[x], i))
    gl.uniform2f(u.uRes, W, H); gl.uniform1f(u.uSk, canvas.width / W); gl.uniform1f(u.uT, czas); gl.uniform1f(u.uWoda, uk.woda); gl.uniform1f(u.uPo, po); gl.uniform1f(u.uMgla, mgla); gl.uniform1f(u.uKlab, klab); const B = [0, 0, 1, 1]; gl.uniform4fv(u.uK1, K[z1] ?? B); gl.uniform4fv(u.uK2, K[z2] ?? K[z1] ?? B); gl.uniform1f(u.uOy, g.height - ph); gl.uniform1f(u.uCiecie, ciecie); gl.uniform2f(u.uGest, ...(scena === 'para' ? [4.3, 0.46] : [2.7, 0.3])); gl.uniform1f(u.uBrzeg, scena === 'brzeg' ? o.linia : -1); gl.uniform3fv(u.uT1, barwy?.[0] ?? [0, 0, 0]); gl.uniform3fv(u.uT2, barwy?.[1] ?? [0, 0, 0]); gl.uniform4f(u.uStr, wsk.x, wsk.y, R * (auto ? 1.25 : 1), pokazuj)
    gl.bindVertexArray(pusty); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    if (klaki.length) { n = 0; for (const k of klaki) dane.set([k.x, k.y, k.r * 1.6, 0, k.t, k.a, ogr(k.al, 0, 1), 0], n++ * 8); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(pKlaki.p); gl.uniform2f(pKlaki.u.uRes, W, H); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tKlaki); gl.uniform1i(pKlaki.u.uA, 0); slij(n); gl.disable(gl.BLEND) }
    ctx.drawImage(g, 0, 0, pw, ph, 0, 0, pw, ph)
  }

  let klatka = 0, poprz = 0, rozgrzana = 0, widac = false, srednia = 16
  function petla(ms) {
    klatka = 0; if (!widac || aktywna !== ja || document.hidden) return uspij()
    const dt = Math.min(0.033, poprz ? (ms - poprz) / 1000 : 0.016) || 0.001
    if (poprz && ms - poprz < 200 && ++rozgrzana > 30) { srednia += (ms - poprz - srednia) * 0.05; if (srednia > 25 && sk > 0.8) { sk *= 0.82; srednia = 17; rozgrzana = 0; bufory(); canvas.width = Math.round(W * sk); canvas.height = Math.round(H * sk) } }
    poprz = ms; czas += dt; ruch(dt); rysuj(); klatka = requestAnimationFrame(petla)
  }
  // Uśpiona scena oddaje pamięć karty, na płótnie zostaje ostatnia klatka
  const uspij = () => { if (bPiana) { zwolnij(bPiana); zwolnij(bKrople); bPiana = bKrople = null } }
  const ruch = { start: licz, szyba: liczSzybe, para: liczPare, krople: liczKrople, brzeg: liczBrzeg }[scena]
  function budz() { if (!klatka && widac && aktywna === ja && !document.hidden) { poprz = 0; rozgrzana = 0; klatka = requestAnimationFrame(petla) } }
  const ja = { canvas, budz, odbuduj: () => { zasoby(); rysuj() } }; wszystkie.push(ja)
  const rusz = (x, y) => { const r = canvas.getBoundingClientRect(); x -= r.left; y -= r.top; if (auto) return; const d = Math.max(0.008, czas - wsk.t); if (czas - wsk.t < 0.2) { wsk.vx = wsk.vx * 0.5 + ogr((x - wsk.x) / d, -2500, 2500) * 0.5; wsk.vy = wsk.vy * 0.5 + ogr((y - wsk.y) / d, -2500, 2500) * 0.5 } wsk.x = x; wsk.y = y; wsk.t = y < uk.woda + 10 ? czas : -9; o.ruch?.(x, y, y < uk.woda) }
  const zacznij = () => {
    rozmiar(); kryte = null
    if (scena === 'szyba') { if (!zaczeta) z1 = 0; piana.length = 0; fala = null; ciecie = -1e4; pokrop(tel ? 16 : 26) }
    if (scena === 'para') { z1 = 0; mgla = 1; krople.length = 0 }
    if (scena === 'krople') { z1 = 0; krople.length = 0; pokrop(tel ? 120 : 260) }
    if (scena === 'brzeg') napienBrzeg()
    zaczeta = true
  }
  let zaczeta = false
  zacznij(); if (scena === 'start') idz('kapiel'); else rysuj()
  canvas.addEventListener('pointermove', (e) => e.pointerType !== 'touch' && rusz(e.clientX, e.clientY), { passive: true }); canvas.addEventListener('pointerleave', () => { wsk.dol = false; wsk.t = -9; o.ruch?.(0, 0, false) })
  canvas.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') { wsk.dol = true; rusz(e.clientX, e.clientY) } }); addEventListener('pointerup', () => { wsk.dol = false })
  // Dotyk: tylko nasłuchujemy, przewijanie strony działa zawsze
  canvas.addEventListener('touchstart', (e) => { wsk.t = -9; rusz(e.touches[0].clientX, e.touches[0].clientY) }, { passive: true }); canvas.addEventListener('touchmove', (e) => rusz(e.touches[0].clientX, e.touches[0].clientY), { passive: true })
  new IntersectionObserver((w) => { widac = w.at(-1).isIntersecting; wybierz(); budz() }).observe(canvas); document.addEventListener('visibilitychange', budz)
  let sz = W, cz = 0; new ResizeObserver(() => { if (Math.abs(canvas.clientWidth - sz) < 2) return; clearTimeout(cz); cz = setTimeout(() => { sz = canvas.clientWidth; const k = krok; zacznij(); if (scena === 'start') { krok = ''; piana.length = 0; if (k !== 'kapiel') kolnierz(); idz(k) } else { rysuj(); budz() } }, 160) }).observe(canvas)
  return {
    idz: (k) => { piana.length = 0; if (k !== 'kapiel') kolnierz(); krok = ''; idz(k) }, pokaz: zmyj,
    /** Narzędzie samo przechodzi po całym kadrze */
    zaMnie() { const w = Math.min(uk.woda, H), p = [[W * 0.12, w * 0.55]], rz = Math.max(3, Math.ceil(w / (R * 1.9))); for (let i = 0; i <= rz; i++) { const y = w * (i / rz) * 0.96 + 10; p.push([i % 2 ? W : 0, y], [i % 2 ? 0 : W, y]) } wsk.x = p[0][0]; wsk.y = p[0][1]; auto = { p, t: 0, ms: 2.6 }; budz() },
    get stan() { return { pokrycie: +pokrycie.toFixed(2), klab: +klab.toFixed(2), krok, postep: +postep.toFixed(2), piana: piana.length, krople: krople.length, klaki: klaki.length, promien: scena === 'brzeg' ? 0 : krok === 'suszenie' || scena === 'krople' ? R * 1.3 : R } },
  }
}
