export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
  duration: string;
  rating: string;
  shortDescription: string;
  synopsis: string;
  image: string;
  heroImage: string;
  accent: string;
};

const svgDataUrl = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const backdrop = (primary: string, secondary: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${primary}" />
          <stop offset="55%" stop-color="#111112" />
          <stop offset="100%" stop-color="${secondary}" />
        </linearGradient>
        <radialGradient id="glow" cx="72%" cy="22%" r="55%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="1200" fill="url(#bg)" />
      <rect width="900" height="1200" fill="url(#glow)" />
      <circle cx="710" cy="170" r="190" fill="#fff" opacity="0.08" />
      <circle cx="120" cy="970" r="270" fill="#fff" opacity="0.06" />
      <path d="M0 650 C190 540 320 765 510 650 S770 515 900 610 V1200 H0 Z" fill="#000" opacity="0.34" />
    </svg>`;

  return svgDataUrl(svg);
};

const poster = (title: string, subtitle: string, primary: string, secondary: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${primary}" />
          <stop offset="55%" stop-color="#111112" />
          <stop offset="100%" stop-color="${secondary}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="1200" fill="url(#bg)" />
      <rect width="900" height="1200" fill="url(#glow)" />
      <circle cx="710" cy="170" r="190" fill="#fff" opacity="0.08" />
      <circle cx="120" cy="970" r="270" fill="#fff" opacity="0.06" />
      <path d="M0 650 C190 540 320 765 510 650 S770 515 900 610 V1200 H0 Z" fill="#000" opacity="0.34" />
      <text x="70" y="520" fill="#e50914" font-family="Arial, Helvetica, sans-serif" font-size="42" font-weight="900" letter-spacing="8">${subtitle}</text>
      <text x="70" y="615" fill="#fff" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="96" font-weight="900">${title}</text>
      <text x="70" y="690" fill="#d1d5db" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700">STREAMFLIX ORIGINAL</text>
    </svg>`;

  return svgDataUrl(svg);
};

const createMovie = (
  id: number,
  title: string,
  posterTitle: string,
  subtitle: string,
  primary: string,
  secondary: string,
  year: number,
  genre: string,
  duration: string,
  rating: string,
  shortDescription: string,
  synopsis: string,
): Movie => ({
  id,
  title,
  year,
  genre,
  duration,
  rating,
  shortDescription,
  synopsis,
  image: poster(posterTitle, subtitle, primary, secondary),
  heroImage: backdrop(primary, secondary),
  accent: secondary,
});

export const PAGE_SIZE = 6;

export const movies: Movie[] = [
  createMovie(
    1,
    'Stranger Things',
    'Stranger',
    'MISTÉRIO',
    '#2b0508',
    '#e50914',
    2016,
    'Ficção científica',
    '4 temporadas',
    '16+',
    'Mistérios sobrenaturais transformam uma pequena cidade.',
    'Quando um garoto desaparece, seus amigos encontram uma garota com poderes e descobrem segredos sombrios escondidos por trás de experimentos do governo.',
  ),
  createMovie(
    2,
    'The Batman',
    'Batman',
    'GOTHAM',
    '#0f172a',
    '#52525b',
    2022,
    'Ação',
    '2h 56min',
    '14+',
    'Um herói sombrio encara corrupção e enigmas em Gotham.',
    'Em seu segundo ano combatendo o crime, Batman segue as pistas do Charada e encara a podridão política que domina Gotham City.',
  ),
  createMovie(
    3,
    'Interestelar',
    'Interestelar',
    'ESPAÇO',
    '#020617',
    '#38bdf8',
    2014,
    'Drama espacial',
    '2h 49min',
    '10+',
    'Uma missão cruza galáxias para salvar a humanidade.',
    'Com a Terra perto do colapso, um ex-piloto lidera uma viagem por um buraco de minhoca em busca de um novo lar para a espécie humana.',
  ),
  createMovie(
    4,
    'Pantera Negra',
    'Wakanda',
    'HERÓI',
    '#2e1065',
    '#a855f7',
    2018,
    'Aventura',
    '2h 14min',
    '12+',
    'O rei de Wakanda protege um legado poderoso.',
    'T’Challa retorna para assumir o trono de Wakanda, mas um rival com passado doloroso ameaça dividir o reino e mudar o mundo.',
  ),
  createMovie(
    5,
    'Avatar: O Caminho da Água',
    'Avatar',
    'PANDORA',
    '#082f49',
    '#0ea5e9',
    2022,
    'Fantasia',
    '3h 12min',
    '12+',
    'Pandora revela novos povos, oceanos e ameaças.',
    'Jake Sully e Neytiri buscam proteção entre os clãs dos oceanos enquanto uma antiga ameaça retorna para destruir sua família.',
  ),
  createMovie(
    6,
    'Oppenheimer',
    'Oppenheimer',
    'BIOGRAFIA',
    '#431407',
    '#f97316',
    2023,
    'Biografia',
    '3h',
    '16+',
    'A criação da bomba atômica cobra um preço moral.',
    'O físico J. Robert Oppenheimer lidera o Projeto Manhattan e enfrenta as consequências políticas, éticas e pessoais de sua invenção.',
  ),
  createMovie(
    7,
    'Duna',
    'Duna',
    'ARRakis',
    '#3f2a06',
    '#d4a853',
    2021,
    'Ficção científica',
    '2h 35min',
    '14+',
    'Herdeiros disputam o controle de um planeta deserto.',
    'Paul Atreides viaja com a família para Arrakis e se vê no centro de uma guerra entre facções pelo melange, a substância mais valiosa do universo.',
  ),
  createMovie(
    8,
    'Top Gun: Maverick',
    'Top Gun',
    'MAVERICK',
    '#1e293b',
    '#38bdf8',
    2022,
    'Ação',
    '2h 11min',
    '14+',
    'Um piloto lendário treina uma nova geração.',
    'Pete Mitchell retorna à escola de aviação para preparar jovens pilotos em uma missão quase impossível, enfrentando fantasmas do passado.',
  ),
  createMovie(
    9,
    'Homem-Aranha: Sem Volta para Casa',
    'Spider-Man',
    'MULTIVERSO',
    '#1e1b4b',
    '#ef4444',
    2021,
    'Ação',
    '2h 28min',
    '12+',
    'Realidades colidem quando o multiverso se abre.',
    'Com a identidade revelada, Peter Parker pede ajuda ao Doutor Estranho, mas um feitiço mal sucedido traz vilões de outras dimensões.',
  ),
  createMovie(
    10,
    'Round 6',
    'Round 6',
    'SURVIVAL',
    '#14532d',
    '#22c55e',
    2021,
    'Suspense',
    '1 temporada',
    '18+',
    'Jogos mortais por um prêmio milionário.',
    'Centenas de participantes endividados competem em jogos infantis letalmente distorcidos por uma fortuna que pode mudar suas vidas.',
  ),
  createMovie(
    11,
    'Breaking Bad',
    'Breaking',
    'CRIME',
    '#14532d',
    '#84cc16',
    2008,
    'Drama',
    '5 temporadas',
    '16+',
    'Um professor vira produtor de metanfetamina.',
    'Diagnosticado com câncer, Walter White entra no submundo do crime químico ao lado de um ex-aluno para garantir o futuro da família.',
  ),
  createMovie(
    12,
    'Wandinha',
    'Wandinha',
    'MYSTERY',
    '#111827',
    '#a3e635',
    2022,
    'Comédia sombria',
    '1 temporada',
    '14+',
    'Uma adolescente macabra investiga assassinatos.',
    'Wandinha Addams entra na Academia Nevermore e usa seus instintos sombrios para desvendar uma série de crimes sobrenaturais no campus.',
  ),
  createMovie(
    13,
    'A Origem',
    'Inception',
    'SONHOS',
    '#0c1222',
    '#6366f1',
    2010,
    'Ficção científica',
    '2h 28min',
    '14+',
    'Ladrões invadem sonhos para roubar segredos.',
    'Dom Cobb lidera uma equipe especializada em extrair informações do subconsciente, mas aceita implantar uma ideia em uma mente protegida.',
  ),
  createMovie(
    14,
    'O Cavaleiro das Trevas',
    'Batman',
    'GOTHAM',
    '#0f172a',
    '#64748b',
    2008,
    'Ação',
    '2h 32min',
    '14+',
    'Batman encara o caos criado pelo Coringa.',
    'Com Gotham sob ameaça, Batman, Gordon e Harvey Dent unem forças, mas o Coringa transforma a cidade em um tabuleiro de anarquia.',
  ),
  createMovie(
    15,
    'La Casa de Papel',
    'La Casa',
    'ASSALTO',
    '#450a0a',
    '#ef4444',
    2017,
    'Suspense',
    '5 temporadas',
    '16+',
    'Um grupo executa assaltos históricos com máscaras.',
    'Um criminoso conhecido como Professor reúne oito ladrões para invadir a Casa da Moeda da Espanha em um plano audacioso e cheio de reviravoltas.',
  ),
  createMovie(
    16,
    'Cobra Kai',
    'Cobra Kai',
    'KARATÊ',
    '#1c1917',
    '#f59e0b',
    2018,
    'Ação',
    '6 temporadas',
    '14+',
    'Rivais do passado reacendem uma antiga rivalidade.',
    'Décadas após o torneio de karate, Johnny Lawrence reabre o dojo Cobra Kai e reencontra Daniel LaRusso em uma nova geração de lutas.',
  ),
  createMovie(
    17,
    'Não Olhe Para Cima',
    'Look Up',
    'COMÉDIA',
    '#1e3a5f',
    '#60a5fa',
    2021,
    'Comédia',
    '2h 18min',
    '14+',
    'Cientistas alertam sobre um cometa apocalíptico.',
    'Dois astrônomos tentam convencer o mundo de que um cometa vai destruir a Terra, mas enfrentam indiferença política e midiática.',
  ),
  createMovie(
    18,
    'Bridgerton',
    'Bridgerton',
    'ROMANCE',
    '#3b0764',
    '#e879f9',
    2020,
    'Romance',
    '3 temporadas',
    '16+',
    'Escândalos e paixões na alta sociedade londrina.',
    'Na Regência inglesa, a família Bridgerton navega temporadas de casamento, segredos e intrigas narrados por uma colunista anônima.',
  ),
  createMovie(
    19,
    'Pulp Fiction',
    'Pulp',
    'CLASSIC',
    '#292524',
    '#fbbf24',
    1994,
    'Crime',
    '2h 34min',
    '18+',
    'Histórias entrelaçadas de crime em Los Angeles.',
    'Assassinos, boxeadores e gângsters cruzam caminhos em uma narrativa não linear cheia de diálogos afiados e reviravoltas icônicas.',
  ),
  createMovie(
    20,
    'Clube da Luta',
    'Fight',
    'CULT',
    '#171717',
    '#a3a3a3',
    1999,
    'Drama',
    '2h 19min',
    '18+',
    'Um clube secreto desafia a rotina de um homem comum.',
    'Insone e insatisfeito, um analista de seguros forma um clube de luta clandestino que evolui para algo muito mais perigoso.',
  ),
  createMovie(
    21,
    'Gladiador II',
    'Gladiador',
    'ARENA',
    '#422006',
    '#ea580c',
    2024,
    'Épico',
    '2h 28min',
    '16+',
    'Um gladiador busca vingança no Coliseu.',
    'Lucius, neto de Marcus Aurelius, é arrastado de volta à arena e enfrenta tiranos corruptos que dominam Roma.',
  ),
  createMovie(
    22,
    'Extraction 2',
    'Extract',
    'AÇÃO',
    '#1f2937',
    '#f97316',
    2023,
    'Ação',
    '2h 2min',
    '18+',
    'Um mercenário enfrenta uma prisão impossível.',
    'Tyler Rake sobrevive e aceita resgatar a família de um criminoso georgiano preso em uma das penitenciárias mais perigosas do mundo.',
  ),
  createMovie(
    23,
    'The Witcher',
    'Witcher',
    'FANTASIA',
    '#1a1a2e',
    '#c084fc',
    2019,
    'Fantasia',
    '3 temporadas',
    '16+',
    'Um caçador de monstros navega um mundo brutal.',
    'Geralt de Rivia, mutante imune à magia, luta por sobrevivência enquanto destinos políticos e proféticos se entrelaçam ao seu.',
  ),
  createMovie(
    24,
    'Red Notice',
    'Red',
    'HEIST',
    '#450a0a',
    '#fb7185',
    2021,
    'Ação',
    '1h 58min',
    '12+',
    'Ladrões e agentes disputam um artefato raro.',
    'Um agente da Interpol persegue a maior ladra do mundo e um vigarista charmoso em uma corrida global por joias egípcias.',
  ),
];
