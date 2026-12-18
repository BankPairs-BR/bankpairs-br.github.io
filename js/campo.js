/* The coin: every valid pair of BankPairs-BR as one token (benign half, harmful half) on a round plate.
   Tokens sit in a phyllotaxis spiral, grouped in rings by the word count of the harmful message. A half that a
   reader (a guardrail, or the form-only classifier) judged wrongly stands up. Real data from data/campo.json.
   Rendering: one instanced draw call, everything animated in the vertex shader. */
import * as THREE from '../vendor/three.module.min.js';

// colors are written to the screen exactly as the page's sRGB values, so the shaders and the plate texture share them
THREE.ColorManagement.enabled = false;

const OURO = Math.PI * (3 - Math.sqrt(5));
// radii (coin radius = 1) where the five rings of tokens end; equal-ish widths keep the few short messages visible
const BORDAS = [0, 0.16, 0.44, 0.74, 0.93, 1.0];
const PLACA = 1.25;               // plate radius
const PICO = 0.1;                 // height of a token half that stands up
const CHAO = 0.0028;              // height of a flat token

const COR = {
  papel: new THREE.Color('#e9eff0'),
  ben: new THREE.Color('#1f8a70'),
  dan: new THREE.Color('#c8414b'),
  benPalida: new THREE.Color('#c3e0d7'),
  danPalida: new THREE.Color('#efc6c9'),
};

const ease = {
  out: (p) => 1 - Math.pow(1 - p, 3),
  inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
};

