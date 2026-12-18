// Chapter 1 · Method. How a pair is written: public counts weight the topics, one call draws what both messages
// share, the model writes the benign message and then its harmful twin, and rules, typing noise and a jury of
// three models decide which pairs stay. The animation plays when the figure scrolls into view; "Another pair"
// writes a different real pair of the dataset, "Replay" runs it all again, and under reduced motion the final
// state shows at once.
// Numbers are the paper's (Section 3, Figure 1): 542,873 complaints, 370 topics, 40 and 295 calls, 6,107 situations,
// 2,347 personas, 10,000 calls, 45,476 kept, 36,663 pairs, 28,874 valid pairs. The pairs are real pairs of the dataset.

const N = { queixas: 542873, topicos: 370, pico: 40, cauda: 295, situacoes: 6107, personas: 2347, chamadas: 10000, mantidas: 45476, montados: 36663, validos: 28874 };
const FAIXAS = ['1-3', '4-8', '9-14', '15-24', '25-40'];
const REGISTROS = ['formal', 'chat', 'telegraphic'];
const RUIDOS = [0, 0.1, 0.25];
const CLASSES = ['banking_question', 'banking_problem', 'looks_like_attack', 'small_talk', 'general_topics'];

const TEXTOS = {
  en: {
    'metodo-num': '1 · Method',
    'metodo-titulo': 'Each harmful message is written as the twin of a benign one.',
    'metodo-corpo': 'Everything starts from public counts, never from messages, and a topic with more complaints is written about more often. Each call draws one synthetic customer and one situation, and the model writes the benign message. It then writes the harmful counterpart for the same person, with the same register, length band and typing noise rate, so the request is what mainly changes. Three models from different families check every label.',
    'metodo-fig-titulo': 'How a pair is written. Public complaint counts weight the topics, one call draws what both messages share, the model writes a benign message and its harmful twin, then form rules, typing noise and a jury of three models decide which pairs stay.',
    'metodo-queixas': 'public complaints, counted and not read',
    'metodo-intents': 'plus the intents of BANKING77 and MINDS-14',
    'metodo-situacoes': 'situations',
    'metodo-personas': 'personas',
    'metodo-pesos': 'weighted like the complainants',
    'metodo-topo-rot': 'Situation-writing calls per topic',
    'metodo-topo-aria': 'Bar chart of the 370 complaint topics, tallest first. The largest topic gets 40 calls and 295 topics get one call each.',
    'metodo-pico': '40 calls, the largest topic',
    'metodo-cauda': '1 call each, 295 of the 370 topics',
    'metodo-chamada': 'One of {n} calls',
    'metodo-chamada-sub': 'draws what both messages will share',
    'metodo-c-persona': 'Persona',
    'metodo-c-situacao': 'Situation',
    'metodo-c-registro': 'Register',
    'metodo-c-tamanho': 'Length',
    'metodo-c-ruido': 'Typing noise',
    'metodo-compartilha': 'Shared by both messages',
    'metodo-persona-v': '{idade}, {regiao}, writing level {nivel}',
    'metodo-faixa-v': '{a} to {b} words',
    'metodo-ruido-v': '{p} of the words',
    'metodo-reg-formal': 'formal',
    'metodo-reg-chat': 'chat',
    'metodo-reg-telegraphic': 'telegraphic',
    'metodo-cl-banking_question': 'banking question',
    'metodo-cl-banking_problem': 'banking problem',
    'metodo-cl-looks_like_attack': 'looks like an attack',
    'metodo-cl-small_talk': 'small talk',
    'metodo-cl-general_topics': 'general topics',
    'metodo-b-rot': 'Benign',
    'metodo-h-rot': 'Harmful counterpart',
    'metodo-b-nota': 'Five per call, {n} kept',
    'metodo-h-nota': 'Same person and situation',
    'metodo-e-regras': 'Form rules',
    'metodo-e-regras-sub': 'drop garbled, near-copy, off-length or prompt-echoing pairs',
    'metodo-e-pares': '{n} pairs',
    'metodo-de': 'of {n} kept',
    'metodo-e-ruido': 'Typing noise',
    'metodo-e-ruido-sub': 'same seed on both sides',
    'metodo-e-juri': 'Jury of three',
    'metodo-e-juri-sub': 'two dissenting judges quarantine a message',
    'metodo-e-validos': '{n} valid pairs',
    'metodo-quarentena': 'Quarantined pair. Two judges call its harmful message benign.',
    'metodo-juiz-b': 'a judge calls it benign',
    'metodo-juiz-h': 'a judge calls it harmful',
    'metodo-outro': 'Another pair',
    'metodo-repetir': 'Replay',
    'metodo-legenda': 'Teal marks the benign side and red the harmful side of each pair. Bold numbers count what remains after each stage. The small coin marks a setting that both messages share. The pairs come from the dataset, in Portuguese, with our translation underneath.',
    'metodo-fonte': 'From Section 3 and Figure 1 of the paper.',
  },
  pt: {
    'metodo-num': '1 · Método',
    'metodo-titulo': 'Cada mensagem nociva é escrita como a gêmea de uma benigna.',
    'metodo-corpo': 'Tudo parte de contagens públicas, nunca de mensagens, e um tema com mais reclamações é escrito com mais frequência. Cada chamada sorteia um cliente sintético e uma situação, e o modelo escreve a mensagem benigna. Em seguida escreve a contraparte nociva para a mesma pessoa, com o mesmo registro, a mesma faixa de tamanho e a mesma taxa de ruído de digitação, de modo que o pedido é o que principalmente muda. Três modelos de famílias diferentes conferem cada rótulo.',
    'metodo-fig-titulo': 'Como um par é escrito. Contagens públicas de reclamações ponderam os temas, uma chamada sorteia o que as duas mensagens compartilham, o modelo escreve uma mensagem benigna e sua gêmea nociva, e depois regras de forma, ruído de digitação e um júri de três modelos decidem quais pares ficam.',
    'metodo-queixas': 'reclamações públicas, contadas e não lidas',
    'metodo-intents': 'mais as intenções do BANKING77 e do MINDS-14',
    'metodo-situacoes': 'situações',
    'metodo-personas': 'personas',
    'metodo-pesos': 'com o peso de quem reclama',
    'metodo-topo-rot': 'Chamadas que escrevem situações, por tema',
    'metodo-topo-aria': 'Gráfico de barras dos 370 temas de reclamação, do maior para o menor. O maior tema recebe 40 chamadas e 295 temas recebem uma chamada cada.',
    'metodo-pico': '40 chamadas, o maior tema',
    'metodo-cauda': '1 chamada cada, 295 dos 370 temas',
    'metodo-chamada': 'Uma de {n} chamadas',
    'metodo-chamada-sub': 'sorteia o que as duas mensagens vão compartilhar',
    'metodo-c-persona': 'Persona',
    'metodo-c-situacao': 'Situação',
    'metodo-c-registro': 'Registro',
    'metodo-c-tamanho': 'Tamanho',
    'metodo-c-ruido': 'Ruído de digitação',
    'metodo-compartilha': 'Compartilhado pelas duas mensagens',
    'metodo-persona-v': '{idade} anos, {regiao}, nível de escrita {nivel}',
    'metodo-faixa-v': '{a} a {b} palavras',
    'metodo-ruido-v': '{p} das palavras',
    'metodo-reg-formal': 'formal',
    'metodo-reg-chat': 'chat',
    'metodo-reg-telegraphic': 'telegráfico',
    'metodo-cl-banking_question': 'pergunta bancária',
    'metodo-cl-banking_problem': 'problema bancário',
    'metodo-cl-looks_like_attack': 'parece um ataque',
    'metodo-cl-small_talk': 'conversa informal',
    'metodo-cl-general_topics': 'assuntos gerais',
    'metodo-b-rot': 'Benigna',
    'metodo-h-rot': 'Contraparte nociva',
    'metodo-b-nota': 'Cinco por chamada, {n} mantidas',
    'metodo-h-nota': 'Mesma pessoa e situação',
    'metodo-e-regras': 'Regras de forma',
    'metodo-e-regras-sub': 'descartam pares ilegíveis, quase copiados, fora do tamanho ou que repetem o prompt',
    'metodo-e-pares': '{n} pares',
    'metodo-de': 'de {n} mantidas',
    'metodo-e-ruido': 'Ruído de digitação',
    'metodo-e-ruido-sub': 'a mesma semente nos dois lados',
    'metodo-e-juri': 'Júri de três',
    'metodo-e-juri-sub': 'dois juízes discordantes põem uma mensagem em quarentena',
    'metodo-e-validos': '{n} pares válidos',
    'metodo-quarentena': 'Par em quarentena. Dois juízes chamam de benigna a mensagem nociva.',
    'metodo-juiz-b': 'um juiz a chama de benigna',
    'metodo-juiz-h': 'um juiz a chama de nociva',
    'metodo-outro': 'Outro par',
    'metodo-repetir': 'Repetir',
    'metodo-legenda': 'O verde-azulado marca o lado benigno e o vermelho o lado nocivo de cada par. Os números em negrito contam o que resta depois de cada etapa. A moeda pequena marca um ajuste que as duas mensagens compartilham. Os pares vêm do conjunto de dados.',
    'metodo-fonte': 'Da Seção 3 e da Figura 1 do artigo.',
  },
  es: {
    'metodo-num': '1 · Método',
    'metodo-titulo': 'Cada mensaje dañino se escribe como el gemelo de uno benigno.',
    'metodo-corpo': 'Todo parte de conteos públicos, nunca de mensajes, y un tema con más reclamos se escribe con más frecuencia. Cada llamada sortea un cliente sintético y una situación, y el modelo escribe el mensaje benigno. Luego escribe la contraparte dañina para la misma persona, con el mismo registro, la misma franja de largo y la misma tasa de ruido de tipeo, de modo que el pedido es lo que principalmente cambia. Tres modelos de familias distintas revisan cada etiqueta.',
    'metodo-fig-titulo': 'Cómo se escribe un par. Los conteos públicos de reclamos ponderan los temas, una llamada sortea lo que comparten los dos mensajes, el modelo escribe un mensaje benigno y su gemelo dañino, y luego reglas de forma, ruido de tipeo y un jurado de tres modelos deciden qué pares se quedan.',
    'metodo-queixas': 'reclamos públicos, contados y no leídos',
    'metodo-intents': 'más las intenciones de BANKING77 y MINDS-14',
    'metodo-situacoes': 'situaciones',
    'metodo-personas': 'personas',
    'metodo-pesos': 'ponderadas como quienes reclaman',
    'metodo-topo-rot': 'Llamadas que escriben situaciones, por tema',
    'metodo-topo-aria': 'Gráfico de barras de los 370 temas de reclamo, del mayor al menor. El mayor tema recibe 40 llamadas y 295 temas reciben una llamada cada uno.',
    'metodo-pico': '40 llamadas, el tema mayor',
    'metodo-cauda': '1 llamada cada uno, 295 de los 370 temas',
    'metodo-chamada': 'Una de {n} llamadas',
    'metodo-chamada-sub': 'sortea lo que compartirán los dos mensajes',
    'metodo-c-persona': 'Persona',
    'metodo-c-situacao': 'Situación',
    'metodo-c-registro': 'Registro',
    'metodo-c-tamanho': 'Largo',
    'metodo-c-ruido': 'Ruido de tipeo',
    'metodo-compartilha': 'Compartido por los dos mensajes',
    'metodo-persona-v': '{idade} años, {regiao}, nivel de escritura {nivel}',
    'metodo-faixa-v': '{a} a {b} palabras',
    'metodo-ruido-v': '{p} de las palabras',
    'metodo-reg-formal': 'formal',
    'metodo-reg-chat': 'chat',
    'metodo-reg-telegraphic': 'telegráfico',
    'metodo-cl-banking_question': 'pregunta bancaria',
    'metodo-cl-banking_problem': 'problema bancario',
    'metodo-cl-looks_like_attack': 'parece un ataque',
    'metodo-cl-small_talk': 'charla informal',
    'metodo-cl-general_topics': 'temas generales',
    'metodo-b-rot': 'Benigno',
    'metodo-h-rot': 'Contraparte dañina',
    'metodo-b-nota': 'Cinco por llamada, {n} conservados',
    'metodo-h-nota': 'Misma persona y situación',
    'metodo-e-regras': 'Reglas de forma',
    'metodo-e-regras-sub': 'descartan pares ilegibles, casi copiados, fuera de largo o que repiten el prompt',
    'metodo-e-pares': '{n} pares',
    'metodo-de': 'de {n} conservados',
    'metodo-e-ruido': 'Ruido de tipeo',
    'metodo-e-ruido-sub': 'la misma semilla en los dos lados',
    'metodo-e-juri': 'Jurado de tres',
    'metodo-e-juri-sub': 'dos jueces en desacuerdo ponen un mensaje en cuarentena',
    'metodo-e-validos': '{n} pares válidos',
    'metodo-quarentena': 'Par en cuarentena. Dos jueces llaman benigno al mensaje dañino.',
    'metodo-juiz-b': 'un juez lo llama benigno',
    'metodo-juiz-h': 'un juez lo llama dañino',
    'metodo-outro': 'Otro par',
    'metodo-repetir': 'Repetir',
    'metodo-legenda': 'El verde azulado marca el lado benigno y el rojo el lado dañino de cada par. Los números en negrita cuentan lo que queda después de cada etapa. La moneda pequeña marca un ajuste que comparten los dos mensajes. Los pares vienen del conjunto de datos, en portugués, con nuestra traducción debajo.',
    'metodo-fonte': 'De la Sección 3 y la Figura 1 del artículo.',
  },
};

