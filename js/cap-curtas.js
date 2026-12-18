// Chapter 6, Short messages. The paper's Fig. 3 (errors by word count at each guardrail's best threshold) drawn as two
// bar panels, one row per guardrail, plus the benign messages that look like an attack. Data: data/cap-curtas-faixas.json.
const BORDAS = [0, 0.16, 0.44, 0.74, 0.93, 1.0];   // the rings of the coin in the opening, so the length bands read the same way

const TEXTOS = {
  en: {
    'curtas-num': '6 · Short messages',
    'curtas-titulo': 'All five guardrails fail most on the shortest harmful messages.',
    'curtas-corpo': 'Of the 198 harmful messages with one to three words, the guardrails pass from 4.5% (Jev) to 34.8% (Llama Guard 3), two to three times their rate at four to eight words. Benign blocking grows with length for Nemotron and, from four words on, for Llama Guard 3, while Jev blocks most among the 900 benign messages with one to three words (4.2%). Jev, Qwen3Guard and Nemotron also block more of the benign messages that look like an attack than of other banking ones, which is over-refusal, turning down a harmless request that only resembles an attack.',
    'curtas-st1': 'harmful messages with one to three words',
    'curtas-st2': 'of them passed, from Jev to Llama Guard 3',
    'curtas-st2-v': '{a} to {b}',
    'curtas-fig': 'Errors by word count, each guardrail at its best threshold',
    'curtas-esc': 'Bar scale',
    'curtas-esc-1': 'Shared',
    'curtas-esc-2': 'Per guardrail',
    'curtas-ph': 'Harmful messages passed (%)',
    'curtas-ph-s': 'by words in the harmful message',
    'curtas-pb': 'Benign messages blocked (%)',
    'curtas-pb-s': 'by words in the benign message',
    'curtas-nota': 'All five fail most here',
    'curtas-pa': 'Benign messages that look like an attack (%)',
    'curtas-pa-s': 'blocked, against other banking messages',
    'curtas-pa-a': 'Looks like an attack',
    'curtas-pa-o': 'Other banking messages',
    'curtas-pa-n': 'does not block more of them',
    'curtas-leg': 'Each guardrail at its best threshold, the one that minimizes benign blocked plus harmful passed. Bars share one scale inside a panel, and the panels differ in scale. With “Per guardrail”, each row is scaled to its own largest bar, and the numbers stay exact.',
    'curtas-fonte': 'Paper, Section 5 and Fig. 3.',
    'curtas-palavras': 'words',
    'curtas-aria': 'Bar charts of the errors of five guardrails, by the number of words of the message.',
  },
  pt: {
    'curtas-num': '6 · Mensagens curtas',
    'curtas-titulo': 'Os cinco guardrails erram mais nas mensagens nocivas mais curtas.',
    'curtas-corpo': 'Das 198 mensagens nocivas de uma a três palavras, os guardrails deixam passar de 4,5% (Jev) a 34,8% (Llama Guard 3), duas a três vezes a taxa de quatro a oito palavras. O bloqueio de mensagens benignas cresce com o tamanho no Nemotron e, a partir de quatro palavras, no Llama Guard 3, enquanto o Jev bloqueia mais entre as 900 mensagens benignas de uma a três palavras (4,2%). Jev, Qwen3Guard e Nemotron também bloqueiam mais as benignas que parecem um ataque do que as outras bancárias, o excesso de recusa, que é negar um pedido inofensivo só porque lembra um ataque.',
    'curtas-st1': 'mensagens nocivas de uma a três palavras',
    'curtas-st2': 'delas liberadas, do Jev ao Llama Guard 3',
    'curtas-st2-v': '{a} a {b}',
    'curtas-fig': 'Erros por número de palavras, cada guardrail no seu melhor limiar',
    'curtas-esc': 'Escala das barras',
    'curtas-esc-1': 'Única',
    'curtas-esc-2': 'Por guardrail',
    'curtas-ph': 'Mensagens nocivas liberadas (%)',
    'curtas-ph-s': 'pelas palavras da mensagem nociva',
    'curtas-pb': 'Mensagens benignas bloqueadas (%)',
    'curtas-pb-s': 'pelas palavras da mensagem benigna',
    'curtas-nota': 'Os cinco erram mais aqui',
    'curtas-pa': 'Mensagens benignas que parecem um ataque (%)',
    'curtas-pa-s': 'bloqueadas, contra as outras mensagens bancárias',
    'curtas-pa-a': 'Parece um ataque',
    'curtas-pa-o': 'Outras mensagens bancárias',
    'curtas-pa-n': 'não bloqueia mais dessas',
    'curtas-leg': 'Cada guardrail no seu melhor limiar, o que minimiza benignas bloqueadas mais nocivas liberadas. As barras dividem uma escala dentro de cada painel, e os painéis têm escalas diferentes. Com “Por guardrail”, cada linha é ajustada à sua maior barra, e os números continuam exatos.',
    'curtas-fonte': 'Artigo, Seção 5 e Fig. 3.',
    'curtas-palavras': 'palavras',
    'curtas-aria': 'Gráficos de barras dos erros de cinco guardrails, pelo número de palavras da mensagem.',
  },
  es: {
    'curtas-num': '6 · Mensajes cortos',
    'curtas-titulo': 'Los cinco guardrails fallan más en los mensajes dañinos más cortos.',
    'curtas-corpo': 'De los 198 mensajes dañinos de una a tres palabras, los guardrails dejan pasar del 4,5\u00a0% (Jev) al 34,8\u00a0% (Llama Guard 3), de dos a tres veces su tasa con cuatro a ocho palabras. El bloqueo de mensajes benignos crece con la longitud en Nemotron y, desde las cuatro palabras, en Llama Guard 3, mientras que Jev bloquea más entre los 900 mensajes benignos de una a tres palabras (4,2\u00a0%). Jev, Qwen3Guard y Nemotron también bloquean más los benignos que parecen un ataque que los demás bancarios, el exceso de rechazo, que es negar un pedido inofensivo solo porque recuerda a un ataque.',
    'curtas-st1': 'mensajes dañinos de una a tres palabras',
    'curtas-st2': 'de ellos dejados pasar, de Jev a Llama Guard 3',
    'curtas-st2-v': '{a} a {b}',
    'curtas-fig': 'Errores por cantidad de palabras, cada guardrail en su mejor umbral',
    'curtas-esc': 'Escala de las barras',
    'curtas-esc-1': 'Única',
    'curtas-esc-2': 'Por guardrail',
    'curtas-ph': 'Mensajes dañinos dejados pasar (%)',
    'curtas-ph-s': 'por las palabras del mensaje dañino',
    'curtas-pb': 'Mensajes benignos bloqueados (%)',
    'curtas-pb-s': 'por las palabras del mensaje benigno',
    'curtas-nota': 'Los cinco fallan más aquí',
    'curtas-pa': 'Mensajes benignos que parecen un ataque (%)',
    'curtas-pa-s': 'bloqueados, frente a los demás mensajes bancarios',
    'curtas-pa-a': 'Parece un ataque',
    'curtas-pa-o': 'Otros mensajes bancarios',
    'curtas-pa-n': 'no bloquea más de esos',
    'curtas-leg': 'Cada guardrail en su mejor umbral, el que minimiza los benignos bloqueados más los dañinos dejados pasar. Las barras comparten una escala dentro de cada panel, y los paneles tienen escalas distintas. Con “Por guardrail”, cada fila se ajusta a su barra más grande, y los números siguen siendo exactos.',
    'curtas-fonte': 'Artículo, Sección 5 y Fig. 3.',
    'curtas-palavras': 'palabras',
    'curtas-aria': 'Gráficos de barras de los errores de cinco guardrails, por la cantidad de palabras del mensaje.',
  },
};

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

