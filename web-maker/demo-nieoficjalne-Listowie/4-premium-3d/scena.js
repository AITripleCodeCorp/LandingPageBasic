import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import gsap from 'gsap'

const MAKS_FAL = 10
const C = (h) => new THREE.Color(h)
const lerp = THREE.MathUtils.lerp
const clamp01 = (x) => Math.min(1, Math.max(0, x))
const gladko = (x) => { x = clamp01(x); return x * x * (3 - 2 * x) }

// Kolor płynu w buteleczce dla każdego zabiegu
export const plyny = {
  rozmaryn: { gleboki: '#3a4a0c', jasny: '#c9c452', kryjacy: 0 },
  olej: { gleboki: '#8a4304', jasny: '#ffc23e', kryjacy: 0 },
  miod: { gleboki: '#4d1802', jasny: '#ec7d10', kryjacy: 0 },
  nawilzanie: { gleboki: '#0a4f4c', jasny: '#9be8d8', kryjacy: 0 },
  krem: { gleboki: '#bba98b', jasny: '#fff3de', kryjacy: 1 },
  brwi: { gleboki: '#170906', jasny: '#7d4227', kryjacy: 0 },
}

// Ujęcia kamery. part = rozsunięcie liści, lift = wyjęcie pipety, kropla = droga kropli
export const ujecia = {
  start: { cx: 0, cy: 0.27, cz: 1.75, tx: 0, ty: 0.2, tz: 0, part: 0, lift: 0, kropla: 0, sx: 0.2, sy: 0, obrot: -0.25 },
  rozmowa: { cx: -0.42, cy: 0.24, cz: 1.2, tx: 0, ty: 0.17, tz: 0, part: 0.65, lift: 0, kropla: 0, sx: 0.2, sy: 0, obrot: 0.1 },
  zabieg: { cx: 0.2, cy: 0.36, cz: 1.62, tx: 0.05, ty: 0.285, tz: 0, part: 0.9, lift: 1, kropla: 0, sx: 0.17, sy: 0, obrot: 0.3 },
  zalecenia: { cx: 0.42, cy: 0.3, cz: 1.5, tx: 0.09, ty: 0.235, tz: 0.04, part: 1, lift: 1, kropla: 1, sx: 0.17, sy: 0, obrot: 0.45 },
  oferta: { cx: 0, cy: 0.19, cz: 1.06, tx: 0, ty: 0.172, tz: 0, part: 1, lift: 0, kropla: 0, sx: 0.23, sy: 0, obrot: 0 },
  woda: { cx: 0, cy: 0.42, cz: 1.9, tx: 0, ty: 0.16, tz: 0, part: 0.5, lift: 0, kropla: 0, sx: 0, sy: 0.24, obrot: 0.2 },
}

function srodowisko(renderer) {
  // Oświetlenie studyjne z kilku płaszczyzn: daje odbicia na szkle bez pobierania HDRI
  const s = new THREE.Scene()
  s.background = C('#0b1410')
  const panel = (w, h, x, y, z, kolor, moc) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: C(kolor).multiplyScalar(moc), side: THREE.DoubleSide }))
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m)
  }
  panel(1.2, 6, -5, 1.5, 1.5, '#dfeee2', 7)
  panel(0.7, 5, 4.6, 1, 2.4, '#ffe3b0', 6)
  panel(5, 1.6, 0, 5, 0, '#bcd6c4', 2.5)
  panel(7, 2.4, 0, 0.6, -6, '#e8c590', 2.2)
  const p = new THREE.PMREMGenerator(renderer)
  const t = p.fromScene(s, 0.02).texture
  p.dispose()
  return t
}