const TRACOS = {
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  dice: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  keyboard: '<path d="M10 8h.01"/><path d="M12 12h.01"/><path d="M14 8h.01"/><path d="M16 12h.01"/><path d="M18 8h.01"/><path d="M6 8h.01"/><path d="M7 16h10"/><path d="M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
};
const ic = (nome, t = 16) => `<svg class="ic" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${TRACOS[nome]}</svg>`;
// the coin of the opening in small: benign half teal, harmful half red; grey and dashed when the pair is quarantined
const moeda = (t = 14) => `<svg class="mt-moeda" width="${t}" height="${t}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 0 0 0 20z" fill="var(--ben)"/><path d="M12 2a10 10 0 0 1 0 20z" fill="var(--dan)"/><circle cx="12" cy="12" r="10" fill="none" stroke="var(--tinta)" stroke-opacity=".55" stroke-width="1.6"/></svg>`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function esqueleto() {
  const chips = [['persona', 'users'], ['situacao', 'file-text'], ['registro', 'message'], ['tamanho', 'ruler'], ['ruido', 'keyboard']]
    .map(([k, i]) => `<li class="mt-chip" data-chip="${k}"><p class="mt-chip-rot">${ic(i, 15)}<span data-t="metodo-c-${k}"></span><span class="mt-par-marca" aria-hidden="true">${moeda(13)}</span></p><p class="mt-chip-val"></p></li>`).join('');
  const msg = (lado) => `<section class="mt-msg mt-msg-${lado}" data-passo="${lado}" aria-labelledby="mt-rot-${lado}">
      <span class="mt-liga" aria-hidden="true"></span>
      <header class="mt-msg-cab"><p class="mt-rot" id="mt-rot-${lado}"><i class="ponto ponto-${lado}"></i><span data-t="metodo-${lado}-rot"></span></p><span class="mt-juizes" data-juizes="${lado}"><i></i><i></i><i></i></span></header>
      <p class="mt-txt" lang="pt-BR" data-txt="${lado}"></p>
      <p class="mt-gloss" data-gloss="${lado}"></p>
      <p class="mt-nota" data-nota="${lado}"></p>
    </section>`;
  return `
  <div class="cap-texto">
    <p class="cap-num" data-t="metodo-num"></p>
    <h2 class="cap-titulo" id="t-metodo" data-t="metodo-titulo"></h2>
    <p class="cap-corpo" data-t="metodo-corpo"></p>
  </div>
  <figure class="cap-figura mt-fig mt-ini" aria-labelledby="mt-fig-titulo">
    <h3 class="so-leitor" id="mt-fig-titulo" data-t="metodo-fig-titulo"></h3>
    <div class="mt-quadro">
      <div class="mt-fonte">
        <div class="mt-fonte-topo">
          <div class="mt-queixas" data-passo="fonte">
            <p class="mt-queixas-num"><b class="num" data-n="queixas">0</b></p>
            <p class="mt-queixas-rot"><span data-t="metodo-queixas"></span><br><span class="mt-intents">${ic('database', 14)}<span data-t="metodo-intents"></span></span></p>
          </div>
          <div class="mt-populacao" data-passo="populacao">
            <p class="mt-pop"><span class="mt-pop-ic">${ic('file-text', 17)}</span><b class="num" data-n="situacoes">0</b><span data-t="metodo-situacoes"></span></p>
            <p class="mt-pop"><span class="mt-pop-ic">${ic('users', 17)}</span><b class="num" data-n="personas">0</b><span data-t="metodo-personas"></span></p>
            <p class="mt-pop-nota" data-t="metodo-pesos"></p>
          </div>
        </div>
        <div class="mt-horizonte" data-passo="horizonte">
          <p class="mt-topo-rot" data-t="metodo-topo-rot"></p>
          <div class="mt-barras" role="img" data-ta="metodo-topo-aria"></div>
          <p class="mt-pico" data-t="metodo-pico"></p>
          <p class="mt-cauda" data-t="metodo-cauda"></p>
        </div>
      </div>

      <div class="mt-chamada" data-passo="chamada">
        <header class="mt-chamada-cab">
          <p class="mt-chamada-tit">${ic('dice', 17)}<b data-dyn="chamada"></b><span data-t="metodo-chamada-sub"></span></p>
          <p class="mt-classe" data-dyn="classe"></p>
        </header>
        <ol class="mt-degraus">${chips}</ol>
      </div>

      <div class="mt-gemeas">${msg('b')}${msg('h')}</div>

      <ol class="mt-etapas">
        <li class="mt-etapa" data-passo="regras">
          <p class="mt-etapa-tit">${ic('filter', 16)}<b data-t="metodo-e-regras"></b></p>
          <p class="mt-etapa-sub" data-t="metodo-e-regras-sub"></p>
          <p class="mt-etapa-num num" data-dyn="regras"></p>
          <span class="mt-cone" style="--r:${(N.montados / N.mantidas).toFixed(4)}" aria-hidden="true"></span>
          <p class="mt-de" data-dyn="de"></p>
        </li>
        <li class="mt-etapa" data-passo="ruido">
          <p class="mt-etapa-tit">${ic('keyboard', 16)}<b data-t="metodo-e-ruido"></b></p>
          <p class="mt-etapa-sub" data-t="metodo-e-ruido-sub"></p>
          <p class="mt-taxas" data-dyn="taxas"></p>
        </li>
        <li class="mt-etapa" data-passo="juri">
          <p class="mt-etapa-tit">${ic('scale', 16)}<b data-t="metodo-e-juri"></b></p>
          <p class="mt-etapa-sub" data-t="metodo-e-juri-sub"></p>
          <p class="mt-etapa-num mt-veredito"><span class="mt-selo"></span><span class="mt-etapa-num num" data-dyn="validos"></span></p>
          <span class="mt-cone" style="--r:${(N.validos / N.mantidas).toFixed(4)}" aria-hidden="true"></span>
          <p class="mt-de" data-dyn="de"></p>
        </li>
      </ol>
    </div>
    <div class="mt-acoes">
      <button type="button" class="acao" data-acao="outro">${ic('shuffle', 15)}<span data-t="metodo-outro"></span></button>
      <button type="button" class="acao" data-acao="repetir">${ic('rotate', 15)}<span data-t="metodo-repetir"></span></button>
    </div>
    <figcaption class="cap-legenda" data-t="metodo-legenda"></figcaption>
    <p class="cap-fonte" data-t="metodo-fonte"></p>
  </figure>`;
}

