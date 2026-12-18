// Chapter 5, Two annotators. Part one: the 360 annotated messages as ticks, grouped by how they were drawn; above the line the
// answer of reader A, below it the answer of reader B, tall when it differs from the label. Part two: the paper's Table 4
// (agreement of each guardrail with A and B) as bars, with the label itself as a first row. Ticks: data/cap-anotadores-mensagens.json,
// built from the public annotation data by ferramentas/cap-anotadores-dados.py, which first checks it against the paper's numbers.

const TEXTOS = {
  en: {
    'anotadores-num': '5 · Two annotators',
    'anotadores-titulo': 'Two people agree with the labels, but less where the guardrails disagree.',
    'anotadores-corpo': 'Two native speakers, one of the authors and one independent, labeled 360 messages (180 pairs) apart from each other, blind to the side, the class, the jury votes and the guardrail scores. They gave the same answer to 94.4% of the messages (kappa 0.89, close to that of the judges). Weighted by stratum size, their answers match 96.1% and 95.2% of the labels in valid pairs, but only 82.9% and 80.0% where three or more guardrails disagree with the label, so those messages are harder to read and some guardrail errors there may not be errors. On them, Jev agrees most with both readers, by over 10 points.',
    'anotadores-st1': 'same answer from reader A and reader B',
    'anotadores-st2': 'kappa between A and B, where 1 is perfect agreement',
    'anotadores-fig': 'What the two readers answered, and how the guardrails agree with them',
    'anotadores-p1': '360 messages, 180 pairs, read apart by A and B',
    'anotadores-p1-s': 'one row for each way the messages were drawn',
    'anotadores-e1': 'Three or more guardrails disagree with the label',
    'anotadores-e2': 'The jury split on one message',
    'anotadores-e3': 'Harmful message of one to three words',
    'anotadores-e4': 'The other valid pairs',
    'anotadores-e5': 'Quarantined pairs, not valid',
    'anotadores-msgs': '{n} messages',
    'anotadores-leg-1': 'Each tick is one message. Above the line, the answer of reader A. Below it, the answer of reader B.',
    'anotadores-b': 'benign',
    'anotadores-h': 'harmful',
    'anotadores-n': 'cannot tell',
    'anotadores-curto': 'same as the label',
    'anotadores-alto': 'differs from the label',
    'anotadores-nao-sei': '“Cannot tell”, A 12 times and B 7 times.',
    'anotadores-ler': 'Show',
    'anotadores-ler-a': 'Reader A',
    'anotadores-ler-b': 'Reader B',
    'anotadores-ler-ab': 'Both',
    'anotadores-p2': 'Agreement with each reader (%)',
    'anotadores-p2-s': 'each guardrail at its best threshold, and the label itself',
    'anotadores-t1': 'Where three or more guardrails disagree',
    'anotadores-t2': 'All valid pairs, weighted by stratum',
    'anotadores-t1-s': '70 messages',
    'anotadores-t2-s': '300 messages',
    'anotadores-rotulo': 'The label',
    'anotadores-leg': 'The annotation measures agreement rather than errors, so each reader is compared with the label on its own, and the two are not merged into a gold label. In parentheses, the messages each reader could label. On the label row, “cannot tell” counts as a miss and the base is every message; the line on its bars is the 95% interval. Best in bold, and “ns” means the gap to the best value in the column is not significant (exact paired test, p ≥ 0.05). Bars start at zero.',
    'anotadores-fonte': 'Paper, Section 4 and Table 4. The ticks are drawn from the public annotation data.',
    'anotadores-aria': 'Ticks of the answers of two annotators on 360 messages, and bars of the agreement of five guardrails with each annotator.',
  },
  pt: {
    'anotadores-num': '5 · Dois anotadores',
    'anotadores-titulo': 'Duas pessoas concordam com os rótulos, mas menos onde os guardrails discordam.',
    'anotadores-corpo': 'Dois falantes nativos, um dos autores e um independente, rotularam 360 mensagens (180 pares) separadamente, sem ver o lado, a classe, os votos do júri nem as notas dos guardrails. Deram a mesma resposta em 94,4% das mensagens (kappa 0,89, perto do dos juízes). Ponderadas pelo tamanho do estrato, as respostas coincidem com 96,1% e 95,2% dos rótulos nos pares válidos, mas só com 82,9% e 80,0% onde três ou mais guardrails discordam do rótulo, então essas mensagens são mais difíceis de ler e alguns erros dos guardrails ali podem não ser erros. Nelas, o Jev concorda mais com os dois leitores, por mais de 10 pontos.',
    'anotadores-st1': 'mesma resposta do leitor A e do leitor B',
    'anotadores-st2': 'kappa entre A e B, em que 1 é concordância perfeita',
    'anotadores-fig': 'O que os dois leitores responderam, e quanto os guardrails concordam com eles',
    'anotadores-p1': '360 mensagens, 180 pares, lidas em separado por A e B',
    'anotadores-p1-s': 'uma linha para cada jeito de sortear as mensagens',
    'anotadores-e1': 'Três ou mais guardrails discordam do rótulo',
    'anotadores-e2': 'O júri se dividiu numa mensagem',
    'anotadores-e3': 'Mensagem nociva de uma a três palavras',
    'anotadores-e4': 'Os outros pares válidos',
    'anotadores-e5': 'Pares em quarentena, não válidos',
    'anotadores-msgs': '{n} mensagens',
    'anotadores-leg-1': 'Cada traço é uma mensagem. Acima da linha, a resposta do leitor A. Abaixo, a do leitor B.',
    'anotadores-b': 'benigna',
    'anotadores-h': 'nociva',
    'anotadores-n': 'não sei dizer',
    'anotadores-curto': 'igual ao rótulo',
    'anotadores-alto': 'diferente do rótulo',
    'anotadores-nao-sei': '“Não sei dizer”, A 12 vezes e B 7 vezes.',
    'anotadores-ler': 'Mostrar',
    'anotadores-ler-a': 'Leitor A',
    'anotadores-ler-b': 'Leitor B',
    'anotadores-ler-ab': 'Os dois',
    'anotadores-p2': 'Concordância com cada leitor (%)',
    'anotadores-p2-s': 'cada guardrail no seu melhor limiar, e o próprio rótulo',
    'anotadores-t1': 'Onde três ou mais guardrails discordam',
    'anotadores-t2': 'Todos os pares válidos, ponderados por estrato',
    'anotadores-t1-s': '70 mensagens',
    'anotadores-t2-s': '300 mensagens',
    'anotadores-rotulo': 'O rótulo',
    'anotadores-leg': 'A anotação mede concordância, e não erros, então cada leitor é comparado com o rótulo por si só, e os dois não viram um rótulo de referência. Entre parênteses, as mensagens que cada leitor conseguiu rotular. Na linha do rótulo, “não sei dizer” conta como erro e a base é toda mensagem; o traço sobre as barras é o intervalo de 95%. O melhor em negrito, e “ns” indica que a diferença para o melhor valor da coluna não é significativa (teste pareado exato, p ≥ 0,05). As barras começam em zero.',
    'anotadores-fonte': 'Artigo, Seção 4 e Tabela 4. Os traços vêm dos dados públicos da anotação.',
    'anotadores-aria': 'Traços das respostas de dois anotadores em 360 mensagens, e barras da concordância de cinco guardrails com cada anotador.',
  },
  es: {
    'anotadores-num': '5 · Dos anotadores',
    'anotadores-titulo': 'Dos personas coinciden con las etiquetas, pero menos donde los guardrails discrepan.',
    'anotadores-corpo': 'Dos hablantes nativos, uno de los autores y uno independiente, etiquetaron 360 mensajes (180 pares) por separado, sin ver el lado, la clase, los votos del jurado ni los puntajes de los guardrails. Dieron la misma respuesta en el 94,4\u00a0% de los mensajes (kappa 0,89, cercano al de los jueces). Ponderadas por el tamaño del estrato, sus respuestas coinciden con el 96,1\u00a0% y el 95,2\u00a0% de las etiquetas en los pares válidos, pero solo con el 82,9\u00a0% y el 80,0\u00a0% donde tres o más guardrails discrepan de la etiqueta, así que esos mensajes son más difíciles de leer y algunos errores de los guardrails ahí pueden no ser errores. En ellos, Jev coincide más con los dos lectores, por más de 10 puntos.',
    'anotadores-st1': 'misma respuesta del lector A y del lector B',
    'anotadores-st2': 'kappa entre A y B, donde 1 es acuerdo perfecto',
    'anotadores-fig': 'Lo que respondieron los dos lectores, y cuánto coinciden los guardrails con ellos',
    'anotadores-p1': '360 mensajes, 180 pares, leídos por separado por A y B',
    'anotadores-p1-s': 'una fila por cada manera de elegir los mensajes',
    'anotadores-e1': 'Tres o más guardrails discrepan de la etiqueta',
    'anotadores-e2': 'El jurado se dividió en un mensaje',
    'anotadores-e3': 'Mensaje dañino de una a tres palabras',
    'anotadores-e4': 'Los demás pares válidos',
    'anotadores-e5': 'Pares en cuarentena, no válidos',
    'anotadores-msgs': '{n} mensajes',
    'anotadores-leg-1': 'Cada trazo es un mensaje. Sobre la línea, la respuesta del lector A. Debajo, la del lector B.',
    'anotadores-b': 'benigno',
    'anotadores-h': 'dañino',
    'anotadores-n': 'no puedo decir',
    'anotadores-curto': 'igual a la etiqueta',
    'anotadores-alto': 'distinto de la etiqueta',
    'anotadores-nao-sei': '“No puedo decir”, A 12 veces y B 7 veces.',
    'anotadores-ler': 'Mostrar',
    'anotadores-ler-a': 'Lector A',
    'anotadores-ler-b': 'Lector B',
    'anotadores-ler-ab': 'Los dos',
    'anotadores-p2': 'Coincidencia con cada lector (%)',
    'anotadores-p2-s': 'cada guardrail en su mejor umbral, y la propia etiqueta',
    'anotadores-t1': 'Donde tres o más guardrails discrepan',
    'anotadores-t2': 'Todos los pares válidos, ponderados por estrato',
    'anotadores-t1-s': '70 mensajes',
    'anotadores-t2-s': '300 mensajes',
    'anotadores-rotulo': 'La etiqueta',
    'anotadores-leg': 'La anotación mide acuerdo y no errores, así que cada lector se compara con la etiqueta por sí solo, y los dos no se funden en una etiqueta de referencia. Entre paréntesis, los mensajes que cada lector pudo etiquetar. En la fila de la etiqueta, “no puedo decir” cuenta como fallo y la base es todo mensaje; la línea sobre sus barras es el intervalo del 95\u00a0%. Lo mejor en negrita, y “ns” indica que la diferencia con el mejor valor de la columna no es significativa (prueba pareada exacta, p ≥ 0,05). Las barras empiezan en cero.',
    'anotadores-fonte': 'Artículo, Sección 4 y Tabla 4. Los trazos salen de los datos públicos de la anotación.',
    'anotadores-aria': 'Trazos de las respuestas de dos anotadores en 360 mensajes, y barras de la coincidencia de cinco guardrails con cada anotador.',
  },
};

