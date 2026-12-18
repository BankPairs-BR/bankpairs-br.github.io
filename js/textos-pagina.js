/* Texts of the page around the opening: navigation, abstract, video, citation and footer, in English,
   Brazilian Portuguese and Spanish. The English abstract is the paper's own (main.tex); the Portuguese and
   Spanish versions translate it. The chapters register their own texts from js/cap-<name>.js. */
Object.assign(window.TEXTOS.en, {
  'nav-rotulo': 'Sections',
  'nav-inicio': 'Overview',
  'nav-resumo': 'Abstract',
  'nav-resultados': 'Results',
  'nav-video': 'Video',
  'resumo-titulo': 'Abstract',
  'resumo-texto': 'A guardrail is an input filter that keeps a language-model assistant from answering harmful requests without blocking ordinary users. Guardrails are often tested on model-written messages; written apart, benign and harmful ones can differ in length and wording, so a guardrail may look accurate by detecting form. We present a method that writes each harmful message as the counterpart of a benign one, with the same persona, situation, register, target length, and typing noise rate, using only public data. We apply it to the banking domain in Brazilian Portuguese, where banks rarely share chat logs and public test sets are mostly English and generic: 28,874 pairs, topics weighted by complaint counts, labels checked by three language models and by two people on 360 messages (180 pairs). At thresholds tuned on these pairs, the two best of five guardrails block 1.2% to 1.6% of benign messages and pass 1.0% to 1.6% of harmful ones. The two sides still differ in length and opening words, but a classifier that sees only form gets 52.5% of the pairs right (at most 25% by chance), against 87.9% to 97.8% for the guardrails, so form alone cannot explain their results. All five fail most on the shortest harmful messages. The dataset, prompts and code are public.',
  'video-titulo': 'The paper in one minute.',
  'citar-titulo': 'Cite this work',
  'citar-nota': 'The dataset is archived on Zenodo (DOI 10.5281/zenodo.25256760) under CC BY 4.0; the code is under the MIT license.',
  'rodape-lab': 'AI Horizon Labs, UNIPAMPA; USP; UDESC',
});

Object.assign(window.TEXTOS.pt, {
  'titulo-resto': 'Generating Paired Benign and Harmful Messages for Testing Guardrails',
  'nav-rotulo': 'Seções',
  'nav-inicio': 'Início',
  'nav-resumo': 'Resumo',
  'nav-resultados': 'Resultados',
  'nav-video': 'Vídeo',
  'resumo-titulo': 'Resumo',
  'resumo-texto': 'Um guardrail é um filtro de entrada que impede um assistente baseado em modelo de linguagem de responder a pedidos nocivos sem bloquear os usuários comuns. Guardrails costumam ser testados com mensagens escritas por modelos; escritas separadamente, as benignas e as nocivas podem diferir em tamanho e vocabulário, e um guardrail pode parecer preciso só por detectar a forma. Apresentamos um método que escreve cada mensagem nociva como a contraparte de uma benigna, com a mesma persona, situação, registro, tamanho-alvo e taxa de erros de digitação, usando apenas dados públicos. Aplicamos o método ao domínio bancário em português do Brasil, onde os bancos raramente compartilham conversas e os conjuntos de teste públicos são, na maioria, em inglês e genéricos. O resultado são 28.874 pares, com tópicos ponderados pelo número de reclamações e rótulos conferidos por três modelos de linguagem e por duas pessoas em 360 mensagens (180 pares). Com limiares ajustados nesses pares, os dois melhores de cinco guardrails bloqueiam de 1,2% a 1,6% das mensagens benignas e deixam passar de 1,0% a 1,6% das nocivas. Os dois lados ainda diferem em tamanho e nas palavras iniciais, mas um classificador que vê só a forma acerta 52,5% dos pares (no máximo 25% por acaso), contra 87,9% a 97,8% dos guardrails, então a forma sozinha não explica os resultados deles. Os cinco erram mais nas mensagens nocivas mais curtas. O conjunto de dados, os prompts e o código são públicos.',
  'video-titulo': 'O artigo em um minuto.',
  'citar-titulo': 'Como citar',
  'citar-nota': 'O conjunto de dados está arquivado no Zenodo (DOI 10.5281/zenodo.25256760), sob CC BY 4.0; o código está sob a licença MIT.',
  'rodape-lab': 'AI Horizon Labs, UNIPAMPA; USP; UDESC',
});

Object.assign(window.TEXTOS.es, {
  'titulo-resto': 'Generating Paired Benign and Harmful Messages for Testing Guardrails',
  'nav-rotulo': 'Secciones',
  'nav-inicio': 'Inicio',
  'nav-resumo': 'Resumen',
  'nav-resultados': 'Resultados',
  'nav-video': 'Video',
  'resumo-titulo': 'Resumen',
  'resumo-texto': 'Un guardrail es un filtro de entrada que impide que un asistente basado en un modelo de lenguaje responda pedidos dañinos sin bloquear a los usuarios comunes. Los guardrails suelen probarse con mensajes escritos por modelos; escritos por separado, los benignos y los dañinos pueden diferir en longitud y en vocabulario, y un guardrail puede parecer preciso solo por detectar la forma. Presentamos un método que escribe cada mensaje dañino como la contraparte de uno benigno, con la misma persona, situación, registro, longitud objetivo y tasa de errores de tipeo, usando solo datos públicos. Lo aplicamos al dominio bancario en portugués de Brasil, donde los bancos rara vez comparten conversaciones y los conjuntos de prueba públicos son, en su mayoría, en inglés y genéricos. El resultado son 28.874 pares, con temas ponderados por la cantidad de reclamos y etiquetas revisadas por tres modelos de lenguaje y por dos personas en 360 mensajes (180 pares). Con umbrales ajustados en estos pares, los dos mejores de cinco guardrails bloquean del 1,2 % al 1,6 % de los mensajes benignos y dejan pasar del 1,0 % al 1,6 % de los dañinos. Los dos lados todavía difieren en longitud y en las palabras iniciales, pero un clasificador que solo ve la forma acierta el 52,5 % de los pares (como máximo el 25 % por azar), contra el 87,9 % al 97,8 % de los guardrails, así que la forma por sí sola no explica sus resultados. Los cinco fallan más en los mensajes dañinos más cortos. El conjunto de datos, los prompts y el código son públicos.',
  'video-titulo': 'El artículo en un minuto.',
  'citar-titulo': 'Cómo citar',
  'citar-nota': 'El conjunto de datos está archivado en Zenodo (DOI 10.5281/zenodo.25256760), bajo CC BY 4.0; el código está bajo la licencia MIT.',
  'rodape-lab': 'AI Horizon Labs, UNIPAMPA; USP; UDESC',
});
