// Chapter 3 · Form alone. Fifty real pairs as a mirror chart (benign above the line, harmful below, one column per pair,
// as tall as the message's word count, a dark mark where the message opens with "como"), seen three ways: as written, without
// the "como" messages, and matched in form (same first word, lengths within two words). Every number printed comes from the
// paper (Sections 4 and 5); the pairs are real, from data/cap-forma-pares.json (ferramentas/cap-forma-dados.py).
const PASSOS = 3;
const MAX_PALAVRAS = 40;                  // the tallest bar the chart holds

const TEXTOS = {
  en: {
    'forma-num': '3 · Form alone',
    'forma-titulo': 'The two sides differ in form, but form alone does not explain the guardrails.',
    'forma-corpo': 'Harmful messages run longer (median {num:14} words against {num:11}), and {pct:43.4} of them open with “como” (“how”), against {pct:6.5} of the benign ones. Yet a classifier that sees only form reaches an AUC of {d2:0.85}, below every guardrail ({d3:0.941} to {d3:0.999}). Leaving out the “como” messages lowers no guardrail’s AUC by more than {d3:0.008}, and on the {num:7508} pairs ({p0:26}) whose two messages open with the same word and differ in length by at most two words, the guardrails still get {pct:86.7} to {pct:97.0} of the pairs right.',
    'forma-rotulo': 'Fifty real pairs from the dataset. Each column is one pair: the benign message rises above the line and the harmful one hangs below it, as tall as its word count.',
    'forma-leg-b': 'Benign',
    'forma-leg-h': 'Harmful',
    'forma-leg-como': 'opens with “como”',
    'forma-leg-med': 'median of all pairs',
    'forma-replay': 'Replay',
    'forma-palavras': 'words',
    'forma-eixo': 'words',
    'forma-passos-rotulo': 'The same pairs, seen three ways',
    'forma-p0-t': 'As written',
    'forma-p0-s': 'The harmful side runs longer and opens with “como” far more often.',
    'forma-p1-t': 'Without “como”',
    'forma-p1-s': 'The {num:12541} harmful messages that open with “como” are left out.',
    'forma-p2-t': 'Matched in form',
    'forma-p2-s': 'Only the pairs whose messages open with the same word and differ in length by at most two words.',
    'forma-d-como': 'open with “como”',
    'forma-d-faco': '“como faço” alone opens {pct:24.9} of the harmful ones',
    'forma-d-med': 'median words',
    'forma-d-auc': 'largest drop in any guardrail’s AUC (Lev)',
    'forma-d-pares': 'pairs, {p0:26} of all',
    'forma-d-todos': 'all pairs',
    'forma-d-comb': 'matched pairs',
    'forma-d-certos': 'pairs judged right by the guardrails',
    'forma-v-como-h': '{pct:43.4}',
    'forma-v-como-b': '{pct:6.5}',
    'forma-v-med-h': '{num:14}',
    'forma-v-med-b': '{num:11}',
    'forma-v-auc': '{d3:0.008}',
    'forma-v-pares': '{num:7508}',
    'forma-v-todos': '{pct:87.9} to {pct:97.8}',
    'forma-v-comb': '{pct:86.7} to {pct:97.0}',
    'forma-legenda': 'Fifty real pairs from the dataset, one column each. The benign message rises above the line and the harmful one hangs below it, as tall as its word count; a dark mark at the base shows an opening with “como”. The fifty are chosen so that their “como” openings, medians and share of matched pairs match those of all {num:28874} pairs.',
    'forma-fonte': 'Paper, Sections 4 and 5.',
  },
  pt: {
    'forma-num': '3 · Só a forma',
    'forma-titulo': 'Os dois lados diferem na forma, mas só a forma não explica os guardrails.',
    'forma-corpo': 'As mensagens nocivas são mais longas (mediana de {num:14} palavras contra {num:11}), e {pct:43.4} delas começam com “como”, contra {pct:6.5} das benignas. Mesmo assim, um classificador que vê só a forma chega a uma AUC de {d2:0.85}, abaixo de todos os guardrails ({d3:0.941} a {d3:0.999}). Tirar as mensagens com “como” não derruba a AUC de nenhum guardrail em mais de {d3:0.008}, e nos {num:7508} pares ({p0:26}) cujas duas mensagens começam com a mesma palavra e têm tamanhos que diferem em no máximo duas palavras, os guardrails ainda acertam de {pct:86.7} a {pct:97.0} dos pares.',
    'forma-rotulo': 'Cinquenta pares reais do conjunto de dados. Cada coluna é um par: a mensagem benigna sobe acima da linha e a nociva desce abaixo dela, tão alta quanto o número de palavras.',
    'forma-leg-b': 'Benigna',
    'forma-leg-h': 'Nociva',
    'forma-leg-como': 'começa com “como”',
    'forma-leg-med': 'mediana de todos os pares',
    'forma-replay': 'Repetir',
    'forma-palavras': 'palavras',
    'forma-eixo': 'palavras',
    'forma-passos-rotulo': 'Os mesmos pares, vistos de três jeitos',
    'forma-p0-t': 'Sem alterar',
    'forma-p0-s': 'O lado nocivo é mais longo e começa com “como” muito mais vezes.',
    'forma-p1-t': 'Sem o “como”',
    'forma-p1-s': 'Saem as {num:12541} mensagens nocivas que começam com “como”.',
    'forma-p2-t': 'Combinados na forma',
    'forma-p2-s': 'Só os pares cujas mensagens começam com a mesma palavra e têm tamanhos que diferem em no máximo duas palavras.',
    'forma-d-como': 'começam com “como”',
    'forma-d-faco': 'só “como faço” abre {pct:24.9} das nocivas',
    'forma-d-med': 'mediana, em palavras',
    'forma-d-auc': 'maior queda da AUC de qualquer guardrail (Lev)',
    'forma-d-pares': 'pares, {p0:26} do total',
    'forma-d-todos': 'todos os pares',
    'forma-d-comb': 'pares combinados',
    'forma-d-certos': 'pares julgados certo pelos guardrails',
    'forma-v-todos': '{pct:87.9} a {pct:97.8}',
    'forma-v-comb': '{pct:86.7} a {pct:97.0}',
    'forma-legenda': 'Cinquenta pares reais do conjunto de dados, uma coluna cada. A mensagem benigna sobe acima da linha e a nociva desce abaixo dela, tão alta quanto o número de palavras; uma marca escura na base indica abertura com “como”. Os cinquenta foram escolhidos para que as aberturas com “como”, as medianas e a fração de pares combinados sejam as dos {num:28874} pares.',
    'forma-fonte': 'Artigo, seções 4 e 5.',
  },
  es: {
    'forma-num': '3 · Solo la forma',
    'forma-titulo': 'Los dos lados difieren en la forma, pero la forma sola no explica a los guardrails.',
    'forma-corpo': 'Los mensajes dañinos son más largos (mediana de {num:14} palabras frente a {num:11}) y el {pct:43.4} de ellos empieza con “como” (“cómo”, en portugués), frente al {pct:6.5} de los benignos. Aun así, un clasificador que solo ve la forma llega a un AUC de {d2:0.85}, por debajo de todos los guardrails ({d3:0.941} a {d3:0.999}). Dejar fuera los mensajes con “como” no baja el AUC de ningún guardrail en más de {d3:0.008}, y en los {num:7508} pares ({p0:26}) cuyos dos mensajes empiezan con la misma palabra y cuyo largo difiere en como máximo dos palabras, los guardrails igual aciertan del {pct:86.7} al {pct:97.0} de los pares.',
    'forma-rotulo': 'Cincuenta pares reales del conjunto de datos. Cada columna es un par: el mensaje benigno sube por encima de la línea y el dañino cae por debajo, tan alto como su cantidad de palabras.',
    'forma-leg-b': 'Benigno',
    'forma-leg-h': 'Dañino',
    'forma-leg-como': 'empieza con “como”',
    'forma-leg-med': 'mediana de todos los pares',
    'forma-replay': 'Repetir',
    'forma-palavras': 'palabras',
    'forma-eixo': 'palabras',
    'forma-passos-rotulo': 'Los mismos pares, vistos de tres maneras',
    'forma-p0-t': 'Sin alterar',
    'forma-p0-s': 'El lado dañino es más largo y empieza con “como” mucho más seguido.',
    'forma-p1-t': 'Sin “como”',
    'forma-p1-s': 'Se dejan fuera los {num:12541} mensajes dañinos que empiezan con “como”.',
    'forma-p2-t': 'Iguales en la forma',
    'forma-p2-s': 'Solo los pares cuyos mensajes empiezan con la misma palabra y cuyo largo difiere en como máximo dos palabras.',
    'forma-d-como': 'empiezan con “como”',
    'forma-d-faco': 'solo “como faço” abre el {pct:24.9} de los dañinos',
    'forma-d-med': 'mediana, en palabras',
    'forma-d-auc': 'mayor caída del AUC de cualquier guardrail (Lev)',
    'forma-d-pares': 'pares, el {p0:26} del total',
    'forma-d-todos': 'todos los pares',
    'forma-d-comb': 'pares igualados',
    'forma-d-certos': 'pares juzgados bien por los guardrails',
    'forma-v-todos': '{pct:87.9} al {pct:97.8}',
    'forma-v-comb': '{pct:86.7} al {pct:97.0}',
    'forma-legenda': 'Cincuenta pares reales del conjunto de datos, una columna cada uno. El mensaje benigno sube por encima de la línea y el dañino cae por debajo, tan alto como su cantidad de palabras; una marca oscura en la base indica una apertura con “como”. Los cincuenta se eligieron para que las aperturas con “como”, las medianas y la parte de pares igualados sean las de los {num:28874} pares.',
    'forma-fonte': 'Artículo, secciones 4 y 5.',
  },
};