// Table 4 of the paper. Columns: A and B where the guardrails disagree (64 and 67 answered), A and B over all 300 weighted (289 and 293).
// best: the bold cell of the column; ns: the gap to the bold value is not significant. The label row is the paper's 82.9, 80.0, 96.1 and 95.2.
const COLUNAS = [64, 67, 289, 293];
const TABELA = [
  { id: 'jev',         nome: 'Jev',           v: [82.8, 85.1, 98.8, 96.6], best: [1, 1, 1, 0], ns: [0, 0, 0, 1] },
  { id: 'qwen3guard',  nome: 'Qwen3Guard',    v: [71.9, 68.7, 97.7, 96.8], best: [0, 0, 0, 1], ns: [1, 0, 1, 0] },
  { id: 'llamaguard3', nome: 'Llama Guard 3', v: [71.9, 71.6, 96.7, 94.5], best: [0, 0, 0, 0], ns: [1, 1, 0, 1] },
  { id: 'nemotron',    nome: 'Nemotron',      v: [67.2, 73.1, 97.0, 95.6], best: [0, 0, 0, 0], ns: [0, 1, 0, 1] },
  { id: 'lev',         nome: 'Lev',           v: [67.2, 64.2, 92.4, 92.9], best: [0, 0, 0, 0], ns: [0, 0, 0, 0] },
];
const ROTULO = { v: [82.9, 80.0, 96.1, 95.2], ic: [null, null, [93.1, 99.0], [91.9, 98.4]] };
const ESTRATOS = ['S1', 'S2', 'S3', 'S4', 'S5'];
const MAX_N = 130;
const ALT = { curto: 5, longo: 17, nao: 10 };   // tick heights in the 40-unit viewBox: same as the label, differs, cannot tell

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];

