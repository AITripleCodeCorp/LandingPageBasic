// Futro na literach (WebGL2). Każdy włos to wstążka z kilku odcinków, zakorzeniona w kształcie litery.
// Ruch liczy pole sprężyn na rzadkiej siatce, a karta graficzna wygina według niego wszystkie włosy naraz.
// Wszystkie słowa rysuje jeden wspólny kontekst WebGL, a gotowa klatka trafia na zwykłe płótno 2D słowa.
// Pracuje tylko słowo najbliżej środka ekranu, pozostałe pokazują ostatnią klatkę.
const SEG = 7, KOM = 8, MAX_LUZ = 6400
const los = (a = 1, b = 0) => b + Math.random() * (a - b)
let aktywny = null; const wszystkie = []
const wybierz = () => { let n = null, d = 1e9; for (const f of wszystkie) { const r = f.canvas.getBoundingClientRect(), q = Math.abs((r.top + r.bottom) / 2 - innerHeight / 2); if (r.bottom > 0 && r.top < innerHeight && q < d) { d = q; n = f } } if (n !== aktywny) { const s = aktywny; aktywny = n; s?.budz(); n?.budz() } }
addEventListener('scroll', wybierz, { passive: true })
const ogr = (x, a, b) => Math.min(b, Math.max(a, x))
const gladko = (a, b, x) => { const t = ogr((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }

// Szum do łat umaszczenia i kierunku włosa
const P = new Uint8Array(512); for (let i = 0; i < 256; i++) P[i] = i; for (let i = 255; i > 0; i--) { const j = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * (i + 1) | 0; [P[i], P[j]] = [P[j], P[i]] } for (let i = 0; i < 256; i++) P[i + 256] = P[i]
const szum = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = X & 255, b = Y & 255, s = (t) => t * t * (3 - 2 * t), w = (i, j) => P[P[(a + i) & 255] + ((b + j) & 255)] / 127.5 - 1; const p = w(0, 0) + (w(1, 0) - w(0, 0)) * s(u), q = w(0, 1) + (w(1, 1) - w(0, 1)) * s(u); return p + (q - p) * s(v) }

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 a0; // x, y, wysokość, faza
layout(location=1) in vec4 a1; // normalna xy, długość, grubość
layout(location=2) in vec4 a2; // wektor do środka kępki, losowy kierunek
layout(location=3) in vec4 a3; // umaszczenie, jasność, podszerstek, próg
uniform vec2 uRes, uSiatka; uniform sampler2D uF0, uF1;
uniform float uL, uW, uT, uKepka, uWiatr, uSztywny, uUL, uKrec, uZ; uniform vec2 uKier;
uniform vec3 uA0, uA1, uA2, uB0, uB1, uB2, uU0, uU2;
out vec3 vK;
vec4 f0, f1; vec2 lean; float L, up, faza, mokro, podsz;
vec3 punkt(float t){
  vec2 q = a0.xy + lean * L * t * (.5 + .5 * t);
  vec2 pr = vec2(-lean.y, lean.x) / max(length(lean), .2);
  float c = f0.z;
  q += pr * sin(faza * 6.28 + t * (3.2 + 3.4 * a3.w) * (1. + podsz * .9)) * L * t * uKrec * (1. + podsz * 1.1) * (1. - .65 * c) * (1. - .8 * mokro);
  float k = mix(uKepka * (1. - .35 * c) * (1. - podsz * .35), .97, mokro);
  q += a2.xy * k * t * t * min(1., L / uL * 1.3);
  return vec3(q, a0.z + up * L * t * (1. - .28 * t) + a3.w * 2.);
}
void main(){
  float t = float(gl_VertexID / 2) / float(${SEG}), strona = float(gl_VertexID % 2) * 2. - 1.;
  vec2 uv = (a0.xy / ${KOM}. + .5) / uSiatka; f0 = texture(uF0, uv); f1 = texture(uF1, uv);
  faza = a0.w; mokro = f1.y; podsz = floor(a3.z); float zas = fract(a3.z) / .9;
  float jest = 1.;
  if (podsz > .5) jest = smoothstep(a3.w * .92, a3.w * .92 + .08, f1.x);
  float dl = podsz > .5 ? uUL : uL;
  L = dl * a1.z * mix(f0.w, 1., podsz * .0) * jest * (1. + .1 * f1.z * zas) * (1. - .22 * mokro);
  vec2 n = a1.xy; float c = f0.z;
  vec2 dziko = a2.zw * (1. - .8 * c);
  vec2 rest = uKier * uSztywny + n * (.72 + .45 * podsz + .22 * f1.z * zas) + dziko * mix(.34, .55, podsz) + vec2(0., .45) * mokro;
  float fala = sin(uT * 1.5 + a0.x * .009 + a0.y * .006) * sin(uT * .63 + a0.x * .004) ;
  rest += vec2(.16, .03) * fala * uWiatr * (1. - .8 * mokro);
  float krotki = 1. - smoothstep(.25, .6, f0.w); rest = mix(rest, vec2(.18, .78) + n * .2 + dziko * .5, krotki);
  float sila = min(length(f0.xy), 1.);
  lean = rest * (1. - .8 * sila) + f0.xy * (.86 + .22 * a3.w);
  float m = length(lean); if (m > .96) lean *= .96 / m;
  up = sqrt(1. - dot(lean, lean));
  vec3 p = punkt(t), p2 = punkt(t + .04); vec3 T = normalize(p2 - p + 1e-5);
  vec2 pr = normalize(vec2(-T.y, T.x) + 1e-5);
  float w = uW * a1.w * mix(1., .78, podsz) * (1. - .82 * t * t) * (1. - .25 * mokro);
  if (L < 1.) w = 0.;
  p.xy += pr * strona * w * .5;
  gl_Position = vec4(p.xy / uRes * vec2(2., -2.) + vec2(-1., 1.), 1. - (p.z + 4.) / uZ * 2., 1.);

  // Barwa: ciemna nasada, jaśniejszy koniec, dwie łaty umaszczenia
  float m1 = a3.x;
  vec3 k0 = mix(uA0, uB0, m1), k1 = mix(uA1, uB1, m1), k2 = mix(uA2, uB2, m1);
  if (podsz > .5) { k0 = uU0; k1 = mix(uU0, uU2, .6); k2 = uU2; }
  vec3 k = t < .5 ? mix(k0, k1, t * 2.) : mix(k1, k2, t * 2. - 1.);
  float krotkie = 1. - smoothstep(.2, .7, f0.w);
  k = mix(k, mix(k1, k2, .15 + t * .7), krotkie);
  k *= .84 + .32 * a3.y;
  vec3 N = vec3(n, sqrt(max(0., 1. - dot(n, n)))), S = normalize(vec3(-.42, -.62, .66)), H = normalize(S + vec3(0., 0., 1.));
  float dif = .5 + .58 * max(0., dot(N, S) * .75 + .25);
  float ao = mix(mix(.36, .52, c), 1., smoothstep(0., .72, t)) * mix(1., .72, smoothstep(.35, 1., length(a2.xy) / 11.) * (1. - t));
  ao = mix(ao, .78 + .3 * t, krotkie);
  float th = dot(T, H), sp = pow(sqrt(max(0., 1. - th * th)), 46. + 60. * mokro) * smoothstep(.15, .6, t);
  float tl = dot(T, S), hd = .72 + .28 * sqrt(max(0., 1. - tl * tl));
  k *= dif * ao * hd * mix(1., .56, mokro);
  k += (k2 * .55 + .22) * sp * (.16 + .3 * c + .5 * mokro) * (.4 + a3.y) * max(0., dot(N, S));
  vK = k;
}`
const FS = `#version 300 es
precision mediump float; in vec3 vK; out vec4 o; void main(){ o = vec4(pow(vK, vec3(.92)), 1.); }`
// Luźne włosy: ścinki, wyrwane włosy i loki w kłębkach
const VL = `#version 300 es
precision highp float;
layout(location=0) in vec4 a0; // x, y, kąt, długość
layout(location=1) in vec4 a1; // krzywizna, umaszczenie, jasność, głębia
uniform vec2 uRes; uniform float uW, uZ; uniform vec3 uA0, uA1, uA2, uB0, uB1, uB2, uU0, uU2; out vec3 vK;
void main(){
  float t = float(gl_VertexID / 2) / float(${SEG}), s = float(gl_VertexID % 2) * 2. - 1., g = a1.x, kat = a0.z + g * (t - .5);
  vec2 q = abs(g) < .05 ? vec2(cos(a0.z), sin(a0.z)) * (t - .5) : vec2(sin(kat) - sin(a0.z), -cos(kat) + cos(a0.z)) / g;
  vec2 T = vec2(cos(kat), sin(kat)); q = a0.xy + q * a0.w + vec2(-T.y, T.x) * s * uW * .5 * (1. - .6 * abs(t - .5) * 2.);
  gl_Position = vec4(q / uRes * vec2(2., -2.) + vec2(-1., 1.), 1. - (a1.w + 4.) / uZ * 2., 1.);
  float m = a1.y; vec3 k = m > 2.5 ? vec3(.93, .97, 1.) : m > 1.5 ? mix(uU0, uU2, .35 + .65 * t) : mix(mix(uA1, uA2, t), mix(uB1, uB2, t), m);
  vK = k * (.62 + .5 * a1.z);
}`
const VT = `#version 300 es
const vec2 q[4] = vec2[4](vec2(0,0), vec2(1,0), vec2(0,1), vec2(1,1)); out vec2 u; void main(){ u = q[gl_VertexID]; gl_Position = vec4(u.x * 2. - 1., 1. - u.y * 2., .999, 1.); }`
// Skóra pod włosami i miękki cień na tle
const FT = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D uS, uF0; uniform vec2 uRes, uSiatka; uniform vec3 uA0, uA1, uB0, uB1, uCien; uniform float uL; out vec4 o;
void main(){ float d = texture(uS, u).r; float sk = smoothstep(1.5, 5., d), kr = 1. - smoothstep(.25, .7, texture(uF0, (u * uRes / 8. + .5) / uSiatka).w), m = texture(uS, u).g;
  float c1 = texture(uS, u - vec2(uL * .18, uL * .5) / uRes).r, c2 = texture(uS, u - vec2(uL * .35, uL * 1.3) / uRes).b;
  float a = .26 * smoothstep(-uL * .75, uL * .3, c1) + .42 * smoothstep(0., .85, c2);
  vec3 s = mix(mix(uA0, uB0, m) * .85, mix(uA1, uB1, m) * .74, kr); o = mix(vec4(uCien * a, a), vec4(s, 1.), sk); }`

function program(gl, vs, fs) {
  const p = gl.createProgram()
  for (const [t, z] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, z); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s) }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
  const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n) }
  return { p, u }
}
// Dokładna odległość od brzegu (Felzenszwalb)
function odleglosc(m, w, h) {
  const f = new Float64Array(Math.max(w, h)), D = new Float32Array(w * h), v = new Int32Array(f.length), z = new Float64Array(f.length + 1)
  const g = (n) => { const o = new Float64Array(n); let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 1; q < n; q++) { let s; do { s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k]) } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20 } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; o[q] = (q - v[k]) ** 2 + f[v[k]] } return o }
  for (let i = 0; i < w * h; i++) D[i] = m[i] ? 1e9 : 0
  for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) f[y] = D[y * w + x]; const o = g(h); for (let y = 0; y < h; y++) D[y * w + x] = o[y] }
  for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) f[x] = D[y * w + x]; const o = g(w); for (let x = 0; x < w; x++) D[y * w + x] = Math.sqrt(o[x]) }
  return D
}
const kolor = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)