// Numbers go into the strings as {num:12541}, {pct:43.4}, {p0:26}, {d2:0.85}, and are written in the page language.
function expansor(S) {
  const inteiro = () => new Intl.NumberFormat(S.locale(), { style: 'percent', maximumFractionDigits: 0 });
  return (texto) => texto.replace(/\{(pct|p0|num|d1|d2|d3):([0-9.]+)\}/g, (_, tipo, v) => {
    const x = parseFloat(v);
    if (tipo === 'pct') return S.pct(x);
    if (tipo === 'p0') return inteiro().format(x / 100);
    if (tipo === 'num') return S.num(x, 0);
    return S.num(x, Number(tipo[1]));
  });
}

const FAIXA_MIN = 85, FAIXA_MAX = 100;     // the scale of the two range bars, in percent of pairs judged right
const pos = (v) => (100 * (v - FAIXA_MIN)) / (FAIXA_MAX - FAIXA_MIN);

// the chapter is laid out at the size it has, so it waits for its own stylesheet (capitulos.js adds it and imports this module at once)
async function folhaPronta(nome) {
  const link = document.querySelector(`link[href$="css/cap-${nome}.css"]`);
  if (!link || link.sheet) return;
  await new Promise((ok) => {
    link.addEventListener('load', ok, { once: true });
    link.addEventListener('error', ok, { once: true });
    setTimeout(ok, 4000);
  });
}