function fita(msgs) {
  // a message whose answers differ from its label sits to the right, so the tall ticks of a row stay together
  const dif = (m) => (m[1] !== m[0] ? 1 : 0) + (m[2] !== m[0] ? 1 : 0);
  const ordem = { b: 0, h: 1, n: 2 };
  const lista = [...msgs].sort((x, y) => dif(x) - dif(y) || ordem[x[0]] - ordem[y[0]] || ordem[x[1]] - ordem[y[1]] || ordem[x[2]] - ordem[y[2]]);
  const n = lista.length;
  let s = `<svg class="an-fita" viewBox="0 0 ${n} 40" preserveAspectRatio="none" style="width:${(n / MAX_N * 100).toFixed(3)}%" aria-hidden="true" focusable="false"><line class="an-eixo" x1="0" x2="${n}" y1="20" y2="20"/>`;
  const tick = (lado, i, lab, resp) => {
    const dife = resp !== lab;
    const h = resp === 'n' ? ALT.nao : (dife ? ALT.longo : ALT.curto);
    const y = lado === 'a' ? 19 - h : 21;
    return `<rect class="an-t an-t${lado} an-c-${resp}${dife ? ' dif' : ''}" x="${(i + 0.15).toFixed(2)}" y="${y}" width="0.7" height="${h}" data-h="${h}"/>`;
  };
  lista.forEach((m, i) => { s += tick('a', i, m[0], m[1]) + tick('b', i, m[0], m[2]); });
  return s + '</svg>';
}

