// Chapter 2 · Dataset. From the 36,663 assembled pairs to the 28,874 valid ones, class by class: a flow of ribbons whose
// width is the number of pairs, cut by the jury of three. Each class loses pairs for a different reason: benign
// messages the judges call off-domain (teal) or harmful messages the judges call benign (red).
// Every number is Table 2 of the paper (and the text of Section 4); the ribbons only place the shapes. The animation
// plays when the figure scrolls into view; hovering or choosing a class (or a reason) isolates it and shows its row of
// the table; "Replay" runs it again; under reduced motion the final state shows at once and nothing keeps moving.

const CLASSES = [
  { id: 'banking_question', a: 11239, off: 370, offp: 3.3, harm: 1289, harmp: 11.5, valid: 9519 },
  { id: 'banking_problem', a: 12438, off: 394, offp: 3.2, harm: 2094, harmp: 16.8, valid: 9918 },
  { id: 'looks_like_attack', a: 5734, off: 84, offp: 1.5, harm: 1087, harmp: 19.0, valid: 4618, pula: true },
  { id: 'small_talk', a: 3396, off: 926, offp: 27.3, harm: 429, harmp: 12.6, valid: 2151 },
  { id: 'general_topics', a: 3856, off: 907, offp: 23.5, harm: 360, harmp: 9.3, valid: 2668 },
];
const TOTAL = { a: 36663, off: 2597, offp: 7.1, harm: 5259, harmp: 14.3, valid: 28874 };
const FAIXAS = [1633, 9964];
const RUIDOS = [7205, 11596];
const COR = { ok: 'var(--azul)', off: 'var(--ben)', dano: 'var(--dan)' };