function geometriaFicha(segmentos = 3, folga = 0.07) {
  // one token = two half-discs (benign at -x, harmful at +x), local x points to the rim, y is 0 or 1 (height factor)
  const pos = [], nor = [], lado = [];
  const v = (x, y, z, n, s) => { pos.push(x, y, z); nor.push(n[0], n[1], n[2]); lado.push(s); };
  const tri = (a, b, c, n, s) => {
    // keep the winding that faces the intended normal, so back faces can be culled
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    const cx = uy * wz - uz * wy, cy = uz * wx - ux * wz, cz = ux * wy - uy * wx;
    const ok = cx * n[0] + cy * n[1] + cz * n[2] >= 0;
    const t = ok ? [a, b, c] : [a, c, b];
    for (const p of t) v(p[0], p[1], p[2], n, s);
  };
  for (const s of [0, 1]) {
    const sx = s === 1 ? 1 : -1;
    const arco = [];
    for (let i = 0; i <= segmentos; i++) {
      const fi = -Math.PI / 2 + (Math.PI * i) / segmentos;
      arco.push([sx * (folga + Math.cos(fi)), Math.sin(fi), fi]);
    }
    const c = [sx * folga, 0];
    for (let i = 0; i < segmentos; i++) {
      const a = arco[i], b = arco[i + 1];
      tri([c[0], 1, c[1]], [a[0], 1, a[1]], [b[0], 1, b[1]], [0, 1, 0], s);
      const fm = (a[2] + b[2]) / 2;
      const n = [sx * Math.cos(fm), 0, Math.sin(fm)];
      tri([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 1, b[1]], n, s);
      tri([a[0], 0, a[1]], [b[0], 1, b[1]], [a[0], 1, a[1]], n, s);
    }
    const n = [-sx, 0, 0];
    tri([c[0], 0, -1], [c[0], 0, 1], [c[0], 1, 1], n, s);
    tri([c[0], 0, -1], [c[0], 1, 1], [c[0], 1, -1], n, s);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aLado', new THREE.Float32BufferAttribute(lado, 1));
  return { geo: g, escala: 1 / (1 + folga) };
}

const VERT = /* glsl */`
  attribute float aLado;
  attribute vec3 aT;      // coin x, coin z, angle of the token
  attribute vec4 aD;      // token radius, ring, radius 0..1, random 0..1
  attribute float aMask;  // 12 bits: reader r, side s -> bit 2r+s
  uniform float uBloom, uCur, uPrev, uMix, uPico, uChao;
  varying vec3 vN;
  varying float vE, vLado, vAnel, vRnd, vY;
  float bitOf(float m, float k) { return mod(floor(m / exp2(k) + 0.001), 2.0); }
  float erroDe(float leitor, float lado) { return leitor < -0.5 ? 0.0 : bitOf(aMask, 2.0 * leitor + lado); }
  void main() {
    float raio = aD.x, anel = aD.y, r01 = aD.z, rnd = aD.w;
    float bl = smoothstep(0.0, 1.0, clamp((uBloom - r01 * 0.72 - rnd * 0.06) / 0.22, 0.0, 1.0));
    float atraso = r01 * 0.55 + rnd * 0.12;
    float k = smoothstep(0.0, 1.0, clamp((uMix - atraso) / 0.33, 0.0, 1.0));
    float e = mix(erroDe(uPrev, aLado), erroDe(uCur, aLado), k);
    float alt = bl * (uChao + e * uPico);
    vec3 p = vec3(position.x * raio * bl, position.y * alt, position.z * raio * bl);
    float c = cos(aT.z), s = sin(aT.z);
    vec3 w = vec3(aT.x + p.x * c - p.z * s, p.y + 0.0015, aT.y + p.x * s + p.z * c);
    vec3 n = vec3(normal.x * c - normal.z * s, normal.y, normal.x * s + normal.z * c);
    vN = normalize(mat3(modelMatrix) * n);
    vE = e; vLado = aLado; vAnel = anel; vRnd = rnd; vY = position.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.0);
  }`;

const FRAG = /* glsl */`
  precision highp float;
  uniform vec3 uBen, uDan, uBenP, uDanP, uPapel, uLuz;
  uniform float uAnel;
  varying vec3 vN;
  varying float vE, vLado, vAnel, vRnd, vY;
  void main() {
    vec3 pal = vLado < 0.5 ? uBenP : uDanP;
    vec3 viva = vLado < 0.5 ? uBen : uDan;
    vec3 base = mix(pal, viva, smoothstep(0.0, 1.0, vE));
    float luz = 0.80 + 0.28 * max(dot(normalize(vN), uLuz), 0.0);
    float ao = mix(1.0, mix(0.80, 1.0, vY), smoothstep(0.0, 1.0, vE));
    vec3 col = base * luz * ao * (0.955 + 0.09 * vRnd);
    if (uAnel > -0.5 && abs(vAnel - uAnel) > 0.5) col = mix(col, uPapel, 0.74);
    gl_FragColor = vec4(col, 1.0);
  }`;

export class Campo {
  constructor(canvas, dados, opcoes = {}) {
    this.canvas = canvas;
    this.dados = dados;
    this.reduzido = !!opcoes.reduzido;
    this.aoAnel = opcoes.aoAnel || (() => {});
    this.yaw = 0.6;
    this.pitch = THREE.MathUtils.degToRad(opcoes.pitch || 50);
    this.girar = !this.reduzido;
    this.tweens = [];
    this.visivel = true;
    this.pausado = false;
    this.ultimoToque = -1e9;
    this.anel = -1;
    this.pino = null;
    this.t0 = performance.now();
    this.rodando = false;
    this.estado = { bloom: 0, cur: -1, prev: -1, mix: 1 };

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;   // colors are written as the page's sRGB values

    this.cena = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
    this.disco = new THREE.Group();
    this.cena.add(this.disco);

    this.montarFichas();
    this.montarPlaca();
    this.montarGuias();
    this.montarSombra();
    this.montarPino();
    this.ligarEntrada();
    this.ajustar();

    this.ro = new ResizeObserver(() => this.ajustar());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver((es) => { this.visivel = es[0].isIntersecting; this.pedir(); }, { threshold: 0 });
    this.io.observe(canvas);
    document.addEventListener('visibilitychange', () => { this.pausado = document.hidden; this.pedir(); });
    this.pedir();
  }

  montarFichas() {
    const { celulas, faixas } = this.dados;
    const N = celulas.length;
    const { geo, escala } = geometriaFicha(3);
    const g = new THREE.InstancedBufferGeometry();
    g.index = null;
    for (const nome of ['position', 'normal', 'aLado']) g.setAttribute(nome, geo.getAttribute(nome));
    const aT = new Float32Array(N * 3), aD = new Float32Array(N * 4), aMask = new Float32Array(N);
    const inicio = [0];
    for (const f of faixas) inicio.push(inicio[inicio.length - 1] + f);
    let rng = 12345;
    const rand = () => { rng = (rng * 1664525 + 1013904223) >>> 0; return rng / 4294967296; };
    this.posicoes = new Float32Array(N * 2);
    for (let t = 0; t < N; t++) {
      const c = celulas[t];
      const anel = Math.floor(c / 4096);
      const j = t - inicio[anel];
      const n = faixas[anel];
      const e0 = BORDAS[anel], e1 = BORDAS[anel + 1];
      const r = Math.sqrt(e0 * e0 + (e1 * e1 - e0 * e0) * (j + 0.5) / n);
      const theta = t * OURO;
      const area = Math.PI * (e1 * e1 - e0 * e0) / n;
      const raio = 0.5 * Math.sqrt(area) * escala;
      aT[t * 3] = Math.cos(theta) * r; aT[t * 3 + 1] = Math.sin(theta) * r; aT[t * 3 + 2] = theta;
      aD[t * 4] = raio; aD[t * 4 + 1] = anel; aD[t * 4 + 2] = r; aD[t * 4 + 3] = rand();
      aMask[t] = c % 4096;
      this.posicoes[t * 2] = aT[t * 3]; this.posicoes[t * 2 + 1] = aT[t * 3 + 1];
    }
    g.setAttribute('aT', new THREE.InstancedBufferAttribute(aT, 3));
    g.setAttribute('aD', new THREE.InstancedBufferAttribute(aD, 4));
    g.setAttribute('aMask', new THREE.InstancedBufferAttribute(aMask, 1));
    g.instanceCount = N;
    this.uniformes = {
      uBloom: { value: 0 }, uCur: { value: -1 }, uPrev: { value: -1 }, uMix: { value: 1 },
      uPico: { value: PICO }, uChao: { value: CHAO },
      uBen: { value: COR.ben }, uDan: { value: COR.dan }, uBenP: { value: COR.benPalida }, uDanP: { value: COR.danPalida },
      uPapel: { value: COR.papel }, uLuz: { value: new THREE.Vector3(-0.42, 0.78, 0.46).normalize() },
      uAnel: { value: -1 },
    };
    const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: this.uniformes, side: THREE.FrontSide });
    this.fichas = new THREE.Mesh(g, mat);
    this.fichas.frustumCulled = false;
    this.disco.add(this.fichas);
    this.N = N;
  }

  montarPlaca() {
    const S = 2048;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    this.desenharPlaca(cv.getContext('2d'), S);
    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 8;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    this.texPlaca = tex;
    this.ctxPlaca = cv;
    const ao = document.createElement('canvas');
    ao.width = 1024; ao.height = 8;
    const x = ao.getContext('2d');
    x.fillStyle = '#c9d3d6'; x.fillRect(0, 0, 1024, 8);
    for (let i = 0; i < 1024; i += 4) { x.fillStyle = '#8a98a0'; x.fillRect(i, 0, 1.6, 8); }
    const texBorda = new THREE.CanvasTexture(ao);
    texBorda.wrapS = THREE.RepeatWrapping;
    const espessura = 0.075;
    const cil = new THREE.CylinderGeometry(PLACA, PLACA, espessura, 128, 1);
    const matTopo = new THREE.MeshBasicMaterial({ map: tex, transparent: false });
    const matLado = new THREE.MeshBasicMaterial({ map: texBorda });
    const matBase = new THREE.MeshBasicMaterial({ color: '#b9c4c8' });
    this.placa = new THREE.Mesh(cil, [matLado, matTopo, matBase]);
    this.placa.position.y = -espessura / 2;
    this.disco.add(this.placa);
  }

  desenharPlaca(ctx, S) {
    const u = S / 2 / PLACA;            // pixels per coin radius
    const cx = S / 2, cy = S / 2;
    ctx.clearRect(0, 0, S, S);
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, PLACA * u, 0, Math.PI * 2); ctx.clip();
    const fundo = ctx.createRadialGradient(cx, cy, 0, cx, cy, PLACA * u);
    fundo.addColorStop(0, '#f8faf9'); fundo.addColorStop(0.8, '#f3f6f5'); fundo.addColorStop(1, '#e9eeed');
    ctx.fillStyle = fundo; ctx.fillRect(0, 0, S, S);
    // fine grain, like security paper
    let s = 99;
    const r = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
    for (let i = 0; i < 26000; i++) {
      ctx.fillStyle = `rgba(23,40,58,${(0.012 + r() * 0.03).toFixed(3)})`;
      ctx.fillRect(r() * S, r() * S, 1.2, 1.2);
    }
    // the rim: two guilloche laces, the benign one (teal) inside and the harmful one (red) outside, as on the tokens
    const curva = (medio, a, m, fase, cor, larg) => {
      ctx.beginPath();
      const passos = 1800;
      for (let i = 0; i <= passos; i++) {
        const th = (i / passos) * Math.PI * 2;
        const rr = medio + a * Math.sin(m * th + fase) + 0.4 * a * Math.sin(7 * th + fase * 0.5);
        const x = cx + Math.cos(th) * rr * u, y = cy + Math.sin(th) * rr * u;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = cor; ctx.lineWidth = larg; ctx.stroke();
    };
    const K = 24;
    for (let k = 0; k < K; k++) {
      const fase = (k / K) * Math.PI * 2;
      curva(1.075, 0.026, 24, fase, 'rgba(31,138,112,0.7)', 1.6);
      curva(1.172, 0.026, 24, fase + 0.5, 'rgba(200,65,75,0.62)', 1.6);
    }
    // ruled borders of the band
    ctx.strokeStyle = 'rgba(23,40,58,0.55)';
    for (const [rr, lw] of [[1.012, 2.2], [1.02, 0.8], [1.122, 1.0], [1.214, 0.8], [1.222, 2.2]]) {
      ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, rr * u, 0, Math.PI * 2); ctx.stroke();
    }
    // micro-lettering around the outer edge
    const texto = 'BANKPAIRS-BR   ';
    ctx.fillStyle = 'rgba(23,40,58,0.62)';
    ctx.font = `${Math.round(0.018 * u)}px "Courier Prime", monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const n = Math.round((2 * Math.PI * 1.238 * u) / (0.0112 * u * 1.0));
    for (let i = 0; i < n; i++) {
      const th = (i / n) * Math.PI * 2;
      ctx.save(); ctx.translate(cx + Math.cos(th) * 1.238 * u, cy + Math.sin(th) * 1.238 * u);
      ctx.rotate(th + Math.PI / 2); ctx.fillText(texto[i % texto.length], 0, 0); ctx.restore();
    }
    // paired fibres in the rim: each teal fibre has a red twin beside it
    for (let i = 0; i < 90; i++) {
      const th = r() * Math.PI * 2, rr = 1.04 + r() * 0.16, ang = th + (r() - 0.5) * 2.6, len = 0.02 + r() * 0.03;
      for (const [d, cor] of [[-0.004, 'rgba(31,138,112,0.8)'], [0.004, 'rgba(200,65,75,0.8)']]) {
        const x = cx + Math.cos(th) * rr * u + Math.cos(ang + Math.PI / 2) * d * u, y = cy + Math.sin(th) * rr * u + Math.sin(ang + Math.PI / 2) * d * u;
        ctx.strokeStyle = cor; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len * u, y + Math.sin(ang) * len * u); ctx.stroke();
      }
    }
    // the ring boundaries, faint, under the tokens
    ctx.strokeStyle = 'rgba(23,40,58,0.16)'; ctx.lineWidth = 1.2; ctx.setLineDash([6, 8]);
    for (const e of BORDAS.slice(1, 5)) { ctx.beginPath(); ctx.arc(cx, cy, e * u, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }

  montarGuias() {
    // thin circles on the tokens where one ring ends and the next begins
    const mat = new THREE.LineBasicMaterial({ color: '#17283a', transparent: true, opacity: 0.34 });
    for (const e of BORDAS.slice(1, 5)) {
      const pts = [];
      for (let i = 0; i < 160; i++) { const a = (i / 160) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * e, CHAO + 0.0012, Math.sin(a) * e)); }
      this.disco.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }
  }

  montarSombra() {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const x = cv.getContext('2d');
    const g = x.createRadialGradient(128, 128, 40, 128, 128, 128);
    g.addColorStop(0, 'rgba(23,40,58,0.26)'); g.addColorStop(0.6, 'rgba(23,40,58,0.09)'); g.addColorStop(1, 'rgba(23,40,58,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(cv);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = -0.09;
    this.cena.add(m);
  }

  montarPino() {
    // a ring on the plate that marks one pair, and a thin stem so it can be found from above
    const anel = new THREE.Mesh(new THREE.RingGeometry(0.034, 0.046, 40), new THREE.MeshBasicMaterial({ color: '#17283a', side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthTest: false }));
    anel.rotation.x = -Math.PI / 2;
    const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.3, 6), new THREE.MeshBasicMaterial({ color: '#17283a', depthTest: false }));
    haste.position.y = 0.15;
    this.pinoObj = new THREE.Group();
    this.pinoObj.add(anel, haste);
    this.pinoObj.visible = false;
    this.pinoObj.renderOrder = 10;
    this.disco.add(this.pinoObj);
  }

  ligarEntrada() {
    const c = this.canvas;
    let arrasto = null;
    c.addEventListener('pointerdown', (e) => {
      arrasto = { x: e.clientX, y: e.clientY, yaw: this.yaw, pitch: this.pitch, id: e.pointerId };
      c.setPointerCapture(e.pointerId);
      c.classList.add('arrastando');
      this.ultimoToque = performance.now();
    });
    c.addEventListener('pointermove', (e) => {
      if (arrasto && e.pointerId === arrasto.id) {
        this.yaw = arrasto.yaw + (e.clientX - arrasto.x) * 0.0068;
        this.pitch = THREE.MathUtils.clamp(arrasto.pitch + (e.clientY - arrasto.y) * 0.0044, THREE.MathUtils.degToRad(20), THREE.MathUtils.degToRad(70));
        this.ultimoToque = performance.now();
        this.ajustarCamera();
        this.pedir();
      } else if (e.pointerType === 'mouse') {
        this.passarSobre(this.anelEm(e.clientX, e.clientY));
      }
    });
    const solta = (e) => { if (arrasto && e.pointerId === arrasto.id) { arrasto = null; c.classList.remove('arrastando'); } };
    c.addEventListener('pointerup', solta);
    c.addEventListener('pointercancel', solta);
    c.addEventListener('pointerleave', () => { if (!arrasto) this.passarSobre(-1); });
    c.addEventListener('keydown', (e) => {
      const passo = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.06], ArrowDown: [0, 0.06] }[e.key];
      if (!passo) return;
      e.preventDefault();
      this.yaw += passo[0];
      this.pitch = THREE.MathUtils.clamp(this.pitch + passo[1], THREE.MathUtils.degToRad(20), THREE.MathUtils.degToRad(70));
      this.ultimoToque = performance.now();
      this.ajustarCamera(); this.pedir();
    });
  }

  passarSobre(k) {
    if (k === this.anelSobre) return;
    this.anelSobre = k;
    this.aoAnel(k);
  }

  destacarAnel(k) {
    this.uniformes.uAnel.value = k;
    this.pedir();
  }

  anelEm(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const o = ray.ray.origin, d = ray.ray.direction;
    if (Math.abs(d.y) < 1e-5) return -1;
    const t = -o.y / d.y;
    if (t < 0) return -1;
    const rr = Math.hypot(o.x + d.x * t, o.z + d.z * t);
    for (let k = 0; k < 5; k++) if (rr >= BORDAS[k] && rr < BORDAS[k + 1]) return k;
    return -1;
  }

  ajustar() {
    const w = Math.max(1, this.canvas.clientWidth), h = Math.max(1, this.canvas.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, w > 1500 ? 1.5 : 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.largura = w; this.altura = h;
    this.ajustarCamera();
    this.pedir();
  }

  ajustarCamera() {
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const meiaL = PLACA * 1.03, meiaA = PLACA * Math.sin(this.pitch) + PICO * Math.cos(this.pitch) * 0.9 + 0.2;
    const dH = meiaL / (Math.tan(fov / 2) * this.camera.aspect);
    const dV = meiaA / Math.tan(fov / 2);
    const D = Math.max(dH, dV);
    this.D = D;
    this.camera.position.set(0, Math.sin(this.pitch) * D, Math.cos(this.pitch) * D);
    this.camera.lookAt(0, 0.04, 0);
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
  }

  // ---- state
  tween(dur, fn, atraso = 0, grupo = null) {
    if (grupo) this.tweens = this.tweens.filter((t) => t.grupo !== grupo);   // a new change of the same kind replaces the old one
    return new Promise((ok) => {
      if (this.reduzido || dur <= 0) { fn(1); this.pedir(); ok(); return; }
      this.tweens.push({ t0: performance.now() + atraso * 1000, dur: dur * 1000, fn, ok, grupo });
      this.pedir();
    });
  }

  fixarBloom(v) { this.estado.bloom = v; this.uniformes.uBloom.value = v; this.pedir(); }

  florescer(dur = 2.0, atraso = 0) {
    return this.tween(dur, (p) => this.fixarBloom(ease.inOut(p)), atraso, 'bloom');
  }

  mostrar(leitor, dur = 1.25, atraso = 0) {
    const u = this.uniformes;
    // a quick second click starts from what is on screen: the old reader if the wave had not reached halfway
    const naTela = u.uMix.value >= 0.5 ? u.uCur.value : u.uPrev.value;
    u.uPrev.value = naTela; u.uCur.value = leitor; u.uMix.value = this.reduzido ? 1 : 0;
    this.estado.cur = leitor;
    const id = (this.idMostrar = (this.idMostrar || 0) + 1);
    return this.tween(dur, (p) => { u.uMix.value = p; }, atraso, 'leitor').then(() => {
      if (id === this.idMostrar) { u.uMix.value = 1; u.uPrev.value = u.uCur.value; }
    });
  }

  // sets the wave by hand (used to check a frame of the opening at a chosen time)
  definirOnda(cur, prev, mix) {
    const u = this.uniformes;
    u.uCur.value = cur; u.uPrev.value = prev; u.uMix.value = mix;
    this.estado.cur = cur;
    this.pedir();
  }

  zerar() {
    const u = this.uniformes;
    this.tweens.length = 0;
    u.uBloom.value = 0; u.uCur.value = -1; u.uPrev.value = -1; u.uMix.value = 1;
    this.estado = { bloom: 0, cur: -1, prev: -1, mix: 1 };
    this.pedir();
  }

  final(leitor) {
    const u = this.uniformes;
    this.tweens.length = 0;
    u.uBloom.value = 1; u.uCur.value = leitor; u.uPrev.value = leitor; u.uMix.value = 1;
    this.estado = { bloom: 1, cur: leitor, prev: leitor, mix: 1 };
    this.pedir();
  }

  marcar(tile) {
    if (tile == null) { this.pino = null; this.pinoObj.visible = false; this.pedir(); return; }
    this.pino = tile;
    this.pinoObj.position.set(this.posicoes[tile * 2], 0.002, this.posicoes[tile * 2 + 1]);
    this.pinoObj.visible = true;
    this.pedir();
  }

  projetar(tile, altura = 0) {
    const v = new THREE.Vector3(this.posicoes[tile * 2], altura, this.posicoes[tile * 2 + 1]);
    this.disco.updateMatrixWorld();
    v.applyMatrix4(this.disco.matrixWorld).project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * this.largura, y: (-v.y * 0.5 + 0.5) * this.altura, atras: v.z > 1 };
  }

  // ---- loop
  pedir() {
    if (this.rodando) return;
    this.rodando = true;
    requestAnimationFrame((t) => this.quadro(t));
  }

  quadro() {
    this.rodando = false;
    if (this.pausado || !this.visivel) return;
    const agora = performance.now();
    const dt = Math.min(0.1, (agora - (this.anterior || agora)) / 1000);
    this.anterior = agora;
    let vivo = false;
    for (const tw of this.tweens) {
      const p = Math.min(1, Math.max(0, (agora - tw.t0) / tw.dur));
      tw.fn(p);
      if (p >= 1) tw.feito = true;
      vivo = true;
    }
    if (this.tweens.some((t) => t.feito)) {
      const feitos = this.tweens.filter((t) => t.feito);
      this.tweens = this.tweens.filter((t) => !t.feito);
      feitos.forEach((t) => t.ok());
    }
    if (this.girar && !this.reduzido && agora - this.ultimoToque > 2500) { this.yaw += dt * 0.07; vivo = true; }
    this.disco.rotation.y = this.yaw;
    if (this.pinoObj.visible) {
      const pulso = 1 + 0.12 * Math.sin(agora / 260);
      this.pinoObj.children[0].scale.setScalar(pulso);
      vivo = true;
    }
    this.renderer.render(this.cena, this.camera);
    this.aoQuadro && this.aoQuadro();
    // keep drawing while something moves; a reduced-motion page draws only on change
    if (vivo || (this.girar && !this.reduzido)) { this.anterior = agora; this.pedir(); } else { this.anterior = 0; }
  }
}