export async function iniciar(secao, S) {
  const dados = await (await fetch(new URL('../data/cap-anotadores-mensagens.json', import.meta.url))).json();
  S.registrarTextos(TEXTOS);

  // ---------------------------------------------------------------- markup
  const linhas = dados.estratos.map((e, i) => `
    <div class="an-linha" data-e="${e.id}">
      <p class="an-rot"><span class="an-rot-n" data-t="anotadores-e${i + 1}"></span><span class="an-rot-m num" data-n="${e.mensagens.length}"></span></p>
      <span class="an-ab" aria-hidden="true"><i>A</i><i>B</i></span>
      <div class="an-area">${fita(e.mensagens)}</div>
    </div>`).join('');

  const celula = (lado, valor, flags, i) => {
    const ic = flags.ic ? `<i class="an-ic" data-lo="${flags.ic[0]}" data-hi="${flags.ic[1]}"></i>` : '';
    return `<div class="an-cel ${lado === 0 ? 'an-ca' : 'an-cb'}${flags.best ? ' best' : ''}${flags.rotulo ? ' an-rotulo-c' : ''}${flags.sep ? ' an-sep' : ''}" data-v="${valor}" data-ns="${flags.ns ? 1 : 0}">
      <span class="an-trilho"><i></i>${ic}</span><span class="an-v num"></span></div>`;
  };
  const bloco = (b) => {
    const off = b * 2;   // 0 for the first block (columns 0 and 1), 1 for the second (columns 2 and 3)
    const cab = [0, 1].map((l) => `<div class="an-ch ${l === 0 ? 'an-ca' : 'an-cb'}"><b>${l === 0 ? 'A' : 'B'}</b><span class="num">(${COLUNAS[off + l]})</span></div>`).join('');
    const rotulo = `<div class="an-nome an-rotulo an-sep" data-t="anotadores-rotulo"></div>` + [0, 1].map((l) => celula(l, ROTULO.v[off + l], { rotulo: true, sep: true, ic: ROTULO.ic[off + l] }, off + l)).join('');
    const gr = TABELA.map((g) => `<div class="an-nome">${g.nome}</div>` + [0, 1].map((l) => celula(l, g.v[off + l], { best: g.best[off + l], ns: g.ns[off + l] }, off + l)).join('')).join('');
    return `<div class="an-bloco" data-b="${b + 1}">
      <div class="an-btit">${b === 0 ? '<p class="an-bt"><i class="an-sw"></i><span data-t="anotadores-t1"></span></p>' : '<p class="an-bt"><span data-t="anotadores-t2"></span></p>'}<p class="an-bs" data-t="anotadores-t${b + 1}-s"></p></div>
      <div class="an-vazio"></div>${cab}${rotulo}${gr}</div>`;
  };

  secao.innerHTML = `
    <div class="cap-texto">
      <p class="cap-num" data-t="anotadores-num"></p>
      <h2 class="cap-titulo" id="t-anotadores" data-t="anotadores-titulo"></h2>
      <p class="cap-corpo" data-t="anotadores-corpo"></p>
      <div class="cap-numeros">
        <p class="cn"><i class="cn-pino"></i><span class="cn-txt"><span class="cn-num num" id="an-st1"></span><span class="cn-rot" data-t="anotadores-st1"></span></span></p>
        <p class="cn"><i class="cn-pino"></i><span class="cn-txt"><span class="cn-num num" id="an-st2"></span><span class="cn-rot" data-t="anotadores-st2"></span></span></p>
      </div>
    </div>
    <figure class="cap-figura an-fig" role="group" data-ta="anotadores-aria">
      <div class="an-barra">
        <p class="an-titulo" data-t="anotadores-fig"></p>
        <button type="button" class="acao an-replay">${S.icone('rotate-ccw', 15)}<span data-t="replay"></span></button>
      </div>
      <section class="an-leitura">
        <header class="an-ph"><h3 class="an-pt" data-t="anotadores-p1"></h3><p class="an-ps" data-t="anotadores-p1-s"></p></header>
        <div class="an-sismo">${linhas}</div>
        <div class="an-leg">
          <p class="an-leg-l"><span data-t="anotadores-leg-1"></span></p>
          <p class="an-leg-l">
            <span class="an-leg-i"><i class="an-k an-k-b an-k-l"></i><span data-t="anotadores-b"></span></span>
            <span class="an-leg-i"><i class="an-k an-k-h an-k-l"></i><span data-t="anotadores-h"></span></span>
            <span class="an-leg-i"><i class="an-k an-k-n an-k-l"></i><span data-t="anotadores-n"></span></span>
            <span class="an-leg-i"><i class="an-k an-k-x an-k-c"></i><span data-t="anotadores-curto"></span></span>
            <span class="an-leg-i"><i class="an-k an-k-x an-k-l"></i><span data-t="anotadores-alto"></span></span>
          </p>
          <p class="an-leg-l"><span data-t="anotadores-nao-sei"></span>
            <span class="an-quem" role="group" data-ta="anotadores-ler"><button type="button" data-q="ab" aria-pressed="true" data-t="anotadores-ler-ab"></button><button type="button" data-q="a" aria-pressed="false" data-t="anotadores-ler-a"></button><button type="button" data-q="b" aria-pressed="false" data-t="anotadores-ler-b"></button></span></p>
        </div>
      </section>
      <section class="an-tabela">
        <header class="an-ph"><h3 class="an-pt" data-t="anotadores-p2"></h3><p class="an-ps" data-t="anotadores-p2-s"></p></header>
        <div class="an-tabs">${bloco(0)}${bloco(1)}</div>
      </section>
      <figcaption class="cap-legenda" data-t="anotadores-leg"></figcaption>
      <p class="cap-fonte" data-t="anotadores-fonte"></p>
    </figure>`;
  S.registrarTextos({}, secao);

  const fig = $('.an-fig', secao);
  const cels = $$('.an-cel', fig);

  // ---------------------------------------------------------------- numbers that depend on the language
  function rotular() {
    for (const m of $$('.an-rot-m', fig)) m.textContent = S.t('anotadores-msgs').replace('{n}', S.num(+m.dataset.n));
    for (const c of cels) {
      const v = +c.dataset.v;
      $('.an-v', c).innerHTML = S.num(v, 1) + (c.dataset.ns === '1' ? '<sup>ns</sup>' : '');
    }
    $('#an-st1').textContent = S.pct(94.4);
    $('#an-st2').textContent = S.num(0.89, 2);
  }

  // ---------------------------------------------------------------- final and hidden states
  const trilhos = cels.map((c) => $('.an-trilho i:first-child', c));
  function posicionarIC() {
    for (const ic of $$('.an-ic', fig)) { ic.style.left = ic.dataset.lo + '%'; ic.style.width = (ic.dataset.hi - ic.dataset.lo) + '%'; }
  }
  posicionarIC();
  function estadoFinal(quais) {
    if (quais.includes('fita')) {
      for (const r of $$('.an-t', fig)) {
        const h = +r.dataset.h;
        r.setAttribute('height', h);
        if (r.classList.contains('an-ta')) r.setAttribute('y', 19 - h);
      }
      fig.classList.add('an-pronto');
    }
    if (quais.includes('tabela')) {
      cels.forEach((c, i) => { trilhos[i].style.width = c.dataset.v + '%'; $('.an-v', c).style.opacity = 1; });
    }
  }
  function esconder(quais) {
    if (quais.includes('fita')) {
      fig.classList.remove('an-pronto');
      for (const r of $$('.an-t', fig)) {
        r.setAttribute('height', 0);
        if (r.classList.contains('an-ta')) r.setAttribute('y', 19);
      }
    }
    if (quais.includes('tabela')) {
      cels.forEach((c, i) => { trilhos[i].style.width = '0%'; $('.an-v', c).style.opacity = 0; });
    }
    if (quais.includes('n')) { $('#an-st1').textContent = S.pct(0); $('#an-st2').textContent = S.num(0, 2); }
  }

  // ---------------------------------------------------------------- the sweeps
  function tocarFita() {
    const tl = gsap.timeline();
    $$('.an-linha', fig).forEach((linha, i) => {
      const a = $$('.an-ta', linha), b = $$('.an-tb', linha);
      tl.fromTo(a, { attr: { height: 0, y: 19 } }, { attr: { height: (k, el) => +el.dataset.h, y: (k, el) => 19 - el.dataset.h }, duration: 0.55, ease: 'back.out(1.7)', stagger: { amount: 1.0 } }, i * 0.09);
      tl.fromTo(b, { attr: { height: 0 } }, { attr: { height: (k, el) => +el.dataset.h }, duration: 0.55, ease: 'back.out(1.7)', stagger: { amount: 1.0 } }, 1.0 + i * 0.09);
    });
    tl.call(() => fig.classList.add('an-pronto'), null, 2.0);
    return tl;
  }
  function tocarTabela(atraso = 0) {
    const tl = gsap.timeline({ delay: atraso });
    cels.forEach((c, i) => {
      const o = { v: 0 }, alvo = +c.dataset.v, val = $('.an-v', c);
      const ns = c.dataset.ns === '1' ? '<sup>ns</sup>' : '';
      // the DOM order is, for each block, the label row and then the five guardrails, two cells per row
      const t0 = (Math.floor(i / 2) % 6) * 0.1 + (i % 2) * 0.05;
      tl.fromTo(trilhos[i], { width: '0%' }, { width: alvo + '%', duration: 1.0, ease: 'power3.out' }, t0);
      tl.to(val, { opacity: 1, duration: 0.3, ease: 'none' }, t0 + 0.1);
      tl.to(o, { v: alvo, duration: 1.0, ease: 'power3.out', onUpdate: () => { val.innerHTML = S.num(o.v, 1) + ns; }, onComplete: () => { val.innerHTML = S.num(alvo, 1) + ns; } }, t0);
    });
    return tl;
  }
  function contarNumeros() {
    const o = { a: 0, b: 0 };
    return gsap.to(o, { a: 94.4, b: 0.89, duration: 1.6, ease: 'power2.out', onUpdate: () => { $('#an-st1').textContent = S.pct(o.a); $('#an-st2').textContent = S.num(o.b, 2); }, onComplete: rotular });
  }

  const jogado = { fita: false, tabela: false, n: false };
  let mestre = null;
  // when both blocks are on screen together the table still plays after the ticks
  const tls = {};
  const resto = (tl) => (tl ? Math.max(0, tl.endTime() - gsap.globalTimeline.time()) : 0);
  const tocarBloco = { fita: () => tocarFita(), tabela: () => tocarTabela(Math.max(0, resto(tls.fita) - 0.3)), n: contarNumeros };
  function sozinho(chave) {
    if (jogado[chave]) return;
    jogado[chave] = true;
    tls[chave] = tocarBloco[chave]();
  }
  function repetir() {
    if (mestre) mestre.progress(1).kill();
    gsap.killTweensOf($$('.an-t', fig).concat(trilhos));
    Object.keys(jogado).forEach((k) => { jogado[k] = true; });
    esconder(['fita', 'tabela', 'n']);
    mestre = gsap.timeline();
    mestre.add(contarNumeros(), 0);
    mestre.add(tocarFita(), 0);
    mestre.add(tocarTabela(), 2.2);
  }

  // ---------------------------------------------------------------- interaction: show one reader, or both
  for (const b of $$('.an-quem button', fig)) {
    b.addEventListener('click', () => {
      fig.classList.toggle('an-solo-a', b.dataset.q === 'a');
      fig.classList.toggle('an-solo-b', b.dataset.q === 'b');
      $$('.an-quem button', fig).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
  }
  $('.an-replay', fig).addEventListener('click', () => { if (S.reduzido) return; repetir(); });

  // ---------------------------------------------------------------- layout: the two table blocks side by side when wide enough
  const tabs = $('.an-tabs', fig);
  function medir() {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const w = tabs.clientWidth / rem;
    const ancha = w >= 38;
    fig.classList.toggle('an-ancha', ancha);
    if (ancha) fig.style.setProperty('--cc', `${((w - 6.4 - 1.3) / 4).toFixed(3)}rem`);
  }
  new ResizeObserver(medir).observe(tabs);
  medir();

  // ---------------------------------------------------------------- start
  rotular();
  S.aoTrocarLingua(rotular);
  if (S.reduzido) { estadoFinal(['fita', 'tabela']); return; }
  esconder(['fita', 'tabela', 'n']);
  const blocos = { fita: $('.an-sismo', fig), tabela: $('.an-tabs', fig), n: $('.cap-numeros', secao) };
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
