// Model z belek (w metrach, y w górę) i mały rysownik WebGL2 ze słojami drewna i cieniem.
export const odejmij = (a, b) => a.map((v, i) => v - b[i]), plus = (a, b, t = 1) => a.map((v, i) => v + b[i] * t)
export const iloczyn = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const skalar = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norma = (a) => { const d = Math.hypot(...a) || 1; return a.map((v) => v / d) }
const los = (i) => { const x = Math.sin(i * 57.31 + 3) * 43758.5; return x - Math.floor(x) }
export const SOSNA = [.89, .66, .38], JASNA = [.95, .76, .5], CIEMNA = [.68, .43, .22]

/** Zbiera trójkąty. kolej mówi, kiedy element się pojawia, gdy konstrukcja składa się po kawałku. */
export function model() {
  const d = []; let nr = 0
  const m = {
    dane: d,
    trojkat(p, n, c, uv, kolej, ziarno) { p.forEach((v, i) => d.push(...v, ...n, ...c, ...uv[i], kolej, ziarno)) },
    /** Belka od a do b, szeroka na w i gruba na h, h idzie w stronę gora */
    belka(a, b, w, h, { kolor = SOSNA, kolej = 0, gora = [0, 1, 0], drewno = true } = {}) {
      const u = norma(odejmij(b, a)), dl = Math.hypot(...odejmij(b, a)), s = norma(iloczyn(Math.abs(skalar(gora, u)) > .99 ? [1, 0, 0] : gora, u)), t = iloczyn(u, s)
      const ziarno = drewno ? 1 + los(++nr) * 90 : 0, c = kolor.map((v) => v * (drewno ? .93 + los(nr + 7) * .12 : 1))
      const r = (x, y, z) => plus(plus(plus(a, u, x * dl), s, (y - .5) * w), t, (z - .5) * h)
      const sciana = (n, naroza, la, lb) => { const q = [[0, 0], [1, 0], [1, 1], [0, 1]], v = [0, 1, 2, 0, 2, 3]; m.trojkat(v.map((i) => r(...naroza[i])), n, c, v.map((i) => [q[i][0] * la, q[i][1] * lb, la, lb]), kolej, ziarno) }
      sciana(t, [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], dl, w); sciana(t.map((v) => -v), [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], dl, w)
      sciana(s, [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], dl, h); sciana(s.map((v) => -v), [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]], dl, h)
      sciana(u, [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], w, h); sciana(u.map((v) => -v), [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]], w, h)
      return m
    },
    /** Świerk z kilku stożków */
    swierk(x, z, h, kolor = [.16, .38, .27]) {
      m.belka([x, 0, z], [x, h * .2, z], h * .06, h * .06, { kolor: CIEMNA })
      for (let k = 0; k < 4; k++) { const y0 = h * (.12 + k * .2), y1 = Math.min(h, y0 + h * .4), r = h * (.25 - k * .05), N = 9
        for (let i = 0; i < N; i++) { const [a, b] = [i, i + 1].map((j) => ((j + k * .5) / N) * Math.PI * 2), A = [x + Math.cos(a) * r, y0, z + Math.sin(a) * r], B = [x + Math.cos(b) * r, y0, z + Math.sin(b) * r], C = [x, y1, z]; m.trojkat([A, B, C], norma(iloczyn(odejmij(C, A), odejmij(B, A))), kolor.map((v) => v * (.9 + los(i + k) * .2)), [[9, 9, 99, 99], [9, 9, 99, 99], [9, 9, 99, 99]], 0, 0) } }
      return m
    },
  }
  return m
}

