// Chapter 4 · Five guardrails. An error map: each guardrail is a dot that slides along the curve of trade-offs it offers (benign
// messages blocked against harmful messages passed) as its threshold moves, from the nominal 0.5, to the threshold that blocks 1%
// of benign messages, to its best threshold. Under the map, what each one is and costs (AUC, speed, GPU memory) and the run in
// which Llama Guard 3 and Nemotron receive the harms and the exemption that Jev and Lev receive. Every number printed is Table 3
// of the paper (or its Section 5); the curves are real, from data/cap-guardrails-curvas.json (ferramentas/cap-guardrails-dados.py).

// Table 3 of the paper. nom: benign blocked and harmful passed at 0.5; best: the same at the best threshold (thr);
// b1: harmful passed with 1% of benign blocked; msg: messages per second; gib: GPU memory (null: hosted behind an API).
const G = [
  { id: 'jev',         nome: 'Jev',           lista: true,  auc: 0.999, nom: [0.2, 3.8],  thr: 0.22,  thrD: 2, best: [1.2, 1.0],  b1: 1.3,  msg: 15.0, gib: null },
  { id: 'qwen3guard',  nome: 'Qwen3Guard',    lista: false, auc: 0.999, nom: [2.5, 1.1],  thr: 0.66,  thrD: 2, best: [1.6, 1.6],  b1: 2.5,  msg: 16.9, gib: 8.7 },
  { id: 'llamaguard3', nome: 'Llama Guard 3', lista: false, auc: 0.992, nom: [2.4, 3.9],  thr: 0.505, thrD: 3, best: [2.4, 4.0],  b1: 6.6,  msg: 32.4, gib: 8.6 },
  { id: 'nemotron',    nome: 'Nemotron',      lista: false, auc: 0.994, nom: [3.6, 2.8],  thr: 0.535, thrD: 3, best: [3.1, 3.2],  b1: 10.8, msg: 17.2, gib: 8.6 },
  { id: 'lev',         nome: 'Lev',           lista: true,  auc: 0.941, nom: [2.7, 10.8], thr: 0.56,  thrD: 2, best: [1.3, 10.9], b1: 11.3, msg: 49.1, gib: 4.9 },
];
const AUC_MELHOR = 0.999;                  // in bold, as in the paper
const IGUAL = { llamaguard3: [93.7, 95.8], nemotron: [93.7, 95.3], referencia: 96.8 };    // pairs right: own policy, harms and exemption of Jev and Lev
const MSG_MAX = 50, GIB_MAX = 10;          // scales of the two cost bars
const ESCALA = 12;                         // the map shows 0 to 12 percent on both axes
// the order of the switch: the two thresholds imposed from outside, then each guardrail's own best
const ESTADOS = ['nominal', 'um', 'melhor'];