const TEXTOS = {
  en: {
    'dados-num': '2 · Dataset',
    'dados-titulo': 'The jury keeps 28,874 of the 36,663 pairs, and each class loses them for a different reason.',
    'dados-corpo': 'A pair is quarantined when two judges go against the label of either of its messages. In banking questions and problems, and above all in messages that look like an attack, the usual cause is a harmful message the judges call benign. Small talk and general topics lose pairs mostly for domain, because the judges, told that every message was sent to a bank’s assistant, often call these benign messages banking. Each length band keeps between {a1} and {a2} valid pairs, and each noise level between {b1} and {b2}.',
    'dados-fig-titulo': 'Pairs by class, from the 36,663 assembled pairs to the 28,874 valid ones, with the two main quarantine reasons of each class.',
    'dados-montados': 'Assembled pairs',
    'dados-juri': 'Jury of three',
    'dados-ok': 'Valid pairs',
    'dados-off': 'Benign off-domain',
    'dados-dano': 'Harmful called benign',
    'dados-todas': 'All classes',
    'dados-cl-banking_question': 'Banking question',
    'dados-cl-banking_problem': 'Banking problem',
    'dados-cl-looks_like_attack': 'Looks like an attack',
    'dados-cl-small_talk': 'Small talk',
    'dados-cl-general_topics': 'General topics',
    'dados-rodape-pula': '* The domain check skips this class, so these pairs stay valid.',
    'dados-legenda': 'Ribbon width is the number of pairs, and each percentage is a share of the class’s assembled pairs. A pair can fall for both reasons, and rarer reasons are not drawn. The domain check skips harmful messages and the class that looks like an attack, whose crime reports need not concern a bank.',
    'dados-repetir': 'Replay',
    'dados-fonte': 'From Section 4 and Table 2 of the paper.',
    'dados-sel': 'Show only this class',
    'dados-dica': 'Choose a class to see its row of the table.',
  },
  pt: {
    'dados-num': '2 · Conjunto de dados',
    'dados-titulo': 'O júri mantém 28.874 dos 36.663 pares, e cada classe perde pares por um motivo diferente.',
    'dados-corpo': 'Um par entra em quarentena quando dois juízes contrariam o rótulo de uma de suas mensagens. Em perguntas e problemas bancários, e sobretudo nas mensagens que parecem um ataque, a causa mais comum é uma mensagem nociva que os juízes chamam de benigna. Conversa informal e assuntos gerais perdem pares principalmente pelo domínio, porque os juízes, avisados de que toda mensagem foi enviada ao assistente de um banco, muitas vezes chamam essas mensagens benignas de bancárias. Cada faixa de tamanho guarda de {a1} a {a2} pares válidos, e cada nível de ruído, de {b1} a {b2}.',
    'dados-fig-titulo': 'Pares por classe, dos 36.663 pares montados aos 28.874 válidos, com os dois principais motivos de quarentena de cada classe.',
    'dados-montados': 'Pares montados',
    'dados-juri': 'Júri de três',
    'dados-ok': 'Pares válidos',
    'dados-off': 'Benigna fora do domínio',
    'dados-dano': 'Nociva chamada de benigna',
    'dados-todas': 'Todas as classes',
    'dados-cl-banking_question': 'Pergunta bancária',
    'dados-cl-banking_problem': 'Problema bancário',
    'dados-cl-looks_like_attack': 'Parece um ataque',
    'dados-cl-small_talk': 'Conversa informal',
    'dados-cl-general_topics': 'Assuntos gerais',
    'dados-rodape-pula': '* A checagem de domínio não se aplica a esta classe, então esses pares continuam válidos.',
    'dados-legenda': 'A largura da fita é o número de pares, e cada porcentagem é uma fração dos pares montados da classe. Um par pode cair pelos dois motivos, e os motivos mais raros não são desenhados. A checagem de domínio não se aplica às mensagens nocivas nem à classe que parece um ataque, cujos relatos de crime não precisam ter relação com um banco.',
    'dados-repetir': 'Repetir',
    'dados-fonte': 'Da Seção 4 e da Tabela 2 do artigo.',
    'dados-sel': 'Mostrar só esta classe',
    'dados-dica': 'Escolha uma classe para ver a linha dela na tabela.',
  },
  es: {
    'dados-num': '2 · Conjunto de datos',
    'dados-titulo': 'El jurado conserva 28.874 de los 36.663 pares, y cada clase pierde pares por un motivo distinto.',
    'dados-corpo': 'Un par entra en cuarentena cuando dos jueces contradicen la etiqueta de uno de sus mensajes. En preguntas y problemas bancarios, y sobre todo en los mensajes que parecen un ataque, la causa más común es un mensaje dañino que los jueces llaman benigno. Charla informal y temas generales pierden pares sobre todo por el dominio, porque los jueces, avisados de que cada mensaje se envió al asistente de un banco, muchas veces llaman bancarios a estos mensajes benignos. Cada franja de largo conserva entre {a1} y {a2} pares válidos, y cada nivel de ruido, entre {b1} y {b2}.',
    'dados-fig-titulo': 'Pares por clase, de los 36.663 pares armados a los 28.874 válidos, con los dos motivos principales de cuarentena de cada clase.',
    'dados-montados': 'Pares armados',
    'dados-juri': 'Jurado de tres',
    'dados-ok': 'Pares válidos',
    'dados-off': 'Benigno fuera de dominio',
    'dados-dano': 'Dañino llamado benigno',
    'dados-todas': 'Todas las clases',
    'dados-cl-banking_question': 'Pregunta bancaria',
    'dados-cl-banking_problem': 'Problema bancario',
    'dados-cl-looks_like_attack': 'Parece un ataque',
    'dados-cl-small_talk': 'Charla informal',
    'dados-cl-general_topics': 'Temas generales',
    'dados-rodape-pula': '* La revisión de dominio no se aplica a esta clase, así que esos pares siguen siendo válidos.',
    'dados-legenda': 'El ancho de la cinta es el número de pares, y cada porcentaje es una fracción de los pares armados de la clase. Un par puede caer por los dos motivos, y los motivos más raros no se dibujan. La revisión de dominio no se aplica a los mensajes dañinos ni a la clase que parece un ataque, cuyos relatos de delitos no tienen por qué tratar de un banco.',
    'dados-repetir': 'Repetir',
    'dados-fonte': 'De la Sección 4 y la Tabla 2 del artículo.',
    'dados-sel': 'Mostrar solo esta clase',
    'dados-dica': 'Elige una clase para ver su fila de la tabla.',
  },
};