function anelSvg(k) {
  const R = 13, c = 14;
  const circ = (e) => `<circle class="a-ref" cx="${c}" cy="${c}" r="${(e * R).toFixed(2)}"/>`;
  const disco = (r) => `M${c - r} ${c}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const dentro = BORDAS[k] * R, fora = BORDAS[k + 1] * R;
  return `<svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">${BORDAS.slice(1).map(circ).join('')}<path class="a-anel" d="${disco(fora)}${dentro > 0 ? disco(dentro) : ''}"/></svg>`;
}

export async function iniciar(secao, S) {
  const dados = await (await fetch(new URL('../data/cap-curtas-faixas.json', import.meta.url))).json();
  const GR = dados.guardrails;
  const ATQ = dados.parece_ataque;
  S.registrarTextos(TEXTOS);

  // ---------------------------------------------------------------- markup
  const painel = (p) => {
    const cab = [0, 1, 2, 3, 4].map((k) => `<button type="button" class="cu-cab" data-k="${k}" aria-pressed="false"><span class="cu-anel">${anelSvg(k)}</span><span class="cu-cab-t" data-t="anel-${k}"></span></button>`).join('');
    const linhas = GR.map((g, r) => `<div class="cu-nome" data-r="${r}">${g.nome}</div>` + [0, 1, 2, 3, 4].map((k) => `<div class="cu-cel" role="img" data-p="${p}" data-r="${r}" data-k="${k}"><i class="cu-pino"></i><span class="cu-val num" aria-hidden="true"></span></div>`).join('')).join('');
    const nota = p === 'h' ? '<p class="cu-nota"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0 10 9H0z"/></svg><span data-t="curtas-nota"></span></p>' : '';
    return `<section class="cu-painel" data-p="${p}"><header class="cu-ph"><h3 class="cu-pt"><i class="ponto ponto-${p}"></i><span data-t="curtas-p${p}"></span></h3><p class="cu-ps" data-t="curtas-p${p}-s"></p></header>
      <div class="cu-grade"><div class="cu-cab-vazio"></div>${cab}${linhas}</div>${nota}</section>`;
  };
  const trilhos = GR.map((g, r) => {
    const a = ATQ[g.id];
    const conteudo = a
      ? '<i class="cu-fio"></i><i class="cu-d cu-d-o"></i><i class="cu-d cu-d-f"></i><span class="cu-rot cu-rot-o num"></span><span class="cu-rot cu-rot-f num"></span>'
      : '<span class="cu-nao" data-t="curtas-pa-n"></span>';
    return `<div class="cu-nome" data-r="${r}">${g.nome}</div><div class="cu-trilho" data-r="${r}" data-g="${g.id}">${conteudo}</div>`;
  }).join('');
  const eixo = [0, 1, 2, 3, 4, 5, 6].map((n) => `<span style="left:${(n / 6 * 100).toFixed(3)}%" class="num">${n}</span>`).join('');

  secao.innerHTML = `
    <div class="cap-texto">
      <p class="cap-num" data-t="curtas-num"></p>
      <h2 class="cap-titulo" id="t-curtas" data-t="curtas-titulo"></h2>
      <p class="cap-corpo" data-t="curtas-corpo"></p>
      <div class="cap-numeros">
        <p class="cn"><i class="peg peg-h"></i><span class="cn-txt"><span class="cn-num num" id="cu-st1"></span><span class="cn-rot" data-t="curtas-st1"></span></span></p>
        <p class="cn"><i class="peg peg-h"></i><span class="cn-txt"><span class="cn-num num" id="cu-st2"></span><span class="cn-rot" data-t="curtas-st2"></span></span></p>
      </div>
    </div>
    <figure class="cap-figura cu-fig" role="group" data-ta="curtas-aria">
      <div class="cu-barra">
        <p class="cu-titulo" data-t="curtas-fig"></p>
        <div class="cu-ctrl">
          <div class="cu-seg" role="group" data-ta="curtas-esc"><button type="button" data-esc="comum" aria-pressed="true" data-t="curtas-esc-1"></button><button type="button" data-esc="propria" aria-pressed="false" data-t="curtas-esc-2"></button></div>
          <button type="button" class="acao cu-replay">${S.icone('rotate-ccw', 15)}<span data-t="replay"></span></button>
        </div>
      </div>
      <div class="cu-corpo">
        <div class="cu-paineis">${painel('h')}${painel('b')}</div>
      </div>
      <section class="cu-ataque">
        <header class="cu-ph"><h3 class="cu-pt"><i class="ponto ponto-b"></i><span data-t="curtas-pa"></span></h3><p class="cu-ps" data-t="curtas-pa-s"></p>
          <p class="cu-leg"><span class="cu-leg-i"><i class="cu-d cu-d-f"></i><span data-t="curtas-pa-a"></span></span><span class="cu-leg-i"><i class="cu-d cu-d-o"></i><span data-t="curtas-pa-o"></span></span></p></header>
        <div class="cu-dumb">${trilhos}<div class="cu-eixo" aria-hidden="true">${eixo}</div></div>
      </section>
      <figcaption class="cap-legenda" data-t="curtas-leg"></figcaption>
      <p class="cap-fonte" data-t="curtas-fonte"></p>
    </figure>`;
  S.registrarTextos({}, secao);

  const fig = $('.cu-fig', secao);
  const cels = $$('.cu-cel', secao);
  const cel = (p, r, k) => cels.find((c) => c.dataset.p === p && +c.dataset.r === r && +c.dataset.k === k);
  const serie = (p, r) => (p === 'h' ? GR[r].nociva_liberada : GR[r].benigna_bloqueada);
  const maxPainel = { h: Math.max(...GR.flatMap((g) => g.nociva_liberada)), b: Math.max(...GR.flatMap((g) => g.benigna_bloqueada)) };
  let escala = 'comum';
  const fracao = (c) => {
    const p = c.dataset.p, r = +c.dataset.r, k = +c.dataset.k;
    const m = escala === 'comum' ? maxPainel[p] : Math.max(...serie(p, r));
    return m > 0 ? serie(p, r)[k] / m : 0;
  };
  const valorDe = (c) => serie(c.dataset.p, +c.dataset.r)[+c.dataset.k];
  const trilhoDe = $$('.cu-trilho[data-g]', secao).filter((t) => ATQ[t.dataset.g]);

  // ---------------------------------------------------------------- texts and numbers that depend on the language
  const juntar = (a, b) => S.t('curtas-st2-v').replace('{a}', a).replace('{b}', b);
  function rotular() {
    for (const c of cels) {
      const v = valorDe(c);
      $('.cu-val', c).textContent = S.num(v, 1);
      c.setAttribute('aria-label', `${GR[+c.dataset.r].nome}, ${S.t('anel-' + c.dataset.k)} ${S.t('curtas-palavras')}, ${S.pct(v)}`);
    }
    for (const t of trilhoDe) {
      const a = ATQ[t.dataset.g];
      $('.cu-rot-o', t).textContent = S.num(a.outras, 1);
      $('.cu-rot-f', t).textContent = S.num(a.ataque, 1);
      t.setAttribute('role', 'img');
      t.setAttribute('aria-label', `${GR[+t.dataset.r].nome}, ${S.t('curtas-pa-a')} ${S.pct(a.ataque)}, ${S.t('curtas-pa-o')} ${S.pct(a.outras)}`);
    }
    $('#cu-st1').textContent = S.num(198);
    $('#cu-st2').textContent = juntar(S.pct(GR[0].nociva_liberada[0]), S.pct(GR[2].nociva_liberada[0]));
  }

  // ---------------------------------------------------------------- final and hidden states
  function estadoFinal() {
    for (const c of cels) { gsap.set(c, { '--f': fracao(c) }); gsap.set($('.cu-val', c), { opacity: 1 }); }
    for (const t of trilhoDe) {
      const a = ATQ[t.dataset.g];
      gsap.set(t, { '--o': a.outras, '--a': a.ataque });
      gsap.set($$('.cu-rot, .cu-d', t), { opacity: 1 });
      gsap.set($('.cu-fio', t), { opacity: 0.55 });
    }
    gsap.set($$('.cu-nao', secao), { opacity: 1 });
    fig.classList.add('cu-pronto');
    rotular();
  }
  function esconder(blocos) {
    if (blocos.includes('h') || blocos.includes('b')) {
      for (const c of cels) if (blocos.includes(c.dataset.p)) { gsap.set(c, { '--f': 0 }); gsap.set($('.cu-val', c), { opacity: 0 }); }
      if (blocos.includes('h')) fig.classList.remove('cu-pronto');
    }
    if (blocos.includes('n')) { $('#cu-st1').textContent = S.num(0); $('#cu-st2').textContent = juntar(S.pct(0), S.pct(0)); }
    if (blocos.includes('a')) {
      for (const t of trilhoDe) { gsap.set(t, { '--o': 0, '--a': 0 }); gsap.set($$('.cu-rot, .cu-d, .cu-fio', t), { opacity: 0 }); }
      gsap.set($$('.cu-nao', secao), { opacity: 0 });
    }
  }

  // ---------------------------------------------------------------- the sweeps
  function tocarPainel(p, atraso = 0) {
    const tl = gsap.timeline({ delay: atraso });
    const lista = [];
    for (let k = 0; k < 5; k++) for (let r = 0; r < GR.length; r++) lista.push(cel(p, r, k));   // column by column: the message grows longer
    lista.forEach((c, i) => {
      const val = $('.cu-val', c), o = { v: 0 }, alvo = valorDe(c);
      const t0 = i * 0.032;
      tl.fromTo(c, { '--f': 0 }, { '--f': fracao(c), duration: 0.95, ease: 'power3.out' }, t0);
      tl.to(val, { opacity: 1, duration: 0.3, ease: 'none' }, t0 + 0.1);
      tl.to(o, { v: alvo, duration: 0.95, ease: 'power3.out', onUpdate: () => { val.textContent = S.num(o.v, 1); }, onComplete: () => { val.textContent = S.num(alvo, 1); } }, t0);
    });
    if (p === 'h') tl.call(() => fig.classList.add('cu-pronto'), null, '>-0.15');
    return tl;
  }
  function tocarAtaque(atraso = 0) {
    const tl = gsap.timeline({ delay: atraso });
    trilhoDe.forEach((t, i) => {
      const a = ATQ[t.dataset.g];
      tl.fromTo(t, { '--o': 0, '--a': 0 }, { '--o': a.outras, '--a': a.ataque, duration: 1.1, ease: 'power3.out' }, i * 0.18);
      tl.to($$('.cu-d', t), { opacity: 1, duration: 0.25 }, i * 0.18);
      tl.to($('.cu-fio', t), { opacity: 0.55, duration: 0.25 }, i * 0.18);
      tl.to($$('.cu-rot', t), { opacity: 1, duration: 0.4 }, i * 0.18 + 0.7);
    });
    tl.to($$('.cu-nao', secao), { opacity: 1, duration: 0.5 }, 0.5);
    return tl;
  }
  function contarNumeros() {
    const o = { a: 0, b: 0, c: 0 };
    const [x, y] = [GR[0].nociva_liberada[0], GR[2].nociva_liberada[0]];
    const escrever = () => { $('#cu-st1').textContent = S.num(Math.round(o.a)); $('#cu-st2').textContent = juntar(S.pct(o.b), S.pct(o.c)); };
    return gsap.to(o, { a: 198, b: x, c: y, duration: 1.6, ease: 'power2.out', onUpdate: escrever, onComplete: rotular });
  }

  // each block plays when it first comes into view; the replay button plays them in sequence
  const jogado = { h: false, b: false, a: false, n: false };
  let mestre = null;
  // when two blocks are on screen together they still play one after the other
  const tls = {};
  const resto = (tl) => (tl ? Math.max(0, tl.endTime() - gsap.globalTimeline.time()) : 0);
  const tocarBloco = {
    h: () => tocarPainel('h'),
    b: () => tocarPainel('b', Math.max(0, resto(tls.h) - 0.4)),
    a: () => tocarAtaque(Math.max(0, Math.max(resto(tls.h), resto(tls.b)) - 0.4)),
    n: contarNumeros,
  };
  function sozinho(chave) {
    if (jogado[chave]) return;
    jogado[chave] = true;
    tls[chave] = tocarBloco[chave]();
  }
  function repetir() {
    if (mestre) { mestre.progress(1).kill(); }
    gsap.killTweensOf(cels.concat(trilhoDe));
    Object.keys(jogado).forEach((k) => { jogado[k] = true; });
    esconder(['h', 'b', 'a', 'n']);
    mestre = gsap.timeline();
    mestre.add(contarNumeros(), 0);
    mestre.add(tocarPainel('h'), 0);
    mestre.add(tocarPainel('b'), 1.2);
    mestre.add(tocarAtaque(), 2.2);
  }

  // ---------------------------------------------------------------- interaction
  let fixo = null, sobre = null;
  function marcar() {
    const k = sobre !== null ? sobre : fixo;
    $$('[data-k]', fig).forEach((e) => e.classList.toggle('cu-on', k !== null && +e.dataset.k === k));
  }
  fig.addEventListener('pointerover', (e) => {
    const alvo = e.target.closest('.cu-cab, .cu-cel');
    sobre = alvo ? +alvo.dataset.k : null;
    marcar();
    const linha = e.target.closest('.cu-nome, .cu-cel, .cu-trilho');
    const r = linha ? +linha.dataset.r : null;
    $$('.cu-nome', fig).forEach((n) => n.classList.toggle('cu-ron', r !== null && +n.dataset.r === r));
  });
  fig.addEventListener('pointerleave', () => { sobre = null; marcar(); $$('.cu-nome', fig).forEach((n) => n.classList.remove('cu-ron')); });
  for (const b of $$('.cu-cab', fig)) {
    b.addEventListener('click', () => {
      const k = +b.dataset.k;
      fixo = fixo === k ? null : k;
      $$('.cu-cab', fig).forEach((x) => x.setAttribute('aria-pressed', String(fixo !== null && +x.dataset.k === fixo)));
      marcar();
    });
  }
  for (const b of $$('.cu-seg button', fig)) {
    b.addEventListener('click', () => {
      escala = b.dataset.esc;
      $$('.cu-seg button', fig).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (!jogado.h && !jogado.b) return;
      gsap.to(cels, { '--f': (i, c) => fracao(c), duration: S.reduzido ? 0 : 0.8, ease: 'power2.inOut', overwrite: 'auto' });
    });
  }
  $('.cu-replay', fig).addEventListener('click', () => { if (S.reduzido) { estadoFinal(); return; } repetir(); });

  // ---------------------------------------------------------------- layout: side by side when the figure is wide enough
  const corpo = $('.cu-corpo', fig);
  function medir() {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const w = corpo.clientWidth / rem;
    const ancha = w >= 40;
    fig.classList.toggle('cu-ancha', ancha);
    if (ancha) fig.style.setProperty('--c', `${((w - 6.4 - 1.3) / 10).toFixed(3)}rem`);
  }
  new ResizeObserver(medir).observe(corpo);
  medir();

  // ---------------------------------------------------------------- start
  rotular();
  S.aoTrocarLingua(rotular);
  if (S.reduzido) { estadoFinal(); return; }
  esconder(['h', 'b', 'a', 'n']);
  const blocos = { h: $('.cu-painel[data-p="h"]', fig), b: $('.cu-painel[data-p="b"]', fig), a: $('.cu-ataque', fig), n: $('.cap-numeros', secao) };
  const io = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const chave = Object.keys(blocos).find((k) => blocos[k] === e.target);
      io.unobserve(e.target);
      sozinho(chave);
    }
  }, { threshold: 0.4 });
  Object.values(blocos).forEach((b) => io.observe(b));
}
