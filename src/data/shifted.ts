// Única fonte de números, produtos, mercados, jogadas e opções ESG (SPEC, secção 6).
// Um valor desconhecido é `null`: a interface mostra "Em breve" ou esconde o bloco.

export type Round = 'J1' | 'J2' | 'J3' | 'J4';
export type MarketId = 'europa' | 'asia';
export type Line = 'Sport' | 'Avant';
export type FeatureId = 'camara' | 'memoria' | 'resolucao-ecra' | 'ecra-resistente' | 'seguranca';

export type RoundMetrics = {
  units: number | null;        // unidades vendidas
  revenue: number | null;      // euros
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

export type Product = {
  id: string;
  name: string;
  line: Line;
  simulatorDesign: string;
  performance: number;         // índice 0-100 do simulador
  battery: number;             // índice 0-100 do simulador
  features: FeatureId[];
  price: Record<MarketId, number | null>; // euros
  markets: MarketId[];
  segments: SegmentId[];       // principal primeiro
  tagline: string;
  launchedIn: Round;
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
  url: null as string | null,    // URL público; o QR e a imagem Open Graph ficam escondidos enquanto for null
  og: {                          // Open Graph; o noindex mantém-se
    title: 'Shifted · The world shifted. Did you?',
    description: 'Projeto académico: a Shifted é uma marca de smartphones criada por estudantes da ESGHT/UAlg no simulador CESIM Marketing. Loja de demonstração.',
    image: '/og.png',            // 1200×630
  },
};

export const team = null as { name: string }[] | null;  // só nomes autorizados; secção escondida enquanto for null

export const levels = {          // índice → nível (SPEC, secção 4)
  performance: [{ min: 90, label: 'Desempenho máximo' }, { min: 75, label: 'Desempenho muito alto' }, { min: 60, label: 'Desempenho alto' }, { min: 0, label: 'Desempenho equilibrado' }],
  battery: [{ min: 90, label: 'Autonomia máxima' }, { min: 75, label: 'Autonomia muito alta' }, { min: 60, label: 'Autonomia alta' }, { min: 0, label: 'Autonomia equilibrada' }],
};

export const insights = [        // só em Quem somos, na estratégia
  { id: 'online-na-moda', text: '40% dos clientes Na moda na Europa preferem comprar online', source: 'Estudo de mercado do simulador CESIM' },
];

export const competition = { teams: 8 };

export const brand = {
  name: 'Shifted',
  slogan: { en: 'The world shifted. Did you?', pt: 'A mudança está nas tuas mãos' },
  origin: 'A Shifted nasceu em outubro de 2026, numa sala de aula. É a empresa de uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, criada na unidade curricular de Marketing, no simulador CESIM Marketing.',
  originLine: 'A Shifted não existe fora do simulador. As decisões, sim: cada preço, cada fornecedor e cada política foram escolhidos por nós e postos à prova contra sete empresas concorrentes.',
  // rascunho v2, a validar pelo grupo
  mission: 'Pôr desempenho de topo nas mãos de quem vive a tecnologia e dita tendências, com uma cadeia de fornecimento responsável e políticas justas para as pessoas.',
  vision: 'Ser a marca premium que mostra que desempenho e responsabilidade cabem no mesmo telemóvel: primeiro na Europa, depois na Ásia.',
  values: ['Desempenho sem atalhos', 'Fornecedores exigentes', 'Respeito pelas pessoas', 'Privacidade', 'Transparência'],
  positioning: 'Para quem exige desempenho de topo e um design que se nota, a Shifted é a marca premium que junta tecnologia de ponta a um fornecedor de referência em qualidade e sustentabilidade e a políticas laborais exigentes.',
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
  { id: 'shifted-pro', name: 'Shifted Pro', line: 'Sport', simulatorDesign: 'Desportivo', performance: 80, battery: 70,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 549, asia: null }, // provisório J1
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'Potência e autonomia em equilíbrio.', launchedIn: 'J1' },
  { id: 'shifted-ultra', name: 'Shifted Ultra', line: 'Avant', simulatorDesign: 'Vanguarda', performance: 96, battery: 55,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 579, asia: null }, // provisório J1
    markets: ['europa'], segments: ['NM', 'E'],
    tagline: 'O nosso telemóvel mais rápido, com um design que não passa despercebido.', launchedIn: 'J1' },
];

export const esg = {
  supplier: { name: 'Dallas Instruments', qualityStars: 4.5, sustainabilityStars: 4 }, // estrelas do simulador
  recycling: 'interna',              // programa próprio de recolha e reciclagem
  laborPolicies: ['Regulamentações laborais', 'Relações empresa–sindicatos', 'Quotas em cargos de gestão'],
  packaging: { europa: 'dinamica', asia: null }, // decisão real, NÃO se apresenta ao cliente (SPEC, secção 7)
  personalData: 'nao-recolhe',
  repairability: 'baixa',            // não prometer reparabilidade alta nem anos de atualizações
  repairService: 'pago',             // há serviço de reparação, pago pelo cliente
  certificationByRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, 'bronze' | 'prata' | 'ouro' | null>,
  scoresByRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, EsgScores | null>, // avaliação externa; reputacao = pontuação ESG global
  scoreScale: { min: 1, max: 10 },                          // 1 (pior) a 10 (melhor)
  certificationMinScore: { bronze: 4.75, prata: 5.5, ouro: 6.25 }, // mínimo de reputacao
};

export const markets: Record<MarketId, {
  status: 'ativo' | 'planeado';
  since: Round | null;
  countries: string[];           // códigos ISO 3166 numéricos, como no world-atlas
  byRound: Record<Round, RoundMetrics | null>;
}> = {
  europa: {
    status: 'ativo', since: 'J1',
    countries: [
      // UE-27
      '040', '056', '100', '191', '196', '203', '208', '233', '246', '250', '276', '300', '348', '372', '380', '428', '440',
      '442', '470', '528', '616', '620', '642', '703', '705', '724', '752',
      // Reino Unido, Noruega, Islândia, Suíça
      '826', '578', '352', '756',
      // Balcãs Ocidentais (o Kosovo não tem código numérico: identifica-se pelo nome no mapa, E5)
      '008', '070', '499', '807', '688',
    ],
    byRound: { J1: null, J2: null, J3: null, J4: null },
  },
  asia: {
    status: 'planeado', since: null,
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
  { id: 'J1', deadline: '2026-10-26', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J2', deadline: '2026-11-09', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J3', deadline: '2026-11-16', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J4', deadline: '2026-11-23', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
];