function tlo() {
  const g = new THREE.Group()
  // Zmierzch za szybą
  const niebo = new THREE.Mesh(new THREE.PlaneGeometry(16, 7), new THREE.ShaderMaterial({
    depthWrite: false,
    vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      void main(){
        float y=u.y;
        vec3 c=mix(vec3(.235,.135,.045),vec3(.05,.082,.055),smoothstep(.06,.34,y));
        c=mix(c,vec3(.006,.018,.015),smoothstep(.26,.75,y));
        c*=mix(.42,1.,exp(-pow((u.x-.5)*4.2,2.)));
        c+=(h(gl_FragCoord.xy)-.5)*.006;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }))
  niebo.position.set(0, 2.9, -4.6)
  g.add(niebo)
  // Szprosy szklarni
  const mat = new THREE.MeshStandardMaterial({ color: '#0c1511', roughness: 0.6, metalness: 0.4 })
  const pion = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 5, 0.05), mat, 21)
  const m4 = new THREE.Matrix4()
  for (let i = 0; i < 21; i++) { const gr = i % 4 === 2 ? 2.2 : 1; m4.makeScale(gr, 1, gr).setPosition((i - 10) * 0.62, 2.4, -4.2); pion.setMatrixAt(i, m4) }
  g.add(pion)
  for (const y of [0.06, 1.05, 2.05]) { const b = new THREE.Mesh(new THREE.BoxGeometry(14, y < 0.1 ? 0.2 : 0.04, 0.06), mat); b.position.set(0, y, -4.2); g.add(b) }
  return g
}

const szumGLSL = `
  float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`

function kamien(r, h, ziarno, kolor = '#2b332e') {
  const geo = new THREE.SphereGeometry(r, 72, 40)
  const p = geo.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const a = Math.atan2(v.z, v.x)
    const f = 1 + 0.06 * Math.sin(a * 2 + ziarno) + 0.035 * Math.sin(a * 3 + ziarno * 2.3)
    let y = (v.y / r) * h
    if (y > 0) y = h * Math.pow(y / h, 0.55) // spłaszczona góra
    p.setXYZ(i, v.x * f, y, v.z * f)
  }
  geo.computeVertexNormals()
  const mat = new THREE.MeshStandardMaterial({ color: kolor, roughness: 0.55, metalness: 0 })
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vO;${szumGLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float n1=ns(vO*38.),n2=ns(vO*190.),n3=ns(vO*9.);
        diffuseColor.rgb*=.55+.6*n3+.35*n1;diffuseColor.rgb+=vec3(.06)*step(.83,n2);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(.45+.9*n1),.12,1.);')
  }
  const m = new THREE.Mesh(geo, mat)
  m.castShadow = m.receiveShadow = true
  return m
}

const obrotowa = (punkty, seg = 96) => new THREE.LatheGeometry(punkty.map(([x, y]) => new THREE.Vector2(x, y)), seg)
function zaokraglone(r, dol, gora, rog, szyjka, hSzyjki, n = 10) {
  const p = [[0, dol]]
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; p.push([r - rog + Math.sin(a) * rog, dol + rog - Math.cos(a) * rog]) }
  // bark
  for (let i = 0; i <= 18; i++) { const t = i / 18; const s = gladko(t); p.push([lerp(r, szyjka, s), gora + t * (r - szyjka) * 0.85]) }
  p.push([szyjka, hSzyjki])
  return p
}

