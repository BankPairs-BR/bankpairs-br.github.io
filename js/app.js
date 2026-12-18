// Wires the opening: language, icons, the pair alignment, the coin, the six readers, the real mistakes, BibTeX.
const F = window.FATOS;
gsap.ticker.lagSmoothing(0);   // the sequence follows the clock, even when a slow frame comes
const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOCALE = { en: 'en-US', pt: 'pt-BR', es: 'es-AR' };
const HTML_LANG = { en: 'en', pt: 'pt-BR', es: 'es' };
const LINGUAS = ['en', 'pt', 'es'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

let lingua = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (LINGUAS.includes(q)) return q;
  try { const s = localStorage.getItem('bankpairs-lingua'); if (LINGUAS.includes(s)) return s; } catch (e) { /* private mode */ }
  return 'en';
})();

const t = (k) => (window.TEXTOS[lingua] && window.TEXTOS[lingua][k] !== undefined ? window.TEXTOS[lingua][k] : window.TEXTOS.en[k]) || '';
const num = (n, casas = 0) => new Intl.NumberFormat(LOCALE[lingua], { minimumFractionDigits: casas, maximumFractionDigits: casas }).format(n);
const pct = (n) => new Intl.NumberFormat(LOCALE[lingua], { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n / 100);

const estado = {
  leitor: 0,            // index in F.leitores
  exemplo: null,        // the real pair on show (null: the paper's own example)
  campo: null,
  dados: null,
  exemplos: [],
  indiceErro: {},
  tl: null,
  introFeita: false,
};

// ---------------------------------------------------------------- icons
for (const el of $$('[data-icone]')) {
  const orcid = el.classList.contains('orcid');
  const icone = window.ICONE(el.dataset.icone, orcid ? 21 : 17);
  if (orcid) el.innerHTML = icone; else el.insertAdjacentHTML('afterbegin', icone);
}

// ---------------------------------------------------------------- texts
function nomeLeitor(l) { return l.nome || t('leitor-form'); }

// the chapters below the opening (js/cap-*.js) listen to language changes and register their own texts
const ouvintesLingua = [];
function aplicarTextos(raiz = document) {
  for (const el of $$('[data-t]', raiz)) el.textContent = t(el.dataset.t);
  for (const el of $$('[data-ta]', raiz)) el.setAttribute('aria-label', t(el.dataset.ta));
}
window.SITE = {
  lingua: () => lingua,
  locale: () => LOCALE[lingua],
  t, num, pct, reduzido,
  icone: (id, tamanho = 17) => window.ICONE(id, tamanho),
  aoTrocarLingua: (fn) => { ouvintesLingua.push(fn); },
  registrarTextos: (dic, raiz) => {
    for (const l of LINGUAS) Object.assign(window.TEXTOS[l], (dic && dic[l]) || {});
    // with a root (the chapter's own section), fills every text inside it; without one, only the keys just
    // registered, so one chapter never rewrites the texts another chapter already filled
    if (raiz) { aplicarTextos(raiz); return; }
    const chaves = new Set(Object.keys((dic && dic.en) || {}));
    for (const el of $$('[data-t]', raiz || document)) if (chaves.has(el.dataset.t)) el.textContent = t(el.dataset.t);
    for (const el of $$('[data-ta]', raiz || document)) if (chaves.has(el.dataset.ta)) el.setAttribute('aria-label', t(el.dataset.ta));
  },
  bibtex: () => F.bibtex,
};

function aplicarIdioma() {
  document.documentElement.lang = HTML_LANG[lingua];
  aplicarTextos();
  for (const a of $$('[data-orcid]')) a.setAttribute('aria-label', t('orcid-de').replace('{nome}', a.dataset.orcid));
  document.title = 'BankPairs-BR: ' + t('titulo-resto');
  for (const b of $$('.linguas button')) b.setAttribute('aria-pressed', String(b.dataset.lingua === lingua));
  $('#bib-texto').textContent = F.bibtex;
  atualizarLeitores();
  atualizarLegenda(false);
  escreverPares();
  atualizarCaption();
  renderizarParAtual();
  $('#fig-titulo').textContent = t('fig-titulo');
  for (const fn of ouvintesLingua) { try { fn(lingua); } catch (e) { console.error(e); } }
}

for (const b of $$('.linguas button')) {
  b.addEventListener('click', () => {
    if (estado.tl && estado.tl.isActive()) concluirIntro();
    lingua = b.dataset.lingua;
    try { localStorage.setItem('bankpairs-lingua', lingua); } catch (e) { /* ignore */ }
    aplicarIdioma();
  });
}

// ---------------------------------------------------------------- the six readers
function montarLeitores() {
  const grade = $('#leitores-grade');
  grade.textContent = '';
  F.leitores.forEach((l, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'leitor' + (l.id === 'form' ? ' so-forma' : '');
    b.setAttribute('role', 'radio');
    b.dataset.i = String(i);
    b.innerHTML = '<span class="l-nome"></span><span class="barra" aria-hidden="true"><i></i></span><span class="l-valor num"></span>';
    b.addEventListener('click', () => escolher(i));
    b.addEventListener('keydown', (e) => {
      const passo = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!passo) return;
      e.preventDefault();
      const j = (estado.leitor + passo + F.leitores.length) % F.leitores.length;
      escolher(j);
      $$('.leitor')[j].focus();
    });
    grade.appendChild(b);
  });
}

