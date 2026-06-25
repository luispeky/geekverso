// Base de conteúdo do GeekVerso — catálogo curado de universos do mundo geek.
// Todo o conteúdo é estático (não depende de banco), o que deixa o site rápido,
// confiável e fácil de publicar.

export type Gradiente = {
  from: string;
  via?: string;
  to: string;
};

export type CategoriaSlug =
  | "herois"
  | "scifi"
  | "fantasia"
  | "anime"
  | "games"
  | "rpg";

export type Categoria = {
  slug: CategoriaSlug;
  nome: string;
  curto: string;
  descricao: string;
  emoji: string;
  gradiente: Gradiente;
};

export type Obra = {
  titulo: string;
  tipo: string;
  ano: string;
};

export type Universo = {
  slug: string;
  nome: string;
  categoria: CategoriaSlug;
  tagline: string;
  resumo: string;
  descricao: string;
  emoji: string;
  gradiente: Gradiente;
  origem: string;
  criador: string;
  midias: string[];
  popularidade: number; // 0-100
  destaque: boolean;
  personagens: string[];
  obras: Obra[];
  curiosidades: string[];
  tags: string[];
};

export type Personagem = {
  nome: string;
  universo: string; // slug do universo
  papel: "Herói" | "Vilão" | "Anti-herói" | "Mentor" | "Lenda";
  emoji: string;
  gradiente: Gradiente;
  descricao: string;
};

// ─────────────────────────────────────────────────────────────────────────────
// Categorias
// ─────────────────────────────────────────────────────────────────────────────