function buteleczka(uPlyn) {
  const g = new THREE.Group()
  const R = 0.078
  const szklo = new THREE.Mesh(
    obrotowa(zaokraglone(R, 0, 0.158, 0.014, 0.031, 0.232), 128),
    new THREE.MeshPhysicalMaterial({ color: '#f4fff8', roughness: 0.03, transmission: 1, thickness: 0.035, ior: 1.46, attenuationColor: C('#a9d6bd'), attenuationDistance: 0.5, specularIntensity: 1, envMapIntensity: 1.25 }),
  )
  szklo.layers.set(1) // odbicie w wodzie pomija drogie szkło
  g.add(szklo)

  // Płyn: powierzchnia liczona w shaderze, więc przechyla się przy obrocie
  const plyn = new THREE.Mesh(obrotowa(zaokraglone(R - 0.007, 0.008, 0.156, 0.012, 0.025, 0.215), 96), new THREE.ShaderMaterial({
    uniforms: uPlyn, side: THREE.DoubleSide,
    vertexShader: `varying vec3 vL,vN,vV; void main(){vL=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 uGleboki,uJasny;uniform float uKryjacy,uPoziom;uniform vec2 uFala;varying vec3 vL,vN,vV;
      void main(){
        float pow_=uPoziom+dot(vL.xz,uFala);
        if(vL.y>pow_)discard;
        float nv=abs(dot(normalize(vN),normalize(vV)));
        vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);
        float wys=clamp(vL.y/.15,0.,1.);
        // światło wchodzi z tyłu po prawej i zbiera się przy przeciwnej ściance
        float swiatlo=smoothstep(-.95,.75,-n.x)*.55+smoothstep(.55,.95,n.x)*.55;
        float brzeg=smoothstep(.0,.42,nv);
        float g_=clamp(swiatlo*brzeg*(.30+.62*pow(wys,1.4)),0.,1.);
        vec3 c=mix(uGleboki*.30,uGleboki,smoothstep(0.,.35,g_));
        c=mix(c,uJasny,smoothstep(.22,.85,g_));
        c=mix(c,mix(uGleboki*.55,uJasny,.35+.6*nv),uKryjacy);
        c+=uJasny*.28*smoothstep(.012,.0,pow_-vL.y);
        if(!gl_FrontFacing)c=mix(uJasny*.8,uJasny,.4);
        gl_FragColor=vec4(c*.9,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }))
  g.add(plyn)

  const etykieta = document.createElement('canvas')
  etykieta.width = 1400; etykieta.height = 560
  const tex = new THREE.CanvasTexture(etykieta)
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8
  const papier = new THREE.Mesh(
    new THREE.CylinderGeometry(R + 0.0012, R + 0.0012, 0.094, 96, 1, true, -1.5, 3),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, side: THREE.DoubleSide, envMapIntensity: 0.7 }),
  )
  papier.position.y = 0.078; papier.castShadow = true
  g.add(papier)

  // Nakrętka z pipetą
  const kap = new THREE.Group()
  const czarny = new THREE.MeshStandardMaterial({ color: '#141614', roughness: 0.42 })
  const guma = new THREE.MeshPhysicalMaterial({ color: '#181a18', roughness: 0.5, sheen: 0.4, sheenRoughness: 0.5 })
  const pier = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.0365, 0.034, 64), czarny); pier.position.y = 0.236
  kap.add(pier)
  const zeb = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0012, 0.0012, 0.028, 6), czarny, 60)
  const m4 = new THREE.Matrix4()
  for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; zeb.setMatrixAt(i, m4.makeTranslation(Math.cos(a) * 0.0364, 0.236, Math.sin(a) * 0.0364)) }
  kap.add(zeb)
  const gruszka = new THREE.Mesh(obrotowa([[0.03, 0.253], [0.03, 0.2555], [0.0205, 0.258], [0.0195, 0.268], [0.0215, 0.285], [0.021, 0.302], [0.0165, 0.316], [0.009, 0.324], [0, 0.3255]], 64), guma)
  kap.add(gruszka)
  const rurka = new THREE.Mesh(obrotowa([[0.009, 0.22], [0.009, 0.075], [0.0075, 0.062], [0.0036, 0.05], [0.0032, 0.034], [0.002, 0.033]], 32), new THREE.MeshPhysicalMaterial({ color: '#eafff2', transparent: true, opacity: 0.28, roughness: 0.03, envMapIntensity: 2.4, side: THREE.DoubleSide, depthWrite: false }))
  const wRurce = new THREE.Mesh(obrotowa([[0, 0.142], [0.0074, 0.14], [0.0074, 0.076], [0.006, 0.063], [0.0024, 0.05], [0.002, 0.035], [0, 0.034]], 24), new THREE.MeshStandardMaterial({ roughness: 0.2 }))
  kap.add(wRurce, rurka)
  kap.traverse((o) => { if (o.isMesh && o !== rurka) o.castShadow = true })
  g.add(kap)

  const kropla = new THREE.Mesh(obrotowa([[0, -0.0085], [0.004, -0.0076], [0.0072, -0.004], [0.0078, 0], [0.0062, 0.0048], [0.003, 0.0105], [0, 0.0165]], 32), new THREE.MeshPhysicalMaterial({ roughness: 0.05, clearcoat: 1, envMapIntensity: 1.6 }))
  kropla.visible = false
  return { g, szklo, plyn, papier, etykieta, tex, kap, kropla, wRurce }
}

function rysujEtykiete(b, z) {
  const c = b.etykieta, x = c.getContext('2d'), W = c.width, H = c.height
  x.fillStyle = '#efeee2'; x.fillRect(0, 0, W, H)
  for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(60,70,50,${Math.random() * 0.06})`; x.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 5, 1) }
  x.fillStyle = '#1b2b20'; x.textAlign = 'center'
  x.save(); x.translate(W / 2 - 46, 44); x.scale(3.9, 3.9); x.fill(new Path2D('M4 20C2.500 10 8.500 4 21 3c.500 11-6 18-14.500 16.200')); x.restore()
  x.font = '600 58px Ysabeau, sans-serif'; x.fillText('Listowie', W / 2, 206)
  x.fillRect(W / 2 - 250, 240, 500, 2)
  // nazwa zabiegu w jednym lub dwóch wierszach
  x.font = '500 84px Ysabeau, sans-serif'
  const slowa = z.nazwa.split(' '); const w = ['']
  for (const s of slowa) { const t = (w.at(-1) + ' ' + s).trim(); if (x.measureText(t).width > 600 && w.at(-1)) w.push(s); else w[w.length - 1] = t }
  const y0 = w.length === 1 ? 372 : 336
  w.forEach((t, i) => x.fillText(t, W / 2, y0 + i * 86))
  x.font = '500 48px Ysabeau, sans-serif'; x.fillText('Kraków', W / 2, 512)
  b.tex.needsUpdate = true
}

function woda(u) {
  const w = new Reflector(new THREE.PlaneGeometry(14, 10, 1, 1), {
    textureWidth: 1024, textureHeight: 640, clipBias: 0.002, multisample: 2,
    shader: {
      name: 'Woda',
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
      vertexShader: `uniform mat4 textureMatrix;varying vec4 vR;varying vec3 vW;void main(){vR=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `uniform sampler2D tDiffuse;uniform float uCzas;uniform vec4 uFale[${MAKS_FAL}];varying vec4 vR;varying vec3 vW;
        vec2 fala(vec2 p){
          vec2 g=vec2(0.);
          for(int i=0;i<${MAKS_FAL};i++){
            float t=uCzas-uFale[i].z; if(t<0.||t>5.)continue;
            vec2 d=p-uFale[i].xy;float r=length(d)+1e-4;
            float f=r-t*.26;
            float a=uFale[i].w*exp(-f*f*150.)*exp(-t*.95)*smoothstep(0.,.12,t);
            g+=d/r*cos(f*92.)*a;
          }
          return g;
        }
        void main(){
          vec2 p=vW.xz;
          vec2 g=fala(p);
          g+=.010*vec2(sin(p.x*9.+p.y*4.+uCzas*.7)+sin(p.y*17.-uCzas*.5),cos(p.y*11.-p.x*5.+uCzas*.6));
          vec3 N=normalize(vec3(-g.x,1.,-g.y));
          vec3 V=normalize(cameraPosition-vW);
          vec4 r=vR;r.xy+=g*.11*r.w;
          vec3 refl=texture2DProj(tDiffuse,r).rgb;
          float fr=.10+.9*pow(1.-max(dot(N,V),0.),2.6);
          vec3 c=mix(vec3(.004,.012,.009),refl,clamp(fr*1.15,0.,.92));
          vec3 L=normalize(vec3(.25,.55,-1.));
          c+=vec3(1.,.82,.5)*pow(max(dot(reflect(-V,N),L),0.),70.)*.35*min(1.,length(g)*9.);
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    },
  })
  Object.assign(w.material.uniforms, u)
  w.rotation.x = -Math.PI / 2
  w.position.z = -0.6
  return w
}

// [model, wariant, x, z, skala, obrót, strona, y]
const ROSLINY = [
  ['anthurium', 0, -0.72, -0.35, 1.05, 0.4, -1], ['calathea', 0, -0.47, 0.12, 1.0, 2.2, -1], ['fern', 0, -1.0, 0.1, 1.15, 1, -1],
  ['fern', 1, -0.36, -0.62, 1.0, 2.6, -1], ['calathea', 1, -0.86, 0.5, 1.15, 0.2, -1],
  ['anthurium', 1, 0.74, -0.42, 1.25, 3.5, 1], ['calathea', 2, 0.5, 0.0, 1.05, 4.0, 1], ['fern', 2, 0.42, -0.6, 1.25, 0.3, 1],
  ['fern', 0, 1.05, -0.05, 1.05, 3.3, 1], ['calathea', 0, 0.92, 0.42, 1.1, 5.2, 1],
  ['anthurium', 0, -1.5, -1.4, 1.5, 2, -1], ['anthurium', 0, 1.6, -1.5, 1.6, 5, 1], ['fern', 0, -0.95, -1.7, 1.5, 4, -1], ['fern', 1, 1.0, -1.8, 1.7, 1, 1],
]

export async function scena(canvas, { zabieg, spokojnie = false, postep = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  let dpr = Math.min(devicePixelRatio || 1, 1.75)
  renderer.setPixelRatio(dpr)
  renderer.transmissionResolutionScale = 0.8

  const s = new THREE.Scene()
  s.background = C('#050b08')
  s.fog = new THREE.FogExp2('#0d1811', 0.23)
  s.environment = srodowisko(renderer)
  s.environmentIntensity = 0.55
  s.add(tlo())

  const kam = new THREE.PerspectiveCamera(28, 1, 0.05, 20)
  kam.layers.enable(1)

  const kontra = new THREE.SpotLight('#ffc983', 16, 7, 0.55, 0.8, 1.6); kontra.position.set(0.7, 1.35, -1.9); kontra.target.position.set(0, 0.1, 0)
  const klucz = new THREE.SpotLight('#e6f3e6', 15, 7, 0.5, 0.7, 1.7); klucz.position.set(-1.3, 1.9, 1.5); klucz.target.position.set(0, 0.1, 0)
  klucz.castShadow = true; klucz.shadow.mapSize.set(1024, 1024); klucz.shadow.bias = -0.0006; klucz.shadow.normalBias = 0.004; klucz.shadow.camera.near = 0.6; klucz.shadow.camera.far = 4.5
  s.add(kontra, kontra.target, klucz, klucz.target)

  // Buteleczka na kamieniu
  const kam1 = kamien(0.2, 0.045, 1.3); kam1.position.y = 0.0
  s.add(kam1)
  for (const [r, h, x, z, q] of [[0.1, 0.035, -0.27, 0.13, 3], [0.065, 0.026, -0.13, 0.27, 5], [0.14, 0.05, 0.38, -0.3, 7], [0.2, 0.06, -0.52, -0.3, 2], [0.09, 0.03, 0.56, 0.24, 4]]) { const k = kamien(r, h, q, '#262d28'); k.position.set(x, -0.004, z); s.add(k) }

  const uPlyn = { uGleboki: { value: C(plyny[zabieg.id].gleboki) }, uJasny: { value: C(plyny[zabieg.id].jasny) }, uKryjacy: { value: plyny[zabieg.id].kryjacy }, uPoziom: { value: 0.147 }, uFala: { value: new THREE.Vector2() } }
  const b = buteleczka(uPlyn)
  const stol = new THREE.Group(); stol.position.y = 0.044; stol.add(b.g, b.kropla); s.add(stol)
  const kolorKropli = () => { b.kropla.material.color.copy(uPlyn.uJasny.value).lerp(uPlyn.uGleboki.value, 0.25); b.wRurce.material.color.copy(b.kropla.material.color); b.wRurce.material.emissive.copy(uPlyn.uJasny.value).multiplyScalar(0.12) }
  kolorKropli()
  await document.fonts.load('500 84px Ysabeau', 'Zażółć').catch(() => {})
  rysujEtykiete(b, zabieg)

  // Woda
  const fale = Array.from({ length: MAKS_FAL }, () => new THREE.Vector4(0, 0, -99, 0))
  const uWoda = { uCzas: { value: 0 }, uFale: { value: fale } }
  s.add(woda(uWoda))
  let nr = 0
  const pluskaj = (x, z, moc = 0.5) => { fale[nr++ % MAKS_FAL].set(x, z, uWoda.uCzas.value, moc) }

  // Rośliny
  const uWiatr = { value: 0 }
  const strony = { '-1': new THREE.Group(), 1: new THREE.Group() }
  s.add(strony[-1], strony[1])
  const menedzer = new THREE.LoadingManager()
  menedzer.onProgress = (_, a, n) => postep(a / n)
  const loader = new GLTFLoader(menedzer)
  const pliki = { calathea: 'calathea_orbifolia_01', anthurium: 'anthurium_botany_01', fern: 'fern_02' }
  const modele = Object.fromEntries(await Promise.all(Object.entries(pliki).map(async ([k, f]) => {
    const g = await loader.loadAsync(`${import.meta.env.BASE_URL}models/${f}/model.gltf`)
    const siatki = []
    g.scene.traverse((o) => {
      if (!o.isMesh) return
      const m = o.material
      m.alphaTest = 0.5; m.transparent = false; m.side = THREE.DoubleSide; m.envMapIntensity = 0.9
      if (!m.userData.wiatr) {
        m.userData.wiatr = true
        m.onBeforeCompile = (sh) => {
          sh.uniforms.uWiatr = uWiatr
          sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uWiatr;')
            .replace('#include <begin_vertex>', `#include <begin_vertex>
              float fz=modelMatrix[3].x*3.+modelMatrix[3].z*5.;float hy=position.y*position.y;
              transformed.x+=hy*.10*(sin(uWiatr*.8+fz+position.z*4.)+.4*sin(uWiatr*2.1+fz*2.+position.x*7.));
              transformed.z+=hy*.07*cos(uWiatr*.65+fz+position.x*4.);`)
          // światło prześwitujące przez liść
          sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*vec3(.35,.42,.12)*.5;')
        }
      }
      siatki.push(o)
    })
    return [k, siatki]
  })))
  const rosl = ROSLINY.map(([m, w, x, z, sk, ob, st]) => {
    const o = new THREE.Mesh(modele[m][w].geometry, modele[m][w].material)
    o.position.set(x, -0.012, z); o.scale.setScalar(sk); o.rotation.y = ob; o.castShadow = Math.abs(x) < 0.8; o.receiveShadow = true
    o.userData = { x, st, waga: z > -1 ? 1 : 0.25 }
    strony[st].add(o)
    return o
  })

  // Pyłek w świetle
  const N = 90, pyl = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) { pyl[i * 3] = (Math.random() - 0.5) * 3; pyl[i * 3 + 1] = 0.05 + Math.random() * 0.9; pyl[i * 3 + 2] = -1.6 + Math.random() * 2.2 }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pyl, 3))
  const pylek = new THREE.Points(pg, new THREE.ShaderMaterial({
    uniforms: { uCzas: uWiatr, uSkala: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uCzas,uSkala;varying float vA;void main(){vec3 p=position;p.x+=.06*sin(uCzas*.3+p.y*20.);p.y+=.05*sin(uCzas*.22+p.x*15.);vec4 mv=modelViewMatrix*vec4(p,1.);vA=.35+.35*sin(uCzas*.8+position.x*40.);gl_PointSize=uSkala*4.5/-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,.84,.55)*vA*smoothstep(.5,.0,d),1.);}`,
  }))
  s.add(pylek)

  // ---- stan ----
  let cel = { ...ujecia.start }
  const st = { ...ujecia.start }
  let pion = false, W = 1, H = 1
  const reczny = { a: 0, v: 0, trzyma: false }
  const kursor = { x: 0, y: 0, gx: 0, gy: 0 }
  const spin = { a: 0 }
  let kroplaBylaWWodzie = false

  function rozmiar() {
    W = canvas.clientWidth; H = canvas.clientHeight
    pion = W / H < 0.85
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false)
    kam.aspect = W / H; kam.fov = pion ? 36 : 28
    pylek.material.uniforms.uSkala.value = H * dpr / 900
  }
  rozmiar()

  function ustaw(dt) {
    const k = spokojnie ? 1 : 1 - Math.exp(-dt * 5)
    for (const i in cel) st[i] += (cel[i] - st[i]) * k
    kursor.gx += (kursor.x - kursor.gx) * k * 0.6; kursor.gy += (kursor.y - kursor.gy) * k * 0.6
    // w pionie odsuwamy kamerę, gdy pipeta jest z boku, żeby zmieściła się w kadrze
    const bok = pion ? st.lift : 0
    kam.position.set(st.cx + kursor.gx * 0.05, st.cy - kursor.gy * 0.025, st.cz + bok * 0.55)
    kam.lookAt(st.tx + bok * 0.07, st.ty, st.tz)
    // przesunięcie kadru, żeby obiekt nie wchodził pod tekst
    const dx = pion ? 0 : -st.sx * W, dy = Math.max(pion ? 0.2 : 0, st.sy) * H
    kam.setViewOffset(W, H, dx, dy, W, H)

    for (const o of rosl) o.position.x = o.userData.x + o.userData.st * st.part * 0.34 * o.userData.waga

    // pipeta: w górę, potem w bok nad wodę
    const l1 = gladko(st.lift / 0.55), l2 = gladko((st.lift - 0.45) / 0.55)
    b.kap.position.set(0.255 * l2, 0.225 * l1 - 0.03 * l2, 0.13 * l2)
    b.kap.rotation.y = -l1 * 5; b.kap.rotation.z = -0.1 * l2
    b.g.rotation.y = 0
    const obrot = st.obrot + reczny.a + spin.a
    b.szklo.rotation.y = b.plyn.rotation.y = b.papier.rotation.y = obrot

    // kropla: rośnie na końcówce, spada, znika w wodzie
    const q = st.kropla
    const rosnie = gladko(clamp01((st.lift - 0.85) / 0.15)), leci = clamp01((q - 0.12) / 0.4)
    const kon = new THREE.Vector3(0, 0.026, 0).applyEuler(b.kap.rotation).add(b.kap.position)
    const yW = -stol.position.y
    b.kropla.position.set(kon.x, lerp(kon.y, yW - 0.02, leci * leci), kon.z)
    b.kropla.scale.setScalar(Math.max(0.001, rosnie))
    b.kropla.visible = rosnie > 0.02 && leci < 1
    if (leci >= 0.97 && !kroplaBylaWWodzie) { kroplaBylaWWodzie = true; pluskaj(kon.x, kon.z, 1.5); gsap.delayedCall(0.22, () => pluskaj(kon.x, kon.z, 0.8)) }
    if (leci < 0.5) kroplaBylaWWodzie = false

    // bezwładność i przelewanie płynu
    if (!reczny.trzyma) { reczny.a += reczny.v * dt; reczny.v *= Math.exp(-dt * 2.4) }
  }

  const chlup = { x: 0, vx: 0 }
  let poprz = 0
  function fizyka(dt) {
    const kat = reczny.a + spin.a
    const a = (kat - poprz) / Math.max(dt, 0.004); poprz = kat
    chlup.vx += (-chlup.x * 90 - chlup.vx * 3.2 + a * 0.9) * dt; chlup.x += chlup.vx * dt
    chlup.x = THREE.MathUtils.clamp(chlup.x, -0.32, 0.32)
    const o = st.obrot + kat
    uPlyn.uFala.value.set(chlup.x * Math.cos(o), chlup.x * Math.sin(o))
  }

  let aktywna = true, raf = 0, ost = 0, suma = 0, klatki = 0
  function klatka(t) {
    raf = 0
    if (!aktywna) return
    const surowe = (t - ost) / 1000; ost = t
    const dt = Math.min(Math.max(surowe, 0.001), 0.05)
    if (!spokojnie) { uWoda.uCzas.value += dt; uWiatr.value += dt }
    ustaw(dt); if (!spokojnie) fizyka(dt)
    renderer.render(s, kam)
    // jeśli komputer nie nadąża, zmniejszamy rozdzielczość
    if (surowe < 0.3) { suma += surowe; klatki++ }
    if (klatki === 50) {
      const sr = suma / 50; suma = klatki = 0
      if (sr > 0.024 && dpr > 0.9) { dpr = Math.max(0.85, dpr - 0.3); renderer.transmissionResolutionScale = 0.5; rozmiar() }
    }
    if (!spokojnie) raf = requestAnimationFrame(klatka)
  }
  const popros = () => { if (!raf && aktywna) { ost = performance.now(); raf = requestAnimationFrame(klatka) } }

  await renderer.compileAsync(s, kam)
  ustaw(1); renderer.render(s, kam)
  popros()

  const promien = new THREE.Raycaster(), plaszcz = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), pkt = new THREE.Vector3()
  let ostX = 9, ostZ = 9
  return {
    kadr(u) { cel = u; popros() },
    rozmiar() { rozmiar(); popros() },
    aktywna(v) { if (v !== aktywna) { aktywna = v; popros() } },
    kursor(nx, ny) {
      if (spokojnie) return
      kursor.x = nx; kursor.y = ny
      promien.setFromCamera(new THREE.Vector2(nx, -ny), kam)
      if (promien.ray.intersectPlane(plaszcz, pkt) && Math.abs(pkt.x) < 2 && pkt.z > -2.5 && Math.hypot(pkt.x - ostX, pkt.z - ostZ) > 0.09) { ostX = pkt.x; ostZ = pkt.z; pluskaj(pkt.x, pkt.z, 0.28) }
    },
    chwyc(v) { reczny.trzyma = v; if (v) reczny.v = 0 },
    obroc(dx) { reczny.a += dx * 0.009; reczny.v = dx * 0.35; popros() },
    zmien(z) {
      const p = plyny[z.id], a = C(p.gleboki), j = C(p.jasny)
      if (spokojnie) {
        uPlyn.uGleboki.value.copy(a); uPlyn.uJasny.value.copy(j); uPlyn.uKryjacy.value = p.kryjacy
        rysujEtykiete(b, z); kolorKropli(); popros(); return
      }
      const czas = 0.9
      gsap.killTweensOf([spin, reczny, uPlyn.uKryjacy])
      gsap.to(uPlyn.uGleboki.value, { r: a.r, g: a.g, b: a.b, duration: czas, overwrite: true, onUpdate: kolorKropli })
      gsap.to(uPlyn.uJasny.value, { r: j.r, g: j.g, b: j.b, duration: czas, overwrite: true })
      gsap.to(uPlyn.uKryjacy, { value: p.kryjacy, duration: czas })
      reczny.v = 0
      // etykieta zmienia się, gdy jest z tyłu
      const od = spin.a + reczny.a, dokad = (Math.floor(od / (Math.PI * 2) + 0.01) + 1) * Math.PI * 2
      reczny.a = 0; spin.a = od
      let nowa = false
      gsap.to(spin, { a: dokad, duration: 1.15, ease: 'power2.inOut', onUpdate() { if (!nowa && this.ratio > 0.5) { nowa = true; rysujEtykiete(b, z) } } })
    },
  }
}