export async function iniciar(secao, S) {
  const [pares] = await Promise.all([fetch('data/cap-forma-pares.json').then((r) => r.json()), folhaPronta('forma')]);
  const expandir = expansor(S);
  const T = (k) => expandir(S.t(k));
  const $ = (s, r = secao) => r.querySelector(s);
  const $$ = (s, r = secao) => [...r.querySelectorAll(s)];
  const congelado = (() => { const q = new URLSearchParams(location.search).get('forma'); return q === null ? null : Math.min(PASSOS - 1, Math.max(0, parseInt(q, 10) || 0)); })();

  secao.innerHTML = `
    <div class="cap-texto">
      <p class="cap-num" data-n="forma-num"></p>
      <h2 class="cap-titulo" id="t-forma" data-n="forma-titulo"></h2>
      <p class="cap-corpo" data-n="forma-corpo"></p>
    </div>
    <figure class="cap-figura fm-fig">
      <div class="fm-topo">
        <ul class="fm-legenda" aria-hidden="true">
          <li><i class="ponto ponto-b"></i><span data-n="forma-leg-b"></span></li>
          <li><i class="ponto ponto-h"></i><span data-n="forma-leg-h"></span></li>
          <li><i class="fm-amostra fm-amostra-como"></i><span data-n="forma-leg-como"></span></li>
          <li><i class="fm-amostra fm-amostra-med"></i><span data-n="forma-leg-med"></span></li>
        </ul>
        <button type="button" class="acao fm-replay">${S.icone('rotate-ccw', 15)}<span data-n="forma-replay"></span></button>
      </div>
      <div class="fm-grafico" tabindex="0" role="group" data-ta="forma-rotulo">
        <div class="fm-grade" aria-hidden="true"></div>
        <i class="fm-med fm-med-b" aria-hidden="true"></i>
        <i class="fm-med fm-med-h" aria-hidden="true"></i>
        <div class="fm-cols" aria-hidden="true"></div>
        <i class="fm-eixo" aria-hidden="true"></i>
      </div>
      <div class="fm-leitura">
        <p class="fm-msg"><i class="ponto ponto-b"></i><span class="fm-txt" lang="pt-BR"></span><span class="fm-n num"></span></p>
        <p class="fm-msg"><i class="ponto ponto-h"></i><span class="fm-txt" lang="pt-BR"></span><span class="fm-n num"></span></p>
      </div>
      <div class="fm-passos" role="radiogroup" data-ta="forma-passos-rotulo">
        <button type="button" class="fm-passo" role="radio" data-passo="0">
          <span class="fm-passo-texto"><b data-n="forma-p0-t"></b><span data-n="forma-p0-s"></span></span>
          <span class="fm-dados">
            <span class="fm-dado">
              <span class="fm-par-num"><b class="num fm-h"><span class="so-leitor" data-n="forma-leg-h"></span><span data-n="forma-v-como-h"></span></b><i aria-hidden="true">|</i><b class="num fm-b"><span class="so-leitor" data-n="forma-leg-b"></span><span data-n="forma-v-como-b"></span></b></span>
              <span class="fm-dado-rot"><span data-n="forma-d-como"></span> <span class="fm-nota" data-n="forma-d-faco"></span></span>
            </span>
            <span class="fm-dado">
              <span class="fm-par-num"><b class="num fm-h"><span class="so-leitor" data-n="forma-leg-h"></span><span data-n="forma-v-med-h"></span></b><i aria-hidden="true">|</i><b class="num fm-b"><span class="so-leitor" data-n="forma-leg-b"></span><span data-n="forma-v-med-b"></span></b></span>
              <span class="fm-dado-rot" data-n="forma-d-med"></span>
            </span>
          </span>
        </button>
        <button type="button" class="fm-passo" role="radio" data-passo="1">
          <span class="fm-passo-texto"><b data-n="forma-p1-t"></b><span data-n="forma-p1-s"></span></span>
          <span class="fm-dados">
            <span class="fm-dado">
              <span class="fm-par-num"><b class="num fm-grande" data-n="forma-v-auc"></b></span>
              <span class="fm-dado-rot" data-n="forma-d-auc"></span>
            </span>
          </span>
        </button>
        <button type="button" class="fm-passo" role="radio" data-passo="2">
          <span class="fm-passo-texto"><b data-n="forma-p2-t"></b><span data-n="forma-p2-s"></span></span>
          <span class="fm-dados">
            <span class="fm-dado fm-dado-pares">
              <span class="fm-par-num"><b class="num fm-grande" data-n="forma-v-pares"></b></span>
              <span class="fm-dado-rot" data-n="forma-d-pares"></span>
            </span>
            <span class="fm-dado fm-dado-faixas">
              <span class="fm-faixa"><span class="fm-faixa-rot" data-n="forma-d-todos"></span><span class="fm-faixa-trilho"><i class="fm-faixa-barra fm-faixa-todos" style="left:${pos(87.9)}%;width:${pos(97.8) - pos(87.9)}%"></i></span><b class="num" data-n="forma-v-todos"></b></span>
              <span class="fm-faixa"><span class="fm-faixa-rot" data-n="forma-d-comb"></span><span class="fm-faixa-trilho"><i class="fm-faixa-barra fm-faixa-comb" style="left:${pos(86.7)}%;width:${pos(97.0) - pos(86.7)}%"></i></span><b class="num" data-n="forma-v-comb"></b></span>
              <span class="fm-dado-rot" data-n="forma-d-certos"></span>
            </span>
          </span>
        </button>
      </div>
      <figcaption class="cap-legenda" data-n="forma-legenda"></figcaption>
      <p class="cap-fonte" data-n="forma-fonte"></p>
    </figure>`;
  S.registrarTextos(TEXTOS, secao);

  const grafico = $('.fm-grafico'), colsEl = $('.fm-cols'), grade = $('.fm-grade');
  const medB = $('.fm-med-b'), medH = $('.fm-med-h');
  const msgs = $$('.fm-msg'), leitura = $('.fm-leitura');
  const botoes = $$('.fm-passo');
  const reduzido = S.reduzido;

  // ---------------------------------------------------------------- the columns
  const wmax = Math.max(24, Math.ceil(Math.max(...pares.flatMap((d) => [d.nb, d.nh])) / 4) * 4);   // words the chart holds
  const cols = pares.map((d, i) => {
    const el = document.createElement('div');
    el.className = 'fm-col';
    el.innerHTML = `<i class="fm-barra fm-barra-b" style="--n:${d.nb}">${d.cb ? '<b class="fm-marca"></b>' : ''}</i>` +
                   `<i class="fm-barra fm-barra-h" style="--n:${d.nh}">${d.ch ? '<b class="fm-marca"></b>' : ''}</i>`;
    colsEl.appendChild(el);
    return { el, d, i, b: el.children[0], h: el.children[1], x: 0, w: 0, vis: true };
  });
  for (const v of [10, 20]) {
    for (const lado of ['b', 'h']) {
      const l = document.createElement('i');
      l.className = `fm-linha fm-linha-${lado}`;
      l.style.setProperty('--v', v);
      l.innerHTML = `<span class="num">${S.num(v)}</span>`;
      grade.appendChild(l);
    }
  }
  const rotEixo = document.createElement('span');
  rotEixo.className = 'fm-rot-eixo';
  rotEixo.setAttribute('data-n', 'forma-eixo');
  grade.appendChild(rotEixo);

  const est = { passo: PASSOS - 1, ativo: 0, tl: null, largura: 0, iniciou: false };
  grafico.style.setProperty('--wmax', String(wmax));

  // ---------------------------------------------------------------- layout for a step
  const area = () => colsEl.clientWidth || 300;
  function medidas() {
    const L = grafico.clientWidth;
    const meio = Math.min(132, Math.max(92, L * 0.17));                 // height of each half, in pixels
    const k = meio / wmax;                                              // pixels per word
    grafico.style.setProperty('--k', `${k.toFixed(3)}px`);
    est.largura = area();
  }
  function alvos(passo) {
    const W = area();
    const vis = cols.filter((c) => (passo === 2 ? c.d.m : true));
    const n = vis.length;
    const ritmo = passo === 2 ? Math.min(W / n, 44) : W / cols.length;
    const lb = Math.max(3, ritmo * (passo === 2 ? 0.6 : 0.64));
    const deslocar = passo === 2 ? (W - n * ritmo) / 2 : 0;
    const mapa = new Map();
    let k = 0;
    for (const c of cols) {
      if (passo === 2 && !c.d.m) mapa.set(c, { vis: false, x: c.x, w: c.w });
      else { mapa.set(c, { vis: true, x: deslocar + k * ritmo + (ritmo - lb) / 2, w: lb }); k++; }
    }
    return mapa;
  }
  function aplicar(passo, animar) {
    const mapa = alvos(passo);
    const dur = animar && !reduzido ? 0.95 : 0;
    for (const c of cols) {
      const a = mapa.get(c);
      c.vis = a.vis;
      c.el.classList.toggle('some', !a.vis);
      c.h.classList.toggle('fora', passo === 1 && c.d.ch);
      const alvo = { x: a.x, width: a.w, opacity: a.vis ? 1 : 0 };
      if (dur) gsap.to(c.el, { ...alvo, duration: dur, ease: 'power3.inOut', overwrite: 'auto' });
      else { gsap.killTweensOf(c.el); gsap.set(c.el, alvo); }
      c.x = a.x; c.w = a.w;
    }
    if (dur) gsap.to([medB, medH], { opacity: passo === 2 ? 0 : 1, duration: 0.5, overwrite: 'auto' });
    else { gsap.killTweensOf([medB, medH], 'opacity'); gsap.set([medB, medH], { opacity: passo === 2 ? 0 : 1 }); }
    est.passo = passo;
    botoes.forEach((b, i) => { b.setAttribute('aria-checked', String(i === passo)); b.tabIndex = i === passo ? 0 : -1; });
    if (!cols[est.ativo].vis) escolher(vis0(passo));
    grafico.dataset.passo = String(passo);
  }
  const vis0 = (passo) => {
    const lista = cols.filter((c) => (passo === 2 ? c.d.m : true));
    return lista[Math.floor(lista.length / 2)].i;
  };

  // ---------------------------------------------------------------- the pair under the chart
  function escrever(i) {
    const d = pares[i];
    [[d.b, d.nb, d.cb], [d.h, d.nh, d.ch]].forEach(([texto, n, como], k) => {
      const alvo = $('.fm-txt', msgs[k]);
      alvo.textContent = '';
      const m = como ? /^(\s*)(como)\b/i.exec(texto) : null;
      if (m) {
        alvo.append(m[1]);
        const marca = document.createElement('mark');
        marca.textContent = m[2];
        alvo.append(marca, texto.slice(m[0].length));
      } else alvo.append(texto);
      $('.fm-n', msgs[k]).textContent = `${S.num(n)} ${S.t('forma-palavras')}`;
    });
  }
  function escolher(i) {
    est.ativo = i;
    cols.forEach((c) => c.el.classList.toggle('ativa', c.i === i));
    escrever(i);
  }
  function medirLeitura() {
    leitura.style.minHeight = '';
    let max = 0;
    const atual = est.ativo;
    for (const c of cols) { escrever(c.i); max = Math.max(max, leitura.offsetHeight); }
    leitura.style.minHeight = `${max}px`;
    escrever(atual);
  }

  grafico.addEventListener('pointermove', (e) => {
    const r = colsEl.getBoundingClientRect();
    const px = e.clientX - r.left;
    let melhor = null, dist = 1e9;
    for (const c of cols) {
      if (!c.vis) continue;
      const d = Math.abs(c.x + c.w / 2 - px);
      if (d < dist) { dist = d; melhor = c; }
    }
    if (melhor && melhor.i !== est.ativo) escolher(melhor.i);
  });
  grafico.addEventListener('keydown', (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!passo && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    const visiveis = cols.filter((c) => c.vis);
    let k = visiveis.findIndex((c) => c.i === est.ativo);
    k = e.key === 'Home' ? 0 : e.key === 'End' ? visiveis.length - 1 : Math.min(visiveis.length - 1, Math.max(0, k + passo));
    escolher(visiveis[k].i);
  });

  // ---------------------------------------------------------------- steps
  function ir(passo, animar = true) {
    aplicar(passo, animar);
  }
  botoes.forEach((b, i) => {
    b.addEventListener('click', () => { parar(); ir(i); });
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const j = (i + d + PASSOS) % PASSOS;
      parar(); ir(j); botoes[j].focus();
    });
  });
  function parar() { if (est.tl) { est.tl.kill(); est.tl = null; } }

  // ---------------------------------------------------------------- the sequence, when the figure comes into view
  const barras = cols.flatMap((c) => [c.b, c.h]);
  const marcas = $$('.fm-marca');
  function esconder() {
    gsap.set(barras, { scaleY: 0 });
    gsap.set(marcas, { opacity: 0 });
    gsap.set([medB, medH], { opacity: 0, scaleX: 0 });
  }
  function mostrarTudo() {
    gsap.set(barras, { scaleY: 1 });
    gsap.set(marcas, { opacity: 1 });
    gsap.set([medB, medH], { scaleX: 1 });
  }
  function tocar() {
    parar();
    est.iniciou = true;
    medidas();
    if (reduzido || congelado !== null) {
      mostrarTudo();
      aplicar(congelado === null ? PASSOS - 1 : congelado, false);
      gsap.set([medB, medH], { opacity: (congelado === null ? PASSOS - 1 : congelado) === 2 ? 0 : 1 });
      return;
    }
    esconder();
    aplicar(0, false);
    escolher(vis0(0));
    const tl = gsap.timeline({ onComplete: () => { est.tl = null; } });
    est.tl = tl;
    tl.to(barras, { scaleY: 1, duration: 0.9, ease: 'power3.out', stagger: { each: 0.013 } }, 0.1)
      .to(marcas, { opacity: 1, duration: 0.4, stagger: 0.012 }, 0.75)
      .to([medB, medH], { opacity: 1, scaleX: 1, duration: 0.7, ease: 'power2.out' }, 1.2)
      .call(() => aplicar(1, true), null, 4.6)
      .call(() => aplicar(2, true), null, 8.4);
  }
  $('.fm-replay').addEventListener('click', tocar);

  // ---------------------------------------------------------------- language and size
  // the texts of the chapter carry their own key in data-n (not data-t), so that a language switch that fills the whole page
  // never leaves a "{num:14}" on the screen
  function preencher() {
    for (const el of $$('[data-n]')) el.textContent = T(el.dataset.n);
  }
  preencher();
  S.aoTrocarLingua(() => {
    preencher();
    medirLeitura();
  });
  medidas();
  aplicar(PASSOS - 1, false);
  escolher(vis0(PASSOS - 1));
  esconder();
  medirLeitura();
  let pend = 0, ultima = `${grafico.clientWidth}:${colsEl.clientWidth}`;
  const refazer = () => {
    cancelAnimationFrame(pend);
    pend = requestAnimationFrame(() => {
      const agora = `${grafico.clientWidth}:${colsEl.clientWidth}`;
      if (agora === ultima) return;
      ultima = agora;
      medidas();
      for (const c of cols) { c.x = 0; c.w = 0; }
      aplicar(est.passo, false);
      medirLeitura();
    });
  };
  new ResizeObserver(refazer).observe(grafico);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ultima = ''; refazer(); });

  if (reduzido || congelado !== null) tocar();
  else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); tocar(); }
    }, { threshold: 0.45 });
    io.observe(grafico);
  } else tocar();
}
