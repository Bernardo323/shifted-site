// Única fonte de números, produtos, mercados, jogadas e opções ESG (SPEC, secção 6).
// Um valor desconhecido é `null`: a interface mostra "Em breve" ou esconde o bloco.

export type Round = 'J1' | 'J2' | 'J3' | 'J4';
export type MarketId = 'europa' | 'asia';
export type Line = 'Sport' | 'Avant' | 'Classic';
export type FeatureId = 'camara' | 'memoria' | 'resolucao-ecra' | 'ecra-resistente' | 'seguranca';
export type RepairabilityLevel = 'baixa' | 'mediocre' | 'substancial' | 'elevada';

export type RoundMetrics = {
  units: number | null;        // unidades vendidas
  revenue: number | null;      // euros (inclui reparações)
  marketShare: number | null;  // percentagem
};

// Segmentos do simulador, numa só tabela (ver `segments` abaixo)
export type EuropaSegment = 'C' | 'NM' | 'SC' | 'E';
export type AsiaSegment = 'CP' | 'NM' | 'SC' | 'CT';
export type SegmentId = EuropaSegment | AsiaSegment;
export type UnitsBySegment = {   // milhares de unidades
  europa: Record<EuropaSegment, number> | null;
  asia: Record<AsiaSegment, number> | null;
};

// Avaliação ESG externa, por jogada
export type EsgScores = { E: number; S: number; G: number; longevidade: number; designEmbalagem: number; producao: number; reputacao: number };

// Variáveis do render de cada cor (PhoneRender); o fundo de ecrã é da linha (globals.css)
export type PhoneColors = {
  body: string;                // vidro traseiro, abaixo da costura
  body2: string;               // vidro traseiro, acima da costura
  seam: string;                // costura diagonal
  module: string;              // módulo da câmara
  ring: string;                // anéis das lentes
  mark: string;                // símbolo no verso
  frame: string;               // aro metálico e botões
};

export type ProductColor = { id: string; name: string; render: PhoneColors };

export type Product = {
  id: string;
  name: string;
  line: Line;
  simulatorDesign: string;
  performance: number;         // índice do simulador; pode passar de 100
  battery: number;             // índice do simulador; pode passar de 100
  features: FeatureId[];
  price: Record<MarketId, number | null>; // euros
  markets: MarketId[];
  segments: SegmentId[];       // principal primeiro
  tagline: string;
  launchedIn: Round;
  colors: ProductColor[];      // só estética, o preço não muda; a primeira é a cor por omissão
};

export type RoundData = {
  id: Round;
  deadline: string;
  strategy: string | null;
  sharePrice: number | null;   // euros
  revenue: number | null;      // euros
  netProfit: number | null;    // euros
  rd: number | null;           // euros
  rank: number | null;         // posição pelo preço da ação no fim da jogada
  unitsBySegment: UnitsBySegment | null;
};

export const site = {
  url: 'https://shifted-site.vercel.app' as string | null, // URL público (QR em Quem somos e Open Graph); null esconde-os
  og: {                          // Open Graph; o noindex mantém-se
    title: 'Shifted · The world shifted. Did you?',
    description: 'Projeto académico: a Shifted é uma marca de smartphones criada por estudantes da ESGHT/UAlg no simulador CESIM Marketing. Loja de demonstração.',
    image: '/og.png',            // 1200×630
  },
};

export const team = null as { name: string }[] | null;  // só nomes autorizados; secção escondida enquanto for null

export const levels = {          // índice → nível (SPEC, secção 4)
  performance: [{ min: 110, label: 'Desempenho máximo' }, { min: 95, label: 'Desempenho muito alto' }, { min: 80, label: 'Desempenho alto' }, { min: 0, label: 'Desempenho equilibrado' }],
  battery: [{ min: 110, label: 'Autonomia máxima' }, { min: 95, label: 'Autonomia muito alta' }, { min: 80, label: 'Autonomia alta' }, { min: 0, label: 'Autonomia equilibrada' }],
};