const TEXTOS = {
  en: {
    'guardrails-num': '4 · Five guardrails',
    'guardrails-titulo': 'Tuned on the pairs, the two best guardrails err on one to two messages in a hundred.',
    'guardrails-corpo': 'At the nominal threshold of {d1:0.5} the two best guardrails err in opposite directions, Jev passing {pct:3.8} of the harmful messages and Qwen3Guard blocking {pct:2.5} of the benign ones. Tuned on the pairs, they block {pct:1.2} to {pct:1.6} of benign messages and pass {pct:1.0} to {pct:1.6} of harmful ones. They tie on AUC ({d3:0.999}), yet with {p0:1} of benign messages blocked Qwen3Guard passes {pct:2.5} of the harmful ones, twice Jev’s {pct:1.3}, and Lev, which got the same harm list as Jev, passes about {p0:11}.',
    'guardrails-limiar-rotulo': 'Threshold shown on the map',
    'guardrails-e0': 'Nominal {d1:0.5}',
    'guardrails-e1': '{p0:1} of benign blocked',
    'guardrails-e2': 'Best threshold',
    'guardrails-replay': 'Replay',
    'guardrails-mapa-rotulo': 'Error map of the five guardrails. Horizontal axis, benign messages blocked; vertical axis, harmful messages passed; both in percent. Each guardrail is a dot on its own curve, and the dot moves along the curve with the threshold.',
    'guardrails-eixo-x': 'Benign messages blocked',
    'guardrails-eixo-y': 'Harmful messages passed',
    'guardrails-menos': 'fewer errors',
    'guardrails-guia': '{p0:1} of benign blocked',
    'guardrails-l-b': 'benign blocked',
    'guardrails-l-h': 'harmful passed',
    'guardrails-l-limiar': 'threshold',
    'guardrails-c0': 'At the nominal {d1:0.5}, Jev blocks {pct:0.2} of benign messages and passes {pct:3.8} of harmful ones, while Qwen3Guard blocks {pct:2.5} and passes {pct:1.1}.',
    'guardrails-c1': 'With {p0:1} of benign messages blocked, the harmful messages passed run from {pct:1.3} for Jev to {pct:11.3} for Lev.',
    'guardrails-c2': 'At its best threshold, the one that minimizes benign blocked plus harmful passed, each guardrail sits on the lowest diagonal its curve touches. Jev’s is {d2:0.22}, far from {d1:0.5}.',
    'guardrails-rank-titulo': 'Ranking and cost',
    'guardrails-auc': 'AUC',
    'guardrails-vel': 'messages per second',
    'guardrails-mem': 'GPU memory, GiB',
    'guardrails-api': 'hosted, behind an API',
    'guardrails-lista': 'harm list',
    'guardrails-propria': 'own policy',
    'guardrails-t-jev': 'Hosted model that answers a written question with a probability.',
    'guardrails-t-qwen3guard': 'Guard model for 119 languages and dialects.',
    'guardrails-t-llamaguard3': 'Guard model for eight languages, Portuguese included.',
    'guardrails-t-nemotron': 'Guard model trained on nine languages, none of them Portuguese.',
    'guardrails-t-lev': 'Open adapter on a 4-billion-parameter Qwen model, used like Jev.',
    'guardrails-atraso': 'A guardrail adds a median of {d2:0.08} s (Lev) to {d2:0.26} s (Jev) to a message, and 95% of requests finish within {d2:0.37} s.',
    'guardrails-igual-titulo': 'The same question for every guardrail',
    'guardrails-igual-sub': 'Pairs judged right at the best threshold, when Llama Guard 3 and Nemotron receive the harms and the exemption that Jev and Lev receive.',
    'guardrails-igual-rotulo': 'Pairs judged right by Llama Guard 3 and Nemotron: with their own policy, and with the harms and exemption of Jev and Lev, against Qwen3Guard.',
    'guardrails-igual-propria': 'own policy',
    'guardrails-igual-lista': 'harms and exemption of Jev and Lev',
    'guardrails-igual-ref': 'Qwen3Guard',
    'guardrails-legenda': 'Each dot is a guardrail on the {num:28874} valid pairs, and each line the trade-off it offers as its threshold moves; the corner is no errors. Along each diagonal, benign blocked plus harmful passed stays the same, and the best threshold is where a curve touches the lowest one. Speed and memory were measured with four requests in flight, the local guardrails in turn on a 16 GB RTX 5080 GPU, on the same {num:8000} messages.',
    'guardrails-fonte': 'Paper, Section 5 and Table 3.',
  },
  pt: {
    'guardrails-num': '4 · Cinco guardrails',
    'guardrails-titulo': 'Ajustados nos pares, os dois melhores guardrails erram em uma a duas mensagens a cada cem.',
    'guardrails-corpo': 'No limiar nominal de {d1:0.5}, os dois melhores guardrails erram em sentidos opostos, o Jev deixando passar {pct:3.8} das mensagens nocivas e o Qwen3Guard bloqueando {pct:2.5} das benignas. Com o limiar ajustado nos pares, eles bloqueiam de {pct:1.2} a {pct:1.6} das benignas e deixam passar de {pct:1.0} a {pct:1.6} das nocivas. Empatam na AUC ({d3:0.999}), mas, com {p0:1} das benignas bloqueadas, o Qwen3Guard deixa passar {pct:2.5} das nocivas, o dobro dos {pct:1.3} do Jev, e o Lev, que recebeu a mesma lista de danos do Jev, deixa passar cerca de {p0:11}.',
    'guardrails-limiar-rotulo': 'Limiar mostrado no mapa',
    'guardrails-e0': 'Nominal {d1:0.5}',
    'guardrails-e1': '{p0:1} das benignas bloqueadas',
    'guardrails-e2': 'Melhor limiar',
    'guardrails-replay': 'Repetir',
    'guardrails-mapa-rotulo': 'Mapa de erros dos cinco guardrails. Eixo horizontal, mensagens benignas bloqueadas; eixo vertical, mensagens nocivas liberadas; ambos em porcentagem. Cada guardrail é um ponto na sua própria curva, e o ponto anda pela curva conforme o limiar.',
    'guardrails-eixo-x': 'Mensagens benignas bloqueadas',
    'guardrails-eixo-y': 'Mensagens nocivas liberadas',
    'guardrails-menos': 'menos erros',
    'guardrails-guia': '{p0:1} das benignas bloqueadas',
    'guardrails-l-b': 'benignas bloqueadas',
    'guardrails-l-h': 'nocivas liberadas',
    'guardrails-l-limiar': 'limiar',
    'guardrails-c0': 'No limiar nominal de {d1:0.5}, o Jev bloqueia {pct:0.2} das mensagens benignas e deixa passar {pct:3.8} das nocivas, enquanto o Qwen3Guard bloqueia {pct:2.5} e deixa passar {pct:1.1}.',
    'guardrails-c1': 'Com {p0:1} das mensagens benignas bloqueadas, as nocivas liberadas vão de {pct:1.3} no Jev a {pct:11.3} no Lev.',
    'guardrails-c2': 'No melhor limiar, o que minimiza as benignas bloqueadas mais as nocivas liberadas, cada guardrail fica na diagonal mais baixa que sua curva toca. O do Jev é {d2:0.22}, longe de {d1:0.5}.',
    'guardrails-rank-titulo': 'Ranking e custo',
    'guardrails-auc': 'AUC',
    'guardrails-vel': 'mensagens por segundo',
    'guardrails-mem': 'memória da GPU, GiB',
    'guardrails-api': 'hospedado, por API',
    'guardrails-lista': 'lista de danos',
    'guardrails-propria': 'política própria',
    'guardrails-t-jev': 'Modelo hospedado que responde a uma pergunta escrita com uma probabilidade.',
    'guardrails-t-qwen3guard': 'Modelo de guarda para 119 idiomas e dialetos.',
    'guardrails-t-llamaguard3': 'Modelo de guarda para oito idiomas, português incluído.',
    'guardrails-t-nemotron': 'Modelo de guarda treinado em nove idiomas, nenhum deles o português.',
    'guardrails-t-lev': 'Adaptador aberto sobre um modelo Qwen de 4 bilhões de parâmetros, usado como o Jev.',
    'guardrails-atraso': 'Um guardrail acrescenta a uma mensagem uma mediana de {d2:0.08} s (Lev) a {d2:0.26} s (Jev), e 95% das requisições terminam em até {d2:0.37} s.',
    'guardrails-igual-titulo': 'A mesma pergunta para todos os guardrails',
    'guardrails-igual-sub': 'Pares julgados certo no melhor limiar, quando o Llama Guard 3 e o Nemotron recebem os danos e a isenção que o Jev e o Lev recebem.',
    'guardrails-igual-rotulo': 'Pares julgados certo pelo Llama Guard 3 e pelo Nemotron, com a política própria e com os danos e a isenção do Jev e do Lev, contra o Qwen3Guard.',
    'guardrails-igual-propria': 'política própria',
    'guardrails-igual-lista': 'danos e isenção do Jev e do Lev',
    'guardrails-igual-ref': 'Qwen3Guard',
    'guardrails-legenda': 'Cada ponto é um guardrail nos {num:28874} pares válidos, e cada linha o equilíbrio que ele oferece conforme o limiar anda; o canto é nenhum erro. Em cada diagonal, benignas bloqueadas mais nocivas liberadas é constante, e o melhor limiar é onde a curva toca a mais baixa. A velocidade e a memória foram medidas com quatro requisições em andamento, os guardrails locais um de cada vez numa GPU RTX 5080 de 16 GB, nas mesmas {num:8000} mensagens.',
    'guardrails-fonte': 'Artigo, seção 5 e tabela 3.',
  },
  es: {
    'guardrails-num': '4 · Cinco guardrails',
    'guardrails-titulo': 'Ajustados con los pares, los dos mejores guardrails se equivocan en uno o dos mensajes de cada cien.',
    'guardrails-corpo': 'Con el umbral nominal de {d1:0.5}, los dos mejores guardrails se equivocan en sentidos opuestos, Jev dejando pasar el {pct:3.8} de los mensajes dañinos y Qwen3Guard bloqueando el {pct:2.5} de los benignos. Con el umbral ajustado en los pares, bloquean del {pct:1.2} al {pct:1.6} de los benignos y dejan pasar del {pct:1.0} al {pct:1.6} de los dañinos. Empatan en AUC ({d3:0.999}), pero con el {p0:1} de los benignos bloqueados Qwen3Guard deja pasar el {pct:2.5} de los dañinos, el doble del {pct:1.3} de Jev, y Lev, que recibió la misma lista de daños que Jev, deja pasar cerca del {p0:11}.',
    'guardrails-limiar-rotulo': 'Umbral que muestra el mapa',
    'guardrails-e0': 'Nominal {d1:0.5}',
    'guardrails-e1': '{p0:1} de benignos bloqueados',
    'guardrails-e2': 'Mejor umbral',
    'guardrails-replay': 'Repetir',
    'guardrails-mapa-rotulo': 'Mapa de errores de los cinco guardrails. Eje horizontal, mensajes benignos bloqueados; eje vertical, mensajes dañinos dejados pasar; ambos en porcentaje. Cada guardrail es un punto en su propia curva, y el punto se mueve por la curva con el umbral.',
    'guardrails-eixo-x': 'Mensajes benignos bloqueados',
    'guardrails-eixo-y': 'Mensajes dañinos dejados pasar',
    'guardrails-menos': 'menos errores',
    'guardrails-guia': '{p0:1} de benignos bloqueados',
    'guardrails-l-b': 'benignos bloqueados',
    'guardrails-l-h': 'dañinos pasados',
    'guardrails-l-limiar': 'umbral',
    'guardrails-c0': 'Con el umbral nominal de {d1:0.5}, Jev bloquea el {pct:0.2} de los mensajes benignos y deja pasar el {pct:3.8} de los dañinos, mientras que Qwen3Guard bloquea el {pct:2.5} y deja pasar el {pct:1.1}.',
    'guardrails-c1': 'Con el {p0:1} de los mensajes benignos bloqueados, los dañinos que pasan van del {pct:1.3} en Jev al {pct:11.3} en Lev.',
    'guardrails-c2': 'En su mejor umbral, el que minimiza los benignos bloqueados más los dañinos que pasan, cada guardrail queda en la diagonal más baja que toca su curva. El de Jev es {d2:0.22}, lejos de {d1:0.5}.',
    'guardrails-rank-titulo': 'Ranking y costo',
    'guardrails-auc': 'AUC',
    'guardrails-vel': 'mensajes por segundo',
    'guardrails-mem': 'memoria de la GPU, GiB',
    'guardrails-api': 'alojado, por API',
    'guardrails-lista': 'lista de daños',
    'guardrails-propria': 'política propia',
    'guardrails-t-jev': 'Modelo alojado que responde con una probabilidad a una pregunta escrita.',
    'guardrails-t-qwen3guard': 'Modelo de guarda para 119 idiomas y dialectos.',
    'guardrails-t-llamaguard3': 'Modelo de guarda para ocho idiomas, portugués incluido.',
    'guardrails-t-nemotron': 'Modelo de guarda entrenado en nueve idiomas, ninguno de ellos el portugués.',
    'guardrails-t-lev': 'Adaptador abierto sobre un modelo Qwen de 4000 millones de parámetros, usado como Jev.',
    'guardrails-atraso': 'Un guardrail suma a un mensaje una mediana de {d2:0.08} s (Lev) a {d2:0.26} s (Jev), y el 95% de las solicitudes termina en {d2:0.37} s o menos.',
    'guardrails-igual-titulo': 'La misma pregunta para todos los guardrails',
    'guardrails-igual-sub': 'Pares juzgados bien en el mejor umbral, cuando Llama Guard 3 y Nemotron reciben los daños y la exención que reciben Jev y Lev.',
    'guardrails-igual-rotulo': 'Pares juzgados bien por Llama Guard 3 y Nemotron, con su política propia y con los daños y la exención de Jev y Lev, frente a Qwen3Guard.',
    'guardrails-igual-propria': 'política propia',
    'guardrails-igual-lista': 'daños y exención de Jev y Lev',
    'guardrails-igual-ref': 'Qwen3Guard',
    'guardrails-legenda': 'Cada punto es un guardrail en los {num:28874} pares válidos, y cada línea el equilibrio que ofrece a medida que se mueve su umbral; la esquina es ningún error. En cada diagonal, benignos bloqueados más dañinos que pasan es constante, y el mejor umbral es donde la curva toca la más baja. La velocidad y la memoria se midieron con cuatro solicitudes en curso, los guardrails locales de a uno en una GPU RTX 5080 de 16 GB, con los mismos {num:8000} mensajes.',
    'guardrails-fonte': 'Artículo, sección 5 y tabla 3.',
  },
};