let K
function karta() {
  if (K !== undefined) return K
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' })
  if (!gl) return K = null
  const k = { canvas, gl, luz: new Float32Array(MAX_LUZ * 8), brak: false }
  k.atrybuty = (v, b, n) => { gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); for (let i = 0; i < n; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, n * 16, i * 16); gl.vertexAttribDivisor(i, 1) } }
  const zbuduj = () => {
    k.wlos = program(gl, VS, FS); k.luzny = program(gl, VL, FS); k.tlo = program(gl, VT, FT)
    k.vaoT = gl.createVertexArray(); k.vaoL = gl.createVertexArray(); k.bufL = gl.createBuffer(); k.atrybuty(k.vaoL, k.bufL, 2)
    gl.bufferData(gl.ARRAY_BUFFER, k.luz.byteLength, gl.DYNAMIC_DRAW)
  }
  try { zbuduj() } catch { return K = null }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); k.brak = true })
  canvas.addEventListener('webglcontextrestored', () => { k.brak = false; zbuduj(); wszystkie.forEach((f) => f.odbuduj()) })
  return K = k
}

/**
 * futro(canvas, opcje) rośnie na literach i zwraca sterowanie albo null, gdy nie ma WebGL2.
 * tryb: czesanie | strzyzenie | trymowanie | wyczesywanie | suszenie
 * barwy: { a: [nasada, środek, koniec], b: [...], pod: [nasada, koniec], cien, pion i lata: rozkład łat }
 * linie(W): wiersze napisu, odstep(W, wiersz) i szerz(W, wiersz): odstęp i rozciągnięcie liter w bok, pion(W): rozciągnięcie liter w górę, gora(W): miejsce nad literami w px
 * wlos(W), cienkosc(W) i kepki(W): mnożnik długości i grubości włosa oraz zbijania w kępki, kier: spoczynkowy kierunek włosa
 * ksztalt(ctx, W, H): zamiast napisu dowolny kształt, zwraca „wielkość litery” dla długości włosa
 */