export const indexScale = { min: 0, step: 50 };  // a escala vai até ao múltiplo de step acima do índice mais alto da gama (SPEC, secção 4)

// Linhas de design: uma linha nova é uma entrada aqui e os tokens [data-line] em globals.css
export const lineDesigns: Record<Line, { camera: 'vertical' | 'horizontal' | 'compacta'; story: string }> = {
  Avant: {
    camera: 'vertical',
    story: 'O módulo da câmara sobe na vertical e a costura em contraste atravessa o verso de um lado ao outro. É para quem quer que o telemóvel diga alguma coisa antes de ser desbloqueado.',
  },
  Sport: {
    camera: 'horizontal',
    story: 'O módulo da câmara corre na horizontal, as superfícies são limpas e a costura em contraste marca o movimento. É para quem não para e quer um telemóvel que acompanhe o ritmo.',
  },
  Classic: {
    camera: 'compacta',
    story: 'O módulo da câmara é compacto e quadrado, e as superfícies são sóbrias. É para quem prefere o essencial bem feito.',
  },
};

export const seamStory = 'A costura diagonal é a assinatura da Shifted e repete-se em todos os modelos: duas superfícies ligeiramente desalinhadas, unidas por um traço de cor. É a mudança de estado, o shift, desenhada no próprio telemóvel.';

// Loja de demonstração (SPEC, requisito 2): não há pagamentos, entregas nem dados pessoais
export const shop = {
  maxQuantity: 5,                // por artigo (modelo e cor)
  notice: 'Loja de demonstração. A Shifted é uma marca criada por estudantes na UC de Marketing da ESGHT/UAlg, no simulador CESIM. As compras estão desativadas e não recolhemos dados.',
};

export const insights = [        // só em Quem somos, na estratégia
  { id: 'online-na-moda', text: '40% dos clientes Na moda na Europa preferem comprar online', source: 'Estudo de mercado do simulador CESIM' },
  { id: 'entusiastas-na-moda', text: 'Entusiastas e Na moda são 75% da procura europeia e os segmentos menos sensíveis ao preço', source: 'Estudo de mercado e Panorama de Mercado do simulador CESIM' },
  { id: 'politicas-laborais', text: 'Os nossos dois segmentos dão importância às políticas laborais: 2,5 em 3 às relações com os sindicatos (Entusiastas) e 2,25 em 3 às quotas em cargos de gestão (Na moda)', source: 'Estudo de mercado do simulador CESIM' },
];

export const competition = { teams: 8 };

export const brand = {
  name: 'Shifted',
  slogan: { en: 'The world shifted. Did you?', pt: 'O mundo mudou. E tu?' }, // o pt já traz pontuação
  origin: 'A Shifted nasceu em outubro de 2026, numa sala de aula. É a empresa de uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, criada na unidade curricular de Marketing, no simulador CESIM Marketing.',
  originLine: 'A Shifted não existe fora do simulador. As decisões, sim: cada preço, cada fornecedor e cada política foram escolhidos por nós e postos à prova contra sete empresas concorrentes.',
  // rascunho v2, a validar pelo grupo
  mission: 'Pôr desempenho de topo nas mãos de quem vive a tecnologia e dita tendências, com uma cadeia de fornecimento responsável e políticas justas para as pessoas.',
  vision: 'Ser a marca premium que mostra que desempenho e responsabilidade cabem no mesmo telemóvel: primeiro na Europa, depois na Ásia.',
  values: ['Desempenho sem atalhos', 'Fornecedores exigentes', 'Respeito pelas pessoas', 'Privacidade', 'Transparência'],
  positioning: 'Para quem exige desempenho de topo e valoriza o design, a Shifted é a marca premium que junta tecnologia de ponta a um fornecedor de referência em qualidade e sustentabilidade e a políticas laborais exigentes.',
};