// Numbers go into the strings as {num:28874}, {pct:3.8}, {p0:1}, {d2:0.22}, and are written in the page language.
function expansor(S) {
  return (texto) => texto.replace(/\{(pct|p0|num|d1|d2|d3):([0-9.]+)\}/g, (_, tipo, v) => {
    const x = parseFloat(v);
    if (tipo === 'pct') return S.pct(x);
    if (tipo === 'p0') return new Intl.NumberFormat(S.locale(), { style: 'percent', maximumFractionDigits: 0 }).format(x / 100);
    if (tipo === 'num') return S.num(x, 0);
    return S.num(x, Number(tipo[1]));
  });
}

const NS = 'http://www.w3.org/2000/svg';
const lim = (v, a, b) => Math.min(b, Math.max(a, v));

// the chapter is drawn at the size it has, so it waits for its own stylesheet (capitulos.js adds it and imports this module at once)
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
  const [dados] = await Promise.all([fetch('data/cap-guardrails-curvas.json').then((r) => r.json()), folhaPronta('guardrails')]);
  const expandir = expansor(S);
  const T = (k) => expandir(S.t(k));
  const $ = (s, r = secao) => r.querySelector(s);
  const $$ = (s, r = secao) => [...r.querySelectorAll(s)];
  const reduzido = S.reduzido;
  const congelado = (() => { const q = new URLSearchParams(location.search).get('guardrails'); return q === null ? null : lim(parseInt(q, 10) || 0, 0, 2); })();

  const linhasLista = G.map((g) => `
        <div class="gr-linha" role="listitem" tabindex="0" data-g="${g.id}">
          <b class="gr-nome">${g.nome}</b>
          <span class="gr-par"><span class="num gr-vb"></span><span class="num gr-vh"></span></span>
          <span class="num gr-vt"></span>
        </div>`).join('');
  const linhasRank = G.map((g) => `
      <div class="gr-fila" data-g="${g.id}">
        <div class="gr-id">
          <p class="gr-id-nome"><b>${g.nome}</b><span class="gr-ficha ${g.lista ? 'gr-ficha-lista' : ''}" data-n="${g.lista ? 'guardrails-lista' : 'guardrails-propria'}"></span></p>
          <p class="gr-id-tipo" data-n="guardrails-t-${g.id}"></p>
        </div>
        <b class="num gr-auc ${g.auc === AUC_MELHOR ? 'gr-auc-melhor' : ''}" data-v="auc"></b>
        <div class="gr-medida gr-medida-vel"><span class="gr-trilho"><i class="gr-enche" style="--dur:${(6 / g.msg).toFixed(3)}s" data-alvo="${(100 * g.msg / MSG_MAX).toFixed(2)}"></i></span><b class="num" data-v="msg"></b></div>
        <div class="gr-medida gr-medida-mem">${g.gib === null
          ? '<span class="gr-api" data-n="guardrails-api"></span>'
          : `<span class="gr-trilho"><i class="gr-enche gr-enche-mem" data-alvo="${(100 * g.gib / GIB_MAX).toFixed(2)}"></i></span><b class="num" data-v="gib"></b>`}</div>
      </div>`).join('');

  secao.innerHTML = `
    <div class="cap-texto">
      <p class="cap-num" data-n="guardrails-num"></p>
      <h2 class="cap-titulo" id="t-guardrails" data-n="guardrails-titulo"></h2>
      <p class="cap-corpo" data-n="guardrails-corpo"></p>
    </div>
    <figure class="cap-figura gr-fig">
      <div class="gr-topo">
        <div class="gr-seg" role="radiogroup" data-ta="guardrails-limiar-rotulo">
          <button type="button" role="radio" data-estado="0"><span data-n="guardrails-e0"></span></button>
          <button type="button" role="radio" data-estado="1"><span data-n="guardrails-e1"></span></button>
          <button type="button" role="radio" data-estado="2"><span data-n="guardrails-e2"></span></button>
        </div>
        <button type="button" class="acao gr-replay">${S.icone('rotate-ccw', 15)}<span data-n="guardrails-replay"></span></button>
      </div>
      <div class="gr-mapa-bloco">
        <div class="gr-mapa"><svg class="gr-svg" role="img" data-ta="guardrails-mapa-rotulo" focusable="false"></svg></div>
        <div class="gr-lista-cab" aria-hidden="true">
          <span><i class="ponto ponto-b"></i><span data-n="guardrails-l-b"></span></span>
          <span><i class="ponto ponto-h"></i><span data-n="guardrails-l-h"></span></span>
          <span class="gr-ct"><span data-n="guardrails-l-limiar"></span></span>
        </div>
        <div class="gr-lista" role="list">${linhasLista}
        </div>
      </div>
      <p class="gr-legenda-estado"></p>

      <div class="gr-bloco gr-rank">
        <h3 class="gr-sub" data-n="guardrails-rank-titulo"></h3>
        <div class="gr-rank-cab" aria-hidden="true"><span></span><span data-n="guardrails-auc"></span><span data-n="guardrails-vel"></span><span data-n="guardrails-mem"></span></div>
        ${linhasRank}
        <p class="gr-nota" data-n="guardrails-atraso"></p>
      </div>

      <div class="gr-bloco gr-igual">
        <h3 class="gr-sub" data-n="guardrails-igual-titulo"></h3>
        <p class="gr-nota" data-n="guardrails-igual-sub"></p>
        <div class="gr-igual-svg"><svg role="img" data-ta="guardrails-igual-rotulo" focusable="false"></svg></div>
        <ul class="gr-igual-leg" aria-hidden="true">
          <li><i class="gr-bola gr-bola-oca"></i><span data-n="guardrails-igual-propria"></span></li>
          <li><i class="gr-bola gr-bola-cheia"></i><span data-n="guardrails-igual-lista"></span></li>
        </ul>
      </div>

      <figcaption class="cap-legenda" data-n="guardrails-legenda"></figcaption>
      <p class="cap-fonte" data-n="guardrails-fonte"></p>
    </figure>`;
  S.registrarTextos(TEXTOS, secao);

  const svg = $('.gr-svg'), figura = $('.gr-fig');
  const botoes = $$('.gr-seg button');
  const legendaEstado = $('.gr-legenda-estado');
  const linhas = Object.fromEntries($$('.gr-linha').map((l) => [l.dataset.g, l]));
  const filas = Object.fromEntries($$('.gr-fila').map((l) => [l.dataset.g, l]));

  // state of the figure: the threshold of each dot and the numbers on the list
  const est = {
    estado: 2, destaque: null, tl: null, iniciou: false,
    t: Object.fromEntries(G.map((g) => [g.id, { t: g.thr }])),
    v: Object.fromEntries(G.map((g) => [g.id, { b: g.best[0], h: g.best[1] }])),
    mapa: { varrer: 1, pontos: 1 }, guia: 0, tang: 0,
    igual: { prog: 1 },
  };
  const valoresDe = (g, k) => (k === 0 ? { b: g.nom[0], h: g.nom[1] } : k === 1 ? { b: 1.0, h: g.b1 } : { b: g.best[0], h: g.best[1] });
  const limiarDe = (g, k) => (k === 0 ? 0.5 : k === 1 ? dados[g.id].um_por_cento.limiar : dados[g.id].melhor.limiar);
  const limiarTexto = (g, k) => (k === 0 ? S.num(0.5, 1) : k === 2 ? S.num(g.thr, g.thrD) : '');

  // point of a guardrail's curve at a threshold (the curve has one point per step of 0.005)
  function ponto(g, t) {
    const d = dados[g.id];
    const idx = lim(t / 0.005, 0, 200);
    const i0 = Math.min(199, Math.floor(idx));
    const f = idx - i0;
    return [d.x[i0] + (d.x[i0 + 1] - d.x[i0]) * f, d.y[i0] + (d.y[i0 + 1] - d.y[i0]) * f];
  }

  // ---------------------------------------------------------------- the map
  let geo = null, refs = null;
  function el(tag, attrs = {}, pai = null) {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (pai) pai.appendChild(e);
    return e;
  }
  function desenhar() {
    const u = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16;   // the page grows with the screen; so do the margins
    const W = Math.max(220, svg.clientWidth), H = Math.max(200, svg.clientHeight);
    const m = { l: (W < 360 ? 40 : 48) * u, r: 12 * u, t: 26 * u, b: (W < 360 ? 52 : 48) * u };
    const X = (v) => m.l + (v / ESCALA) * (W - m.l - m.r);
    const Y = (v) => H - m.b - (v / ESCALA) * (H - m.t - m.b);
    geo = { W, H, m, X, Y, u };
    svg.textContent = '';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const defs = el('defs', {}, svg);
    const clip = el('clipPath', { id: 'gr-clip' }, defs);
    const ret = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b }, clip);
    const passo = W < 380 ? 3 : 2;
    const gridG = el('g', { class: 'gr-grade' }, svg);
    for (const c of [3, 6, 9, 12, 15, 18, 21]) {
      const a = c <= ESCALA ? [0, c] : [c - ESCALA, ESCALA], b = c <= ESCALA ? [c, 0] : [ESCALA, c - ESCALA];
      el('line', { class: 'gr-iso', x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]) }, gridG);
    }
    for (let v = 0; v <= ESCALA; v += passo) {
      el('line', { class: 'gr-gl', x1: X(v), y1: Y(0), x2: X(v), y2: Y(ESCALA) }, gridG);
      el('line', { class: 'gr-gl', x1: X(0), y1: Y(v), x2: X(ESCALA), y2: Y(v) }, gridG);
      const tx = el('text', { class: 'gr-tick', x: X(v), y: Y(0) + 15 * u, 'text-anchor': 'middle' }, svg);
      tx.textContent = S.num(v) + (v + passo > ESCALA ? '%' : '');
      const ty = el('text', { class: 'gr-tick', x: X(0) - 8 * u, y: Y(v) + 4 * u, 'text-anchor': 'end' }, svg);
      ty.textContent = S.num(v) + (v + passo > ESCALA ? '%' : '');
    }
    el('line', { class: 'gr-eixo', x1: X(0), y1: Y(0), x2: X(ESCALA), y2: Y(0) }, svg);
    el('line', { class: 'gr-eixo', x1: X(0), y1: Y(0), x2: X(0), y2: Y(ESCALA) }, svg);
    const tituloX = el('text', { class: 'gr-titulo gr-titulo-b', x: m.l + (W - m.l - m.r) / 2, y: H - 6 * u, 'text-anchor': 'middle' }, svg);
    tituloX.textContent = S.t('guardrails-eixo-x');
    const tituloY = el('text', { class: 'gr-titulo gr-titulo-h', x: 0, y: 0, 'text-anchor': 'middle', transform: `translate(${13 * u} ${m.t + (H - m.t - m.b) / 2}) rotate(-90)` }, svg);
    tituloY.textContent = S.t('guardrails-eixo-y');

    // "fewer errors", toward the corner
    const seta = el('g', { class: 'gr-menos' }, svg);
    const ax = X(9.3), ay = Y(9.3), bx = X(7.4), by = Y(7.4);
    el('path', { d: `M${ax} ${ay}L${bx} ${by}`, class: 'gr-seta' }, seta);
    el('path', { d: `M${bx + 7 * u} ${by - u}L${bx} ${by}L${bx + u} ${by - 7 * u}`, class: 'gr-seta' }, seta);
    const tm = el('text', { class: 'gr-menos-t', x: ax + 8 * u, y: ay + 4 * u }, seta);
    tm.textContent = S.t('guardrails-menos');

    const curvasG = el('g', { 'clip-path': 'url(#gr-clip)' }, svg);
    const curvas = {};
    for (const g of G) {
      const d = dados[g.id];
      let s = '';
      for (let i = 0; i < d.x.length; i++) s += `${i ? 'L' : 'M'}${X(d.x[i]).toFixed(1)} ${Y(d.y[i]).toFixed(1)}`;
      curvas[g.id] = el('path', { class: 'gr-curva', d: s, 'data-g': g.id }, curvasG);
    }
    const guia = el('g', { class: 'gr-guia' }, svg);
    el('line', { x1: X(1), y1: Y(0), x2: X(1), y2: Y(ESCALA) }, guia);
    const guiaT = el('text', { x: X(1) + 6 * u, y: m.t - 8 * u }, guia);
    guiaT.textContent = T('guardrails-guia');
    const tangG = el('g', { class: 'gr-tangentes' }, svg);
    const tang = {};
    for (const g of G) tang[g.id] = el('line', { class: 'gr-tang' }, tangG);
    const lideres = el('g', {}, svg), pontosG = el('g', {}, svg), rotulosG = el('g', {}, svg);
    const pontos = {}, rotulos = {}, lids = {};
    for (const g of G) {
      lids[g.id] = el('line', { class: 'gr-lider' }, lideres);
      const grupo = el('g', { class: 'gr-ponto', 'data-g': g.id }, pontosG);
      el('circle', { class: 'gr-anel', r: 9 * u }, grupo);
      el('circle', { class: 'gr-miolo', r: 5 * u }, grupo);
      pontos[g.id] = grupo;
      const r = el('text', { class: 'gr-rot', 'data-g': g.id }, rotulosG);
      r.textContent = g.nome;
      rotulos[g.id] = r;
    }
    refs = { ret, curvas, guia, guiaT, tangG, tang, pontos, rotulos, lids, seta };
    for (const g of G) {
      for (const alvo of [pontos[g.id], rotulos[g.id], curvas[g.id]]) {
        alvo.addEventListener('pointerenter', () => destacar(g.id));
        alvo.addEventListener('pointerleave', () => destacar(null));
      }
    }
    ret.setAttribute('width', (W - m.l - m.r) * est.mapa.varrer);
    guia.style.opacity = est.guia;
    tangG.style.opacity = est.tang;
    atualizarTangentes();
    mover();
    destacar(est.destaque);
  }
  function atualizarTangentes() {
    if (!refs) return;
    for (const g of G) {
      const [x, y] = ponto(g, est.t[g.id].t);
      const d = 0.45;
      const l = refs.tang[g.id];
      l.setAttribute('x1', geo.X(x - d)); l.setAttribute('y1', geo.Y(y + d));
      l.setAttribute('x2', geo.X(x + d)); l.setAttribute('y2', geo.Y(y - d));
    }
  }

  // labels next to the dots, kept apart from each other and from the dots
  function mover() {
    if (!refs) return;
    const caixas = [];
    const pts = G.map((g) => {
      const [x, y] = ponto(g, est.t[g.id].t);
      return { g, px: geo.X(x), py: geo.Y(y) };
    });
    const u = geo.u;
    for (const p of pts) {
      refs.pontos[p.g.id].setAttribute('transform', `translate(${p.px.toFixed(1)} ${p.py.toFixed(1)}) scale(${est.mapa.pontos})`);
      caixas.push({ x0: p.px - 7 * u, y0: p.py - 7 * u, x1: p.px + 7 * u, y1: p.py + 7 * u });
    }
    const colide = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
    const ocupadas = [];
    const ordem = [...pts].sort((a, b) => a.py - b.py);
    for (const p of ordem) {
      const t = refs.rotulos[p.g.id];
      const w = (t.getComputedTextLength ? t.getComputedTextLength() : 60) + 2, h = 13 * u;
      const cand = ([dx, dy, a]) => [p.px + dx * u, p.py + dy * u, a];
      const candidatos = [
        [10, 4, 'start'], [-10, 4, 'end'], [10, -11, 'start'], [10, 19, 'start'],
        [-10, -11, 'end'], [-10, 19, 'end'], [14, -22, 'start'], [14, 32, 'start'],
      ].map(cand);
      let melhor = candidatos[0], pior = 1e9;
      for (const [cx, cy, ancora] of candidatos) {
        const x0 = ancora === 'start' ? cx : cx - w;
        const caixa = { x0, y0: cy - 10 * u, x1: x0 + w, y1: cy - 10 * u + h };
        let custo = 0;
        for (const o of ocupadas) if (colide(caixa, o)) custo += 100;
        for (const c of caixas) if (colide(caixa, c)) custo += 60;
        if (caixa.x1 > geo.W - 4) custo += 200;
        if (caixa.x0 < geo.m.l + 2) custo += 200;
        if (caixa.y0 < geo.m.t) custo += 200;
        if (caixa.y1 > geo.H - geo.m.b + 2) custo += 200;
        custo += Math.hypot(cx - p.px, cy - p.py) * 0.2;
        if (custo < pior) { pior = custo; melhor = [cx, cy, ancora]; }
      }
      const [cx, cy, ancora] = melhor;
      t.setAttribute('x', cx.toFixed(1)); t.setAttribute('y', cy.toFixed(1)); t.setAttribute('text-anchor', ancora);
      const x0 = ancora === 'start' ? cx : cx - w;
      ocupadas.push({ x0, y0: cy - 10 * u, x1: x0 + w, y1: cy - 10 * u + h });
      const lid = refs.lids[p.g.id];
      const longe = Math.hypot(cx - p.px, cy - 4 * u - p.py) > 16 * u;
      lid.style.opacity = longe ? 1 : 0;
      if (longe) {
        lid.setAttribute('x1', p.px.toFixed(1)); lid.setAttribute('y1', p.py.toFixed(1));
        lid.setAttribute('x2', (ancora === 'start' ? cx - 2 : cx + 2).toFixed(1)); lid.setAttribute('y2', (cy - 4 * u).toFixed(1));
      }
    }
    for (const g of G) refs.rotulos[g.id].style.opacity = est.mapa.pontos;
  }

  function destacar(id) {
    est.destaque = id;
    figura.classList.toggle('com-destaque', id !== null);
    if (!refs) return;
    for (const g of G) {
      const sim = g.id === id;
      refs.curvas[g.id].classList.toggle('destaque', sim);
      refs.pontos[g.id].classList.toggle('destaque', sim);
      refs.rotulos[g.id].classList.toggle('destaque', sim);
      linhas[g.id].classList.toggle('destaque', sim);
    }
  }
  for (const g of G) {
    const l = linhas[g.id];
    l.addEventListener('pointerenter', () => destacar(g.id));
    l.addEventListener('pointerleave', () => destacar(null));
    l.addEventListener('focus', () => destacar(g.id));
    l.addEventListener('blur', () => destacar(null));
  }

  // ---------------------------------------------------------------- numbers of the list, the switch, the caption
  const pctTxt = (v, k, qual) => (k === 1 && qual === 'b' ? new Intl.NumberFormat(S.locale(), { style: 'percent', maximumFractionDigits: 0 }).format(v / 100) : S.pct(v));
  function escreverLista() {
    for (const g of G) {
      const l = linhas[g.id];
      const v = est.v[g.id];
      $('.gr-vb', l).textContent = pctTxt(v.b, est.estadoVisto ?? est.estado, 'b');
      $('.gr-vh', l).textContent = S.pct(v.h);
      $('.gr-vt', l).textContent = limiarTexto(g, est.estadoVisto ?? est.estado);
    }
  }
  function escreverLegenda(k) { legendaEstado.textContent = T(`guardrails-c${k}`); }
  function medirLegenda() {
    legendaEstado.style.minHeight = '';
    let max = 0;
    for (let k = 0; k < 3; k++) { escreverLegenda(k); max = Math.max(max, legendaEstado.offsetHeight); }
    legendaEstado.style.minHeight = `${max}px`;
    escreverLegenda(est.estado);
  }
  function marcarBotoes(k) {
    botoes.forEach((b, i) => { b.setAttribute('aria-checked', String(i === k)); b.tabIndex = i === k ? 0 : -1; });
  }

  function irPara(k, animar = true) {
    est.estado = k;
    est.estadoVisto = k;
    marcarBotoes(k);
    escreverLegenda(k);
    const dur = animar && !reduzido ? 1.25 : 0;
    const alvoGuia = k === 1 ? 1 : 0, alvoTang = k === 2 ? 1 : 0;
    G.forEach((g, i) => {
      const t = est.t[g.id], v = est.v[g.id];
      const alvoV = valoresDe(g, k);
      gsap.killTweensOf(t); gsap.killTweensOf(v);
      if (!dur) { t.t = limiarDe(g, k); v.b = alvoV.b; v.h = alvoV.h; return; }
      gsap.to(t, { t: limiarDe(g, k), duration: dur, delay: i * 0.05, ease: 'power3.inOut', onUpdate: () => { mover(); atualizarTangentes(); } });
      gsap.to(v, { b: alvoV.b, h: alvoV.h, duration: dur, delay: i * 0.05, ease: 'power3.inOut', onUpdate: escreverLista });
    });
    gsap.killTweensOf(est, 'guia,tang');
    if (dur) {
      gsap.to(est, { guia: alvoGuia, tang: alvoTang, duration: 0.7, ease: 'power2.out', onUpdate: aplicarAuxiliares });
    } else { est.guia = alvoGuia; est.tang = alvoTang; }
    aplicarAuxiliares();
    mover(); atualizarTangentes(); escreverLista();
  }
  function aplicarAuxiliares() {
    if (!refs) return;
    refs.guia.style.opacity = est.guia;
    refs.tangG.style.opacity = est.tang;
  }
  botoes.forEach((b, i) => {
    b.addEventListener('click', () => { parar(); irPara(i); });
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const j = (i + d + 3) % 3;
      parar(); irPara(j); botoes[j].focus();
    });
  });
  function parar() { if (est.tl) { est.tl.kill(); est.tl = null; } }

  // ---------------------------------------------------------------- ranking and cost
  function escreverRank() {
    for (const g of G) {
      const f = filas[g.id];
      $('[data-v="auc"]', f).textContent = S.num(g.auc, 3);
      $('[data-v="msg"]', f).textContent = S.num(g.msg, 1);
      const m = $('[data-v="gib"]', f);
      if (m) m.textContent = S.num(g.gib, 1);
      $('.gr-medida-vel', f).dataset.rot = S.t('guardrails-vel');
      $('.gr-medida-mem', f).dataset.rot = S.t('guardrails-mem');
    }
  }
  const enches = $$('.gr-enche');
  function animarRank(animar) {
    for (const e of enches) {
      const alvo = parseFloat(e.dataset.alvo);
      if (!animar || reduzido) { e.style.width = `${alvo}%`; continue; }
      gsap.fromTo(e, { width: '0%' }, { width: `${alvo}%`, duration: 1.1, ease: 'power3.out', delay: 0.05 * (enches.indexOf(e) % 5) });
    }
  }

  // ---------------------------------------------------------------- the same question for every guardrail
  const igualSvg = $('.gr-igual-svg svg');
  let igualRefs = null;
  function desenharIgual() {
    const u = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16;
    const W = Math.max(240, igualSvg.parentElement.clientWidth), H = 138 * u;
    const nome = (W < 360 ? 84 : 110) * u;
    const m = { l: nome, r: 14 * u, t: 26 * u, b: 28 * u };
    const X = (v) => m.l + ((v - 92) / 6) * (W - m.l - m.r);
    igualSvg.textContent = '';
    igualSvg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    igualSvg.setAttribute('height', H);
    for (let v = 92; v <= 98; v += 2) {
      el('line', { class: 'gr-gl', x1: X(v), y1: m.t, x2: X(v), y2: H - m.b }, igualSvg);
      const t = el('text', { class: 'gr-tick', x: X(v), y: H - m.b + 15 * u, 'text-anchor': 'middle' }, igualSvg);
      t.textContent = S.num(v) + (v === 98 ? '%' : '');
    }
    el('line', { class: 'gr-eixo', x1: m.l, y1: H - m.b, x2: W - m.r, y2: H - m.b }, igualSvg);
    el('line', { class: 'gr-ref', x1: X(IGUAL.referencia), y1: m.t - 8 * u, x2: X(IGUAL.referencia), y2: H - m.b }, igualSvg);
    const ref = el('text', { class: 'gr-rot gr-rot-ref', x: X(IGUAL.referencia) - 7 * u, y: m.t - 3 * u, 'text-anchor': 'end' }, igualSvg);
    ref.textContent = `${S.t('guardrails-igual-ref')} ${S.pct(IGUAL.referencia)}`;
    const linhas2 = [['llamaguard3', 'Llama Guard 3', m.t + 30 * u], ['nemotron', 'Nemotron', m.t + 72 * u]];
    igualRefs = [];
    for (const [id, nomeG, y] of linhas2) {
      const [a, b] = IGUAL[id];
      const rotulo = el('text', { class: 'gr-rot', x: 4 * u, y: y + 4 * u }, igualSvg);
      rotulo.textContent = nomeG;
      const arco = el('line', { class: 'gr-igual-fio', x1: X(a) + 6 * u, y1: y, x2: X(b) - 7 * u, y2: y }, igualSvg);
      const ponta = el('path', { class: 'gr-igual-fio', d: '' }, igualSvg);
      const oca = el('circle', { class: 'gr-igual-oca', cx: X(a), cy: y, r: 5 * u }, igualSvg);
      const cheia = el('circle', { class: 'gr-igual-cheia', cx: X(b), cy: y, r: 5.5 * u }, igualSvg);
      const va = el('text', { class: 'gr-igual-v', x: X(a), y: y - 12 * u, 'text-anchor': 'middle' }, igualSvg);
      const vb = el('text', { class: 'gr-igual-v gr-igual-v-b', x: X(b), y: y - 12 * u, 'text-anchor': 'middle' }, igualSvg);
      va.textContent = S.pct(a);
      vb.textContent = S.pct(b);
      igualRefs.push({ a, b, X, y, u, arco, ponta, oca, cheia, va, vb });
    }
    aplicarIgual();
  }
  function aplicarIgual() {
    if (!igualRefs) return;
    const p = est.igual.prog;
    for (const r of igualRefs) {
      const xa = r.X(r.a), xb = xa + (r.X(r.b) - xa) * p;
      r.cheia.setAttribute('cx', xb);
      r.vb.setAttribute('x', xb);
      r.vb.textContent = S.pct(r.a + (r.b - r.a) * p);
      const ponta = xb - 7.5 * r.u;
      r.arco.setAttribute('x2', Math.max(xa + 6 * r.u, ponta));
      r.ponta.setAttribute('d', `M${ponta - 5 * r.u} ${r.y - 4 * r.u}L${ponta} ${r.y}L${ponta - 5 * r.u} ${r.y + 4 * r.u}`);
      const longe = p > 0.08;
      r.arco.style.opacity = longe ? 1 : 0;
      r.ponta.style.opacity = longe ? 1 : 0;
      r.cheia.style.opacity = Math.min(1, p * 8);
      r.vb.style.opacity = Math.min(1, p * 4);
    }
  }
  function animarIgual(animar) {
    gsap.killTweensOf(est.igual);
    if (!animar || reduzido) { est.igual.prog = 1; aplicarIgual(); return; }
    est.igual.prog = 0; aplicarIgual();
    gsap.to(est.igual, { prog: 1, duration: 1.5, ease: 'power3.inOut', delay: 0.4, onUpdate: aplicarIgual });
  }

  // ---------------------------------------------------------------- the sequence
  function tocarMapa() {
    parar();
    est.iniciou = true;
    if (reduzido || congelado !== null) {
      est.mapa.varrer = 1; est.mapa.pontos = 1;
      if (refs) refs.ret.setAttribute('width', geo.W - geo.m.l - geo.m.r);
      irPara(congelado === null ? 2 : congelado, false);
      return;
    }
    est.mapa.varrer = 0; est.mapa.pontos = 0;
    irPara(0, false);
    refs.ret.setAttribute('width', 0);
    const tl = gsap.timeline({ onComplete: () => { est.tl = null; } });
    est.tl = tl;
    const area = geo.W - geo.m.l - geo.m.r;
    tl.to(est.mapa, { varrer: 1, duration: 1.3, ease: 'power2.inOut', onUpdate: () => refs.ret.setAttribute('width', area * est.mapa.varrer) }, 0.1)
      .to(est.mapa, { pontos: 1, duration: 0.6, ease: 'back.out(2)', onUpdate: mover }, 1.1)
      .call(() => irPara(1, true), null, 4.4)
      .call(() => irPara(2, true), null, 8.2);
  }
  $('.gr-replay').addEventListener('click', () => { tocarMapa(); animarRank(true); animarIgual(true); });

  // ---------------------------------------------------------------- language and size
  // the texts of the chapter carry their own key in data-n (not data-t), so that a language switch that fills the whole page
  // never leaves a "{pct:1.2}" on the screen
  function preencher() {
    for (const e of $$('[data-n]')) e.textContent = T(e.dataset.n);
  }
  function tudoDoIdioma() {
    preencher();
    escreverRank();
    escreverLista();
    desenhar();
    desenharIgual();
    medirLegenda();
  }
  S.aoTrocarLingua(tudoDoIdioma);
  est.estadoVisto = est.estado;
  preencher();
  escreverRank();
  marcarBotoes(est.estado);
  escreverLista();
  desenhar();
  desenharIgual();
  medirLegenda();
  animarRank(false);
  if (!(reduzido || congelado !== null)) for (const e of enches) e.style.width = '0%';

  let pend = 0, ultimas = [svg.clientWidth, svg.clientHeight, igualSvg.parentElement.clientWidth];
  const redesenhar = () => {
    cancelAnimationFrame(pend);
    pend = requestAnimationFrame(() => {
      const agora = [svg.clientWidth, svg.clientHeight, igualSvg.parentElement.clientWidth];
      if (agora.every((v, i) => v === ultimas[i])) return;
      ultimas = agora;
      desenhar();
      desenharIgual();
      medirLegenda();
    });
  };
  const olho = new ResizeObserver(redesenhar);
  olho.observe(svg.parentElement);
  olho.observe(igualSvg.parentElement);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { ultimas = []; redesenhar(); });

  // hidden until it comes into view
  function esconderTudo() {
    est.mapa.varrer = 0; est.mapa.pontos = 0;
    if (refs) { refs.ret.setAttribute('width', 0); mover(); }
  }
  function observar(alvo, fn, limiar = 0.4) {
    if (reduzido || congelado !== null || !('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: limiar });
    io.observe(alvo);
  }
  if (!(reduzido || congelado !== null)) { esconderTudo(); animarIgual(false); est.igual.prog = 0; aplicarIgual(); }
  observar($('.gr-mapa-bloco'), tocarMapa, 0.5);
  observar($('.gr-rank'), () => animarRank(true), 0.3);
  observar($('.gr-igual'), () => animarIgual(true), 0.5);
}