const mnoz = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o }
const patrz = (oko, cel) => { const z = norma(odejmij(oko, cel)), x = norma(iloczyn([0, 1, .001], z)), y = iloczyn(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -skalar(x, oko), -skalar(y, oko), -skalar(z, oko), 1] }
const SKLADANIE = 'uniform float uEtap; vec3 ustaw(vec3 p, float kolej){ float t = clamp((uEtap - kolej) / .4, 0., 1.); return t <= 0. ? vec3(0., -99., 0.) : p + vec3(0., (1. - t) * (1. - t) * 2.6, 0.); }'
const CIEN = 'uniform sampler2DShadow uMapa; float swiatlo(vec3 s){ if (s.x < 0. || s.y < 0. || s.x > 1. || s.y > 1.) return 1.; float o = 0.; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) o += texture(uMapa, vec3(s.xy + vec2(x, y) / 1500., s.z - .0022)); return o / 9.; }'
const V = `#version 300 es
in vec3 p, n, c; in vec4 uv; in vec2 ks; uniform mat4 uPV, uL; ${SKLADANIE}
out vec3 vN, vC, vS, vP; out vec4 vUV; flat out float vZ;
void main(){ vec3 q = ustaw(p, ks.x); vN = n; vC = c; vUV = uv; vZ = ks.y; vP = q; vS = (uL * vec4(q, 1.)).xyz * .5 + .5; gl_Position = uPV * vec4(q, 1.); }`
const F = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vN, vC, vS, vP; in vec4 vUV; flat in float vZ; uniform vec3 uSlonce, uOko, uOtoczenie, uBlask; uniform float uSnieg, uDeszcz, uKreska; ${CIEN} out vec4 k;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
float szum(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
void main(){
  vec3 n = normalize(vN); if (dot(n, uOko - vP) < 0.) n = -n;
  vec3 b = vC; vec2 g = min(vUV.xy, vUV.zw - vUV.xy); vec2 w = fwidth(vUV.xy);
  if (vZ > .5) { float ostro = clamp(.02 / max(w.y, 1e-5), 0., 1.); b *= 1. + ostro * (.34 * szum(vec2(vUV.x * 1.3 + vZ, vUV.y * 55. + vZ * 7.)) + .16 * szum(vec2(vUV.x * 6., vUV.y * 140. + vZ)) - .27); }
  float s = swiatlo(vS + n * .0015), d = max(dot(n, uSlonce), 0.);
  b = mix(b, vec3(.95, .97, 1.), uSnieg * smoothstep(.45, .8, n.y) * s); b *= 1. - .3 * uDeszcz * s * step(.3, n.y);
  vec3 o = b * (uOtoczenie * (.8 + .2 * n.y) + uBlask * d * s);
  float l = 1. - smoothstep(0., 1.2, min(g.x / max(w.x, 1e-5), g.y / max(w.y, 1e-5))); k = vec4(mix(o, o * .42, l * uKreska), 1.);
}`
const VC = `#version 300 es
in vec3 p; in vec2 ks; uniform mat4 uL; ${SKLADANIE} void main(){ gl_Position = uL * vec4(ustaw(p, ks.x), 1.); }`
const VZ = `#version 300 es
in vec2 p; uniform mat4 uPV, uL; out vec3 vS; out vec2 vP; void main(){ vec3 q = vec3(p.x, 0., p.y); vP = p; vS = (uL * vec4(q, 1.)).xyz * .5 + .5; gl_Position = uPV * vec4(q, 1.); }`
const FZ = `#version 300 es
precision highp float; precision highp sampler2DShadow; in vec3 vS; in vec2 vP; uniform vec3 uZiemia, uCien; uniform vec2 uZasieg; uniform float uSnieg, uDeszcz; ${CIEN} out vec4 k;
void main(){ float s = swiatlo(vS), a = 1. - smoothstep(uZasieg.x, uZasieg.y, length(vP)); vec3 b = mix(uCien, uZiemia, s); b = mix(b, vec3(.93, .96, 1.), uSnieg * s); b *= 1. - .22 * uDeszcz * s; k = vec4(b * a, a); }`
// Krople i płatki spadają, a pod dachem ich nie ma, bo sprawdzają mapę cienia rzuconego z góry
const VO = `#version 300 es
in vec4 p; uniform mat4 uPV, uL; uniform float uCzas, uSnieg, uGrubosc; out float vA; out vec3 vS;
void main(){ float v = mix(9., 1.1, uSnieg) * (.8 + .4 * fract(p.x * 7.)); vec3 q = p.xyz; q.y = mod(p.y - uCzas * v, 7.); q.xz += uSnieg * .25 * sin(uCzas * .9 + p.xz * 9.); vS = (uL * vec4(q, 1.)).xyz * .5 + .5; q.y += p.w * .34 * (1. - uSnieg); vA = 1. - p.w; gl_Position = uPV * vec4(q, 1.); gl_PointSize = uGrubosc / gl_Position.w; }`
const FO = `#version 300 es
precision highp float; precision highp sampler2DShadow; in float vA; in vec3 vS; uniform float uSnieg; ${CIEN} out vec4 k;
void main(){ if (swiatlo(vS) < .5) discard; float a = uSnieg > .5 ? 1. - smoothstep(.3, .5, length(gl_PointCoord - .5)) : .25 + .45 * vA; k = vec4(vec3(.93, .97, 1.) * a, a); }`

/** Zwraca funkcję rysuj(ustawienia) albo null, gdy przeglądarka nie ma WebGL2 */
export function rysownik(plotno, m, { zasieg = [5, 9] } = {}) {
  const gl = plotno.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true })
  if (!gl) return null
  const program = (v, f) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, z]) => { const s = gl.createShader(t); gl.shaderSource(s, z); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s) }); gl.linkProgram(p); return p }
  const P = program(V, F), C = program(VC, '#version 300 es\nprecision lowp float; void main(){}'), Z = program(VZ, FZ), O = program(VO, FO)
  const siatka = (p, dane, opis) => { const v = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(dane), gl.STATIC_DRAW); const krok = opis.reduce((s, [, n]) => s + n, 0); let o = 0; opis.forEach(([n, ile]) => { const l = gl.getAttribLocation(p, n); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, ile, gl.FLOAT, false, krok * 4, o * 4) } o += ile }); return [v, dane.length / krok, b, krok] }
  const opis = [['p', 3], ['n', 3], ['c', 3], ['uv', 4], ['ks', 2]], bryla = siatka(P, m.dane, opis), rzut = siatka(C, m.dane, opis), q = zasieg[1], ziemia = siatka(Z, [-q, -q, q, -q, q, q, -q, -q, q, q, -q, q], [['p', 2]])
  const krople = []; for (let i = 0; i < 2600; i++) { const a = [(los(i) - .5) * 13, los(i + 4000) * 7, (los(i + 8000) - .5) * 11]; krople.push(...a, 0, ...a, 1) }
  const opad = siatka(O, krople, [['p', 4]])
  const R = 2048, mapa = gl.createTexture(), ramka = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, mapa); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, R, R, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null)
  for (const [k, w] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE]]) gl.texParameteri(gl.TEXTURE_2D, k, w)
  gl.bindFramebuffer(gl.FRAMEBUFFER, ramka); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, mapa, 0)
  const u = (p, n) => gl.getUniformLocation(p, n), wys = m.dane.reduce((s, v, i) => (i % 15 === 1 && v > s ? v : s), 0)
  let ostatnie

  function rysuj({ obrot = .6, nachylenie = .3, odleglosc = 9, cel = [0, wys * .42, 0], kat = 34, przesun = [0, 0], etap = 99, slonce = [.55, .8, .4], otoczenie = [.62, .63, .68], blask = [.62, .56, .44], ziemia: kz = [1, 1, 1], cien = [.8, .8, .8], snieg = 0, deszcz = 0, opady = 0, czas = 0, kreska = 1, gestosc = Math.min(2, devicePixelRatio || 1) }) {
    const W = Math.round(plotno.clientWidth * gestosc), H = Math.round(plotno.clientHeight * gestosc); if (plotno.width !== W || plotno.height !== H) { plotno.width = W; plotno.height = H }
    const S = norma(slonce), r = 6.5, L = mnoz([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -1 / 14, 0, 0, 0, -1, 1], patrz(S.map((v) => v * 14), [0, 0, 0]))
    const oko = plus(cel, [Math.sin(obrot) * Math.cos(nachylenie), Math.sin(nachylenie), Math.cos(obrot) * Math.cos(nachylenie)], odleglosc), f = 1 / Math.tan((kat * Math.PI) / 360)
    const PV = mnoz([(f * H) / W, 0, 0, 0, 0, f, 0, 0, -przesun[0], -przesun[1], -1.004, -1, 0, 0, -.2, 0], patrz(oko, cel))
    ostatnie = PV
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(true)
    gl.bindFramebuffer(gl.FRAMEBUFFER, ramka); gl.viewport(0, 0, R, R); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(C); gl.uniformMatrix4fv(u(C, 'uL'), false, L); gl.uniform1f(u(C, 'uEtap'), etap); gl.bindVertexArray(rzut[0]); gl.drawArrays(gl.TRIANGLES, 0, rzut[1])
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const wspolne = (p) => { gl.useProgram(p); gl.uniformMatrix4fv(u(p, 'uPV'), false, PV); gl.uniformMatrix4fv(u(p, 'uL'), false, L); gl.uniform1f(u(p, 'uSnieg'), snieg); gl.uniform1f(u(p, 'uDeszcz'), deszcz) }
    wspolne(Z); gl.uniform3fv(u(Z, 'uZiemia'), kz); gl.uniform3fv(u(Z, 'uCien'), cien.map((v, i) => v * kz[i])); gl.uniform2fv(u(Z, 'uZasieg'), zasieg); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(ziemia[0]); gl.drawArrays(gl.TRIANGLES, 0, 6)
    wspolne(P); gl.uniform1f(u(P, 'uEtap'), etap); gl.uniform1f(u(P, 'uKreska'), kreska); gl.uniform3fv(u(P, 'uSlonce'), S); gl.uniform3fv(u(P, 'uOko'), oko); gl.uniform3fv(u(P, 'uOtoczenie'), otoczenie); gl.uniform3fv(u(P, 'uBlask'), blask); gl.bindVertexArray(bryla[0]); gl.drawArrays(gl.TRIANGLES, 0, bryla[1])
    if (opady) { wspolne(O); gl.uniform1f(u(O, 'uSnieg'), opady === 'snieg' ? 1 : 0); gl.uniform1f(u(O, 'uCzas'), czas); gl.uniform1f(u(O, 'uGrubosc'), H * .09); gl.depthMask(false); gl.bindVertexArray(opad[0]); gl.drawArrays(opady === 'snieg' ? gl.POINTS : gl.LINES, 0, opad[1]); gl.depthMask(true) }
  }
  /** Podmienia model, np. po zmianie wymiarów */
  rysuj.zmien = (nowy) => { const d = new Float32Array(nowy.dane); for (const s of [bryla, rzut]) { gl.bindBuffer(gl.ARRAY_BUFFER, s[2]); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); s[1] = d.length / s[3] } }
  /** Miejsce punktu na ekranie po ostatnim rysowaniu, w pikselach płótna */
  rysuj.rzut = ([x, y, z]) => { const q = [0, 1, 3].map((i) => ostatnie[i] * x + ostatnie[4 + i] * y + ostatnie[8 + i] * z + ostatnie[12 + i]); return [(q[0] / q[2] * .5 + .5) * plotno.clientWidth, (.5 - q[1] / q[2] * .5) * plotno.clientHeight] }
  return rysuj
}