export const featureCopy: Record<FeatureId, string> = {
  camara: 'Câmara avançada',
  memoria: 'Mais memória',
  'resolucao-ecra': 'Ecrã de alta resolução',
  'ecra-resistente': 'Ecrã resistente',
  seguranca: 'Segurança reforçada',
};

export const segments: { id: SegmentId; market: MarketId; name: string; copy: string }[] = [ // NM e SC existem nos dois mercados
  { id: 'C', market: 'europa', name: 'Conservadores', copy: 'Para quem quer o essencial bem feito' },
  { id: 'NM', market: 'europa', name: 'Na moda', copy: 'Para quem dita tendências' },
  { id: 'SC', market: 'europa', name: 'Socialmente conscientes', copy: 'Para quem escolhe com consciência' },
  { id: 'E', market: 'europa', name: 'Entusiastas', copy: 'Para quem vive a tecnologia' },
  { id: 'CP', market: 'asia', name: 'Conscientes do preço', copy: 'Para quem quer o melhor pelo preço certo' },
  { id: 'NM', market: 'asia', name: 'Na moda', copy: 'Para quem dita tendências' },
  { id: 'SC', market: 'asia', name: 'Socialmente conscientes', copy: 'Para quem escolhe com consciência' },
  { id: 'CT', market: 'asia', name: 'Conhecedores de tecnologia', copy: 'Para quem conhece a tecnologia por dentro' },
];

export const products: Product[] = [
  { id: 'shifted-pro', name: 'Shifted Pro', line: 'Sport', simulatorDesign: 'Desportivo', performance: 84, battery: 88,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 569, asia: null }, // preço da J2
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'Potência e autonomia em equilíbrio.', launchedIn: 'J1',
    colors: [
      { id: 'grafite', name: 'Grafite', render: { body: '#26272D', body2: '#3A3B43', seam: '#FF8A6B', module: '#1B1C21', ring: '#5C5F6A', mark: '#80848F', frame: '#6B6E79' } },
      { id: 'gelo', name: 'Gelo', render: { body: '#D9DCE1', body2: '#E9EBEE', seam: '#F2704E', module: '#C6CAD1', ring: '#A4A9B3', mark: '#8A8F99', frame: '#BFC3CA' } },
      { id: 'coral', name: 'Coral', render: { body: '#EC7556', body2: '#FF8F70', seam: '#26272D', module: '#D4603F', ring: '#B4553C', mark: '#9E3F25', frame: '#DE9C88' } },
    ] },
  { id: 'shifted-ultra', name: 'Shifted Ultra', line: 'Sport', simulatorDesign: 'Desportivo', performance: 119, battery: 55,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 599, asia: null }, // preço da J2
    markets: ['europa'], segments: ['NM', 'E'],
    tagline: 'O nosso telemóvel mais rápido.', launchedIn: 'J1',
    colors: [
      { id: 'ameixa', name: 'Ameixa', render: { body: '#4A2468', body2: '#5C2F80', seam: '#CDB4FF', module: '#361A4D', ring: '#7B57A1', mark: '#A98AC6', frame: '#8B6BA7' } },
      { id: 'lilas', name: 'Lilás', render: { body: '#C9B3EC', body2: '#DCCCF6', seam: '#4A2468', module: '#B59ADB', ring: '#957BC0', mark: '#6E4E9E', frame: '#C3B5DC' } },
      { id: 'onix', name: 'Ónix', render: { body: '#3D1B58', body2: '#18141C', seam: '#CDB4FF', module: '#0F0C12', ring: '#4A4253', mark: '#8C7C99', frame: '#4C4654' } },
    ] },
  { id: 'shifted-core', name: 'Shifted Core', line: 'Sport', simulatorDesign: 'Desportivo', performance: 104, battery: 96,
    features: ['ecra-resistente', 'seguranca'],
    price: { europa: 549, asia: null }, // preço da J2
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'O essencial, com desempenho e autonomia muito altos.', launchedIn: 'J2',
    colors: [
      { id: 'salva', name: 'Salva', render: { body: '#8C9F87', body2: '#A3B49D', seam: '#26272D', module: '#788B73', ring: '#677A63', mark: '#4F604B', frame: '#B3BFAE' } },
      { id: 'areia', name: 'Areia', render: { body: '#DDD0B2', body2: '#EAE0C9', seam: '#F2704E', module: '#CBBD9B', ring: '#ADA081', mark: '#8E8264', frame: '#CDC2A9' } },
      { id: 'ardosia', name: 'Ardósia', render: { body: '#38414D', body2: '#4A5461', seam: '#FF8A6B', module: '#28303A', ring: '#636D7A', mark: '#8B95A2', frame: '#737D8A' } },
    ] },
  { id: 'shifted-max', name: 'Shifted Max', line: 'Sport', simulatorDesign: 'Desportivo', performance: 69, battery: 119,
    features: ['camara', 'memoria', 'resolucao-ecra', 'seguranca'],
    price: { europa: 589, asia: null }, // preço da J2
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'A nossa maior autonomia.', launchedIn: 'J2',
    colors: [
      { id: 'azul-petroleo', name: 'Azul-petróleo', render: { body: '#1D4A56', body2: '#285E6B', seam: '#FF8A6B', module: '#143740', ring: '#4B7A86', mark: '#7EA4AE', frame: '#5E8994' } },
      { id: 'nevoa', name: 'Névoa', render: { body: '#C8D2DB', body2: '#DCE3E9', seam: '#1D4A56', module: '#B5C0CB', ring: '#95A3B0', mark: '#7B8A99', frame: '#BBC6D0' } },
      { id: 'cobre', name: 'Cobre', render: { body: '#B2663F', body2: '#C97C53', seam: '#1D4A56', module: '#98512E', ring: '#8C4B2B', mark: '#71381C', frame: '#D49C7C' } },
    ] },
];