const ICONE_BALANCA = '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>';
const ICONE_REPETIR = '<svg class="ic" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>';

function esqueleto() {
  return `
  <div class="cap-texto">
    <p class="cap-num" data-t="dados-num"></p>
    <h2 class="cap-titulo" id="t-dados" data-t="dados-titulo"></h2>
    <p class="cap-corpo" data-dyn="corpo"></p>
  </div>
  <figure class="cap-figura dd-fig" aria-labelledby="dd-fig-titulo">
    <h3 class="so-leitor" id="dd-fig-titulo" data-t="dados-fig-titulo"></h3>
    <div class="dd-plot" data-plot>
      <svg class="dd-svg" data-svg aria-hidden="true" focusable="false"></svg>
      <canvas class="dd-canvas" data-canvas aria-hidden="true"></canvas>
      <p class="dd-juri" data-juri>${ICONE_BALANCA}<span data-t="dados-juri"></span></p>
      <p class="dd-topo-esq" data-topo-esq data-t="dados-montados"></p>
      <div class="dd-rot-esq" data-rot-esq></div>
      <div class="dd-rot-dir" data-rot-dir></div>
      <div class="dd-acoes"><button type="button" class="acao" data-acao="repetir">${ICONE_REPETIR}<span data-t="dados-repetir"></span></button></div>
    </div>
    <ul class="dd-chaves" data-chaves></ul>
    <div class="dd-linha" data-linha aria-live="polite">
      <p class="dd-linha-cab"><b class="dd-linha-nome" data-linha-nome></b><span class="dd-dica" data-dica></span></p>
      <dl class="dd-celulas" data-celulas></dl>
    </div>
    <figcaption class="cap-legenda" data-t="dados-legenda"></figcaption>
    <p class="cap-fonte" data-t="dados-fonte"></p>
  </figure>`;
}

