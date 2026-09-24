/* ============================================================
   aulas-data.js — dados das aulas servidas por aula.html
   (História da Filosofia e As Grandes Religiões).

   A Pequena História das Grandes Ideias tem páginas próprias em
   /aulas/<pasta>/; aula.html?curso=grandes-ideias&n=… redireciona.

   Campos de cada aula:
     n            posição na lista (é o n= da URL; não mudar)
     rotulo       numeração exibida, igual à do canal no YouTube
     titulo       título exibido (texto simples, com acentos)
     desc         descrição curta, feita só a partir do título real
     professor    quem deu a aula
     notaAutoria  (opcional) ressalva sobre a atribuição
     tituloCanal  título do vídeo no canal
     publicado    data de publicação no YouTube
     duracao      duração do vídeo
   Fonte: pesquisa/corpus/consolidado/audiovisual.csv (VID-001…047).
   ============================================================ */

/* Diagramas da Aula 1 de História da Filosofia.
   Conferidos em 23/09/2026 contra a transcrição automática da aula
   (Elfes/Cursos/HF/transcricoes/textos/001). Frases entre aspas são da
   fala do professor; o que não está na fala foi retirado ou vai como
   nota do editor (campo notaEditor). */
var DIAGRAMAS_HF_1 = [
  /* ---- 1. Cosmologia panteísta (concentricCircles) ---- */
  {
    type: 'concentricCircles',
    title: 'A cosmologia panteísta',
    subtitle: 'O esquema do mundo que o professor atribui ao “panteísmo indo-germânico”, do qual a religião grega seria uma variante: a divindade no centro e o resto gerado a partir dela “como se fossem camadas de cebola”.',
    navLabel: 'Cosmologia',
    rings: [
      { label: 'Matéria (casca externa)', size: 420, bg: 'rgba(44,44,58,0.02)', borderColor: 'rgba(44,44,58,0.12)', labelPosition: 'bottom', labelColor: 'var(--color-text-light)', zIndex: 1 },
      { label: 'Almas inferiores', size: 340, bg: 'rgba(44,44,58,0.03)', borderColor: 'rgba(44,44,58,0.18)', borderStyle: 'dashed', labelPosition: 'top', labelColor: 'var(--color-text-light)', zIndex: 2 },
      { label: 'Zeus, Poseidon, Hades…', size: 260, bg: 'rgba(77,101,255,0.03)', borderColor: 'rgba(77,101,255,0.25)', borderStyle: 'dashed', labelPosition: 'top', labelColor: 'var(--color-accent)', zIndex: 3 },
      { label: 'Cronos (o tempo)', size: 170, bg: 'rgba(77,101,255,0.06)', borderColor: 'rgba(77,101,255,0.35)', labelPosition: 'top', labelColor: 'var(--color-accent)', zIndex: 4 },
      { label: 'Uranus', size: 90, bg: 'radial-gradient(circle, #c9a84c 0%, #a8872e 100%)', borderColor: '#c9a84c', zIndex: 5, glow: '0 0 40px rgba(201,168,76,0.4), 0 0 80px rgba(201,168,76,0.15)', isCenter: true }
    ],
    legend: [
      { color: '#c9a84c', shadow: '0 0 8px rgba(201,168,76,0.4)', title: 'Uranus, a divindade central', desc: 'Para os gregos, “Uranus, os céus”, o “Deus Altíssimo”. Gera por emanação, “isto é, por um processo necessário de origem”, um “processo mecânico necessário”.' },
      { color: 'var(--color-accent)', title: 'Cronos, o tempo', desc: 'A primeira emanação. “O tempo come os seus filhos”, até ser destronado por uma tríade de filhos seus: Zeus, Poseidon e Hades.' },
      { color: 'rgba(77,101,255,0.4)', title: 'Os deuses, emanações sucessivas', desc: 'Cada deus gera novas divindades, num processo que se repete “n vezes, a gosto do freguês”.' },
      { color: 'var(--color-text-light)', title: 'As almas inferiores: nós', desc: 'Rebelam-se contra o Deus Altíssimo e são desterradas para a casca externa. “Você é uma onda passageira no mar da divindade.”' },
      { color: 'var(--color-border)', title: 'A matéria, a prisão', desc: 'Princípio de individuação e de limitação: “o Carandiru das almas”. O ideal é que as almas se purifiquem e retornem ao mundo espiritual de onde vieram.' }
    ],
    notaEditor: 'O esquema é um modelo didático do professor, e não a mitologia grega ao pé da letra. Na <em>Teogonia</em> de Hesíodo, Urano é gerado por Gaia e não é o princípio de tudo; a identificação de Crono, o titã, com Chronos, o tempo, é tardia; e “emanação” é vocabulário neoplatônico. A queda das almas no corpo vem da tradição órfica, retomada por Empédocles e Platão.'
  },

  /* ---- 2. Condição humana (cardGrid) ---- */
  {
    type: 'cardGrid',
    title: 'A condição humana no panteísmo',
    subtitle: 'Rebelião, desterro e purificação.',
    navLabel: 'Condição humana',
    cards: [
      { accentColor: '#e53e3e', iconBg: 'rgba(229,62,62,0.08)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>', title: 'A rebelião', text: 'As almas inferiores, “de alguma forma não descrita”, se rebelam contra o Deus Altíssimo e são desterradas para a casca externa, o mundo material.' },
      { accentColor: '#4d65ff', iconBg: 'rgba(77,101,255,0.08)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4d65ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>', title: 'A prisão material', text: 'A matéria é princípio de limitação: não podemos voar nem nos teletransportar, e em vez de ambrosia e néctar comemos “essa porcaria material”.', quote: '“É o Carandiru das almas.”' },
      { accentColor: '#c9a84c', iconBg: 'rgba(201,168,76,0.1)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>', title: 'A purificação', text: 'O ideal é que as almas, “aproveitando esse estado de decadência”, se purifiquem e retornem ao mundo espiritual. Se a alma não se purificou bastante, tem de renascer e fazer um novo ciclo.' }
    ]
  },

  /* ---- 3. Universo cíclico (cycleDiagram) ---- */
  {
    type: 'cycleDiagram',
    title: 'O universo cíclico e o destino',
    subtitle: 'O homem antigo olha o céu e vê ciclos: a lua, as estrelas, o sol, as estações. “Todo o universo é formado por ciclos.”',
    navLabel: 'Ciclos',
    centerTitle: 'Ciclos',
    centerSub: 'do universo',
    nodes: [
      { position: 'top', label: 'Lua', bg: 'rgba(77,101,255,0.1)', color: 'var(--color-accent)', borderColor: 'rgba(77,101,255,0.25)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' },
      { position: 'right', label: 'Sol', bg: 'rgba(201,168,76,0.12)', color: '#8a6d1f', borderColor: 'rgba(201,168,76,0.3)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>' },
      { position: 'bottom', label: 'Estações', bg: 'rgba(56,161,105,0.08)', color: '#2f855a', borderColor: 'rgba(56,161,105,0.25)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L2 21l.73-2.64C4.24 14.15 7 9 17 8z"/><path d="M17 8c4 0 6 2 6 6"/></svg>' },
      { position: 'left', label: 'Almas', bg: 'rgba(229,62,62,0.08)', color: '#c53030', borderColor: 'rgba(229,62,62,0.2)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' }
    ],
    namesTitle: 'Nomes para a mesma realidade',
    namesIntro: 'A lógica que estrutura o universo em ciclos, à qual “os próprios deuses estão submetidos”:',
    tags: ['Lei eterna', 'Lei universal', 'Logos', 'Ananke (o destino)', 'Horóscopo', 'Carma'],
    summary: '<strong>A energia que move os mundos</strong> pode ser de três tipos. Se a imagem que a divindade emana de si é um positivo, há entre elas uma corrente de <strong>amor</strong>; se é um negativo, uma corrente de <strong>ódio</strong>. A terceira é a <strong>alternância entre ódio e amor: a dialética</strong>. “Platão vai usar isso como modo de argumentação. Hegel vai erigir isso em lei geral do universo.”'
  },

  /* ---- 4. Panteísmo × filosofia (comparisonPanel) ---- */
  {
    type: 'comparisonPanel',
    title: 'Por que o panteísmo não permite filosofia',
    subtitle: '“Se nada é, exceto a divindade, acabou aí a filosofia.”',
    navLabel: 'Panteísmo',
    left: {
      title: 'Panteísmo',
      theme: 'dark',
      items: [
        '<strong>“Tudo é tudo”</strong>: faltam os primeiros princípios da razão, o de identidade e o de não contradição',
        'É <strong>imaginação poética</strong>, fantasia',
        'Sem autoridade dogmática, <strong>“vale tudo”</strong>: cada um escolhe o trecho que lhe interessa',
        '“Deus é bom e mau. Deus é belo e feio”: é <strong>por necessidade relativista</strong>',
        'O sentimento diante das forças cósmicas é o <strong>medo</strong>, “um estado de medo permanente”'
      ]
    },
    right: {
      title: 'Filosofia',
      theme: 'light',
      items: [
        'Entra com o <strong>princípio da não contradição</strong>, e o sistema panteísta “se desmonta”',
        'É <strong>busca racional</strong>, e não inspiração poética',
        'Tenta <strong>entender a estrutura do mundo</strong>',
        '“Deus não é o mundo”: <strong>as coisas são distintas</strong>',
        'Com Sócrates, Platão e Aristóteles, chega a “uma coisa muito mais próxima do <strong>monoteísmo</strong> judaico ou cristão”'
      ]
    }
  },

  /* ---- 5. Nascimento da filosofia (timeline) ---- */
  {
    type: 'timeline',
    title: 'O nascimento da filosofia',
    subtitle: 'De Homero à grande tríade do pensamento grego.',
    navLabel: 'Nascimento',
    items: [
      { tag: 'Precursor', title: 'Homero', text: 'Antropomorfiza o panteão grego: deuses com paixões, traições e “joguinhos de poder”. Foi “o educador da Grécia”. Se os deuses se parecem com o mundo humano, é possível compreendê-los.' },
      { tag: 'Os pré-socráticos', title: 'A busca da substância básica', text: 'A filosofia nasce com eles, “como uma tentativa de entender a estrutura do mundo”. O poeta tem inspiração; eles tentam entender.' },
      { tag: 'Ruptura', title: 'Parmênides', text: 'Para o professor, é quem descobre o primeiro princípio, o da não contradição. Aplicado ao panteísmo, “desmonta absolutamente tudo”. Nas palavras do professor: “Deus não é o mundo. […] Laranjas são laranjas. Queijo é queijo.”' },
      { tag: 'A grande tríade', title: 'Sócrates, Platão e Aristóteles', text: 'Os pensadores pós-parmenídicos. “Essa tríade desmonta claramente o panteísmo” e chega a algo muito mais próximo do monoteísmo judaico ou cristão.', tagColor: 'var(--color-gold)' }
    ],
    notaEditor: 'Parmênides pensa o ser sob a exigência de que “é, e não pode não ser”; a formulação explícita do princípio da não contradição é de Aristóteles (<em>Metafísica</em> Γ 3, 1005b19–20).'
  },

  /* ---- 6. Filosofia × ciência (comparisonTable) ---- */
  {
    type: 'comparisonTable',
    title: 'Filosofia e ciência',
    subtitle: 'Onde está o limite entre elas, e as quatro causas de Aristóteles.',
    navLabel: 'Filosofia e ciência',
    columns: ['', 'Filosofia', 'Ciência'],
    rows: [
      ['Pergunta', '<strong>“O que é isto?”</strong>, depois <strong>“Por que isto existe?”</strong> e <strong>“Para que serve?”</strong>', '<strong>“Como funciona esse troço?”</strong>'],
      ['Método', 'A razão', 'A observação matematizada. Newton, nos <em>Princípios matemáticos da filosofia natural</em>, “matematizou a observação”'],
      ['Matematizável?', '<span class="compare-highlight highlight-blue">Não</span>', '<span class="compare-highlight highlight-gold">Sim</span>'],
      ['Objeto', 'O que são Deus, o homem e o mundo', 'O que é empiricamente verificável; “Deus não é empiricamente verificável”']
    ],
    subDiagram: {
      type: 'causeCards',
      intro: 'Ao perguntar primeiro “o que é isto?” e depois “por que existe?”, “vocês descobriram a teoria das quatro causas de Aristóteles”:',
      cards: [
        { number: 'I', name: 'Causa formal', question: '“O que é?”', desc: 'A primeira pergunta da filosofia', owner: 'Filosofia', ownerClass: 'owner-phil' },
        { number: 'II', name: 'Causa material', question: '“De que é feito?”', desc: '', owner: '', ownerClass: '' },
        { number: 'III', name: 'Causa eficiente', question: '“Como funciona?”', desc: 'A pergunta que a filosofia “deixa para a ciência”', owner: 'Ciência', ownerClass: 'owner-sci' },
        { number: 'IV', name: 'Causa final', question: '“Para que serve?”', desc: 'Vem depois do “o que é”', owner: 'Filosofia', ownerClass: 'owner-phil' }
      ]
    },
    notaEditor: 'A repartição das causas entre filosofia e ciência é leitura do professor. Em Aristóteles (<em>Física</em> II 3), a causa eficiente é “aquilo de onde vem o princípio da mudança”.'
  },

  /* ---- 7. Três operações da razão (flowSteps) ---- */
  {
    type: 'flowSteps',
    title: 'As três operações da razão',
    subtitle: '“A abstração que me dá o conceito, a conexão entre conceitos que é o juízo, e a conclusão do conhecido para o desconhecido que é o silogismo.”',
    navLabel: 'Razão',
    steps: [
      { num: 1, title: 'Abstração', sub: 'dá o conceito', text: 'A razão responde à pergunta <strong>“o que é isto?”</strong>', example: '<strong>Exemplo da aula:</strong> “isto é um copo de água”.' },
      { num: 2, title: 'Juízo', sub: 'a conexão entre dois conceitos', text: 'Não é algo judicial: é a conexão entre dois conceitos. “Os conceitos não são verdadeiros nem falsos. Os juízos são verdadeiros ou falsos”, e é preciso voltar à realidade para conferir.', example: '<strong>Exemplo da aula:</strong> “[fulano] é verde-oliva”. Basta olhar para ele para ver que é falso.' },
      { num: 3, title: 'Silogismo', sub: 'do conhecido para o desconhecido', text: 'A partir dos juízos verificados, conclui-se o que ainda não se conhecia.', example: '<strong>Exemplo da aula:</strong> “Todos os homens são mortais, [fulano] é homem, portanto [fulano] é mortal.”' }
    ],
    note: '<strong>Cuidado com as induções:</strong> “todos os homens são mortais” parte da observação, mas ninguém observou todos os seres humanos do passado, do presente e do futuro. Há sempre um grau de incerteza, e “em geral são as induções que introduziram besteiras na filosofia”. O que ajuda é a <strong>história</strong>: a coerência entre conhecimentos diferentes, comparando e conectando as teorias.',
    notaEditor: 'Nos exemplos, o professor se refere a um aluno presente na sala pelas iniciais; aqui ele aparece como [fulano].'
  },

  /* ---- 8. Finalidade da filosofia (convergence) ---- */
  {
    type: 'convergence',
    title: 'A finalidade da filosofia',
    subtitle: '“Procurar conhecer para poder amar.”',
    navLabel: 'Finalidade',
    items: [
      { icon: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#4d65ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>', title: 'Verdade', text: '“Eu quero verdades eternas que não sejam destrutíveis. Que não fiquem mudando o tempo todo.”', borderColor: 'rgba(77,101,255,0.25)', bgColor: 'rgba(77,101,255,0.03)' },
      { icon: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>', title: 'Amor', text: '“Eu quero amar.” E “a verdade é uma condição do amor”: um amor autêntico depende de conhecer de verdade.', borderColor: 'rgba(229,62,62,0.2)', bgColor: 'rgba(229,62,62,0.02)' }
    ],
    convergeLabel: 'Convergem em',
    result: {
      tag: 'Segundo o professor',
      title: 'Contemplação',
      text: '“Um conhecimento amoroso” da realidade: a filosofia “tem que me apresentar a verdade sobre Deus, o homem e o mundo de tal forma que eu possa amá-los”.',
      triad: ['Deus', 'Homem', 'Mundo']
    },
    notaEditor: 'Na aula, o professor atribui essa finalidade a Aristóteles. Aristóteles fala do desejo natural de saber (<em>Metafísica</em> A 1) e da contemplação como felicidade suprema (<em>Ética a Nicômaco</em> X 7); a fórmula “conhecer para amar” é de matriz agostiniana e tomista.'
  }
];

var AULAS_DATA = {
  'historia-filosofia': {
    nome: 'História da Filosofia',
    pagina: 'historia-filosofia.html',
    contexto: 'Curso de História da Filosofia do Centro de Estudos Universitários do Sumaré, em São Paulo, gravado entre 2013 e 2015.',
    diagramasAviso: 'Esquemas feitos pelos editores do site a partir da gravação, não pelo professor. Frases entre aspas são da fala dele, na transcrição automática da aula.',
    aulas: [
      {
        n: 1,
        rotulo: "Aula 1",
        titulo: "O que é filosofia?",
        desc: "Aula de abertura do curso. Antes de definir a filosofia, o professor descreve a visão panteísta do mundo, pano de fundo da religião grega, e mostra por que a filosofia nasce ao romper com ela.",
        video: "VDmL97qcNsg",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 1: O que é Filosofia?",
        publicado: "26/08/2013",
        duracao: "1h23",
        diagrams: DIAGRAMAS_HF_1
      },
      {
        n: 2,
        rotulo: "Aula 2",
        titulo: "Os pré-socráticos",
        desc: "Os primeiros filósofos gregos, anteriores a Sócrates.",
        video: "KQE4rcsBISg",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 2: Os pré-socráticos.",
        publicado: "26/08/2013",
        duracao: "1h36",
        diagrams: []
      },
      {
        n: 3,
        rotulo: "Aula 3",
        titulo: "Sócrates",
        desc: "Aula dedicada a Sócrates.",
        video: "7f1bRh3A2JA",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 3: Sócrates",
        publicado: "27/08/2013",
        duracao: "1h32",
        diagrams: []
      },
      {
        n: 4,
        rotulo: "Aula 4",
        titulo: "Platão (parte I)",
        desc: "Primeira de quatro aulas sobre Platão.",
        video: "vuT3t_MXpd4",
        professor: "Marcelo Consentino",
        tituloCanal: "Aula 4: Platão (Parte I)",
        publicado: "27/08/2013",
        duracao: "2h57",
        diagrams: []
      },
      {
        n: 5,
        rotulo: "Aula 5",
        titulo: "Platão (parte II)",
        desc: "Segunda de quatro aulas sobre Platão.",
        video: "GD1YPzBSRe4",
        professor: "Marcelo Consentino",
        tituloCanal: "Aula 5: Platão (Parte II)",
        publicado: "27/08/2013",
        duracao: "3h14",
        diagrams: []
      },
      {
        n: 6,
        rotulo: "Aula 6",
        titulo: "Platão (parte III)",
        desc: "Terceira de quatro aulas sobre Platão, e a única delas dada por Henrique Elfes.",
        video: "9foXl7mtlVg",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 6: Platão (Parte III)",
        publicado: "27/08/2013",
        duracao: "1h12",
        diagrams: []
      },
      {
        n: 7,
        rotulo: "Aula 7",
        titulo: "Platão (parte IV)",
        desc: "Quarta aula sobre Platão. A gravação publicada tem mais de quatro horas.",
        video: "unRHVuE1xQQ",
        professor: "Marcelo Consentino",
        tituloCanal: "Aula 7: Platão (Parte IV)",
        publicado: "28/08/2013",
        duracao: "4h27",
        diagrams: []
      },
      {
        n: 8,
        rotulo: "Aula 8",
        titulo: "Introdução à ética aristotélica",
        desc: "Introdução à ética de Aristóteles.",
        video: "6M5pjuqyCQE",
        professor: "Marcus Boeira",
        tituloCanal: "Aula 8: Introdução à ética aristotélica",
        publicado: "28/08/2013",
        duracao: "1h33",
        diagrams: []
      },
      {
        n: 9,
        rotulo: "Aula 9",
        titulo: "Antropologia aristotélica (parte I)",
        desc: "Primeira de duas aulas sobre a concepção aristotélica do ser humano.",
        video: "kUCNTk82XwA",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 9: Antropologia Aristotélica (Parte I)",
        publicado: "29/08/2013",
        duracao: "1h36",
        diagrams: []
      },
      {
        n: 10,
        rotulo: "Aula 10",
        titulo: "Antropologia aristotélica (parte II)",
        desc: "Segunda aula sobre a concepção aristotélica do ser humano.",
        video: "FKtIuHtCUE8",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 10: Antropologia Aristotélica (Parte II)",
        publicado: "29/08/2013",
        duracao: "1h09",
        diagrams: []
      },
      {
        n: 11,
        rotulo: "Aula 11",
        titulo: "O conceito de pessoa e as primeiras heresias cristãs",
        desc: "O conceito de pessoa e as primeiras heresias cristãs, no período dos Padres da Igreja.",
        video: "Pa1jVmuzyyM",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 11: O conceito de pessoa e as primeiras heresias cristãs",
        publicado: "15/10/2013",
        duracao: "1h29",
        diagrams: []
      },
      {
        n: 12,
        rotulo: "Aula 12",
        titulo: "Santo Agostinho",
        desc: "Aula dedicada a Santo Agostinho (354–430).",
        video: "DbRrjdxdOLY",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 12: Santo Agostinho",
        publicado: "20/10/2013",
        duracao: "1h10",
        diagrams: []
      },
      {
        n: 13,
        rotulo: "Aula 13",
        titulo: "A metafísica de São Tomás de Aquino",
        desc: "Aula sobre a metafísica de São Tomás de Aquino.",
        video: "wZsXZlysPEY",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 13: A metafísica de São Tomás de Aquino",
        publicado: "31/03/2014",
        duracao: "1h28",
        diagrams: []
      },
      {
        n: 14,
        rotulo: "Aula 14",
        titulo: "São Tomás de Aquino e as cinco vias",
        desc: "As cinco vias com que São Tomás de Aquino argumenta pela existência de Deus.",
        video: "wMXW64yGvFY",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 14: São Tomas de Aquino e as cinco vias",
        publicado: "01/04/2014",
        duracao: "1h15",
        diagrams: []
      },
      {
        n: 15,
        rotulo: "Aula 15",
        titulo: "Fundamentos da moral tomista (parte I)",
        desc: "Primeira de duas aulas sobre os fundamentos da moral em São Tomás de Aquino.",
        video: "hMbMOhBDuOw",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 15: Fundamentos da moral tomista (Parte I)",
        publicado: "08/04/2014",
        duracao: "1h35",
        diagrams: []
      },
      {
        n: 16,
        rotulo: "Aula 16",
        titulo: "Fundamentos da moral tomista (parte II)",
        desc: "Segunda aula sobre os fundamentos da moral em São Tomás de Aquino.",
        video: "a3PMQ8aEqf4",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 16: Fundamentos da moral tomista (Parte II)",
        publicado: "30/07/2014",
        duracao: "1h25",
        diagrams: []
      },
      {
        n: 17,
        rotulo: "Aula 17",
        titulo: "O nominalismo",
        desc: "Aula sobre o nominalismo.",
        video: "AqQtqBcb1os",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 17: O nominalismo",
        publicado: "31/07/2014",
        duracao: "2h04",
        diagrams: []
      },
      {
        n: 18,
        rotulo: "Aula 18",
        titulo: "São Tomás de Aquino: antropologia",
        desc: "A concepção do ser humano em São Tomás de Aquino.",
        video: "nhraHXdXzh0",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 18: São Tomás de Aquino: Antropologia",
        publicado: "31/07/2014",
        duracao: "1h25",
        diagrams: []
      },
      {
        n: 19,
        rotulo: "Aula 19",
        titulo: "Descartes e a dúvida metódica",
        desc: "Aula sobre Descartes e a dúvida metódica.",
        video: "kMyxRnuUV9o",
        professor: "Henrique Elfes",
        tituloCanal: "Aulas 19: Descartes e a dúvida metódica",
        publicado: "15/08/2014",
        duracao: "1h12",
        diagrams: []
      },
      {
        n: 20,
        rotulo: "Aula 20",
        titulo: "Francis Bacon e o método científico",
        desc: "Aula sobre Francis Bacon e o método científico.",
        video: "IjyN-b6Z84A",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 20: Francis Bacon e o método científico",
        publicado: "08/09/2014",
        duracao: "58 min",
        diagrams: []
      },
      {
        n: 21,
        rotulo: "Aula 21",
        titulo: "Espinoza e a tese “Deus sive Natura”",
        desc: "Aula sobre Espinosa e a fórmula “Deus sive Natura” (“Deus, ou seja, a Natureza”).",
        video: "MpllUngZZXQ",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 21: Espinoza e a tese \"Deus sive Natura\"",
        publicado: "08/09/2014",
        duracao: "1h15",
        diagrams: []
      },
      {
        n: 22,
        rotulo: "Aula 22",
        titulo: "Hobbes e o contrato social",
        desc: "Aula sobre Thomas Hobbes e o contrato social.",
        video: "GK575P79cZM",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 22: Hobbes e o contrato social",
        publicado: "06/12/2014",
        duracao: "1h21",
        diagrams: []
      },
      {
        n: 23,
        rotulo: "Aula 23",
        titulo: "Leibniz",
        desc: "Aula dedicada a Leibniz.",
        video: "2sSK88BqFvI",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 23: Leibniz",
        publicado: "06/12/2014",
        duracao: "1h31",
        diagrams: []
      },
      {
        n: 24,
        rotulo: "Aula 24",
        titulo: "David Hume e o empirismo",
        desc: "Aula sobre David Hume e o empirismo.",
        video: "OkDS2t2i_e4",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 24: David Hume e o Empirismo",
        publicado: "09/12/2014",
        duracao: "1h10",
        diagrams: []
      },
      {
        n: 25,
        rotulo: "Aula 25",
        titulo: "Newton",
        desc: "Aula dedicada a Isaac Newton.",
        video: "EazTKOMyXW4",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 25: Newton",
        publicado: "03/02/2015",
        duracao: "40 min",
        diagrams: []
      },
      {
        n: 26,
        rotulo: "Aula 26",
        titulo: "Kant I",
        desc: "Primeira de duas aulas sobre Immanuel Kant.",
        video: "EqGepw832P4",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 26: Kant I",
        publicado: "11/09/2015",
        duracao: "1h08",
        diagrams: []
      },
      {
        n: 27,
        rotulo: "Aula 27",
        titulo: "Kant II",
        desc: "Segunda aula sobre Immanuel Kant.",
        video: "fnb_gF1UX-M",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 27: Kant II",
        publicado: "03/06/2015",
        duracao: "1h09",
        diagrams: []
      },
      {
        n: 28,
        rotulo: "Aula 28",
        titulo: "Idealismo alemão",
        desc: "Aula sobre o idealismo alemão.",
        video: "pU58FTea_jI",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 28: Idealismo alemão",
        publicado: "09/06/2015",
        duracao: "1h00",
        diagrams: []
      },
      {
        n: 29,
        rotulo: "Aula 29",
        titulo: "Marx",
        desc: "Aula dedicada a Karl Marx.",
        video: "KCThDSiJHr8",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 29: Marx",
        publicado: "20/06/2015",
        duracao: "1h07",
        diagrams: []
      },
      {
        n: 30,
        rotulo: "Aula 30",
        titulo: "Kierkegaard I",
        desc: "Primeira de duas aulas sobre Søren Kierkegaard.",
        video: "XHUiSGO6UsE",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 30: Kierkegaard I",
        publicado: "19/06/2015",
        duracao: "1h02",
        diagrams: []
      },
      {
        n: 31,
        rotulo: "Aula 31",
        titulo: "Kierkegaard II",
        desc: "Segunda aula sobre Søren Kierkegaard.",
        video: "bte44zs5yBc",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 31: Kierkegaard II",
        publicado: "28/09/2015",
        duracao: "1h13",
        diagrams: []
      },
      {
        n: 32,
        rotulo: "Aula 32",
        titulo: "Nietzsche (parte 1)",
        desc: "Primeira de duas partes sobre Friedrich Nietzsche.",
        video: "VLj4AMjIZAI",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 32: Nietzsche parte 1",
        publicado: "04/10/2015",
        duracao: "1h37",
        notaAutoria: "Atribuição provável: a descrição do vídeo não traz o nome do professor, e a aula é atribuída a Henrique Elfes pela série.",
        diagrams: []
      },
      {
        n: 33,
        rotulo: "Aula 32 (parte 2)",
        titulo: "Nietzsche (parte 2)",
        desc: "Segunda parte sobre Friedrich Nietzsche. No canal, as duas partes levam o mesmo número, “Aula 32”.",
        video: "mXTRWp5PeM4",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 32: Nietzsche parte 2",
        publicado: "06/10/2015",
        duracao: "55 min",
        notaAutoria: "Atribuição provável: a descrição do vídeo não traz o nome do professor, e a aula é atribuída a Henrique Elfes pela série.",
        diagrams: []
      },
      {
        n: 34,
        rotulo: "Aula 33",
        titulo: "Tendências filosóficas do final do século XIX",
        desc: "As tendências filosóficas do final do século XIX.",
        video: "JXFuyrIgg0g",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 33: Tendências filosóficas do final do século XIX",
        publicado: "12/10/2015",
        duracao: "1h05",
        diagrams: []
      },
      {
        n: 35,
        rotulo: "Aula 34",
        titulo: "Escola de Frankfurt",
        desc: "Aula sobre a Escola de Frankfurt.",
        video: "9ul44u79I8k",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 34: Escola de Frankfurt",
        publicado: "15/10/2015",
        duracao: "1h08",
        diagrams: []
      },
      {
        n: 36,
        rotulo: "Aula 35",
        titulo: "Personalismo I",
        desc: "Primeira de duas aulas sobre o personalismo.",
        video: "aUqhbVRGkJA",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 35: Personalismo I",
        publicado: "18/10/2015",
        duracao: "1h27",
        diagrams: []
      },
      {
        n: 37,
        rotulo: "Aula 36",
        titulo: "Personalismo II",
        desc: "Segunda aula sobre o personalismo, a última do curso.",
        video: "xudHtt8k4yA",
        professor: "Henrique Elfes",
        tituloCanal: "Aula 36: Personalismo II",
        publicado: "03/11/2015",
        duracao: "1h42",
        diagrams: []
      },
      {
        n: 38,
        rotulo: "Aula avulsa",
        titulo: "Niilismos",
        avulsa: true,
        desc: "Aula avulsa sobre os niilismos, publicada em 2017, depois do fim do curso.",
        video: "ChwPQm5oCYw",
        professor: "Henrique Elfes",
        tituloCanal: "Niilismos",
        publicado: "05/12/2017",
        duracao: "1h23",
        notaAutoria: "A descrição do vídeo não traz o nome do professor; a atribuição vem da série e da restauração do canal Intersectionis, que o credita a Henrique Elfes.",
        diagrams: []
      }
    ]
  },

  'religioes': {
    nome: 'As Grandes Religiões',
    pagina: 'religioes.html',
    contexto: 'A instituição e a data da gravação não são conhecidas.',
    aulas: [
      {
        n: 1,
        rotulo: "Aula 1",
        titulo: "Panteísmo I",
        desc: "Primeira de duas aulas sobre o panteísmo, nome que o professor dava às religiões em que Deus e o mundo se confundem.",
        video: "eH6xL-CRkac",
        professor: "Henrique Elfes",
        tituloCanal: "As grandes religiões: Panteísmo I (aula 01)",
        publicado: "30/01/2016",
        duracao: "1h28",
        diagrams: []
      },
      {
        n: 2,
        rotulo: "Aula 2",
        titulo: "Panteísmo II",
        desc: "Segunda aula sobre o panteísmo.",
        video: "QtKoIMqTeoY",
        professor: "Henrique Elfes",
        tituloCanal: "As grandes religiões: Panteísmo II (aula 02)",
        publicado: "30/01/2016",
        duracao: "1h19",
        diagrams: []
      },
      {
        n: 3,
        rotulo: "Aula 3",
        titulo: "A revolução monoteísta",
        desc: "A passagem do panteísmo ao monoteísmo, que o professor chamava de revolução.",
        video: "aWcnZWFT4sw",
        professor: "Henrique Elfes",
        tituloCanal: "As grandes religiões: A Revolução Monoteísta (aula 03)",
        publicado: "30/01/2016",
        duracao: "1h14",
        diagrams: []
      },
      {
        n: 4,
        rotulo: "Aula 4",
        titulo: "Cristianismo",
        desc: "Aula dedicada ao cristianismo.",
        video: "i9PVlwL480I",
        professor: "Henrique Elfes",
        tituloCanal: "As grandes religiões: Cristianismo (aula 04)",
        publicado: "30/01/2016",
        duracao: "1h26",
        diagrams: []
      },
      {
        n: 5,
        rotulo: "Aula 5",
        titulo: "Islamismo",
        desc: "Aula dedicada ao islamismo.",
        video: "uC3Qxhq-EeM",
        professor: "Henrique Elfes",
        tituloCanal: "As grandes religiões: Islamismo (aula 05)",
        publicado: "30/01/2016",
        duracao: "1h14",
        diagrams: []
      }
    ]
  },

  /* A Pequena História das Grandes Ideias tem páginas estáticas.
     aula.html?curso=grandes-ideias&n=N redireciona para /aulas/<pasta>/. */
  'grandes-ideias': {
    nome: 'Pequena História das Grandes Ideias',
    pagina: 'curso.html',
    pastas: [
      'm1-aula1-o-sagrado', 'm1-aula2-as-religioes', 'm1-aula3-o-pecado',
      'm1-aula4-a-morte', 'm1-aula5-o-destino', 'm1-aula6-a-salvacao',
      'm2-aula1-a-ordem', 'm2-aula2-as-formas', 'm2-aula3-a-materia',
      'm2-aula4-o-movimento', 'm2-aula5-as-causas', 'm2-aula6-o-ser',
      'm3-aula1-a-vida', 'm3-aula2-a-alma', 'm3-aula3-o-corpo',
      'm3-aula4-a-pessoa', 'm3-aula5-a-sociedade'
    ],
    aulas: []
  }
};