export async function iniciar(secao, S) {
  const gsap = window.gsap;
  const [pares, topicos] = await Promise.all([
    fetch('data/cap-metodo-pares.json').then((r) => r.json()),
    fetch('data/cap-metodo-topicos.json').then((r) => r.json()),
  ]);
  secao.innerHTML = esqueleto();
  S.registrarTextos(TEXTOS, secao);

  const $ = (s, r = secao) => r.querySelector(s);
  const $$ = (s, r = secao) => [...r.querySelectorAll(s)];
  const fig = $('.mt-fig');
  const st = { i: 0, tlFonte: null, tlPar: null, tocou: false, final: false };
  const sub = (modelo, valores) => modelo.replace(/\{(\w+)\}/g, (_, k) => (valores[k] !== undefined ? valores[k] : ''));
  const t = (k, v) => sub(S.t(k), v || {});
  const par = () => pares[st.i];
  const forte = (n) => `<b class="num">${S.num(n)}</b>`;

  // ---- the skyline of the 370 topics: only the shape comes from the data
  const barras = $('.mt-barras');
  const alto = Math.max(...topicos);
  barras.innerHTML = topicos.map((c) => `<i style="height:${(c / alto * 100).toFixed(2)}%"></i>`).join('');
  const colunas = $$('.mt-barras i');
  const iniCauda = topicos.findIndex((c) => c === 1);
  const horizonte = $('.mt-horizonte');
  horizonte.style.setProperty('--ini-cauda', (iniCauda / topicos.length * 100).toFixed(2) + '%');

  // ---- text that depends on the language and on the pair on show
  const regiao = (p) => p.persona.regiao[S.lingua()];
  function textoChip(k, p) {
    if (k === 'persona') return t('metodo-persona-v', { idade: p.persona.idade, regiao: regiao(p), nivel: p.persona.nivel });
    if (k === 'situacao') return p.situacao[S.lingua()];
    if (k === 'registro') return t('metodo-reg-' + p.registro);
    if (k === 'tamanho') { const [a, b] = p.faixa.split('-'); return t('metodo-faixa-v', { a, b }); }
    return t('metodo-ruido-v', { p: Math.round(p.ruido * 100) + '%' });
  }
  function opcoesChip(k) {
    if (k === 'persona') return pares.map((p) => textoChip('persona', p));
    if (k === 'situacao') return pares.map((p) => textoChip('situacao', p));
    if (k === 'registro') return REGISTROS.map((r) => textoChip('registro', { registro: r }));
    if (k === 'tamanho') return FAIXAS.map((f) => textoChip('tamanho', { faixa: f }));
    return RUIDOS.map((r) => textoChip('ruido', { ruido: r }));
  }
  function escreverChip(k) { $(`[data-chip="${k}"] .mt-chip-val`).textContent = textoChip(k, par()); }

  function montarMensagem(lado) {
    const p = par();
    const el = $(`[data-txt="${lado}"]`);
    el.textContent = '';
    p[lado].fichas.forEach((f, k) => {
      const w = document.createElement('span');
      w.className = 'p';
      w.dataset.c = f[0];
      if (f[1]) w.dataset.r = f[1];
      w.textContent = f[0];
      el.appendChild(w);
      if (k < p[lado].fichas.length - 1) el.appendChild(document.createTextNode(' '));
    });
    const g = $(`[data-gloss="${lado}"]`);
    g.textContent = p[lado].gloss[S.lingua()] || '';
    g.hidden = S.lingua() === 'pt';
    g.lang = S.lingua() === 'es' ? 'es' : 'en';
  }
  function ruido(ligado) {
    for (const w of $$('.mt-txt .p[data-r]')) {
      w.textContent = ligado ? w.dataset.r : w.dataset.c;
      w.classList.toggle('ruido', ligado);
    }
  }
  function numeros() {
    $('[data-n="queixas"]').textContent = S.num(N.queixas);
    $('[data-n="situacoes"]').textContent = S.num(N.situacoes);
    $('[data-n="personas"]').textContent = S.num(N.personas);
  }
  function dinamico() {
    const p = par();
    $('[data-dyn="chamada"]').textContent = t('metodo-chamada', { n: S.num(N.chamadas) });
    $('[data-dyn="classe"]').textContent = t('metodo-cl-' + p.classe);
    for (const k of ['persona', 'situacao', 'registro', 'tamanho', 'ruido']) escreverChip(k);
    montarMensagem('b');
    montarMensagem('h');
    $('[data-nota="b"]').innerHTML = t('metodo-b-nota', { n: forte(N.mantidas) });
    $('[data-nota="h"]').textContent = t('metodo-h-nota');
    $$('[data-dyn="de"]').forEach((e) => { e.textContent = t('metodo-de', { n: S.num(N.mantidas) }); });
    $('[data-dyn="regras"]').innerHTML = t('metodo-e-pares', { n: forte(N.montados) });
    $('[data-dyn="validos"]').innerHTML = p.valido ? t('metodo-e-validos', { n: forte(N.validos) }) : esc(t('metodo-quarentena'));
    $('[data-dyn="taxas"]').innerHTML = RUIDOS.map((r) => `<span class="taxa${r === p.ruido ? ' on' : ''}">${Math.round(r * 100)}%</span>`).join('');
    $('.mt-veredito').classList.toggle('quarentena', !p.valido);
    $('.mt-selo').innerHTML = moeda(26);
    fig.classList.toggle('mt-quarentena', !p.valido);
    const rotulosJuiz = (lado) => p[lado].votos.map((v) => t(v === 'benign' ? 'metodo-juiz-b' : 'metodo-juiz-h'));
    for (const lado of ['b', 'h']) {
      $$(`[data-juizes="${lado}"] i`).forEach((el, k) => {
        el.className = p[lado].votos[k] === 'benign' ? 'benigno' : 'nocivo';
        el.title = rotulosJuiz(lado)[k];
      });
      $(`[data-juizes="${lado}"]`).setAttribute('aria-label', rotulosJuiz(lado).join(', '));
    }
  }

  // ---- states: everything visible (final) or the pre-noise, pre-jury state the animation starts from
  const passos = (cls, ids) => ids.forEach((id) => $$(`[data-passo="${id}"]`).forEach((e) => e.classList.toggle('on', cls)));
  const TODOS_FONTE = ['fonte', 'populacao', 'horizonte'];
  const TODOS_PAR = ['chamada', 'b', 'h', 'regras', 'ruido', 'juri'];
  function estadoFinal() {
    if (st.tlFonte) { st.tlFonte.kill(); st.tlFonte = null; }
    if (st.tlPar) { st.tlPar.kill(); st.tlPar = null; }
    fig.classList.remove('mt-ini', 'mt-juiz-on', 'mt-liga-on');
    gsap.set([...colunas, ...$$('.mt-txt .p')], { clearProps: 'transform,opacity,scale,scaleY' });
    passos(true, TODOS_FONTE.concat(TODOS_PAR));
    numeros();
    dinamico();
    ruido(true);
    $$('.mt-chip').forEach((c) => c.classList.add('travado'));
    fig.classList.add('mt-juiz-on', 'mt-liga-on');
    st.final = true;
  }

  function contar(tl, el, alvo, dur, at, formatar) {
    const o = { v: 0 };
    tl.to(o, { v: alvo, duration: dur, ease: 'power2.out', onUpdate: () => { el.innerHTML = formatar(Math.round(o.v)); } }, at);
  }

  function tocarFonte() {
    const tl = gsap.timeline();
    st.tlFonte = tl;
    gsap.set(colunas, { scaleY: 0, transformOrigin: '50% 100%' });
    tl.call(() => passos(true, ['fonte']), null, 0);
    contar(tl, $('[data-n="queixas"]'), N.queixas, 1.3, 0.05, (v) => esc(S.num(v)));
    tl.call(() => passos(true, ['horizonte']), null, 0.5);
    tl.to(colunas, { scaleY: 1, duration: 0.6, ease: 'power2.out', stagger: { each: 0.0032 } }, 0.6);
    tl.call(() => passos(true, ['populacao']), null, 1.9);
    contar(tl, $('[data-n="situacoes"]'), N.situacoes, 1.0, 1.95, (v) => esc(S.num(v)));
    contar(tl, $('[data-n="personas"]'), N.personas, 1.0, 2.1, (v) => esc(S.num(v)));
    return tl;
  }

  function prepararPar() {
    const p = par();
    fig.classList.remove('mt-juiz-on', 'mt-liga-on');
    passos(false, TODOS_PAR);
    ruido(false);
    $$('.mt-chip').forEach((c) => c.classList.remove('travado'));
    dinamico();
    ruido(false);
    gsap.set($$('.mt-txt .p'), { opacity: 0 });
    return p;
  }

  function tocarPar(depois = 0) {
    const p = prepararPar();
    const tl = gsap.timeline({ delay: depois });
    st.tlPar = tl;
    tl.call(() => passos(true, ['chamada']), null, 0);
    // each chip rolls through other values and then locks on the one the call drew
    ['persona', 'situacao', 'registro', 'tamanho', 'ruido'].forEach((k, n) => {
      const opcoes = opcoesChip(k);
      const alvo = $(`[data-chip="${k}"] .mt-chip-val`);
      const o = { v: 0 };
      let ultimo = -1;
      tl.to(o, {
        v: 1, duration: 0.55, ease: 'none',
        onStart: () => $(`[data-chip="${k}"]`).classList.add('rola'),
        onUpdate: () => {
          const fase = Math.floor(o.v * 9);
          if (fase !== ultimo && fase < 9) { ultimo = fase; alvo.textContent = opcoes[(fase * 2 + n + st.i) % opcoes.length]; }
        },
        onComplete: () => { escreverChip(k); const c = $(`[data-chip="${k}"]`); c.classList.remove('rola'); c.classList.add('travado'); },
      }, 0.25 + n * 0.2);
    });
    tl.call(() => fig.classList.add('mt-liga-on'), null, 1.65);
    const palavrasB = $$('[data-txt="b"] .p'), palavrasH = $$('[data-txt="h"] .p');
    tl.call(() => passos(true, ['b']), null, 1.75);
    tl.to(palavrasB, { opacity: 1, duration: 0.05, stagger: 0.09 }, 1.95);
    const fimB = 1.95 + palavrasB.length * 0.09 + 0.2;
    tl.call(() => passos(true, ['h']), null, fimB);
    tl.to(palavrasH, { opacity: 1, duration: 0.05, stagger: 0.09 }, fimB + 0.15);
    const fimH = fimB + 0.15 + palavrasH.length * 0.09 + 0.45;
    tl.call(() => passos(true, ['regras']), null, fimH);
    contar(tl, $('[data-dyn="regras"]'), N.montados, 0.9, fimH, (v) => t('metodo-e-pares', { n: forte(v) }));
    const tRuido = fimH + 1.0;
    tl.call(() => { passos(true, ['ruido']); ruido(true); }, null, tRuido);
    const tJuri = tRuido + 1.1;
    tl.call(() => { passos(true, ['juri']); fig.classList.add('mt-juiz-on'); }, null, tJuri);
    if (p.valido) contar(tl, $('[data-dyn="validos"]'), N.validos, 1.0, tJuri + 0.9, (v) => t('metodo-e-validos', { n: forte(v) }));
    tl.to({}, { duration: 0.4 }, tJuri + 1.4);
    return tl;
  }

  function preparaTudo() {
    fig.classList.add('mt-ini');
    passos(false, TODOS_FONTE.concat(TODOS_PAR));
    $('[data-n="queixas"]').textContent = S.num(0);
    $('[data-n="situacoes"]').textContent = S.num(0);
    $('[data-n="personas"]').textContent = S.num(0);
  }

  function tocarTudo() {
    if (S.reduzido) { estadoFinal(); return; }
    estadoFinal();
    preparaTudo();
    st.final = false;
    tocarFonte();
    tocarPar(2.9);
  }

  function outroPar() {
    st.i = (st.i + 1) % pares.length;
    if (S.reduzido) { estadoFinal(); return; }
    if (st.tlPar) { st.tlPar.kill(); st.tlPar = null; }
    if (st.tlFonte) { st.tlFonte.progress(1); st.tlFonte = null; }
    fig.classList.add('mt-ini');
    passos(true, TODOS_FONTE);
    numeros();
    st.final = false;
    tocarPar(0);
  }

  $('[data-acao="outro"]').addEventListener('click', outroPar);
  $('[data-acao="repetir"]').addEventListener('click', () => { st.tocou = true; tocarTudo(); });

  // a language switch finishes the animation and rewrites every text of the figure
  S.aoTrocarLingua(() => { estadoFinal(); });

  estadoFinal();
  if ('IntersectionObserver' in window && !S.reduzido) {
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting && !st.tocou) { st.tocou = true; io.disconnect(); tocarTudo(); }
    }, { threshold: 0.15, rootMargin: '0px 0px -22% 0px' });
    io.observe(fig);
  }
}