// Cores de reserva com o render completo: um modelo novo entra só com dados (SPEC, secção 10)
export const spareColors: ProductColor[] = [
  { id: 'azeitona', name: 'Azeitona', render: { body: '#3E4A33', body2: '#4F5D42', seam: '#E2D3A6', module: '#2E3726', ring: '#6A7559', mark: '#96A083', frame: '#7B8669' } },
  { id: 'perola', name: 'Pérola', render: { body: '#E8E3DA', body2: '#F4F1EB', seam: '#F2704E', module: '#D7D0C4', ring: '#B6AD9F', mark: '#988E80', frame: '#D4CDC2' } },
  { id: 'bordeus', name: 'Bordéus', render: { body: '#5A1F2B', body2: '#6F2937', seam: '#E2D3A6', module: '#43161F', ring: '#884451', mark: '#B17B86', frame: '#946169' } },
];

export const esg = {
  supplier: { name: 'Dallas Instruments', qualityStars: 4.5, sustainabilityStars: 4 }, // estrelas do simulador
  recycling: 'interna',              // programa próprio de recolha e reciclagem
  laborPolicies: ['Regulamentações laborais', 'Relações empresa–sindicatos', 'Quotas em cargos de gestão'],
  packaging: { europa: 'dinamica', asia: null }, // decisão real, NÃO se apresenta ao cliente (SPEC, secção 7)
  personalData: 'nao-recolhe',
  repairService: 'pago' as 'pago' | 'gratuito',         // há serviço de reparação, pago pelo cliente
  // reparabilidade e suporte de software, na escala do simulador; não prometer anos de atualizações
  repairabilityLevels: ['baixa', 'mediocre', 'substancial', 'elevada'] as RepairabilityLevel[], // do mais baixo para o mais alto
  repairabilityByRound: { J1: 'baixa', J2: 'mediocre', J3: null, J4: null } as Record<Round, RepairabilityLevel | null>,
  certificationByRound: { J1: 'bronze', J2: null, J3: null, J4: null } as Record<Round, 'bronze' | 'prata' | 'ouro' | null>, // a Prata da J2 entra com os resultados de 10/11
  scoresByRound: {               // avaliação externa; reputacao = pontuação ESG global
    J1: { E: 5.65, S: 7.93, G: 7.39, longevidade: 6.27, designEmbalagem: 3.28, producao: 7.38, reputacao: 5.99 },
    J2: null, J3: null, J4: null,
  } as Record<Round, EsgScores | null>,
  scoreScale: { min: 1, max: 10 },                          // 1 (pior) a 10 (melhor)
  certificationMinScore: { bronze: 4.75, prata: 5.5, ouro: 6.25 }, // mínimo de reputacao
};