export const categorias: Categoria[] = [
  {
    slug: "herois",
    nome: "Super-Heróis & Quadrinhos",
    curto: "Heróis",
    descricao:
      "Capas, poderes e dilemas morais. Os grandes universos das HQs e seus desdobramentos no cinema e na TV.",
    emoji: "🦸",
    gradiente: { from: "#dc2626", via: "#ea580c", to: "#facc15" },
  },
  {
    slug: "scifi",
    nome: "Ficção Científica & Espaço",
    curto: "Sci-Fi",
    descricao:
      "Galáxias distantes, viagens no tempo, IAs e futuros possíveis. A imaginação científica em sua forma mais épica.",
    emoji: "🚀",
    gradiente: { from: "#0891b2", via: "#2563eb", to: "#1e1b4b" },
  },
  {
    slug: "fantasia",
    nome: "Fantasia & Magia",
    curto: "Fantasia",
    descricao:
      "Mundos de magia, dragões, profecias e jornadas heroicas. Onde o impossível é apenas o começo.",
    emoji: "🐉",
    gradiente: { from: "#15803d", via: "#a16207", to: "#7c2d12" },
  },
  {
    slug: "anime",
    nome: "Anime & Mangá",
    curto: "Anime",
    descricao:
      "Do shounen de ação ao drama psicológico, a cultura japonesa que conquistou o mundo quadro a quadro.",
    emoji: "🌸",
    gradiente: { from: "#db2777", via: "#e11d48", to: "#9333ea" },
  },
  {
    slug: "games",
    nome: "Games & E-Sports",
    curto: "Games",
    descricao:
      "Franquias que definiram gerações de consoles e PCs. Mundos jogáveis que viraram fenômenos culturais.",
    emoji: "🎮",
    gradiente: { from: "#16a34a", via: "#0d9488", to: "#1d4ed8" },
  },
  {
    slug: "rpg",
    nome: "RPG & Tabuleiro",
    curto: "RPG",
    descricao:
      "Dados, cartas e imaginação coletiva. Os sistemas que transformam amigos em heróis (ou vilões) ao redor da mesa.",
    emoji: "🎲",
    gradiente: { from: "#7c3aed", via: "#b91c1c", to: "#1c1917" },
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Universos
// ─────────────────────────────────────────────────────────────────────────────

export const universos: Universo[] = [
  // ── Heróis ──────────────────────────────────────────────────────────────
  {
    slug: "marvel",
    nome: "Universo Marvel",
    categoria: "herois",
    tagline: "Com grandes poderes vêm grandes responsabilidades.",
    resumo:
      "A Casa das Ideias: Vingadores, X-Men, Spider-Man e o maior universo compartilhado da cultura pop.",
    descricao:
      "Nascida nas páginas das HQs em 1939, a Marvel revolucionou os quadrinhos ao criar heróis humanos, falhos e profundamente identificáveis. Do Universo Cinematográfico Marvel (MCU) aos clássicos de Stan Lee, Jack Kirby e Steve Ditko, é o maior fenômeno transmídia da história do entretenimento.",
    emoji: "🕷️",
    gradiente: { from: "#b91c1c", via: "#dc2626", to: "#7f1d1d" },
    origem: "1939 · Quadrinhos",
    criador: "Stan Lee, Jack Kirby & Steve Ditko",
    midias: ["Quadrinhos", "Filmes", "Séries", "Games"],
    popularidade: 100,
    destaque: true,
    personagens: ["Homem-Aranha", "Homem de Ferro", "Thor", "Hulk", "Wolverine"],
    obras: [
      { titulo: "Os Vingadores: Ultimato", tipo: "Filme", ano: "2019" },
      { titulo: "Demolidor", tipo: "Série", ano: "2015" },
      { titulo: "Marvel's Spider-Man", tipo: "Game", ano: "2018" },
    ],
    curiosidades: [
      "Stan Lee fez participações especiais em quase todos os filmes do MCU até seu falecimento em 2018.",
      "Vingadores: Ultimato foi o filme de maior bilheteria da história ao ser lançado.",
      "O Universo Marvel das HQs é oficialmente catalogado como Terra-616.",
    ],
    tags: ["MCU", "Vingadores", "X-Men", "Spider-Man"],
  },
  {
    slug: "dc",
    nome: "Universo DC",
    categoria: "herois",
    tagline: "A esperança em forma de símbolo.",
    resumo:
      "A casa de Superman, Batman e Mulher-Maravilha — a trindade que fundou o conceito de super-herói.",
    descricao:
      "A DC Comics deu ao mundo o primeiro super-herói moderno, Superman, em 1938, e desde então construiu um panteão de ícones quase mitológicos. Sombria com Batman, esperançosa com Superman e épica com a Liga da Justiça, a DC equilibra realismo urbano e grandiosidade divina.",
    emoji: "🦇",
    gradiente: { from: "#1e3a8a", via: "#1d4ed8", to: "#0c1442" },
    origem: "1934 · Quadrinhos",
    criador: "Jerry Siegel, Joe Shuster & Bob Kane",
    midias: ["Quadrinhos", "Filmes", "Séries", "Games", "Animações"],
    popularidade: 96,
    destaque: true,
    personagens: ["Batman", "Superman", "Mulher-Maravilha", "Coringa", "Flash"],
    obras: [
      { titulo: "Batman: O Cavaleiro das Trevas", tipo: "Filme", ano: "2008" },
      { titulo: "Batman: Arkham City", tipo: "Game", ano: "2011" },
      { titulo: "Watchmen", tipo: "HQ", ano: "1986" },
    ],
    curiosidades: [
      "O 'S' no peito do Superman significa 'esperança' em sua língua natal, Kryptoniano.",
      "Coringa nunca teve uma origem oficial definitiva — é proposital.",
      "A sigla DC vem de 'Detective Comics', revista que apresentou o Batman.",
    ],
    tags: ["Liga da Justiça", "Batman", "Superman", "Gotham"],
  },
  {
    slug: "the-boys",
    nome: "The Boys",
    categoria: "herois",
    tagline: "E se os super-heróis fossem os vilões?",
    resumo:
      "Sátira ácida e ultraviolenta sobre celebridades superpoderosas corrompidas pelo poder e pelo marketing.",
    descricao:
      "Baseada na HQ de Garth Ennis, The Boys subverte tudo o que se espera de super-heróis. Os 'Supes' são produtos de uma megacorporação, e um grupo de humanos comuns decide expor sua hipocrisia. Crítica afiada à fama, ao capitalismo e ao culto à imagem.",
    emoji: "💥",
    gradiente: { from: "#991b1b", via: "#1f2937", to: "#0a0a0a" },
    origem: "2006 · Quadrinhos",
    criador: "Garth Ennis & Darick Robertson",
    midias: ["Quadrinhos", "Série"],
    popularidade: 88,
    destaque: false,
    personagens: ["Homelander", "Butcher", "Estrela", "Hughie", "Trem-Bala"],
    obras: [
      { titulo: "The Boys", tipo: "Série", ano: "2019" },
      { titulo: "Gen V", tipo: "Série", ano: "2023" },
      { titulo: "The Boys (HQ)", tipo: "HQ", ano: "2006" },
    ],
    curiosidades: [
      "O personagem Homelander é uma paródia sombria do Superman.",
      "A série da Amazon se tornou uma das mais assistidas do streaming.",
      "Antony Starr improvisou várias das cenas mais perturbadoras do Homelander.",
    ],
    tags: ["Sátira", "Anti-herói", "Streaming"],
  },
  {
    slug: "invincible",
    nome: "Invincible",
    categoria: "herois",
    tagline: "Pense, Mark. PENSE!",
    resumo:
      "A jornada de um adolescente que herda poderes do herói mais forte da Terra — e descobre uma verdade brutal.",
    descricao:
      "Criada por Robert Kirkman (o mesmo de The Walking Dead), Invincible começa como uma história clássica de amadurecimento e explode em uma das narrativas super-heroicas mais violentas e emocionais já feitas. A animação da Amazon trouxe a HQ a um novo patamar de popularidade.",
    emoji: "🩸",
    gradiente: { from: "#2563eb", via: "#facc15", to: "#1e40af" },
    origem: "2003 · Quadrinhos",
    criador: "Robert Kirkman & Cory Walker",
    midias: ["Quadrinhos", "Animação"],
    popularidade: 84,
    destaque: false,
    personagens: ["Mark Grayson", "Omni-Man", "Atom Eve", "Allen", "Cecil"],
    obras: [
      { titulo: "Invincible", tipo: "Animação", ano: "2021" },
      { titulo: "Invincible (HQ)", tipo: "HQ", ano: "2003" },
    ],
    curiosidades: [
      "A HQ completa tem 144 edições com uma narrativa fechada do início ao fim.",
      "J.K. Simmons (o J. Jonah Jameson dos filmes) dubla Omni-Man.",
      "A cena de abertura da série virou um dos memes mais conhecidos da internet.",
    ],
    tags: ["Animação", "Image Comics", "Drama"],
  },

  // ── Sci-Fi ──────────────────────────────────────────────────────────────
  {
    slug: "star-wars",
    nome: "Star Wars",
    categoria: "scifi",
    tagline: "Que a Força esteja com você.",
    resumo:
      "A saga espacial definitiva: Jedi, Sith, sabres de luz e o eterno conflito entre o bem e o mal numa galáxia muito, muito distante.",
    descricao:
      "Criada por George Lucas em 1977, Star Wars transformou o cinema e fundou a moderna cultura geek. Com a mística da Força, batalhas espaciais épicas e arquétipos atemporais, a franquia se expandiu por filmes, séries, games e uma legião de fãs em todo o planeta.",
    emoji: "⚔️",
    gradiente: { from: "#1c1917", via: "#1d4ed8", to: "#000000" },
    origem: "1977 · Cinema",
    criador: "George Lucas",
    midias: ["Filmes", "Séries", "Games", "Quadrinhos"],
    popularidade: 99,
    destaque: true,
    personagens: ["Darth Vader", "Luke Skywalker", "Yoda", "Han Solo", "Grogu"],
    obras: [
      { titulo: "O Império Contra-Ataca", tipo: "Filme", ano: "1980" },
      { titulo: "The Mandalorian", tipo: "Série", ano: "2019" },
      { titulo: "Jedi: Fallen Order", tipo: "Game", ano: "2019" },
    ],
    curiosidades: [
      "A frase 'Eu sou seu pai' é uma das mais citadas (e mal citadas) do cinema.",
      "Yoda fala de forma invertida porque Lucas queria que suas falas soassem mais sábias.",
      "O som do sabre de luz mistura o zumbido de projetores antigos e uma TV.",
    ],
    tags: ["Jedi", "Sith", "A Força", "Mandaloriano"],
  },
  {
    slug: "star-trek",
    nome: "Star Trek",
    categoria: "scifi",
    tagline: "Explorar corajosamente onde ninguém jamais esteve.",
    resumo:
      "A utopia espacial otimista: a Federação, a Enterprise e a exploração pacífica do cosmos em nome do conhecimento.",
    descricao:
      "Criada por Gene Roddenberry em 1966, Star Trek imaginou um futuro de cooperação, diversidade e curiosidade científica. Mais do que aventura, é uma reflexão filosófica sobre ética, política e o que significa ser humano — pioneira em representatividade na TV.",
    emoji: "🖖",
    gradiente: { from: "#0e7490", via: "#1e40af", to: "#0c0a09" },
    origem: "1966 · Televisão",
    criador: "Gene Roddenberry",
    midias: ["Séries", "Filmes", "Games"],
    popularidade: 86,
    destaque: false,
    personagens: ["Spock", "Capitão Kirk", "Picard", "Data", "Worf"],
    obras: [
      { titulo: "A Nova Geração", tipo: "Série", ano: "1987" },
      { titulo: "Star Trek (2009)", tipo: "Filme", ano: "2009" },
      { titulo: "Star Trek Online", tipo: "Game", ano: "2010" },
    ],
    curiosidades: [
      "Mostrou um dos primeiros beijos inter-raciais da TV americana, em 1968.",
      "O comunicador da série inspirou o design dos primeiros celulares flip.",
      "A saudação Vulcana 'vida longa e próspera' veio de uma bênção judaica.",
    ],
    tags: ["Federação", "Enterprise", "Vulcano"],
  },
  {
    slug: "dune",
    nome: "Duna",
    categoria: "scifi",
    tagline: "O medo é o assassino da mente.",
    resumo:
      "Política, religião, ecologia e especiarias num deserto interestelar. A space opera mais influente da literatura.",
    descricao:
      "O romance de Frank Herbert (1965) é considerado o maior livro de ficção científica já escrito. Em Arrakis, o planeta deserto fonte da Especiaria, se entrelaçam impérios feudais, profecias messiânicas e uma das críticas ambientais mais profundas do gênero — relançado ao mainstream pelos filmes de Denis Villeneuve.",
    emoji: "🏜️",
    gradiente: { from: "#b45309", via: "#92400e", to: "#1c1917" },
    origem: "1965 · Literatura",
    criador: "Frank Herbert",
    midias: ["Livros", "Filmes", "Games"],
    popularidade: 83,
    destaque: false,
    personagens: ["Paul Atreides", "Chani", "Barão Harkonnen", "Duncan", "Lady Jessica"],
    obras: [
      { titulo: "Duna: Parte Dois", tipo: "Filme", ano: "2024" },
      { titulo: "Duna (livro)", tipo: "Livro", ano: "1965" },
      { titulo: "Dune: Spice Wars", tipo: "Game", ano: "2023" },
    ],
    curiosidades: [
      "Os vermes da areia inspiraram criaturas de incontáveis games e filmes.",
      "Frank Herbert se inspirou nas dunas do Oregon para criar Arrakis.",
      "A franquia influenciou diretamente Star Wars, especialmente o planeta Tatooine.",
    ],
    tags: ["Space Opera", "Arrakis", "Especiaria"],
  },
  {
    slug: "matrix",
    nome: "Matrix",
    categoria: "scifi",
    tagline: "A pílula vermelha ou a azul?",
    resumo:
      "Realidade simulada, filosofia e ação revolucionária. O cyberpunk que redefiniu o blockbuster.",
    descricao:
      "Lançado em 1999 pelas irmãs Wachowski, Matrix uniu filosofia, mitologia e efeitos visuais inéditos (o 'bullet time') numa história sobre realidade, controle e liberdade. Tornou-se referência absoluta tanto na cultura pop quanto em debates acadêmicos.",
    emoji: "💊",
    gradiente: { from: "#14532d", via: "#052e16", to: "#000000" },
    origem: "1999 · Cinema",
    criador: "Lana & Lilly Wachowski",
    midias: ["Filmes", "Games", "Animações"],
    popularidade: 81,
    destaque: false,
    personagens: ["Neo", "Trinity", "Morpheus", "Agente Smith", "Oráculo"],
    obras: [
      { titulo: "Matrix", tipo: "Filme", ano: "1999" },
      { titulo: "Animatrix", tipo: "Animação", ano: "2003" },
      { titulo: "The Matrix Awakens", tipo: "Game", ano: "2021" },
    ],
    curiosidades: [
      "O efeito 'bullet time' usou mais de 120 câmeras disparando em sequência.",
      "O código verde que cai na tela são receitas de sushi digitalizadas.",
      "Keanu Reeves estudou meses de kung fu para as cenas de luta.",
    ],
    tags: ["Cyberpunk", "Simulação", "Bullet Time"],
  },
  {
    slug: "stranger-things",
    nome: "Stranger Things",
    categoria: "scifi",
    tagline: "Amigos não mentem.",
    resumo:
      "Nostalgia oitentista, terror sobrenatural e o Mundo Invertido. O fenômeno geek da era streaming.",
    descricao:
      "Criada pelos Irmãos Duffer em 2016, Stranger Things é uma carta de amor aos anos 80 — Spielberg, Stephen King e D&D em uma mistura de horror, ficção científica e amizade. Tornou-se um dos maiores fenômenos culturais da Netflix.",
    emoji: "🔦",
    gradiente: { from: "#b91c1c", via: "#7f1d1d", to: "#0c0a09" },
    origem: "2016 · Streaming",
    criador: "Irmãos Duffer",
    midias: ["Série", "Games", "Quadrinhos"],
    popularidade: 85,
    destaque: false,
    personagens: ["Eleven", "Mike", "Dustin", "Hopper", "Vecna"],
    obras: [
      { titulo: "Stranger Things", tipo: "Série", ano: "2016" },
      { titulo: "Stranger Things 3: The Game", tipo: "Game", ano: "2019" },
    ],
    curiosidades: [
      "Os monstros foram batizados com termos de Dungeons & Dragons, como Demogorgon.",
      "A música 'Running Up That Hill' voltou às paradas 37 anos depois graças à série.",
      "Eleven foi inspirada em experimentos reais da Guerra Fria, como o Projeto MKUltra.",
    ],
    tags: ["Anos 80", "Mundo Invertido", "Netflix"],
  },

  // ── Fantasia ────────────────────────────────────────────────────────────
  {
    slug: "senhor-dos-aneis",
    nome: "O Senhor dos Anéis",
    categoria: "fantasia",
    tagline: "Um Anel para a todos governar.",
    resumo:
      "A Terra-média de Tolkien: a obra que fundou a fantasia moderna com elfos, anões, hobbits e a luta contra o mal absoluto.",
    descricao:
      "Escrita por J.R.R. Tolkien e publicada nos anos 1950, a trilogia construiu o mais detalhado mundo fantástico já criado — com línguas, mapas e mitologias próprias. A adaptação de Peter Jackson elevou a fantasia épica ao ápice do cinema, conquistando 17 Oscars no total.",
    emoji: "💍",
    gradiente: { from: "#a16207", via: "#15803d", to: "#1c1917" },
    origem: "1954 · Literatura",
    criador: "J.R.R. Tolkien",
    midias: ["Livros", "Filmes", "Games", "Séries"],
    popularidade: 95,
    destaque: true,
    personagens: ["Frodo", "Gandalf", "Aragorn", "Gollum", "Legolas"],
    obras: [
      { titulo: "O Retorno do Rei", tipo: "Filme", ano: "2003" },
      { titulo: "Shadow of Mordor", tipo: "Game", ano: "2014" },
      { titulo: "Os Anéis de Poder", tipo: "Série", ano: "2022" },
    ],
    curiosidades: [
      "Tolkien criou línguas élficas completas antes mesmo de escrever a história.",
      "O Retorno do Rei venceu todos os 11 Oscars a que foi indicado.",
      "Gollum foi um marco da captura de movimento, interpretado por Andy Serkis.",
    ],
    tags: ["Terra-média", "Hobbits", "Tolkien", "Épico"],
  },
  {
    slug: "harry-potter",
    nome: "Harry Potter",
    categoria: "fantasia",
    tagline: "Você é um bruxo, Harry.",
    resumo:
      "Hogwarts, magia e amizade. A saga que fez uma geração inteira sonhar em receber uma carta de aceitação.",
    descricao:
      "A série de J.K. Rowling acompanha um garoto órfão que descobre ser um bruxo e enfrenta o terrível Lord Voldemort. Com sete livros e oito filmes, o Mundo Bruxo se expandiu em parques, games e peças, virando um dos maiores fenômenos literários da história.",
    emoji: "⚡",
    gradiente: { from: "#7f1d1d", via: "#a16207", to: "#1c1917" },
    origem: "1997 · Literatura",
    criador: "J.K. Rowling",
    midias: ["Livros", "Filmes", "Games", "Parques"],
    popularidade: 94,
    destaque: true,
    personagens: ["Harry Potter", "Hermione", "Ron", "Dumbledore", "Voldemort"],
    obras: [
      { titulo: "A Pedra Filosofal", tipo: "Filme", ano: "2001" },
      { titulo: "Hogwarts Legacy", tipo: "Game", ano: "2023" },
      { titulo: "As Relíquias da Morte", tipo: "Livro", ano: "2007" },
    ],
    curiosidades: [
      "O nome 'Hogwarts' surgiu de uma planta que Rowling viu num jardim botânico.",
      "Hogwarts Legacy se tornou o jogo mais vendido de 2023.",
      "Há quatro casas em Hogwarts, cada uma representando um elemento e um valor.",
    ],
    tags: ["Hogwarts", "Magia", "Mundo Bruxo"],
  },
  {
    slug: "game-of-thrones",
    nome: "Game of Thrones",
    categoria: "fantasia",
    tagline: "Quando você joga o jogo dos tronos, você vence ou morre.",
    resumo:
      "Intriga política brutal, dragões e o inverno chegando. A fantasia adulta que dominou a TV mundial.",
    descricao:
      "Baseada nos livros 'As Crônicas de Gelo e Fogo' de George R.R. Martin, a série da HBO trouxe uma fantasia sombria, imprevisível e politicamente complexa. Westeros se tornou sinônimo de reviravoltas chocantes e de um dos maiores fenômenos televisivos de todos os tempos.",
    emoji: "🐺",
    gradiente: { from: "#374151", via: "#7f1d1d", to: "#0c0a09" },
    origem: "1996 · Literatura",
    criador: "George R.R. Martin",
    midias: ["Livros", "Séries", "Games"],
    popularidade: 90,
    destaque: false,
    personagens: ["Jon Snow", "Daenerys", "Tyrion", "Arya Stark", "Night King"],
    obras: [
      { titulo: "Game of Thrones", tipo: "Série", ano: "2011" },
      { titulo: "House of the Dragon", tipo: "Série", ano: "2022" },
      { titulo: "A Guerra dos Tronos", tipo: "Livro", ano: "1996" },
    ],
    curiosidades: [
      "A 'Red Wedding' fez milhões de fãs reagirem em vídeos que viralizaram.",
      "Os dragões foram inspirados em aviões de caça para parecerem ágeis.",
      "George R.R. Martin ainda não terminou o último livro da saga original.",
    ],
    tags: ["Westeros", "Dragões", "HBO"],
  },
  {
    slug: "the-witcher",
    nome: "The Witcher",
    categoria: "fantasia",
    tagline: "Mal é mal, Stregobor. Menor, maior, médio... é tudo igual.",
    resumo:
      "Geralt de Rívia, o caçador de monstros mutante, num mundo cinzento de escolhas morais difíceis.",
    descricao:
      "Criada pelo polonês Andrzej Sapkowski, a saga literária ganhou fama mundial com os games da CD Projekt Red, especialmente The Witcher 3, considerado um dos maiores RPGs já feitos. Depois veio a série da Netflix, consolidando o Continente como um dos universos de fantasia mais ricos da atualidade.",
    emoji: "🐺",
    gradiente: { from: "#44403c", via: "#a16207", to: "#1c1917" },
    origem: "1993 · Literatura",
    criador: "Andrzej Sapkowski",
    midias: ["Livros", "Games", "Série"],
    popularidade: 87,
    destaque: false,
    personagens: ["Geralt de Rívia", "Yennefer", "Ciri", "Jaskier", "Triss"],
    obras: [
      { titulo: "The Witcher 3: Wild Hunt", tipo: "Game", ano: "2015" },
      { titulo: "The Witcher", tipo: "Série", ano: "2019" },
      { titulo: "O Último Desejo", tipo: "Livro", ano: "1993" },
    ],
    curiosidades: [
      "The Witcher 3 ganhou mais de 250 prêmios de Jogo do Ano.",
      "A música 'Toss a Coin to Your Witcher' viralizou e entrou em paradas musicais.",
      "Geralt é um 'witcher', mutante criado para caçar monstros desde criança.",
    ],
    tags: ["Geralt", "RPG", "Continente"],
  },

  // ── Anime ───────────────────────────────────────────────────────────────
  {
    slug: "one-piece",
    nome: "One Piece",
    categoria: "anime",
    tagline: "Eu vou ser o Rei dos Piratas!",
    resumo:
      "A maior aventura pirata dos mangás: liberdade, amizade e a busca pelo lendário tesouro One Piece.",
    descricao:
      "Criada por Eiichiro Oda em 1997, One Piece é o mangá mais vendido da história. Acompanha Monkey D. Luffy e os Piratas do Chapéu de Palha numa jornada épica pelos mares em busca do tesouro definitivo, com worldbuilding gigantesco e emoção em cada arco.",
    emoji: "🏴‍☠️",
    gradiente: { from: "#dc2626", via: "#f59e0b", to: "#1e3a8a" },
    origem: "1997 · Mangá",
    criador: "Eiichiro Oda",
    midias: ["Mangá", "Anime", "Games", "Série"],
    popularidade: 98,
    destaque: true,
    personagens: ["Luffy", "Zoro", "Nami", "Sanji", "Shanks"],
    obras: [
      { titulo: "One Piece (anime)", tipo: "Anime", ano: "1999" },
      { titulo: "One Piece (live-action)", tipo: "Série", ano: "2023" },
      { titulo: "One Piece (mangá)", tipo: "Mangá", ano: "1997" },
    ],
    curiosidades: [
      "É o mangá mais vendido da história, com mais de 500 milhões de cópias.",
      "Eiichiro Oda já revelou que sabe o final da história desde o começo.",
      "O anime passou de 1000 episódios e continua em produção.",
    ],
    tags: ["Piratas", "Shounen", "Chapéu de Palha"],
  },
  {
    slug: "naruto",
    nome: "Naruto",
    categoria: "anime",
    tagline: "Acredite!",
    resumo:
      "A jornada de um ninja órfão que sonha em ser reconhecido e se tornar o líder de sua vila.",
    descricao:
      "Criado por Masashi Kishimoto, Naruto acompanha um jovem ninja excluído que carrega uma raposa de nove caudas selada dentro de si. Entre jutsus, batalhas e laços de amizade, a obra se tornou um dos pilares do shounen moderno e influenciou gerações de fãs no Ocidente.",
    emoji: "🍥",
    gradiente: { from: "#ea580c", via: "#f59e0b", to: "#1e3a8a" },
    origem: "1999 · Mangá",
    criador: "Masashi Kishimoto",
    midias: ["Mangá", "Anime", "Games"],
    popularidade: 93,
    destaque: false,
    personagens: ["Naruto", "Sasuke", "Sakura", "Kakashi", "Itachi"],
    obras: [
      { titulo: "Naruto Shippuden", tipo: "Anime", ano: "2007" },
      { titulo: "Naruto Ultimate Ninja Storm 4", tipo: "Game", ano: "2016" },
      { titulo: "Boruto", tipo: "Anime", ano: "2017" },
    ],
    curiosidades: [
      "O gesto das mãos para os jutsus é baseado no Kuji-in, prática espiritual real.",
      "Kishimoto quase fez Naruto sobre culinária antes de optar por ninjas.",
      "O 'Naruto run' virou um meme global da cultura da internet.",
    ],
    tags: ["Ninja", "Shounen", "Konoha"],
  },
  {
    slug: "dragon-ball",
    nome: "Dragon Ball",
    categoria: "anime",
    tagline: "Kamehameha!",
    resumo:
      "O shounen que definiu o gênero: artes marciais, transformações lendárias e a busca pelas Esferas do Dragão.",
    descricao:
      "Criado por Akira Toriyama em 1984, Dragon Ball é o avô dos animes de luta. A saga de Goku, do garoto de cauda de macaco ao maior guerreiro do universo, popularizou os power-ups, os gritos de transformação e as batalhas que destroem planetas — moldando praticamente todo o shounen que veio depois.",
    emoji: "🐉",
    gradiente: { from: "#f59e0b", via: "#ea580c", to: "#1e40af" },
    origem: "1984 · Mangá",
    criador: "Akira Toriyama",
    midias: ["Mangá", "Anime", "Games"],
    popularidade: 96,
    destaque: true,
    personagens: ["Goku", "Vegeta", "Freeza", "Gohan", "Piccolo"],
    obras: [
      { titulo: "Dragon Ball Z", tipo: "Anime", ano: "1989" },
      { titulo: "Dragon Ball FighterZ", tipo: "Game", ano: "2018" },
      { titulo: "Dragon Ball Super", tipo: "Anime", ano: "2015" },
    ],
    curiosidades: [
      "Goku é inspirado no Rei Macaco da lenda chinesa 'Jornada ao Oeste'.",
      "O grito de transformação em Super Saiyajin é um marco da cultura anime.",
      "Akira Toriyama também desenhou os personagens dos jogos Dragon Quest e Chrono Trigger.",
    ],
    tags: ["Saiyajin", "Shounen", "Goku"],
  },
  {
    slug: "attack-on-titan",
    nome: "Attack on Titan",
    categoria: "anime",
    tagline: "Lute. Se você vencer, vive. Se perder, morre.",
    resumo:
      "Humanidade cercada por muralhas, titãs devoradores e uma das tramas mais reviravoltadas dos animes.",
    descricao:
      "Criado por Hajime Isayama, Shingeki no Kyojin começa como uma luta desesperada pela sobrevivência contra titãs gigantes e se transforma numa complexa reflexão sobre liberdade, guerra e ciclos de ódio. Aclamado mundialmente por seu roteiro implacável e seu final controverso.",
    emoji: "🗡️",
    gradiente: { from: "#7f1d1d", via: "#44403c", to: "#0c0a09" },
    origem: "2009 · Mangá",
    criador: "Hajime Isayama",
    midias: ["Mangá", "Anime", "Games"],
    popularidade: 92,
    destaque: false,
    personagens: ["Eren", "Mikasa", "Levi", "Armin", "Reiner"],
    obras: [
      { titulo: "Attack on Titan", tipo: "Anime", ano: "2013" },
      { titulo: "A.O.T. 2", tipo: "Game", ano: "2018" },
    ],
    curiosidades: [
      "O Esquadrão de Levi se tornou um dos personagens mais populares da cultura otaku.",
      "Isayama se inspirou em uma experiência tensa num cibercafé para criar a obra.",
      "O equipamento de manobras 3D é uma das ideias de ação mais originais dos animes.",
    ],
    tags: ["Titãs", "Seinen", "Muralhas"],
  },
  {
    slug: "demon-slayer",
    nome: "Demon Slayer",
    categoria: "anime",
    tagline: "Coloque seu coração em chamas.",
    resumo:
      "Um caçador de demônios busca curar a irmã amaldiçoada. Animação de tirar o fôlego e emoção pura.",
    descricao:
      "Kimetsu no Yaiba, de Koyoharu Gotouge, conta a história de Tanjiro, que se torna um caçador de demônios após sua família ser massacrada. Famoso pela animação espetacular do estúdio ufotable, virou um fenômeno mundial — seu filme 'Mugen Train' quebrou recordes de bilheteria no Japão.",
    emoji: "🌊",
    gradiente: { from: "#0891b2", via: "#15803d", to: "#1c1917" },
    origem: "2016 · Mangá",
    criador: "Koyoharu Gotouge",
    midias: ["Mangá", "Anime", "Games"],
    popularidade: 89,
    destaque: false,
    personagens: ["Tanjiro", "Nezuko", "Zenitsu", "Inosuke", "Rengoku"],
    obras: [
      { titulo: "Demon Slayer", tipo: "Anime", ano: "2019" },
      { titulo: "Mugen Train", tipo: "Filme", ano: "2020" },
      { titulo: "The Hinokami Chronicles", tipo: "Game", ano: "2021" },
    ],
    curiosidades: [
      "Mugen Train se tornou o filme de maior bilheteria da história do Japão.",
      "As 'respirações' de combate têm coreografias inspiradas em danças tradicionais.",
      "A animação da água do Tanjiro virou referência visual no mundo todo.",
    ],
    tags: ["Demônios", "Shounen", "ufotable"],
  },
  {
    slug: "jujutsu-kaisen",
    nome: "Jujutsu Kaisen",
    categoria: "anime",
    tagline: "Que termine com você.",
    resumo:
      "Feiticeiros enfrentam maldições nascidas de emoções negativas. O shounen sombrio da nova geração.",
    descricao:
      "Criado por Gege Akutami, Jujutsu Kaisen mistura ação sobrenatural, horror e humor numa trama sobre energia amaldiçoada. Com batalhas estilosas e personagens carismáticos como Gojo Satoru, tornou-se um dos animes mais populares da década.",
    emoji: "👁️",
    gradiente: { from: "#1e40af", via: "#6b21a8", to: "#0c0a09" },
    origem: "2018 · Mangá",
    criador: "Gege Akutami",
    midias: ["Mangá", "Anime", "Games"],
    popularidade: 88,
    destaque: false,
    personagens: ["Yuji Itadori", "Gojo Satoru", "Megumi", "Nobara", "Sukuna"],
    obras: [
      { titulo: "Jujutsu Kaisen", tipo: "Anime", ano: "2020" },
      { titulo: "Jujutsu Kaisen 0", tipo: "Filme", ano: "2021" },
    ],
    curiosidades: [
      "Gojo Satoru se tornou um dos personagens mais amados (e desejados) dos animes.",
      "As lutas usam 'expansões de domínio', um dos conceitos de poder mais comentados.",
      "O autor é fã declarado de Naruto, Bleach e Hunter x Hunter.",
    ],
    tags: ["Maldições", "Shounen", "Feiticeiros"],
  },
  {
    slug: "death-note",
    nome: "Death Note",
    categoria: "anime",
    tagline: "Eu sou a justiça.",
    resumo:
      "Um caderno que mata, um gênio com complexo de deus e o duelo mental mais eletrizante dos animes.",
    descricao:
      "Escrito por Tsugumi Ohba e ilustrado por Takeshi Obata, Death Note é um thriller psicológico sobre Light Yagami, um estudante que encontra um caderno capaz de matar qualquer pessoa cujo nome seja escrito nele. O jogo de gato e rato com o detetive L é um dos enredos mais aclamados do gênero.",
    emoji: "📓",
    gradiente: { from: "#1c1917", via: "#7f1d1d", to: "#000000" },
    origem: "2003 · Mangá",
    criador: "Tsugumi Ohba & Takeshi Obata",
    midias: ["Mangá", "Anime", "Filmes"],
    popularidade: 90,
    destaque: false,
    personagens: ["Light Yagami", "L", "Ryuk", "Misa", "Near"],
    obras: [
      { titulo: "Death Note", tipo: "Anime", ano: "2006" },
      { titulo: "Death Note (mangá)", tipo: "Mangá", ano: "2003" },
    ],
    curiosidades: [
      "O confronto intelectual entre Light e L é estudado até em aulas de roteiro.",
      "Os shinigami (deuses da morte) são apaixonados por maçãs.",
      "O mangá foi temporariamente banido em algumas escolas e países.",
    ],
    tags: ["Thriller", "Psicológico", "Shinigami"],
  },

  // ── Games ───────────────────────────────────────────────────────────────
  {
    slug: "zelda",
    nome: "The Legend of Zelda",
    categoria: "games",
    tagline: "É perigoso ir sozinho. Leve isto.",
    resumo:
      "A maior franquia de aventura dos games: Hyrule, a Trifoça e a eterna jornada de Link para salvar a princesa.",
    descricao:
      "Criada por Shigeru Miyamoto em 1986, Zelda definiu o gênero de ação e aventura. De Ocarina of Time a Breath of the Wild, a série é sinônimo de exploração, criatividade e design de mundos que redefinem o que um jogo pode ser — referência absoluta da Nintendo.",
    emoji: "🗡️",
    gradiente: { from: "#15803d", via: "#a16207", to: "#1e3a8a" },
    origem: "1986 · Game",
    criador: "Shigeru Miyamoto",
    midias: ["Games", "Quadrinhos", "Filme (em produção)"],
    popularidade: 94,
    destaque: true,
    personagens: ["Link", "Zelda", "Ganondorf", "Navi", "Impa"],
    obras: [
      { titulo: "Breath of the Wild", tipo: "Game", ano: "2017" },
      { titulo: "Ocarina of Time", tipo: "Game", ano: "1998" },
      { titulo: "Tears of the Kingdom", tipo: "Game", ano: "2023" },
    ],
    curiosidades: [
      "Link é canhoto na maioria dos jogos — exceto na versão Wii de Twilight Princess.",
      "Breath of the Wild revolucionou o design de mundo aberto na indústria.",
      "A própria 'Zelda' é a princesa; muitos fãs confundem com o nome do herói.",
    ],
    tags: ["Hyrule", "Nintendo", "Aventura"],
  },
  {
    slug: "super-mario",
    nome: "Super Mario",
    categoria: "games",
    tagline: "It's-a me, Mario!",
    resumo:
      "O encanador mais famoso do mundo: o personagem que salvou os videogames e virou ícone cultural global.",
    descricao:
      "Criado por Shigeru Miyamoto em 1985, Super Mario Bros. resgatou a indústria de games após a crise de 1983 e estabeleceu a linguagem do platformer. Mario é o personagem mais reconhecível dos videogames e estrela a franquia mais vendida da história.",
    emoji: "🍄",
    gradiente: { from: "#dc2626", via: "#2563eb", to: "#16a34a" },
    origem: "1985 · Game",
    criador: "Shigeru Miyamoto",
    midias: ["Games", "Filme", "Parques"],
    popularidade: 97,
    destaque: true,
    personagens: ["Mario", "Luigi", "Princesa Peach", "Bowser", "Yoshi"],
    obras: [
      { titulo: "Super Mario Bros.", tipo: "Game", ano: "1985" },
      { titulo: "Super Mario Odyssey", tipo: "Game", ano: "2017" },
      { titulo: "Super Mario Bros. - O Filme", tipo: "Filme", ano: "2023" },
    ],
    curiosidades: [
      "Mario era chamado de 'Jumpman' e aparecia em Donkey Kong, em 1981.",
      "O bigode foi criado porque os pixels não permitiam desenhar uma boca.",
      "O filme de 2023 arrecadou mais de 1,3 bilhão de dólares.",
    ],
    tags: ["Nintendo", "Plataforma", "Cogumelo Reino"],
  },
  {
    slug: "elden-ring",
    nome: "Elden Ring & Souls",
    categoria: "games",
    tagline: "Levante-se, Maculado.",
    resumo:
      "Os RPGs implacáveis da FromSoftware: dificuldade lendária, lore enigmática e mundos de dar arrepios.",
    descricao:
      "Dirigido por Hidetaka Miyazaki, o universo 'Souls' (Dark Souls, Bloodborne, Elden Ring) redefiniu o RPG de ação com combate punitivo e recompensador, narrativa ambiental e design de mundo genial. Elden Ring, com roteiro de George R.R. Martin, levou a fórmula ao mundo aberto e ganhou Jogo do Ano.",
    emoji: "💀",
    gradiente: { from: "#a16207", via: "#44403c", to: "#0c0a09" },
    origem: "2009 · Game",
    criador: "Hidetaka Miyazaki · FromSoftware",
    midias: ["Games"],
    popularidade: 91,
    destaque: false,
    personagens: ["Maculado", "Malenia", "Radahn", "Ranni", "Gwyn"],
    obras: [
      { titulo: "Elden Ring", tipo: "Game", ano: "2022" },
      { titulo: "Dark Souls", tipo: "Game", ano: "2011" },
      { titulo: "Bloodborne", tipo: "Game", ano: "2015" },
    ],
    curiosidades: [
      "'Git gud' (fique bom) virou bordão da comunidade pela dificuldade dos jogos.",
      "George R.R. Martin escreveu a mitologia ancestral de Elden Ring.",
      "Malenia é considerada uma das chefes mais difíceis da história dos games.",
    ],
    tags: ["Soulslike", "FromSoftware", "Mundo Aberto"],
  },
  {
    slug: "god-of-war",
    nome: "God of War",
    categoria: "games",
    tagline: "Não seja como eu, garoto.",
    resumo:
      "Kratos, o fantasma de Esparta, da fúria contra os deuses gregos à paternidade na mitologia nórdica.",
    descricao:
      "Exclusivo da PlayStation, God of War começou como um épico violento de vingança contra o Olimpo e renasceu em 2018 como uma comovente história sobre paternidade entre os deuses nórdicos. Considerado um dos pilares dos jogos cinematográficos modernos.",
    emoji: "🪓",
    gradiente: { from: "#991b1b", via: "#44403c", to: "#0c0a09" },
    origem: "2005 · Game",
    criador: "David Jaffe · Santa Monica Studio",
    midias: ["Games"],
    popularidade: 89,
    destaque: false,
    personagens: ["Kratos", "Atreus", "Mimir", "Baldur", "Freya"],
    obras: [
      { titulo: "God of War (2018)", tipo: "Game", ano: "2018" },
      { titulo: "God of War Ragnarök", tipo: "Game", ano: "2022" },
    ],
    curiosidades: [
      "God of War (2018) foi filmado como um único plano-sequência sem cortes visíveis.",
      "O Machado Leviatã se tornou um dos itens mais icônicos dos games.",
      "Kratos é um dos poucos personagens a enfrentar dois panteões mitológicos.",
    ],
    tags: ["Mitologia", "PlayStation", "Kratos"],
  },
  {
    slug: "pokemon",
    nome: "Pokémon",
    categoria: "games",
    tagline: "Gotta catch 'em all!",
    resumo:
      "Capturar, treinar e batalhar com criaturas. A maior franquia de mídia do mundo em faturamento.",
    descricao:
      "Criado por Satoshi Tajiri em 1996, Pokémon nasceu da paixão de infância por colecionar insetos. Games, anime, cards e brinquedos formaram a franquia de maior faturamento da história — maior que Star Wars e Marvel —, atravessando gerações com Pikachu como rosto global.",
    emoji: "⚡",
    gradiente: { from: "#f59e0b", via: "#dc2626", to: "#1e40af" },
    origem: "1996 · Game",
    criador: "Satoshi Tajiri · Game Freak",
    midias: ["Games", "Anime", "Cards", "Filmes"],
    popularidade: 95,
    destaque: true,
    personagens: ["Pikachu", "Ash", "Charizard", "Mewtwo", "Eevee"],
    obras: [
      { titulo: "Pokémon Vermelho & Azul", tipo: "Game", ano: "1996" },
      { titulo: "Pokémon GO", tipo: "Game", ano: "2016" },
      { titulo: "Detetive Pikachu", tipo: "Filme", ano: "2019" },
    ],
    curiosidades: [
      "Pokémon é a franquia de mídia de maior faturamento de todos os tempos.",
      "Pokémon GO levou milhões de pessoas às ruas em 2016 com realidade aumentada.",
      "Existem mais de 1000 espécies de Pokémon catalogadas até hoje.",
    ],
    tags: ["Pikachu", "Nintendo", "TCG"],
  },
  {
    slug: "minecraft",
    nome: "Minecraft",
    categoria: "games",
    tagline: "Quebre, construa, sobreviva.",
    resumo:
      "O game de blocos infinitos: criatividade sem limites e o jogo mais vendido da história.",
    descricao:
      "Criado por Markus 'Notch' Persson em 2011, Minecraft é um sandbox onde os jogadores constroem, exploram e sobrevivem em mundos gerados proceduralmente. Com mais de 300 milhões de cópias vendidas, virou ferramenta educacional, palco de criadores e o jogo mais vendido de todos os tempos.",
    emoji: "🧱",
    gradiente: { from: "#16a34a", via: "#15803d", to: "#44403c" },
    origem: "2011 · Game",
    criador: "Markus Persson · Mojang",
    midias: ["Games", "Filme"],
    popularidade: 93,
    destaque: false,
    personagens: ["Steve", "Alex", "Creeper", "Enderman", "Ender Dragon"],
    obras: [
      { titulo: "Minecraft", tipo: "Game", ano: "2011" },
      { titulo: "Minecraft Dungeons", tipo: "Game", ano: "2020" },
      { titulo: "Um Filme Minecraft", tipo: "Filme", ano: "2025" },
    ],
    curiosidades: [
      "É o jogo mais vendido da história, com mais de 300 milhões de cópias.",
      "O som do Creeper explodindo é um dos efeitos mais reconhecíveis dos games.",
      "Minecraft é usado em escolas para ensinar programação e arquitetura.",
    ],
    tags: ["Sandbox", "Criatividade", "Blocos"],
  },
  {
    slug: "cyberpunk-2077",
    nome: "Cyberpunk 2077",
    categoria: "games",
    tagline: "Acorda, samurai. Temos uma cidade para queimar.",
    resumo:
      "Night City: neon, implantes cibernéticos e megacorporações. O futuro distópico em RPG de mundo aberto.",
    descricao:
      "Desenvolvido pela CD Projekt Red e baseado no RPG de mesa de Mike Pondsmith, Cyberpunk 2077 leva o jogador a Night City, uma metrópole de alta tecnologia e baixa qualidade de vida. Após um lançamento conturbado, o jogo se redimiu e o anime 'Edgerunners' o levou ao estrelato.",
    emoji: "🌃",
    gradiente: { from: "#facc15", via: "#d633f5", to: "#0c0a09" },
    origem: "2020 · Game",
    criador: "CD Projekt Red",
    midias: ["Games", "Anime", "RPG de mesa"],
    popularidade: 85,
    destaque: false,
    personagens: ["V", "Johnny Silverhand", "Lucy", "David", "Panam"],
    obras: [
      { titulo: "Cyberpunk 2077", tipo: "Game", ano: "2020" },
      { titulo: "Edgerunners", tipo: "Anime", ano: "2022" },
    ],
    curiosidades: [
      "Keanu Reeves interpreta e empresta o rosto a Johnny Silverhand.",
      "O anime Edgerunners reviveu o interesse pelo jogo e bateu recordes de jogadores.",
      "Night City é baseada no RPG de mesa Cyberpunk 2020, dos anos 80.",
    ],
    tags: ["Cyberpunk", "Night City", "Distopia"],
  },
  {
    slug: "league-of-legends",
    nome: "League of Legends",
    categoria: "games",
    tagline: "Bem-vindo a Runeterra.",
    resumo:
      "O MOBA que domina os e-sports: campeões, estratégia em equipe e o maior campeonato dos games.",
    descricao:
      "Lançado pela Riot Games em 2009, League of Legends é o MOBA mais popular do mundo e um dos pilares dos e-sports. Seu universo, Runeterra, se expandiu em quadrinhos, música e na premiada série 'Arcane', mostrando que um game pode virar uma franquia transmídia completa.",
    emoji: "🛡️",
    gradiente: { from: "#0891b2", via: "#1d4ed8", to: "#1e1b4b" },
    origem: "2009 · Game",
    criador: "Riot Games",
    midias: ["Games", "Série", "Música", "Quadrinhos"],
    popularidade: 87,
    destaque: false,
    personagens: ["Jinx", "Vi", "Ahri", "Yasuo", "Jhin"],
    obras: [
      { titulo: "League of Legends", tipo: "Game", ano: "2009" },
      { titulo: "Arcane", tipo: "Série", ano: "2021" },
      { titulo: "Valorant", tipo: "Game", ano: "2020" },
    ],
    curiosidades: [
      "Arcane ganhou o Emmy de Melhor Programa Animado em 2022.",
      "A final do Mundial de LoL atrai mais espectadores que o Super Bowl.",
      "A banda virtual K/DA, formada por campeãs, lançou hits reais nas paradas.",
    ],
    tags: ["MOBA", "E-Sports", "Runeterra"],
  },

  // ── RPG & Tabuleiro ─────────────────────────────────────────────────────
  {
    slug: "dungeons-dragons",
    nome: "Dungeons & Dragons",
    categoria: "rpg",
    tagline: "Role um d20 para tentar.",
    resumo:
      "O RPG de mesa que inventou o gênero: masmorras, dragões e aventuras limitadas só pela imaginação.",
    descricao:
      "Criado por Gary Gygax e Dave Arneson em 1974, Dungeons & Dragons é o avô de todos os RPGs. Com um Mestre narrando e jogadores criando heróis, dados decidindo o destino e mundos inteiros nascendo na mesa, D&D influenciou games, livros e filmes — e vive um renascimento cultural.",
    emoji: "🐲",
    gradiente: { from: "#991b1b", via: "#7c3aed", to: "#1c1917" },
    origem: "1974 · RPG de mesa",
    criador: "Gary Gygax & Dave Arneson",
    midias: ["RPG de mesa", "Games", "Filme", "Livros"],
    popularidade: 88,
    destaque: true,
    personagens: ["Drizzt", "Mestre (DM)", "Mind Flayer", "Beholder", "Tiamat"],
    obras: [
      { titulo: "D&D 5ª Edição", tipo: "RPG", ano: "2014" },
      { titulo: "Honra Entre Rebeldes", tipo: "Filme", ano: "2023" },
      { titulo: "Baldur's Gate 3", tipo: "Game", ano: "2023" },
    ],
    curiosidades: [
      "Baldur's Gate 3, baseado em D&D, ganhou Jogo do Ano em 2023.",
      "O jogo voltou à moda em parte graças a séries como Stranger Things.",
      "O d20 (dado de 20 lados) é o símbolo máximo do hobby de RPG.",
    ],
    tags: ["RPG", "Masmorra", "d20"],
  },
  {
    slug: "magic",
    nome: "Magic: The Gathering",
    categoria: "rpg",
    tagline: "Você é um Planeswalker.",
    resumo:
      "O primeiro grande card game de estratégia: deckbuilding, magias e duelos entre poderosos magos.",
    descricao:
      "Criado por Richard Garfield em 1993, Magic: The Gathering inventou o gênero de card game colecionável. Com milhares de cartas, mecânicas profundas e um multiverso riquíssimo, é jogado por milhões e movimenta torneios profissionais — além de cartas raras que valem fortunas.",
    emoji: "🃏",
    gradiente: { from: "#7c3aed", via: "#1d4ed8", to: "#0c0a09" },
    origem: "1993 · Card game",
    criador: "Richard Garfield · Wizards of the Coast",
    midias: ["Card game", "Games", "Livros"],
    popularidade: 80,
    destaque: false,
    personagens: ["Jace", "Chandra", "Liliana", "Nicol Bolas", "Urza"],
    obras: [
      { titulo: "Magic: The Gathering", tipo: "Card game", ano: "1993" },
      { titulo: "MTG Arena", tipo: "Game", ano: "2019" },
    ],
    curiosidades: [
      "A carta 'Black Lotus' já foi vendida por mais de 500 mil dólares.",
      "Foi o primeiro card game colecionável do mundo, criando todo um gênero.",
      "As cores de mana (branco, azul, preto, vermelho, verde) definem estilos de jogo.",
    ],
    tags: ["TCG", "Estratégia", "Planeswalker"],
  },
  {
    slug: "warhammer",
    nome: "Warhammer 40.000",
    categoria: "rpg",
    tagline: "No futuro sombrio, só existe guerra.",
    resumo:
      "Miniaturas, lore gótica e guerra interestelar grimdark. O universo de wargame mais denso já criado.",
    descricao:
      "Criado pela Games Workshop em 1987, Warhammer 40.000 é um wargame de miniaturas ambientado num futuro distante e brutal, onde a humanidade luta pela sobrevivência contra alienígenas, demônios e a si mesma. Seu lore monumental inspira games, livros e uma comunidade apaixonada de pintores e estrategistas.",
    emoji: "💂",
    gradiente: { from: "#44403c", via: "#991b1b", to: "#0c0a09" },
    origem: "1987 · Wargame",
    criador: "Games Workshop",
    midias: ["Wargame", "Games", "Livros"],
    popularidade: 78,
    destaque: false,
    personagens: ["Imperador", "Space Marine", "Orks", "Necrons", "Tiranídeos"],
    obras: [
      { titulo: "Warhammer 40.000", tipo: "Wargame", ano: "1987" },
      { titulo: "Space Marine 2", tipo: "Game", ano: "2024" },
      { titulo: "Darktide", tipo: "Game", ano: "2022" },
    ],
    curiosidades: [
      "Montar e pintar miniaturas é metade do hobby para muitos fãs.",
      "O lore tem milhares de páginas de história e centenas de romances publicados.",
      "Henry Cavill, fã declarado, está produzindo uma adaptação audiovisual.",
    ],
    tags: ["Wargame", "Grimdark", "Miniaturas"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Personagens icônicos (galeria)
// ─────────────────────────────────────────────────────────────────────────────

export const personagens: Personagem[] = [
  {
    nome: "Homem-Aranha",
    universo: "marvel",
    papel: "Herói",
    emoji: "🕷️",
    gradiente: { from: "#dc2626", via: "#1d4ed8", to: "#7f1d1d" },
    descricao:
      "O herói mais querido da Marvel: um adolescente comum que aprende que com grandes poderes vêm grandes responsabilidades.",
  },
  {
    nome: "Batman",
    universo: "dc",
    papel: "Herói",
    emoji: "🦇",
    gradiente: { from: "#1f2937", via: "#374151", to: "#000000" },
    descricao:
      "O Cavaleiro das Trevas de Gotham. Sem superpoderes, apenas inteligência, disciplina e uma fortuna a serviço da justiça.",
  },
  {
    nome: "Coringa",
    universo: "dc",
    papel: "Vilão",
    emoji: "🃏",
    gradiente: { from: "#15803d", via: "#7c3aed", to: "#0c0a09" },
    descricao:
      "O Príncipe Palhaço do Crime. O agente do caos e a antítese perfeita de tudo o que o Batman representa.",
  },
  {
    nome: "Darth Vader",
    universo: "star-wars",
    papel: "Vilão",
    emoji: "🖤",
    gradiente: { from: "#0c0a09", via: "#7f1d1d", to: "#000000" },
    descricao:
      "Outrora Anakin Skywalker, o Lorde Sith caído é o vilão mais icônico do cinema — e um pai atormentado.",
  },
  {
    nome: "Yoda",
    universo: "star-wars",
    papel: "Mentor",
    emoji: "🟢",
    gradiente: { from: "#15803d", via: "#a16207", to: "#1c1917" },
    descricao:
      "Mestre Jedi de 900 anos. Pequeno no tamanho, gigantesco na sabedoria e no domínio da Força.",
  },
  {
    nome: "Gandalf",
    universo: "senhor-dos-aneis",
    papel: "Mentor",
    emoji: "🧙",
    gradiente: { from: "#6b7280", via: "#a16207", to: "#1c1917" },
    descricao:
      "O mago cinzento (depois branco) que guia a Sociedade do Anel. 'Você não vai passar!'",
  },
  {
    nome: "Frodo Bolseiro",
    universo: "senhor-dos-aneis",
    papel: "Herói",
    emoji: "💍",
    gradiente: { from: "#a16207", via: "#15803d", to: "#1c1917" },
    descricao:
      "O hobbit que carregou o fardo mais pesado da Terra-média: destruir o Um Anel no Monte da Perdição.",
  },
  {
    nome: "Harry Potter",
    universo: "harry-potter",
    papel: "Herói",
    emoji: "⚡",
    gradiente: { from: "#7f1d1d", via: "#a16207", to: "#1c1917" },
    descricao:
      "O Menino Que Sobreviveu. O bruxo da cicatriz em forma de raio que enfrentou Voldemort desde bebê.",
  },
  {
    nome: "Goku",
    universo: "dragon-ball",
    papel: "Herói",
    emoji: "🐉",
    gradiente: { from: "#f59e0b", via: "#ea580c", to: "#1e40af" },
    descricao:
      "O Saiyajin de coração puro que vive para ficar mais forte e proteger a Terra. O herói shounen definitivo.",
  },
  {
    nome: "Luffy",
    universo: "one-piece",
    papel: "Herói",
    emoji: "👒",
    gradiente: { from: "#dc2626", via: "#f59e0b", to: "#1e3a8a" },
    descricao:
      "O pirata de borracha que sonha em ser o Rei dos Piratas. Liberdade, amizade e um apetite sem fim.",
  },
  {
    nome: "Light Yagami",
    universo: "death-note",
    papel: "Anti-herói",
    emoji: "📓",
    gradiente: { from: "#1c1917", via: "#7f1d1d", to: "#000000" },
    descricao:
      "O estudante genial que decide reescrever o mundo com um caderno mortal, convencido de ser a justiça.",
  },
  {
    nome: "Eren Yeager",
    universo: "attack-on-titan",
    papel: "Anti-herói",
    emoji: "🗡️",
    gradiente: { from: "#7f1d1d", via: "#44403c", to: "#0c0a09" },
    descricao:
      "O garoto que jurou exterminar os titãs e se tornou a maior reviravolta moral dos animes modernos.",
  },
  {
    nome: "Link",
    universo: "zelda",
    papel: "Herói",
    emoji: "🗡️",
    gradiente: { from: "#15803d", via: "#a16207", to: "#1e3a8a" },
    descricao:
      "O herói escolhido pela Trifoça da Coragem. Silencioso, destemido e sempre pronto a salvar Hyrule.",
  },
  {
    nome: "Mario",
    universo: "super-mario",
    papel: "Herói",
    emoji: "🍄",
    gradiente: { from: "#dc2626", via: "#2563eb", to: "#16a34a" },
    descricao:
      "O encanador bigodudo mais famoso do mundo. Salva a Princesa Peach e carrega os videogames nas costas.",
  },
  {
    nome: "Kratos",
    universo: "god-of-war",
    papel: "Anti-herói",
    emoji: "🪓",
    gradiente: { from: "#991b1b", via: "#44403c", to: "#0c0a09" },
    descricao:
      "O Fantasma de Esparta. Da fúria contra os deuses à dura jornada de ensinar o filho a ser melhor que ele.",
  },
  {
    nome: "Geralt de Rívia",
    universo: "the-witcher",
    papel: "Anti-herói",
    emoji: "🐺",
    gradiente: { from: "#44403c", via: "#a16207", to: "#1c1917" },
    descricao:
      "O Lobo Branco. Caçador de monstros mutante que prefere o silêncio, o hidromel e escolhas do mal menor.",
  },
  {
    nome: "Gojo Satoru",
    universo: "jujutsu-kaisen",
    papel: "Mentor",
    emoji: "👁️",
    gradiente: { from: "#1e40af", via: "#67e8f9", to: "#0c0a09" },
    descricao:
      "O feiticeiro mais forte do mundo. Carismático, brincalhão e absurdamente poderoso com seus Olhos Hexagonais.",
  },
  {
    nome: "Homelander",
    universo: "the-boys",
    papel: "Vilão",
    emoji: "🦅",
    gradiente: { from: "#1d4ed8", via: "#991b1b", to: "#0c0a09" },
    descricao:
      "O 'herói' mais poderoso e mais perigoso de The Boys. Um Superman narcisista movido por inseguranças.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Números para a home
// ─────────────────────────────────────────────────────────────────────────────

export const numeros = [
  { valor: `${universos.length}+`, rotulo: "Universos catalogados" },
  { valor: "6", rotulo: "Grandes categorias" },
  { valor: `${personagens.length}+`, rotulo: "Personagens icônicos" },
  { valor: "∞", rotulo: "Histórias para explorar" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

export function getUniverso(slug: string): Universo | undefined {
  return universos.find((u) => u.slug === slug);
}

export function getCategoria(slug: string): Categoria | undefined {
  return categorias.find((c) => c.slug === slug);
}

export function universosPorCategoria(slug: CategoriaSlug): Universo[] {
  return universos.filter((u) => u.categoria === slug);
}

export function personagensDoUniverso(slug: string): Personagem[] {
  return personagens.filter((p) => p.universo === slug);
}

export function contarPorCategoria(slug: CategoriaSlug): number {
  return universos.filter((u) => u.categoria === slug).length;
}