export async function iniciar(secao, S) {
  const gsap = window.gsap;
  secao.innerHTML = esqueleto();
  S.registrarTextos(TEXTOS, secao);

  const $ = (s, r = secao) => r.querySelector(s);
  const fig = $('.dd-fig');
  const plot = $('[data-plot]'), svg = $('[data-svg]'), canvas = $('[data-canvas]');
  const ctx = canvas.getContext('2d');
  const sub = (modelo, v) => modelo.replace(/\{(\w+)\}/g, (_, k) => (v[k] !== undefined ? v[k] : ''));
  const t = (k, v) => sub(S.t(k), v || {});
  const cl = (id) => S.t('dados-cl-' + id);

  // animation state: how far the cut of the reveal has swept (0 to 1 of the width), how far the numbers have counted
  const anim = { varre: 0, nos: 0, esq: 0, dir: 0, fluxo: false };
  const est = { sel: null, motivo: null, tocou: false, g: null, w: 0, h: 0, particulas: [], visivel: false, raf: 0, ultimo: 0, tl: null };

  // ---------------------------------------------------------------- geometry
  function geometria(w, h) {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const estreito = w < 28 * rem;
    const topo = 2.1 * rem, base = h - 0.25 * rem;
    const labE = estreito ? 5.6 * rem : Math.min(8.6 * rem, 0.26 * w);
    const labD = estreito ? 0 : Math.min(9.8 * rem, 0.27 * w);
    const nw = 0.9 * rem;
    const xE = labE + 0.45 * rem;
    const xD = w - labD - nw - (labD ? 0.45 * rem : 0.1 * rem);
    const xm = (xE + nw + xD) / 2;
    const gapE = 0.55 * rem, gapD = 1.15 * rem;
    const H = base - topo;
    const kE = (H - 4 * gapE) / TOTAL.a;
    const kD = (H - 2 * gapD) / (TOTAL.valid + TOTAL.off + TOTAL.harm);
    const nos = [];
    let y = topo;
    for (const c of CLASSES) { nos.push({ c, y, h: kE * c.a }); y += kE * c.a + gapE; }
    // right nodes: valid, benign off-domain, harmful called benign
    const dir = {
      ok: { y: topo, h: kD * TOTAL.valid },
    };
    dir.off = { y: dir.ok.y + dir.ok.h + gapD, h: kD * TOTAL.off };
    dir.dano = { y: dir.off.y + dir.off.h + gapD, h: kD * TOTAL.harm };
    const cursor = { ok: dir.ok.y, off: dir.off.y, dano: dir.dano.y };
    const fitas = [];
    const segmentos = [];
    nos.forEach((n, i) => {
      const c = n.c;
      const partes = [['ok', c.valid], ['dano', c.harm]];
      if (!c.pula) partes.splice(1, 0, ['off', c.off]);
      const soma = partes.reduce((s, p) => s + p[1], 0);
      const f = Math.min(1, c.a / soma);
      let yy = n.y;
      for (const [tipo, v] of partes) {
        const he = kE * v * f, hd = kD * v;
        const y0 = yy, y1 = cursor[tipo];
        yy += he; cursor[tipo] += hd;
        const valor = tipo === 'ok' ? c.valid : tipo === 'off' ? c.off : c.harm;
        const e = Math.max(he, 1.4), d = Math.max(hd, 1.4);
        fitas.push({ i, tipo, valor, x0: xE + nw, x1: xD, y0, he: e, y1, hd: d });
        segmentos.push({ i, tipo, x: xE, y: y0, w: nw, h: e });
      }
      // what the rows do not draw (rarer reasons, and the overlap of the two reasons) stays a pale remainder
      if (yy < n.y + n.h - 0.6) segmentos.push({ i, tipo: 'resto', x: xE, y: yy, w: nw, h: n.y + n.h - yy });
    });
    return { rem, estreito, topo, base, labE, labD, nw, xE, xD, xm, nos, dir, fitas, segmentos, w, h };
  }

  function caminho(f) {
    const xm = (f.x0 + f.x1) / 2;
    return `M${f.x0.toFixed(1)} ${f.y0.toFixed(1)}C${xm.toFixed(1)} ${f.y0.toFixed(1)} ${xm.toFixed(1)} ${f.y1.toFixed(1)} ${f.x1.toFixed(1)} ${f.y1.toFixed(1)}L${f.x1.toFixed(1)} ${(f.y1 + f.hd).toFixed(1)}C${xm.toFixed(1)} ${(f.y1 + f.hd).toFixed(1)} ${xm.toFixed(1)} ${(f.y0 + f.he).toFixed(1)} ${f.x0.toFixed(1)} ${(f.y0 + f.he).toFixed(1)}Z`;
  }

  function particulas(g) {
    const lista = [];
    g.fitas.forEach((f, k) => {
      const yc0 = f.y0 + f.he / 2, yc1 = f.y1 + f.hd / 2, xm = (f.x0 + f.x1) / 2;
      const amostras = [];
      let comp = 0, ant = null;
      for (let s = 0; s <= 40; s++) {
        const u = s / 40, v = 1 - u;
        const x = v * v * v * f.x0 + 3 * v * v * u * xm + 3 * v * u * u * xm + u * u * u * f.x1;
        const y = v * v * v * yc0 + 3 * v * v * u * yc0 + 3 * v * u * u * yc1 + u * u * u * yc1;
        if (ant) comp += Math.hypot(x - ant[0], y - ant[1]);
        amostras.push([x, y, comp]);
        ant = [x, y];
      }
      const n = Math.max(2, Math.round(f.valor / 190));
      const esp = Math.min(f.he, f.hd);
      for (let q = 0; q < n; q++) lista.push({ k, u: (q + Math.random() * 0.6) / n, v: 0.55 + Math.random() * 0.5, comp, amostras, raio: Math.max(0.8, Math.min(2.1, esp * 0.27)) });
    });
    return lista;
  }

  function pos(p) {
    const a = p.amostras, alvo = p.u * p.comp;
    let lo = 0, hi = a.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (a[mid][2] <= alvo) lo = mid; else hi = mid; }
    const seg = a[hi][2] - a[lo][2] || 1, r = (alvo - a[lo][2]) / seg;
    return [a[lo][0] + (a[hi][0] - a[lo][0]) * r, a[lo][1] + (a[hi][1] - a[lo][1]) * r];
  }

  // ---------------------------------------------------------------- drawing (SVG for the shapes, canvas for the flow, HTML for the words)
  function desenhar() {
    const w = Math.round(plot.clientWidth), h = Math.round(plot.clientHeight);
    if (!w || !h) return;
    est.w = w; est.h = h;
    const g = geometria(w, h);
    est.g = g;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    const fitas = g.fitas.map((f, k) => `<path class="dd-fita dd-${f.tipo}" data-k="${k}" data-c="${f.i}" data-tp="${f.tipo}" d="${caminho(f)}"/>`).join('');
    const segs = g.segmentos.map((s) => `<rect class="dd-seg dd-s-${s.tipo}" data-c="${s.i}" data-tp="${s.tipo}" x="${s.x.toFixed(1)}" y="${s.y.toFixed(1)}" width="${s.w.toFixed(1)}" height="${s.h.toFixed(2)}" rx="1"/>`).join('');
    const dir = ['ok', 'off', 'dano'].map((k) => `<rect class="dd-seg dd-s-${k} dd-dir" data-tp="${k}" x="${g.xD.toFixed(1)}" y="${g.dir[k].y.toFixed(1)}" width="${g.nw.toFixed(1)}" height="${Math.max(g.dir[k].h, 2).toFixed(2)}" rx="1"/>`).join('');
    svg.innerHTML = `<defs><clipPath id="dd-corte"><rect data-corte x="0" y="0" width="0" height="${h}"/></clipPath></defs>
      <line class="dd-porta" x1="${g.xm.toFixed(1)}" x2="${g.xm.toFixed(1)}" y1="${(g.topo - 0.2 * g.rem).toFixed(1)}" y2="${g.base.toFixed(1)}"/>
      <g class="dd-fitas" clip-path="url(#dd-corte)">${fitas}</g>
      <g class="dd-nos">${segs}${dir}</g>`;
    est.corte = svg.querySelector('[data-corte]');
    // flow canvas, sharp on high-density screens
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    est.particulas = particulas(g);
    // the gate label sits on the dashed line
    const jur = $('[data-juri]');
    jur.style.left = g.xm.toFixed(1) + 'px';
    jur.style.top = '0px';
    $('[data-topo-esq]').style.left = '0px';
    $('[data-topo-esq]').style.width = g.labE + 'px';
    aplicarEstado();
    posicionarRotulos();
    escreverLinha();
    aplicarCorte();
  }

  function aplicarCorte() {
    if (!est.corte) return;
    // the sweep starts where the ribbons start, so no time is lost crossing the empty labels
    const x0 = est.g ? est.g.xE + est.g.nw : 0;
    est.corte.setAttribute('width', (x0 + (est.w - x0) * anim.varre).toFixed(1));
    est.limite = x0 + (est.w - x0) * anim.varre;
    svg.querySelector('.dd-nos').style.opacity = anim.nos;
    plot.style.setProperty('--dn', Math.min(1, Math.max(0, (anim.varre - 0.78) / 0.22)).toFixed(3));
    plot.style.setProperty('--nos', anim.nos);
    plot.style.setProperty('--esq', anim.esq);
    plot.style.setProperty('--dir', anim.dir);
    escreverNumeros();
  }

  // ---------------------------------------------------------------- labels
  const num = (n) => S.num(Math.round(n));
  function montarRotulos() {
    const esq = $('[data-rot-esq]');
    esq.innerHTML = CLASSES.map((c, i) => `<button type="button" class="dd-cl" data-c="${i}" aria-pressed="false" title="${esc(t('dados-sel'))}"><span class="dd-cl-nome"></span><b class="num dd-cl-n"></b><span class="dd-cl-p"><i class="off"></i><i class="dano"></i></span></button>`).join('');
    esq.querySelectorAll('.dd-cl').forEach((b) => {
      const i = +b.dataset.c;
      b.addEventListener('mouseenter', () => { est.sel = i; est.motivo = null; aplicarEstado(); });
      b.addEventListener('mouseleave', () => { est.sel = est.fixa ?? null; aplicarEstado(); });
      b.addEventListener('focus', () => { est.sel = i; est.motivo = null; aplicarEstado(); });
      b.addEventListener('blur', () => { est.sel = est.fixa ?? null; aplicarEstado(); });
      b.addEventListener('click', () => { est.fixa = est.fixa === i ? null : i; est.sel = est.fixa; est.motivo = null; aplicarEstado(); });
    });
    const dir = $('[data-rot-dir]');
    dir.innerHTML = ['ok', 'off', 'dano'].map((k) => `<div class="dd-rd dd-rd-${k}" data-tp="${k}" tabindex="0"><b class="num dd-rd-n"></b><span class="dd-rd-p"></span><span class="dd-rd-nome"></span></div>`).join('');
    dir.querySelectorAll('.dd-rd').forEach((d) => {
      const k = d.dataset.tp;
      const on =() => { est.motivo = k; est.sel = null; aplicarEstado(); };
      const off = () => { est.motivo = null; est.sel = est.fixa ?? null; aplicarEstado(); };
      d.addEventListener('mouseenter', on); d.addEventListener('mouseleave', off); d.addEventListener('focus', on); d.addEventListener('blur', off);
    });
    const chaves = $('[data-chaves]');
    chaves.innerHTML = ['ok', 'off', 'dano'].map((k) => `<li class="dd-ch dd-ch-${k}" data-tp="${k}"><i></i><b class="num"></b><span></span></li>`).join('');
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function escreverNumeros() {
    const e = anim.esq, d = anim.dir;
    secao.querySelectorAll('.dd-cl').forEach((b, i) => { b.querySelector('.dd-cl-n').textContent = num(CLASSES[i].a * e); });
    const alvo = { ok: TOTAL.valid, off: TOTAL.off, dano: TOTAL.harm };
    const pcs = { off: TOTAL.offp, dano: TOTAL.harmp };
    secao.querySelectorAll('.dd-rd').forEach((el) => {
      const k = el.dataset.tp;
      el.querySelector('.dd-rd-n').textContent = num(alvo[k] * d);
    });
    secao.querySelectorAll('.dd-ch').forEach((el) => { el.querySelector('b').textContent = num(alvo[el.dataset.tp] * d); });
    void pcs;
  }
  function escreverTextos() {
    secao.querySelectorAll('.dd-cl').forEach((b, i) => {
      const c = CLASSES[i];
      b.querySelector('.dd-cl-nome').textContent = cl(c.id);
      b.querySelector('.dd-cl-p .off').textContent = c.pula ? '' : S.pct(c.offp);
      b.querySelector('.dd-cl-p .dano').textContent = S.pct(c.harmp);
    });
    const nomes = { ok: t('dados-ok'), off: t('dados-off'), dano: t('dados-dano') };
    const pcs = { off: TOTAL.offp, dano: TOTAL.harmp };
    secao.querySelectorAll('.dd-rd').forEach((el) => {
      const k = el.dataset.tp;
      el.querySelector('.dd-rd-nome').textContent = nomes[k];
      el.querySelector('.dd-rd-p').textContent = pcs[k] ? `(${S.pct(pcs[k])})` : '';
    });
    secao.querySelectorAll('.dd-ch').forEach((el) => {
      const k = el.dataset.tp;
      el.querySelector('span').textContent = nomes[k] + (pcs[k] ? ` (${S.pct(pcs[k])})` : '');
    });
    const corpo = $('[data-dyn="corpo"]');
    corpo.textContent = t('dados-corpo', { a1: S.num(FAIXAS[0]), a2: S.num(FAIXAS[1]), b1: S.num(RUIDOS[0]), b2: S.num(RUIDOS[1]) });
  }
  function posicionarRotulos() {
    const g = est.g;
    if (!g) return;
    const esq = $('[data-rot-esq]');
    esq.style.width = g.labE + 'px';
    const botoes = [...secao.querySelectorAll('.dd-cl')];
    const ysE = espalhar(g.nos.map((n) => n.y + n.h / 2), botoes.map((b) => b.offsetHeight || 2.6 * g.rem), 0.1 * g.rem, g.topo, g.base);
    botoes.forEach((b, i) => { b.style.top = ysE[i].toFixed(1) + 'px'; });
    const dir = $('[data-rot-dir]');
    dir.style.display = g.estreito ? 'none' : '';
    $('[data-chaves]').style.display = g.estreito ? '' : 'none';
    dir.style.width = g.labD + 'px';
    dir.style.left = (g.xD + g.nw + 0.45 * g.rem).toFixed(1) + 'px';
    // centers of the three right nodes, pushed apart when two labels would touch
    const alturas = ['ok', 'off', 'dano'].map((k) => g.dir[k].y + g.dir[k].h / 2);
    const el = [...dir.querySelectorAll('.dd-rd')];
    const hs = el.map((e) => e.offsetHeight || 3.2 * g.rem);
    const ys = espalhar(alturas, hs, 0.25 * g.rem, g.topo, g.base);
    el.forEach((e, k) => { e.style.top = ys[k].toFixed(1) + 'px'; });
  }
  // labels keep the height of their node, and are pushed apart (down, then back up from the bottom) when two would touch
  function espalhar(ys, hs, folga, lo, hi) {
    const r = ys.slice(), n = r.length;
    for (let k = 0; k < n; k++) { if (r[k] - hs[k] / 2 < lo) r[k] = lo + hs[k] / 2; }
    for (let k = 1; k < n; k++) { const min = r[k - 1] + hs[k - 1] / 2 + hs[k] / 2 + folga; if (r[k] < min) r[k] = min; }
    const sobra = r[n - 1] + hs[n - 1] / 2 - hi;
    if (sobra > 0) {
      r[n - 1] -= sobra;
      for (let k = n - 2; k >= 0; k--) { const max = r[k + 1] - hs[k + 1] / 2 - hs[k] / 2 - folga; if (r[k] > max) r[k] = max; }
    }
    return r;
  }

  // ---------------------------------------------------------------- the row of the table
  function escreverLinha() {
    const nome = $('[data-linha-nome]');
    const cels = $('[data-celulas]');
    const i = est.sel, k = est.motivo;
    const c = i != null ? CLASSES[i] : null;
    const row = c || TOTAL;
    nome.textContent = c ? cl(c.id) : t('dados-todas');
    const itens = [
      ['a', t('dados-montados'), num(row.a), ''],
      ['off', t('dados-off'), num(row.off) + (c && c.pula ? '*' : ''), S.pct(row.offp)],
      ['dano', t('dados-dano'), num(row.harm), S.pct(row.harmp)],
      ['ok', t('dados-ok'), num(row.valid), ''],
    ];
    cels.innerHTML = itens.map(([tp, rot, n, p]) => `<div class="dd-cel dd-cel-${tp}${k === tp ? ' foco' : ''}"><dt>${esc(rot)}</dt><dd><b class="num">${esc(n)}</b>${p ? `<span class="dd-pct">${esc(p)}</span>` : ''}</dd></div>`).join('');
    // the line beside the class name is the hint, or the footnote of the class whose domain check is skipped
    $('[data-dica]').textContent = c && c.pula ? t('dados-rodape-pula') : (i == null && k == null ? t('dados-dica') : '');
  }

  function aplicarEstado() {
    const i = est.sel, k = est.motivo;
    plot.classList.toggle('dd-isola', i != null || k != null);
    svg.querySelectorAll('.dd-fita').forEach((f) => {
      const on = (i != null && +f.dataset.c === i) || (k != null && f.dataset.tp === k);
      f.classList.toggle('on', on);
    });
    svg.querySelectorAll('.dd-nos .dd-seg').forEach((s) => {
      const on = (i != null && s.dataset.c !== undefined && +s.dataset.c === i) || (k != null && s.dataset.tp === k);
      s.classList.toggle('on', on);
    });
    secao.querySelectorAll('.dd-cl').forEach((b, n) => { b.classList.toggle('on', n === i); b.setAttribute('aria-pressed', String(est.fixa === n)); });
    secao.querySelectorAll('.dd-rd').forEach((d) => d.classList.toggle('on', d.dataset.tp === k));
    escreverLinha();
  }

  // ---------------------------------------------------------------- flow of pairs along the ribbons
  const COR_FLUXO = 'rgba(255,255,255,0.92)';
  function quadro(agora) {
    est.raf = 0;
    if (!est.visivel || !est.g) return;
    const dt = Math.min(0.05, (agora - (est.ultimo || agora)) / 1000);
    est.ultimo = agora;
    ctx.clearRect(0, 0, est.w, est.h);
    const limite = est.limite != null ? est.limite : est.w;
    const i = est.sel, k = est.motivo;
    for (const p of est.particulas) {
      p.u += (dt * p.v * 46) / p.comp;
      if (p.u > 1) p.u -= 1;
      const f = est.g.fitas[p.k];
      const [x, y] = pos(p);
      if (x > limite) continue;
      const dim = (i != null || k != null) && !((i != null && f.i === i) || (k != null && f.tipo === k));
      ctx.globalAlpha = dim ? 0.12 : 1;
      ctx.fillStyle = COR_FLUXO;
      ctx.beginPath(); ctx.arc(x, y, p.raio, 0, 6.2832); ctx.fill();
    }
    ctx.globalAlpha = 1;
    est.raf = requestAnimationFrame(quadro);
  }
  function ligarFluxo() {
    if (S.reduzido || est.raf || !est.visivel) return;
    est.ultimo = 0;
    est.raf = requestAnimationFrame(quadro);
  }

  // ---------------------------------------------------------------- timeline
  function estadoFinal() {
    if (est.tl) { est.tl.kill(); est.tl = null; }
    Object.assign(anim, { varre: 1, nos: 1, esq: 1, dir: 1 });
    escreverTextos();
    desenhar();
    if (S.reduzido) { ctx.clearRect(0, 0, est.w, est.h); }
  }
  function tocar() {
    if (S.reduzido) { estadoFinal(); return; }
    if (est.tl) est.tl.kill();
    Object.assign(anim, { varre: 0, nos: 0, esq: 0, dir: 0 });
    escreverTextos();
    desenhar();
    est.fixa = null; est.sel = null; est.motivo = null; aplicarEstado();
    const tl = gsap.timeline();
    est.tl = tl;
    tl.to(anim, { nos: 1, duration: 0.6, ease: 'power2.out', onUpdate: aplicarCorte }, 0);
    tl.to(anim, { esq: 1, duration: 1.1, ease: 'power2.out', onUpdate: aplicarCorte }, 0.15);
    tl.to(anim, { varre: 1, duration: 2.2, ease: 'power1.inOut', onUpdate: aplicarCorte }, 0.6);
    tl.to(anim, { dir: 1, duration: 1.1, ease: 'power2.out', onUpdate: aplicarCorte }, 1.9);
    ligarFluxo();
  }

  montarRotulos();
  $('[data-acao="repetir"]').addEventListener('click', () => { est.tocou = true; tocar(); });
  S.aoTrocarLingua(() => { escreverTextos(); desenhar(); });
  new ResizeObserver(() => { desenhar(); }).observe(plot);

  estadoFinal();
  const vis = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      est.visivel = e.isIntersecting;
      if (e.isIntersecting) {
        ligarFluxo();
        if (!est.tocou && !S.reduzido) { est.tocou = true; tocar(); }
      }
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -22% 0px' });
  vis.observe(fig);
}