export function futro(canvas, o) {
  const k0 = karta()
  if (!k0) return null
  const { gl, luz } = k0, ctx = canvas.getContext('2d')
  const spokoj = matchMedia('(prefers-reduced-motion: reduce)'), T = o.tryb ?? 'czesanie'
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t }
  let vao, buf, tF0, tF1, tS
  const zasoby = () => { vao = gl.createVertexArray(); buf = gl.createBuffer(); k0.atrybuty(vao, buf, 4); tF0 = tex(); tF1 = tex(); tS = tex() }
  zasoby()

  let W, H, dpr, gw, gh, N = 0, ile = 0, F0, F1, V, G, C, S, sw, sh, em = 0, dlug, dlugP, grub, kep, promien, lata, krawedz, wys, obszar, dlugosc = 0.4, auto = null, ruszony = false
  let barwy; const maluj = () => { barwy = Object.fromEntries(Object.entries({ uA0: o.barwy.a[0], uA1: o.barwy.a[1], uA2: o.barwy.a[2], uB0: o.barwy.b[0], uB1: o.barwy.b[1], uB2: o.barwy.b[2], uU0: o.barwy.pod[0], uU2: o.barwy.pod[1], uCien: o.barwy.cien }).map(([k, v]) => [k, kolor(v)])) }
  maluj()

  function rosnij() {
    const r = canvas.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); if (!W || !H) return
    dpr = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.75); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
    // Napis: litery układamy pojedynczo, z odstępem na futro
    const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), linie = o.linie?.(W) ?? [''], odst = (i) => o.odstep?.(W, i) ?? 0.09, sx = (i) => o.szerz?.(W, i) ?? 1, inter = o.interlinia ?? 0.98
    c.font = "400 100px 'Titan One'"
    const szer = linie.map((l, i) => [...l].reduce((s, z) => s + c.measureText(z).width / 100 * sx(i) + odst(i), -odst(i)))
    const ky = o.pion?.(W) ?? 1
    em = o.ksztalt ? o.ksztalt(null, W, H) : Math.min((W - (o.margines?.(W) ?? W * 0.1)) / Math.max(...szer), H * (o.wypelnij ?? 0.92) / (linie.length * inter + 0.22) / ky, o.najwiecej ?? 1e9)
    const sk = em > 220 ? 0.5 : 1; sw = Math.ceil(W * sk); sh = Math.ceil(H * sk); c.canvas.width = sw; c.canvas.height = sh
    c.scale(sk, sk * ky); c.font = `400 ${em}px 'Titan One'`; c.lineJoin = 'round'; c.lineWidth = em * 0.004; c.fillStyle = c.strokeStyle = '#000'
    const y0 = o.gora ? o.gora(W) / ky + em * 0.76 : (H / ky - linie.length * inter * em) / 2 + em * 0.78; obszar = [Math.max(0, (y0 - em * 0.8) * ky), Math.min(H, (y0 + ((linie.length - 1) * inter + 0.22) * em) * ky)]
    if (o.ksztalt) { obszar = [0, H]; o.ksztalt(c, W, H) } else linie.forEach((l, i) => { let x = (W - szer[i] * em) / 2; c.save(); c.scale(sx(i), 1); for (const z of l) { c.fillText(z, x / sx(i), y0 + i * inter * em); c.strokeText(z, x / sx(i), y0 + i * inter * em); x += c.measureText(z).width * sx(i) + odst(i) * em } c.restore() })
    const px = c.getImageData(0, 0, sw, sh).data, m = new Uint8Array(sw * sh); for (let i = 0; i < m.length; i++) m[i] = px[i * 4 + 3] > 127
    const wew = odleglosc(m, sw, sh), zew = odleglosc(m.map((v) => !v), sw, sh)
    // Litera jak nadmuchana poducha: wysokość z odległości, normalna z jej spadku
    const Rl = em * (o.poducha ?? 0.095), wy = new Float32Array(sw * sh); let pole = 0
    for (let i = 0; i < wy.length; i++) if (m[i]) { const q = Math.min(1, wew[i] / sk / Rl); wy[i] = Math.sqrt(1 - (1 - q) ** 2) * Rl; pole++ }
    const gl2 = wy.slice(), roz = Math.max(1, Math.round(em * 0.012 * sk)); for (let k = 0; k < 2; k++) for (let y = roz; y < sh - roz; y++) for (let x = roz; x < sw - roz; x++) { const i = y * sw + x; gl2[i] = (gl2[i] * 2 + gl2[i - roz] + gl2[i + roz] + gl2[i - roz * sw] + gl2[i + roz * sw]) / 6 }
    wys = (x, y) => gl2[ogr(y * sk | 0, 0, sh - 1) * sw + ogr(x * sk | 0, 0, sw - 1)]
    S = new Float32Array(sw * sh * 4)
    lata = (x, y) => gladko(-0.16, 0.16, (y / H - 0.5) * (o.barwy.pion ?? 1.5) + szum(x / em * 2.3 + 7, y / em * 2.3) * 0.62 + szum(x / em * 9, y / em * 9) * 0.16 + (o.barwy.lata ?? 0))
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const i = y * sw + x; S[i * 4] = (m[i] ? wew[i] : -zew[i]) / sk; S[i * 4 + 1] = lata(x / sk, y / sk) }
    const s8 = 8, bw = Math.ceil(sw / s8) + 1, bh = Math.ceil(sh / s8) + 1; let B0 = new Float32Array(bw * bh)
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) if (m[y * sw + x]) B0[(y / s8 | 0) * bw + (x / s8 | 0)] += 1 / s8 / s8
    const br = Math.max(1, Math.round(em * 0.05 * sk / s8)); for (let k = 0; k < 3; k++) for (const [dx, dy] of [[1, 0], [0, 1]]) { const n = new Float32Array(bw * bh); for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { let s = 0; for (let j = -br; j <= br; j++) s += B0[ogr(y + dy * j, 0, bh - 1) * bw + ogr(x + dx * j, 0, bw - 1)]; n[y * bw + x] = s / (br * 2 + 1) } B0 = n }
    for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { const fx = Math.max(0, x / s8 - 0.5), fy = Math.max(0, y / s8 - 0.5), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, i = b * bw + a; S[(y * sw + x) * 4 + 2] = (B0[i] * (1 - u) + B0[i + 1] * u) * (1 - v) + ((B0[i + bw] ?? 0) * (1 - u) + (B0[i + bw + 1] ?? 0) * u) * v }
    krawedz = (x, y) => { const X = x * sk | 0, Y = y * sk | 0; return X < 0 || Y < 0 || X >= sw || Y >= sh ? -99 : S[(Y * sw + X) * 4] }

    const p = { czesanie: [0.135, 0.7, 0], strzyzenie: [0.16, 0.55, 0], trymowanie: [0.075, 0.5, 0.2], wyczesywanie: [0.085, 0.6, 0.6], suszenie: [0.118, 0.74, 0] }[T]
    const mw = o.wlos?.(W) ?? 1; dlugP = em * ({ wyczesywanie: 0.14, trymowanie: 0.15 }[T] ?? p[0]) * mw
    dlug = em * p[0] * mw; kep = p[1] * (o.kepki?.(W) ?? 1); grub = ogr(em * 0.0054, 0.85, 2.1) * (o.cienkosc?.(W) ?? 1)
    promien = ogr(em * 0.3, 44, 120)
    // Włosy: jednakowo gęsto, z losowym przesunięciem, w pomieszanej kolejności (pierwsze N to też całe futro)
    const powierzchnia = pole / sk / sk, budzet = o.budzet ?? (W < 700 ? 42000 : 120000)
    const cel = Math.min(budzet, powierzchnia * 1.05 / grub ** 1.25 * (p[2] ? 1.25 : 1)), krok = Math.sqrt(powierzchnia / cel), kk = Math.max(6, em * 0.034)
    const srodki = new Map(), kepka = (a, b) => { const k = a * 9973 + b; let s = srodki.get(k); if (!s) srodki.set(k, s = [(a + los(1.05, -0.05)) * kk, (b + los(1.05, -0.05)) * kk, los(), los(1, -1), los(1, -1)]); return s }
    const D = []
    for (let y = 0; y < H; y += krok) for (let x = 0; x < W; x += krok) {
      const X = x + los(krok), Y = y + los(krok), d = krawedz(X, Y); if (d <= 0) continue
      const e = 3, nx = ogr((wys(X - e, Y) - wys(X + e, Y)) / (2 * e), -2, 2), ny = ogr((wys(X, Y - e) - wys(X, Y + e)) / (2 * e), -2, 2), nn = Math.hypot(nx, ny, 1)
      const wx = X + szum(X / em * 6, Y / em * 6) * kk * 0.9, wyy = Y + szum(X / em * 6 + 40, Y / em * 6) * kk * 0.9, A = Math.floor(wx / kk), B = Math.floor(wyy / kk); let best, bd = 1e9
      for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const s = kepka(A + i, B + j), q = (s[0] - wx) ** 2 + (s[1] - wyy) ** 2; if (q < bd) { bd = q; best = s } }
      const pod = Math.random() < p[2] ? 1 : 0, kier = szum(X / em * 3.1, Y / em * 3.1) * 2.6 + los(0.5, -0.5), sz = Math.random()
      // Przy brzegu litery włos jest trochę krótszy, żeby oczka się nie zamykały
      const dl = (0.62 + best[2] * 0.36 + los(0.3)) * (0.7 + 0.3 * gladko(0, Rl * 0.6, d)) * (sz > 0.985 ? 1.35 : 1)
      const wx2 = nx / nn * 0.95 + (Math.sin(kier) + best[3]) * 0.1, wy2 = ny / nn * 0.95 + 0.3, wd = Math.hypot(wx2, wy2) || 1, dlg = pod ? dlugP : dlug
      let wyj = -1, sz2 = 0; for (let k = 3; k < em * 0.42; k += 3) { const q = krawedz(X + wx2 / wd * k, Y + wy2 / wd * k); if (wyj < 0) { if (q < 0) wyj = k; else if (k > dlg * 1.4) break } else { if (q >= 0) break; sz2 = k - wyj } }
      const zasieg = wyj < 0 || sz2 > em * 0.38 ? 1 : ogr((wyj * (T === 'suszenie' ? 0.7 : 0.8) + sz2 * (T === 'suszenie' ? 0.12 : 0.34)) / (dlg * Math.min(1, wd)), 0.26, 1)
      D.push([X, Y, wys(X, Y), Math.random(), nx / nn, ny / nn, Math.min(dl, Math.max(T === 'suszenie' ? 0.16 : 0.24, dl * zasieg)), los(1.35, 0.6), best[0] - wx, best[1] - wyy, (Math.sin(kier) + best[3]) * 0.6 + los(0.4, -0.4), (Math.cos(kier) + best[4]) * 0.45 + los(0.4, -0.4), ogr(lata(X, Y) + los(0.16, -0.16), 0, 1), Math.random(), pod + zasieg * 0.9, Math.random()])
    }
    for (let i = D.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [D[i], D[j]] = [D[j], D[i]] }
    N = ile = D.length; const dane = new Float32Array(N * 16); D.forEach((d, i) => dane.set(d, i * 16))
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, dane, gl.STATIC_DRAW)

    gw = Math.ceil(W / KOM) + 2; gh = Math.ceil(H / KOM) + 2
    F0 = new Float32Array(gw * gh * 4); F1 = new Float32Array(gw * gh * 4); V = new Float32Array(gw * gh * 2); G = new Float32Array(gw * gh * 2); C = new Float32Array(gw * gh).fill(-99)
    ustaw(spokoj.matches); luzne.length = 0; klebki.length = 0; podloga = new Float32Array(Math.ceil(W / 6) + 1)
    gl.bindTexture(gl.TEXTURE_2D, tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, sw, sh, 0, gl.RGBA, gl.FLOAT, S)
    if (o.wyrosnij && !spokoj.matches) { for (let i = 3; i < F0.length; i += 4) F0[i] = 0.15; rosnie = 1 }
  }
  // Stan przed zabiegiem albo po nim, od razu, bez ruchu
  function ustaw(po) {
    for (let i = 0; i < gw * gh; i++) {
      const b = i * 4, cz = po && T !== 'suszenie'
      F0[b] = G[i * 2] = cz ? 0.55 : 0; F0[b + 1] = G[i * 2 + 1] = cz ? 0.3 : 0; F0[b + 2] = cz ? 0.8 : 0; F0[b + 3] = po && T === 'strzyzenie' ? dlugosc : 1
      F1[b] = po ? 0 : 1; F1[b + 1] = T === 'suszenie' && !po ? 1 : 0; F1[b + 2] = T === 'suszenie' && po ? 1 : 0
    }
    V.fill(0); ostatni = 0; budz()
  }

  // Luźne włosy i kłębki
  const luzne = [], klebki = []; let podloga, niesiony = null
  const scinek = (x, y, vx, vy, l, mark, g = 2.6) => { if (luzne.length >= MAX_LUZ - 900) luzne.splice(0, 60); luzne.push({ x, y, vx, vy, a: los(6.28), va: los(9, -9), l, g: los(g, -g), m: mark, j: Math.random(), z: los(60), lezy: false, t: 0 }) }
  const nowyKlebek = (x, y) => ({ x, y, max: em * los(0.2, 0.11), sp: los(0.95, 0.72), vx: 0, vy: 0, a: los(6), va: 0, r: 0, lezy: false, w: Array.from({ length: 430 }, () => { const k = los(6.28), q = Math.sqrt(Math.random()); return [Math.cos(k) * q, Math.sin(k) * q, los(6.28), los(1.25, 0.6), los(4.6, 1.6) * (Math.random() < 0.5 ? -1 : 1), Math.random(), 0.72 + 0.28 * Math.sin(k * 3 + 1) * Math.sin(k * 2)] }) })

  const ja = { canvas, budz: () => budz(), odbuduj: () => { zasoby(); if (W) rosnij() } }; wszystkie.push(ja)
  let ostatni = 0, rosnie = 0, wsk = null, dziala = false, widac = false, czas = 0, klatka = 0, srednia = 16, rozgrzana = 0, poprz = 0, energia = 0
  const teraz = () => performance.now() / 1000

  // Pociągnięcie narzędzia od (x0,y0) do (x1,y1)
  function pociagnij(x0, y0, x1, y1, dt) {
    const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), n = Math.max(1, Math.ceil(d / (promien * 0.35))), sp = d / Math.max(dt, 0.004), kx = auto?.wlos ? 0.3 : d ? dx / d : 0, ky = auto?.wlos ? 0.85 : d ? dy / d : 0, moc = Math.min(1, sp / 420)
    ostatni = teraz(); ruszony = true
    for (const k2 of klebki) { const rx = k2.x - x1, ry = k2.y - y1, q = Math.hypot(rx, ry); if (q < k2.r + 26 && k2.y > H * 0.6) { k2.vx += kx * Math.min(sp, 900) * 0.35; k2.vy -= 90 * moc; k2.lezy = false } }
    for (let k = 1; k <= n; k++) muskaj(x0 + dx * k / n, y0 + dy * k / n, kx, ky, moc, d / n)
  }
  function muskaj(x, y, kx, ky, moc, droga) {
    const R = T === 'strzyzenie' ? promien * 0.62 : T === 'suszenie' ? promien * 1.35 : promien, a0 = Math.max(0, Math.floor((x - R) / KOM)), a1 = Math.min(gw - 1, Math.ceil((x + R) / KOM)), b0 = Math.max(0, Math.floor((y - R) / KOM)), b1 = Math.min(gh - 1, Math.ceil((y + R) / KOM)), tau = 1 - Math.exp(-droga / (R * 0.4))
    let zebrane = 0
    for (let b = b0; b <= b1; b++) for (let a = a0; a <= a1; a++) {
      const X = a * KOM, Y = b * KOM, rx = X - x, ry = Y - y, q = Math.hypot(rx, ry) / R; if (q >= 1) continue
      const i = b * gw + a, w = (1 - q * q) ** 2, k = Math.min(1, w * 1.6)
      if (T === 'suszenie') {
        const c = Math.sin(czas * 31 + a * 1.7) * 0.35, l = Math.hypot(rx, ry) + 1, px = rx / l - ry / l * c, py = ry / l + rx / l * c
        G[i * 2] += (px * 0.95 - G[i * 2]) * k * 0.5; G[i * 2 + 1] += (py * 0.95 - G[i * 2 + 1]) * k * 0.5; V[i * 2] += px * w * 5; V[i * 2 + 1] += py * w * 5
        const s = F1[i * 4 + 1], u = Math.min(s, w * (auto ? 0.16 : 0.05)); F1[i * 4 + 1] = s - u; F1[i * 4 + 2] = Math.min(1, F1[i * 4 + 2] + u * 1.15)
        if (u > 0.004 && Math.random() < 0.05 && krawedz(X, Y) > 0) scinek(X, Y, px * 340 + los(90, -90), py * 340, los(9, 4), 3, 0.2)
        continue
      }
      const cel = 0.93 * (0.35 + 0.65 * moc), f = k * tau
      G[i * 2] += (kx * cel - G[i * 2]) * f; G[i * 2 + 1] += (ky * cel - G[i * 2 + 1]) * f; F0[i * 4 + 2] += (1 - F0[i * 4 + 2]) * f * 0.8
      if (w > 0.12) C[i] = teraz()
      const wl = krawedz(X, Y)
      if (T === 'strzyzenie') {
        const cel2 = dlugosc, stare = F0[i * 4 + 3]
        if (q < 0.92 && stare > cel2 + 0.02) {
          const nowe = q < 0.8 ? cel2 : Math.min(stare, cel2 + (q - 0.8) * 5); F0[i * 4 + 3] = Math.min(stare, nowe); const u = stare - F0[i * 4 + 3]
          if (wl > -2 && u > 0.05) { const ls = u * 5.5 * (W < 700 ? 0.6 : 1); for (let s = Math.floor(ls + Math.random()); s > 0; s--) scinek(X + los(KOM), Y + los(KOM), kx * moc * los(150, 20) + los(70, -70), ky * moc * 60 - los(190, 10), dlug * u * los(1.1, 0.5), lata(X, Y) + los(0.2, -0.2)) }
        }
      } else if (T === 'wyczesywanie' || T === 'trymowanie') {
        const s = F1[i * 4], u = Math.min(s, sila * w * droga * (T === 'trymowanie' ? 0.007 : 0.0125) * (0.5 + s)); F1[i * 4] = s - u
        if (wl > -2) { if (T === 'wyczesywanie') zebrane += u; else if (Math.random() < u * 7) scinek(X, Y, kx * los(420, 160) + los(60, -60), ky * los(420, 160) - los(120), em * los(0.17, 0.1), 2, 0.7) }
      }
    }
    if (T === 'wyczesywanie' && zebrane > 0) {
      niesiony ??= nowyKlebek(x, y); niesiony.r = Math.min(niesiony.max, Math.sqrt(niesiony.r ** 2 + zebrane * 42))
      niesiony.x += (x - niesiony.x) * 0.5; niesiony.y += (y - niesiony.y) * 0.5; niesiony.vx = kx * moc * 160; niesiony.vy = ky * moc * 90; niesiony.va = kx * 3; niesiony.czas = teraz()
      if (niesiony.r >= niesiony.max) pusc()
    }
  }
  function pusc() { if (!niesiony) return; if (niesiony.r > em * 0.03) { klebki.push(niesiony); if (klebki.length > 14) klebki.shift() } niesiony = null }

  let sila = 1
  function cale(ms = 1700) {
    if (!em) return
    if (spokoj.matches) return ustaw(true)
    const R = promien * (T === 'strzyzenie' ? 0.62 : T === 'suszenie' ? 1.35 : 1), rz = Math.max(2, Math.ceil((obszar[1] - obszar[0]) / (R * 1.05))), p = []
    for (let i = 0; i <= rz; i++) { const y = obszar[0] + (obszar[1] - obszar[0]) * i / rz; p.push([i % 2 ? W : 0, y], [i % 2 ? 0 : W, y]) }
    auto = { p, t: 0, ms: ms / 1000, xy: p[0], sila: T === 'wyczesywanie' || T === 'trymowanie' ? 3.4 : 1, wlos: T === 'wyczesywanie' || T === 'trymowanie' }; budz()
  }
  function prowadz(dt) {
    if (!auto) return
    auto.t += dt; const n = auto.p.length - 1, u = Math.min(auto.t / auto.ms, 1) * n, i = Math.min(n - 1, u | 0), f = u - i, a = auto.p[i], b = auto.p[i + 1], x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f + (auto.fala ? Math.sin(f * 9) * em * 0.05 : 0)
    sila = auto.sila; pociagnij(...auto.xy, x, y, dt); sila = 1; auto.xy = [x, y]; if (auto.t >= auto.ms) { auto = null; pusc() }
  }
  function krok(dt) {
    prowadz(dt)
    const spr = 175, tl = T === 'suszenie' ? 8 : 10.5, wracS = Math.exp(-dt / 0.45), wracC = Math.exp(-dt / 1.6), tt = teraz()
    let e = 0
    for (let i = 0, n = gw * gh; i < n; i++) {
      const a = i * 2, b = i * 4, bliski = i >= gw && i < n - gw
      for (let k = 0; k < 2; k++) {
        const sas = bliski ? (F0[b + k - 4] + F0[b + k + 4] + F0[b + k - gw * 4] + F0[b + k + gw * 4]) * 0.25 - F0[b + k] : 0
        V[a + k] += ((G[a + k] - F0[b + k]) * spr + sas * 60 - V[a + k] * tl) * dt; F0[b + k] += V[a + k] * dt; if (T === 'suszenie') G[a + k] *= wracS; else if (tt - C[i] > 6) G[a + k] *= wracC; e += Math.abs(V[a + k])
      }
      if (tt - C[i] > 6) F0[b + 2] *= wracC
      if (rosnie > 0) { const q = dt * 1.1; F0[b + 3] = Math.min(1, F0[b + 3] + q); F1[b] = Math.min(1, F1[b] + q); if (T === 'suszenie') { F1[b + 1] = Math.min(1, F1[b + 1] + q); F1[b + 2] = Math.max(0, F1[b + 2] - q) } }
    }
    rosnie -= dt
    if (niesiony && teraz() - niesiony.czas > 0.22) pusc()
    const dol = H - 6
    for (const s of luzne) {
      if (s.lezy) { s.t += dt; continue }
      s.vy += 620 * dt; const op = Math.exp(-dt * 2.6); s.vx = s.vx * op + Math.sin(czas * 3 + s.j * 9) * 34 * dt; s.vy *= op; s.x += s.vx * dt; s.y += s.vy * dt; s.a += s.va * dt; s.va *= Math.exp(-dt * 0.8); e += 1
      const k = ogr(s.x / 6 | 0, 0, podloga.length - 1)
      if (s.m === 3) { if (s.y > H + 20) s.lezy = true; continue }
      if (s.y > dol - podloga[k]) { s.y = dol - los(podloga[k]) + los(3); s.lezy = true; s.a = s.a % 0.7; s.g *= 0.8; if (podloga[k] < em * 0.11) for (let j = -2; j < 3; j++) if (podloga[k + j] !== undefined) podloga[k + j] += 0.2 - Math.abs(j) * 0.05 }
    }
    while (luzne.length && luzne[0].lezy && luzne[0].t > 8) { const k = ogr(luzne[0].x / 6 | 0, 0, podloga.length - 1); podloga[k] = Math.max(0, podloga[k] - 0.4); luzne.shift() }
    if (!luzne.length && podloga.some((v) => v > 0)) podloga.fill(0)
    for (let i = 0; i < klebki.length; i++) for (let j = i + 1; j < klebki.length; j++) { const a = klebki[i], b = klebki[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, m = (a.r + b.r) * 0.8 - d; if (m > 0.5) { const nx = dx / d, ny = dy / d; a.x -= nx * m * 0.3; a.y -= ny * m * 0.3; b.x += nx * m * 0.3; b.y += ny * m * 0.3; a.vx -= nx * m * 3; b.vx += nx * m * 3; a.vy -= ny * m * 2; b.vy += ny * m * 2; a.lezy = b.lezy = false } }
    for (const k of klebki) {
      if (k.lezy) continue
      k.vy += 520 * dt; k.vx *= Math.exp(-dt * 1.4); k.vy *= Math.exp(-dt * 1.1); k.x += k.vx * dt; k.y += k.vy * dt; k.a += k.va * dt; e += 2
      if (k.y > dol - k.r * 0.72) { k.y = dol - k.r * 0.72; if (Math.abs(k.vy) < 40) { k.vy = 0; k.va = k.vx / k.r; if (Math.abs(k.vx) < 4) k.lezy = true } else { k.vy *= -0.32; k.va = k.vx / k.r } }
      if (k.x < k.r) { k.x = k.r; k.vx = Math.abs(k.vx) * 0.5 } if (k.x > W - k.r) { k.x = W - k.r; k.vx = -Math.abs(k.vx) * 0.5 }
    }
    energia = e / (gw * gh)
  }

  function rysuj() {
    if (k0.brak || !em) return
    const g = k0.canvas, { wlos, luzny, tlo } = k0, pw = canvas.width, ph = canvas.height
    if (g.width < pw || g.height < ph) { g.width = Math.max(g.width, pw); g.height = Math.max(g.height, ph) }
    gl.viewport(0, g.height - ph, pw, ph); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, g.height - ph, pw, ph)
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const Z = em * 0.6 + 60, wspolne = (q) => { gl.useProgram(q.p); for (const k in barwy) if (q.u[k]) gl.uniform3fv(q.u[k], barwy[k]); gl.uniform2f(q.u.uRes, W, H); if (q.u.uZ) gl.uniform1f(q.u.uZ, Z) }
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL)
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tF0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, gw, gh, 0, gl.RGBA, gl.FLOAT, F0)
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tF1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, gw, gh, 0, gl.RGBA, gl.FLOAT, F1)
    wspolne(tlo); gl.depthMask(false); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tS); gl.uniform1i(tlo.u.uS, 2); gl.uniform1i(tlo.u.uF0, 0); gl.uniform2f(tlo.u.uSiatka, gw, gh); gl.uniform1f(tlo.u.uL, dlug); gl.bindVertexArray(k0.vaoT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true)
    wspolne(wlos); const u = wlos.u
    gl.uniform1i(u.uF0, 0); gl.uniform1i(u.uF1, 1); gl.uniform2f(u.uSiatka, gw, gh); gl.uniform1f(u.uL, dlug); gl.uniform1f(u.uUL, dlugP); gl.uniform2f(u.uKier, ...(o.kier ?? [0, 0.4]))
    // Mniej włosów (słabszy telefon) = trochę grubsze, żeby nie było prześwitów
    gl.uniform1f(u.uW, grub * Math.min(1.5, Math.sqrt(N / ile))); gl.uniform1f(u.uT, czas); gl.uniform1f(u.uKepka, kep); gl.uniform1f(u.uWiatr, spokoj.matches ? 0 : 1); gl.uniform1f(u.uSztywny, T === 'trymowanie' ? 0.4 : 1); gl.uniform1f(u.uKrec, T === 'trymowanie' ? 0.05 : 0.1)
    gl.bindVertexArray(vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, ile)
    let n = 0; const wstaw = (...d) => { if (n < MAX_LUZ) luz.set(d, n++ * 8) }
    for (const s of luzne) if (s.m !== 3 || !s.lezy) wstaw(s.x, s.y, s.a, s.l * (s.lezy && s.t > 7 ? Math.max(0, (8 - s.t)) : 1), s.g, s.m === 3 ? 3 : s.m === 2 ? 2 : ogr(s.m, 0, 1), s.j, em * 0.3 + s.z * 0.5)
    for (const k of niesiony ? [...klebki, niesiony] : klebki) { const c = Math.cos(k.a), s = Math.sin(k.a); for (const w of k.w) { const ux = w[0] * w[6], uy = w[1] * w[6] * k.sp, x = (ux * c - uy * s) * k.r, y = (ux * s + uy * c) * k.r, q = w[0] ** 2 + w[1] ** 2; wstaw(k.x + x, k.y + y, w[2] + k.a, w[3] * k.r * 0.95, w[4], 2, -0.35 + 1.15 * (0.5 - (x * 0.45 + y * 0.8) / k.r * 0.6) * (1.15 - q * 0.35) + w[5] * 0.42, em * 0.32 + (1 - q) * 40 + w[5] * 6) } }
    if (n) { wspolne(luzny); gl.uniform1f(luzny.u.uW, grub * (T === 'wyczesywanie' ? 1.35 : 1.1)); gl.bindBuffer(gl.ARRAY_BUFFER, k0.bufL); gl.bufferSubData(gl.ARRAY_BUFFER, 0, luz, 0, n * 8); gl.bindVertexArray(k0.vaoL); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2, n) }
    ctx.globalCompositeOperation = 'copy'; ctx.drawImage(g, 0, 0, pw, ph, 0, 0, pw, ph)
  }
  function petla(ms) {
    klatka = 0; if (!dziala) return
    const dt = Math.min(0.034, (ms - poprz) / 1000 || 0.016)
    // Dopasowanie do sprzętu: gdy klatki się wydłużają, rysujemy mniej włosów
    if (poprz && ms - poprz < 200 && ++rozgrzana > 30) { srednia += (ms - poprz - srednia) * 0.06; if (srednia > 24 && ile > N * 0.35) { ile = Math.max(N * 0.35, ile * 0.88) | 0; srednia = 17 } }
    poprz = ms; czas += dt; krok(dt); rysuj(); klatka = requestAnimationFrame(petla)
  }
  function zapros() { if (ruszony || auto || spokoj.matches) return; const y = o.zapros * H; auto = { p: [[0, y], [W, y - em * 0.06]], t: 0, ms: 1.5, xy: [0, y], sila: 1, fala: true } }
  function budz() { dziala = widac && aktywny === ja && !document.hidden && !spokoj.matches; if (dziala && !klatka && em) { poprz = 0; rozgrzana = 0; srednia = 16; klatka = requestAnimationFrame(petla) } else if (!dziala && W) requestAnimationFrame(() => { if (W) { rysuj() } }) }

  const gdzie = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  const rusz = (e) => { const [x, y] = gdzie(e), t = teraz(); if (wsk && t - wsk[2] < 0.25) pociagnij(wsk[0], wsk[1], x, y, t - wsk[2]); wsk = [x, y, t] }
  if (!spokoj.matches) {
    canvas.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') rusz(e) }, { passive: true })
    canvas.addEventListener('pointerleave', () => { wsk = null; pusc() })
    // Dotyk: tylko nasłuchujemy, przewijanie strony działa zawsze
    canvas.addEventListener('touchstart', (e) => { wsk = null; rusz(e.touches[0]) }, { passive: true }); canvas.addEventListener('touchmove', (e) => rusz(e.touches[0]), { passive: true }); canvas.addEventListener('touchend', () => { wsk = null; pusc() }, { passive: true })
  }
  new IntersectionObserver((w) => { widac = w.at(-1).isIntersecting; wybierz(); budz() }).observe(canvas)
  document.addEventListener('visibilitychange', budz)
  let szerokosc = 0, czekaj = 0; new ResizeObserver(() => { const s = canvas.clientWidth; if (Math.abs(s - szerokosc) < 2 && W) return; szerokosc = s; clearTimeout(czekaj); czekaj = setTimeout(() => { rosnij(); budz() }, W ? 160 : 0) }).observe(canvas)
  if (o.zapros) setTimeout(zapros, 1400)
  return {
    cale, odnow: () => { if (!em) return; if (spokoj.matches) return ustaw(false); rosnie = 1; klebki.length = 0; auto = null; budz() }, dlugosc: (v) => { dlugosc = v; if (!em) return; for (let i = 0; i < gw * gh; i++) F0[i * 4 + 3] = Math.max(F0[i * 4 + 3], v); cale() }, get stan() { return { wlosow: ile, luzne: luzne.length, klebki: klebki.length, em, W, H, promien: em && promien * (T === 'strzyzenie' ? 0.62 : T === 'suszenie' ? 1.35 : 1) } },
    /** Inny napis albo umaszczenie: futro wyrasta od nowa */
    zmien: (nowe) => { Object.assign(o, nowe); maluj(); if (W) { rosnij(); budz() } },
  }
}