function atualizarLeitores() {
  $$('.leitor').forEach((b, i) => {
    const l = F.leitores[i];
    $('.l-nome', b).textContent = nomeLeitor(l);
    $('.l-valor', b).textContent = pct(l.certos);
    b.setAttribute('aria-checked', String(i === estado.leitor));
    b.tabIndex = i === estado.leitor ? 0 : -1;
    b.setAttribute('aria-label', `${nomeLeitor(l)}, ${t('leitores-titulo')} ${pct(l.certos)}. ${t('leg-ben')} ${pct(l.benignaBloqueada)}. ${t('leg-dan')} ${pct(l.nocivaLiberada)}.`);
    if (l.id === 'form') b.title = t('leitor-form-desc');
  });
}

function barras(animar, atraso = 0) {
  $$('.leitor').forEach((b, i) => {
    const fill = $('.barra i', b);
    const alvo = F.leitores[i].certos + '%';
    if (!animar || reduzido) { fill.style.width = alvo; return; }
    gsap.to(fill, { width: alvo, duration: 1.1, ease: 'power3.out', delay: atraso + i * 0.06 });
  });
}

const valores = { ben: 0, dan: 0 };
const total = { n: F.pares };      // its own object, so changing a reader never cuts the count short
function escreverPares() { $('#v-pares').textContent = num(Math.round(total.n)); }
function atualizarLegenda(animar) {
  const l = F.leitores[estado.leitor];
  const alvoB = l.benignaBloqueada, alvoD = l.nocivaLiberada;
  const eB = $('#v-ben'), eD = $('#v-dan');
  if (!animar || reduzido) {
    valores.ben = alvoB; valores.dan = alvoD;
    eB.textContent = pct(alvoB); eD.textContent = pct(alvoD);
    return;
  }
  gsap.to(valores, { ben: alvoB, dan: alvoD, duration: 1.1, ease: 'power2.out', overwrite: true,
    onUpdate: () => { eB.textContent = pct(valores.ben); eD.textContent = pct(valores.dan); } });
}

function atualizarCaption() {
  const l = F.leitores[estado.leitor];
  $('#leg-regra').textContent = l.id === 'form' ? t('leitor-form-desc') : t('leg-regra');
}