export const markets: Record<MarketId, {
  name: string;
  status: 'ativo' | 'planeado';
  since: Round | null;
  countries: string[];           // códigos ISO 3166 numéricos, como no world-atlas; o Kosovo, sem código, vai pelo nome do mapa
  byRound: Record<Round, RoundMetrics | null>;
}> = {
  europa: {
    name: 'Europa', status: 'ativo', since: 'J1',
    countries: [
      // UE-27
      '040', '056', '100', '191', '196', '203', '208', '233', '246', '250', '276', '300', '348', '372', '380', '428', '440',
      '442', '470', '528', '616', '620', '642', '703', '705', '724', '752',
      // Reino Unido, Noruega, Islândia, Suíça
      '826', '578', '352', '756',
      // Balcãs Ocidentais (o Kosovo não tem código numérico: identifica-se pelo nome no mapa)
      '008', '070', '499', '807', '688', 'Kosovo',
    ],
    byRound: { J1: { units: 137580, revenue: 81647000, marketShare: 16.9 }, J2: null, J3: null, J4: null },
  },
  asia: {
    name: 'Ásia', status: 'planeado', since: null,
    countries: [
      // Ásia Oriental (M49), com Taiwan
      '156', '344', '446', '392', '496', '408', '410', '158',
      // Sudeste Asiático
      '096', '116', '360', '418', '458', '104', '608', '702', '764', '626', '704',
      // Ásia do Sul, sem o Irão
      '004', '050', '064', '356', '462', '524', '586', '144',
    ],
    byRound: { J1: null, J2: null, J3: null, J4: null },
  },
};

export const rounds: RoundData[] = [
  { id: 'J1', deadline: '2026-10-26',
    strategy: 'Dois produtos premium, só na Europa: o Shifted Pro para os Entusiastas e o Shifted Ultra para Na moda, os dois segmentos menos sensíveis ao preço. Fixámos os preços em 549 € e 579 € e concentrámos a publicidade nos dois alvos. Decidimos também comprar a certificação Bronze.',
    // resultados do CESIM de 26/10/2026
    sharePrice: 12.77, revenue: 81647000, netProfit: -1084000, rd: 10000000, rank: 1,
    unitsBySegment: { europa: { C: 6.11, NM: 65.81, SC: 8.37, E: 57.29 }, asia: null } },
  { id: 'J2', deadline: '2026-11-09',
    strategy: 'Alargámos a gama para quatro telemóveis, com o lançamento do Shifted Core e do Shifted Max, cada um com um papel próprio. Levámos as especificações ao limite que a nossa competência permite e passámos a gama toda para o design Desportivo. Fixámos os preços entre 549 € e 599 €, subimos a reparabilidade, decidimos comprar a certificação Prata e duplicámos o investimento em I&D.',
    sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J3', deadline: '2026-11-16', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J4', deadline: '2026-11-23', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
];

// Plano para o Ano 5, no fim da linha do tempo da estratégia em Quem somos; o bloco fica escondido enquanto for null.
// Para o preencher, troca o null do fim por { title: '…', points: ['…', '…'] }.
export const nextYear: { title: string; points: string[] } | null = null;