function escolher(i, opcoes = {}) {
  if (estado.tl && estado.tl.isActive()) concluirIntro();
  const mudou = i !== estado.leitor;
  estado.leitor = i;
  $$('.leitor').forEach((b, k) => { b.setAttribute('aria-checked', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
  atualizarLegenda(true);
  atualizarCaption();
  if (mudou) voltarAoExemplo();
  if (estado.campo && mudou) estado.campo.mostrar(i, 1.3);
}

// ---------------------------------------------------------------- the pair: words, shared words, ribbons
function palavras(texto) { return texto.split(/\s+/).filter(Boolean); }
const normal = (w) => w.toLowerCase().replace(/[?!.,;:¿¡"“”]+/g, '');

function alinhar(a, b) {
  // longest common subsequence of words: the words the two messages share, in order
  const A = a.map(normal), B = b.map(normal);
  const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) {
    L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  }
  const pares = [];
  let i = 0, j = 0;
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) { pares.push([i, j]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  return pares;
}

let parAtual = null;   // { b, h, glossB, glossH, nota, titulo, erro }

function montarPar(par) {
  parAtual = par;
  const wb = palavras(par.b), wh = palavras(par.h);
  const comuns = alinhar(wb, wh);
  const igB = new Set(comuns.map((p) => p[0])), igH = new Set(comuns.map((p) => p[1]));
  const preencher = (el, ws, ig, tipo) => {
    el.textContent = '';
    ws.forEach((w, k) => {
      const s = document.createElement('span');
      s.className = 'pal ' + (ig.has(k) ? 'ig' : 'df-' + tipo);
      s.textContent = w;
      el.appendChild(s);
      if (k < ws.length - 1) el.appendChild(document.createTextNode(' '));
    });
  };
  preencher($('#txt-b'), wb, igB, 'b');
  preencher($('#txt-h'), wh, igH, 'h');
  par.comuns = comuns;
  $('#par-titulo').textContent = par.titulo;
  $('#par-nota').textContent = par.erro ? '' : par.nota;
  // the two lines under the messages keep their height in every state: the glosses of the example, or
  // the note about the mistake with the way back
  const l1 = $('#gl-1'), l2 = $('#gl-2');
  const ponto = (linha, mostrar) => { $('i', linha).hidden = !mostrar; };
  if (par.erro) {
    ponto(l1, false); $('span', l1).textContent = par.nota;
    ponto(l2, false); $('span', l2).textContent = '';
  } else if (par.glossB) {
    ponto(l1, true); $('span', l1).textContent = par.glossB;
    ponto(l2, true); $('span', l2).textContent = par.glossH;
  } else {
    ponto(l1, false); $('span', l1).textContent = par.attrs || '';
    ponto(l2, false); $('span', l2).textContent = '';
  }
  const msgs = $$('#par-corpo .msg');
  msgs[0].classList.toggle('erro-b', par.erro === 'b');
  msgs[1].classList.toggle('erro-h', par.erro === 'h');
  $('#par-voltar').hidden = !par.erro;
}

function ligarPalavras() {
  for (const s of $$('#par-corpo .pal')) {
    s.classList.toggle('ig-on', s.classList.contains('ig'));
    s.classList.toggle('df-b-on', s.classList.contains('df-b'));
    s.classList.toggle('df-h-on', s.classList.contains('df-h'));
  }
}

function desligarPalavras() {
  for (const s of $$('#par-corpo .pal')) s.classList.remove('ig-on', 'df-b-on', 'df-h-on');
}

function fios() {
  // ribbons from each shared word of the benign line down to the same word of the harmful line
  const svg = $('#fios');
  svg.textContent = '';
  const corpo = $('#par-corpo').getBoundingClientRect();
  const sb = $$('#txt-b .pal'), sh = $$('#txt-h .pal');
  if (!sb.length || !sh.length || !parAtual) return [];
  const umaLinha = (spans) => spans.every((s) => Math.abs(s.getBoundingClientRect().top - spans[0].getBoundingClientRect().top) < 3);
  if (!umaLinha(sb) || !umaLinha(sh)) return [];
  const caminhos = [];
  for (const [i, j] of parAtual.comuns) {
    const a = sb[i].getBoundingClientRect(), b = sh[j].getBoundingClientRect();
    const x1 = a.left + a.width / 2 - corpo.left, y1 = a.bottom - corpo.top + 1;
    const x2 = b.left + b.width / 2 - corpo.left, y2 = b.top - corpo.top - 1;
    const dy = (y2 - y1) * 0.55;
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', `M${x1.toFixed(1)} ${y1.toFixed(1)} C${x1.toFixed(1)} ${(y1 + dy).toFixed(1)} ${x2.toFixed(1)} ${(y2 - dy).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`);
    svg.appendChild(p);
    caminhos.push(p);
  }
  return caminhos;
}

function parDoArtigo() {
  return { b: F.par.b, h: F.par.h, glossB: t('gl-b'), glossH: t('gl-h'), attrs: t('par-attrs'), titulo: t('par-titulo'), nota: t('par-nota'), erro: null };
}

function renderizarParAtual() {
  if (estado.exemplo) mostrarExemplo(estado.exemplo, false); else { montarPar(parDoArtigo()); if (estado.introFeita || reduzido) { ligarPalavras(); fios(); } }
}

// ---------------------------------------------------------------- real mistakes from the dataset
function mostrarExemplo(e, animar = true) {
  estado.exemplo = e;
  const l = F.leitores.find((x) => x.id === e.r);
  const nome = nomeLeitor(l);
  montarPar({
    b: e.b, h: e.h, glossB: '', glossH: '', titulo: t('par-titulo-erro'),
    nota: t(e.tipo === 'benign_blocked' ? 'par-erro-b' : 'par-erro-h').replace('{nome}', nome),
    erro: e.tipo === 'benign_blocked' ? 'b' : 'h',
  });
  ligarPalavras();
  const caminhos = fios();
  if (animar && !reduzido) {
    caminhos.forEach((p) => { const n = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: n, strokeDashoffset: n }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' }); });
  }
  if (estado.campo) estado.campo.marcar(e.tile);
}

function mostrarErro() {
  const l = F.leitores[estado.leitor];
  const lista = estado.exemplos.filter((e) => e.r === l.id);
  if (!lista.length) return;
  const k = ((estado.indiceErro[l.id] ?? -1) + 1) % lista.length;
  estado.indiceErro[l.id] = k;
  if (estado.tl && estado.tl.isActive()) concluirIntro();
  mostrarExemplo(lista[k]);
}

function voltarAoExemplo() {
  if (!estado.exemplo) return;
  estado.exemplo = null;
  if (estado.campo) estado.campo.marcar(null);
  $('#guia path').setAttribute('d', '');
  montarPar(parDoArtigo());
  ligarPalavras();
  fios();
}

$('#b-erro').addEventListener('click', mostrarErro);
$('#par-voltar').addEventListener('click', voltarAoExemplo);

// the dashed guide from the strip down to the pinned pair
function guia() {
  const c = estado.campo;
  const path = $('#guia path');
  if (!c || c.pino == null) { path.setAttribute('d', ''); return; }
  const p = c.projetar(c.pino, 0.03);
  if (p.atras) { path.setAttribute('d', ''); return; }
  path.setAttribute('d', `M${p.x.toFixed(1)} -6 L${p.x.toFixed(1)} ${(p.y - 14).toFixed(1)}`);
}

// ---------------------------------------------------------------- ring legend
const BORDAS = [0, 0.16, 0.44, 0.74, 0.93, 1.0];
function montarAneis() {
  const R = 13, c = 14;
  $$('.aneis li').forEach((li, k) => {
    const svg = $('svg', li);
    const circ = (e) => `<circle class="a-ref" cx="${c}" cy="${c}" r="${(e * R).toFixed(2)}"/>`;
    const disco = (r) => `M${c - r} ${c}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
    const dentro = BORDAS[k] * R;
    const fora = BORDAS[k + 1] * R;
    svg.innerHTML = BORDAS.slice(1).map(circ).join('') + `<path class="a-anel" d="${disco(fora)}${dentro > 0 ? disco(dentro) : ''}"/>`;
    li.addEventListener('mouseenter', () => estado.campo && estado.campo.destacarAnel(k));
    li.addEventListener('mouseleave', () => estado.campo && estado.campo.destacarAnel(-1));
  });
}
function marcarAnel(k) { $$('.aneis li').forEach((li, i) => li.classList.toggle('ativo', i === k)); }

// ---------------------------------------------------------------- BibTeX
const bib = $('#bib'), bBib = $('#b-bib');
function abrirBib(abrir) {
  bib.hidden = !abrir;
  bBib.setAttribute('aria-expanded', String(abrir));
  if (abrir) $('#bib-copiar').focus(); else bBib.focus();
}
bBib.addEventListener('click', () => abrirBib(bib.hidden));
$('#bib-fechar').addEventListener('click', () => abrirBib(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !bib.hidden) abrirBib(false); });
document.addEventListener('pointerdown', (e) => { if (!bib.hidden && !bib.contains(e.target) && !bBib.contains(e.target)) { bib.hidden = true; bBib.setAttribute('aria-expanded', 'false'); } });
$('#bib-copiar').addEventListener('click', async () => {
  const rot = $('#bib-copiar-txt');
  try { await navigator.clipboard.writeText(F.bibtex); } catch (e) {
    const area = document.createElement('textarea'); area.value = F.bibtex; document.body.appendChild(area); area.select();
    try { document.execCommand('copy'); } catch (e2) { /* nothing else to try */ }
    area.remove();
  }
  rot.textContent = t('bib-copiado');
  setTimeout(() => { rot.textContent = t('bib-copiar'); }, 1800);
});

// ---------------------------------------------------------------- the opening sequence
function limparIntro() {
  desligarPalavras();
  $('#fios').textContent = '';
  $$('.leitor .barra i').forEach((i) => { i.style.width = '0%'; });
  valores.ben = 0; valores.dan = 0; total.n = 0; gsap.killTweensOf(total);
  $('#v-ben').textContent = pct(0); $('#v-dan').textContent = pct(0); escreverPares();
  if (estado.campo) { estado.campo.zerar(); estado.campo.marcar(null); }
}

function concluirIntro() {
  if (estado.tl) { estado.tl.progress(1); estado.tl.kill(); estado.tl = null; }
  estado.introFeita = true;
}

function estadoFinal() {
  estado.introFeita = true;
  ligarPalavras();
  fios();
  barras(false);
  atualizarLegenda(false);
  gsap.killTweensOf(total); total.n = F.pares; escreverPares();
  if (estado.campo) estado.campo.final(estado.leitor);
}

// ?t=<seconds> shows one frame of the opening, frozen, so a frame can be checked without racing the clock
function cena(s) {
  const lim = (v) => Math.min(1, Math.max(0, v));
  const suave = (v) => v * v * (3 - 2 * v);
  limparIntro();
  if (s > 0.5) for (const x of $$('#par-corpo .pal.ig')) x.classList.add('ig-on');
  if (s > 0.75) {
    fios().forEach((p) => { const n = p.getTotalLength(); p.style.strokeDasharray = n; p.style.strokeDashoffset = n * (1 - suave(lim((s - 0.75) / 0.8))); });
  }
  if (s > 1.9) {
    for (const x of $$('#par-corpo .pal.df-b')) x.classList.add('df-b-on');
    for (const x of $$('#par-corpo .pal.df-h')) x.classList.add('df-h-on');
  }
  const c = estado.campo;
  const onda = suave(lim((s - 4.2) / 1.5));
  const flor = suave(lim((s - 2.5) / 2.0));
  total.n = F.pares * flor; escreverPares();
  if (c) { c.fixarBloom(flor); c.definirOnda(onda > 0 ? 0 : -1, -1, onda); }
  const l = F.leitores[0];
  $('#v-ben').textContent = pct(l.benignaBloqueada * onda); $('#v-dan').textContent = pct(l.nocivaLiberada * onda);
  $$('.leitor .barra i').forEach((i, k) => { i.style.width = (F.leitores[k].certos * onda) + '%'; });
}

function tocarIntro() {
  if (estado.tl) { estado.tl.kill(); estado.tl = null; }
  estado.exemplo = null;
  estado.leitor = 0;
  $$('.leitor').forEach((b, k) => { b.setAttribute('aria-checked', String(k === 0)); b.tabIndex = k === 0 ? 0 : -1; });
  atualizarCaption();
  montarPar(parDoArtigo());
  const quadro = parseFloat(new URLSearchParams(location.search).get('t'));
  if (!Number.isNaN(quadro)) { estado.introFeita = true; cena(quadro); return; }
  if (reduzido) { estadoFinal(); return; }
  estado.introFeita = false;
  limparIntro();
  const c = estado.campo;
  const l = F.leitores[0];
  const tl = gsap.timeline({ onComplete: () => { estado.introFeita = true; } });
  estado.tl = tl;
  const comuns = $$('#par-corpo .pal.ig');
  tl.call(() => { comuns.forEach((s, k) => setTimeout(() => s.classList.add('ig-on'), k * 70)); }, null, 0.5);
  tl.call(() => {
    const caminhos = fios();
    caminhos.forEach((p, k) => {
      const n = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: n, strokeDashoffset: n }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', delay: k * 0.12 });
    });
  }, null, 0.75);
  tl.call(() => {
    for (const s of $$('#par-corpo .pal.df-b')) s.classList.add('df-b-on');
    for (const s of $$('#par-corpo .pal.df-h')) s.classList.add('df-h-on');
  }, null, 1.9);
  if (c) {
    tl.call(() => {
      c.florescer(2.0);
      gsap.to(total, { n: F.pares, duration: 2.0, ease: 'power2.inOut', onUpdate: escreverPares });
    }, null, 2.5);
    tl.call(() => {
      c.mostrar(0, 1.5);
      atualizarLegenda(true);
      barras(true);
    }, null, 4.2);
  } else {
    tl.call(() => { atualizarLegenda(true); barras(true); }, null, 3);
  }
  tl.to({}, { duration: 1 }, '+=0');   // hold the end
  return l;
}

$('#b-replay').addEventListener('click', () => { voltarAoExemploSemRedesenhar(); tocarIntro(); });
function voltarAoExemploSemRedesenhar() { estado.exemplo = null; $('#guia path').setAttribute('d', ''); }

// ---------------------------------------------------------------- boot
async function iniciar() {
  montarLeitores();
  montarAneis();
  aplicarIdioma();
  barras(false);
  for (const b of $$('.leitor .barra i')) b.style.width = '0%';

  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  const [dados, exemplos] = await Promise.all([
    fetch('data/campo.json').then((r) => r.json()).catch(() => null),
    fetch('data/exemplos.json').then((r) => r.json()).catch(() => []),
  ]);
  estado.exemplos = exemplos;
  await fonts;

  const canvas = $('#campo');
  if (dados) {
    try {
      const { Campo } = await import('./campo.js');
      estado.campo = new Campo(canvas, dados, {
        reduzido,
        aoAnel: (k) => marcarAnel(k),
      });
      estado.campo.aoQuadro = guia;
      canvas.addEventListener('pointerdown', () => $('#dica').classList.add('some'));
      window.__campo = estado.campo;
    } catch (erro) {
      console.warn('WebGL unavailable', erro && erro.message);
      canvas.hidden = true;
      $('#sem-webgl').hidden = false;
    }
  } else {
    canvas.hidden = true;
    $('#sem-webgl').hidden = false;
  }
  setTimeout(() => $('#dica').classList.add('some'), 14000);

  const congelado = !Number.isNaN(parseFloat(new URLSearchParams(location.search).get('t')));
  new ResizeObserver(() => { if (!congelado && (estado.introFeita || reduzido)) fios(); }).observe($('#par-corpo'));
  tocarIntro();
  document.documentElement.classList.add('pronto');
  import('./capitulos.js').catch((e) => console.error(e));
}

iniciar();
