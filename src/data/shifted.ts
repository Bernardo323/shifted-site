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
  leaving?: string;            // etiqueta de saída da gama (ex.: "Sai da gama no Ano 5"); sem ela, nada aparece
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
  performance: [{ min: 170, label: 'Desempenho máximo' }, { min: 140, label: 'Desempenho muito alto' }, { min: 110, label: 'Desempenho alto' }, { min: 0, label: 'Desempenho equilibrado' }],
  battery: [{ min: 170, label: 'Autonomia máxima' }, { min: 140, label: 'Autonomia muito alta' }, { min: 110, label: 'Autonomia alta' }, { min: 0, label: 'Autonomia equilibrada' }],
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
  { id: 'entusiastas-na-moda', text: 'Entusiastas e Na moda foram metade das vendas na Europa na jogada 4 e continuam a ser os segmentos menos sensíveis ao preço', source: 'Resultados e estudo de mercado do simulador CESIM' },
  { id: 'segmentos-entrada', text: 'Na jogada 4, os Conservadores cresceram 2,6 vezes na Europa e os Conscientes do preço 9,7 vezes na Ásia, os dois segmentos principais do Shifted Terra', source: 'Resultados do simulador CESIM' },
  { id: 'politicas-laborais', text: 'Os Entusiastas dão 2,5 em 3 às relações com os sindicatos, e Na moda dá 2,25 em 3 às quotas em cargos de gestão', source: 'Estudo de mercado do simulador CESIM' },
];

export const competition = { teams: 8 };

export const brand = {
  name: 'Shifted',
  slogan: { en: 'The world shifted. Did you?', pt: 'O mundo mudou. E tu?' }, // o pt já traz pontuação
  origin: 'A Shifted nasceu em outubro de 2026, numa sala de aula. É a empresa de uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, criada na unidade curricular de Marketing, no simulador CESIM Marketing.',
  originLine: 'A Shifted não existe fora do simulador. As decisões, sim: cada preço, cada fornecedor e cada política foram escolhidos por nós e postos à prova contra sete empresas concorrentes.',
  // missão, visão e posicionamento revistos no relatório final (Plano de Marketing do Ano 5)
  mission: 'Pôr bons telemóveis, feitos com responsabilidade, ao alcance de cada cliente, de quem vive a tecnologia a quem compra pelo preço, com fornecedores exigentes, políticas justas para as pessoas e telemóveis feitos para durar.',
  vision: 'Ser a marca de smartphones que mostra, na Europa e na Ásia, que desempenho e responsabilidade cabem em qualquer telemóvel.',
  values: ['Desempenho sem atalhos', 'Fornecedores exigentes', 'Respeito pelas pessoas', 'Privacidade', 'Transparência'],
  positioning: 'Para quem quer o melhor desempenho e para quem procura um bom telemóvel ao melhor preço, a Shifted é a marca de smartphones que mostra como é feito cada telemóvel: fornecedores escolhidos pela qualidade e pela sustentabilidade, certificação Prata, reparabilidade elevada, regras laborais exigentes, reciclagem própria e nenhum dado pessoal recolhido.',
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
  { id: 'shifted-pro', name: 'Shifted Pro', line: 'Sport', simulatorDesign: 'Desportivo', performance: 116, battery: 158,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente'],
    price: { europa: 519, asia: 559 }, // preços da J4
    markets: ['europa', 'asia'], segments: ['NM', 'E'],
    tagline: 'Potência e autonomia em equilíbrio.', launchedIn: 'J1',
    colors: [
      { id: 'grafite', name: 'Grafite', render: { body: '#26272D', body2: '#3A3B43', seam: '#FF8A6B', module: '#1B1C21', ring: '#5C5F6A', mark: '#80848F', frame: '#6B6E79' } },
      { id: 'gelo', name: 'Gelo', render: { body: '#D9DCE1', body2: '#E9EBEE', seam: '#F2704E', module: '#C6CAD1', ring: '#A4A9B3', mark: '#8A8F99', frame: '#BFC3CA' } },
      { id: 'coral', name: 'Coral', render: { body: '#EC7556', body2: '#FF8F70', seam: '#26272D', module: '#D4603F', ring: '#B4553C', mark: '#9E3F25', frame: '#DE9C88' } },
    ] },
  { id: 'shifted-ultra', name: 'Shifted Ultra', line: 'Sport', simulatorDesign: 'Desportivo', performance: 180, battery: 89,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 559, asia: 659 }, // preços da J4
    markets: ['europa', 'asia'], segments: ['NM', 'E'],
    tagline: 'O nosso telemóvel mais rápido.', launchedIn: 'J1',
    colors: [
      { id: 'ameixa', name: 'Ameixa', render: { body: '#4A2468', body2: '#5C2F80', seam: '#CDB4FF', module: '#361A4D', ring: '#7B57A1', mark: '#A98AC6', frame: '#8B6BA7' } },
      { id: 'lilas', name: 'Lilás', render: { body: '#C9B3EC', body2: '#DCCCF6', seam: '#4A2468', module: '#B59ADB', ring: '#957BC0', mark: '#6E4E9E', frame: '#C3B5DC' } },
      { id: 'onix', name: 'Ónix', render: { body: '#3D1B58', body2: '#18141C', seam: '#CDB4FF', module: '#0F0C12', ring: '#4A4253', mark: '#8C7C99', frame: '#4C4654' } },
    ] },
  { id: 'shifted-core', name: 'Shifted Core', line: 'Sport', simulatorDesign: 'Desportivo', performance: 156, battery: 149,
    features: ['resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 529, asia: 569 }, // preços da J4
    markets: ['europa', 'asia'], segments: ['NM', 'E'],
    tagline: 'O essencial, com desempenho e autonomia muito altos.', launchedIn: 'J2',
    colors: [
      { id: 'salva', name: 'Salva', render: { body: '#8C9F87', body2: '#A3B49D', seam: '#26272D', module: '#788B73', ring: '#677A63', mark: '#4F604B', frame: '#B3BFAE' } },
      { id: 'areia', name: 'Areia', render: { body: '#DDD0B2', body2: '#EAE0C9', seam: '#F2704E', module: '#CBBD9B', ring: '#ADA081', mark: '#8E8264', frame: '#CDC2A9' } },
      { id: 'ardosia', name: 'Ardósia', render: { body: '#38414D', body2: '#4A5461', seam: '#FF8A6B', module: '#28303A', ring: '#636D7A', mark: '#8B95A2', frame: '#737D8A' } },
    ] },
  { id: 'shifted-max', name: 'Shifted Max', line: 'Sport', simulatorDesign: 'Desportivo', performance: 106, battery: 185,
    features: ['camara', 'memoria', 'resolucao-ecra', 'seguranca'],
    price: { europa: 559, asia: 589 }, // preços da J4
    markets: ['europa', 'asia'], segments: ['NM', 'E'],
    tagline: 'A nossa maior autonomia.', launchedIn: 'J2',
    colors: [
      { id: 'azul-petroleo', name: 'Azul-petróleo', render: { body: '#1D4A56', body2: '#285E6B', seam: '#FF8A6B', module: '#143740', ring: '#4B7A86', mark: '#7EA4AE', frame: '#5E8994' } },
      { id: 'nevoa', name: 'Névoa', render: { body: '#C8D2DB', body2: '#DCE3E9', seam: '#1D4A56', module: '#B5C0CB', ring: '#95A3B0', mark: '#7B8A99', frame: '#BBC6D0' } },
      { id: 'cobre', name: 'Cobre', render: { body: '#B2663F', body2: '#C97C53', seam: '#1D4A56', module: '#98512E', ring: '#8C4B2B', mark: '#71381C', frame: '#D49C7C' } },
    ] },
  { id: 'shifted-edge', name: 'Shifted Edge', line: 'Avant', simulatorDesign: 'Vanguarda', performance: 144, battery: 123,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 549, asia: 659 }, // preços da J4
    markets: ['europa', 'asia'], segments: ['NM', 'E', 'CT'],
    tagline: 'O nosso design mais ousado.', launchedIn: 'J3', leaving: 'Sai da gama no Ano 5',
    colors: [
      { id: 'ambar', name: 'Âmbar', render: { body: '#D9921C', body2: '#EBA83A', seam: '#26272D', module: '#B97A12', ring: '#A86E14', mark: '#7E5208', frame: '#E2B465' } },
      { id: 'indigo', name: 'Índigo', render: { body: '#2E2F78', body2: '#3D3F93', seam: '#FF8A6B', module: '#22235C', ring: '#5254A3', mark: '#8587C9', frame: '#6668AE' } },
      { id: 'menta', name: 'Menta', render: { body: '#A8D8C5', body2: '#C2E6D7', seam: '#2E2F78', module: '#90C6B1', ring: '#76AE98', mark: '#4F8A73', frame: '#B6DDCD' } },
    ] },
  { id: 'shifted-terra', name: 'Shifted Terra', line: 'Classic', simulatorDesign: 'Clássico', performance: 85, battery: 90,
    features: ['camara', 'ecra-resistente'],
    price: { europa: 359, asia: 369 }, // preços da J4
    markets: ['europa', 'asia'], segments: ['C', 'CP', 'SC'],
    tagline: 'O essencial bem feito, ao preço mais acessível da gama.', launchedIn: 'J4',
    colors: [
      { id: 'azeitona', name: 'Azeitona', render: { body: '#3E4A33', body2: '#4F5D42', seam: '#E2D3A6', module: '#2E3726', ring: '#6A7559', mark: '#96A083', frame: '#7B8669' } },
      { id: 'perola', name: 'Pérola', render: { body: '#E8E3DA', body2: '#F4F1EB', seam: '#F2704E', module: '#D7D0C4', ring: '#B6AD9F', mark: '#988E80', frame: '#D4CDC2' } },
      { id: 'bordeus', name: 'Bordéus', render: { body: '#5A1F2B', body2: '#6F2937', seam: '#E2D3A6', module: '#43161F', ring: '#884451', mark: '#B17B86', frame: '#946169' } },
    ] },
];

// Cores de reserva com o render completo: um modelo novo entra só com dados (SPEC, secção 10)
export const spareColors: ProductColor[] = [
  { id: 'azeitona', name: 'Azeitona', render: { body: '#3E4A33', body2: '#4F5D42', seam: '#E2D3A6', module: '#2E3726', ring: '#6A7559', mark: '#96A083', frame: '#7B8669' } },
  { id: 'perola', name: 'Pérola', render: { body: '#E8E3DA', body2: '#F4F1EB', seam: '#F2704E', module: '#D7D0C4', ring: '#B6AD9F', mark: '#988E80', frame: '#D4CDC2' } },
  { id: 'bordeus', name: 'Bordéus', render: { body: '#5A1F2B', body2: '#6F2937', seam: '#E2D3A6', module: '#43161F', ring: '#884451', mark: '#B17B86', frame: '#946169' } },
];

export const esg = {
  supplier: { name: 'Dallas Instruments e Micro Technologies', qualityStars: 4, sustainabilityStars: 3.75 }, // J4: média das estrelas do simulador (Dallas 4 e 4,5; Micro 4 e 3)
  recycling: 'interna',              // programa próprio de recolha e reciclagem
  laborPolicies: ['Regulamentações laborais', 'Relações empresa–sindicatos', 'Quotas em cargos de gestão'],
  packaging: { europa: 'dinamica', asia: 'dinamica' }, // decisão real, NÃO se apresenta ao cliente (SPEC, secção 7)
  personalData: 'nao-recolhe',
  repairService: 'pago' as 'pago' | 'gratuito',         // há serviço de reparação, pago pelo cliente
  // reparabilidade e suporte de software, na escala do simulador; não prometer anos de atualizações
  repairabilityLevels: ['baixa', 'mediocre', 'substancial', 'elevada'] as RepairabilityLevel[], // do mais baixo para o mais alto
  repairabilityByRound: { J1: 'baixa', J2: 'mediocre', J3: 'elevada', J4: 'elevada' } as Record<Round, RepairabilityLevel | null>,
  certificationByRound: { J1: 'bronze', J2: 'prata', J3: 'ouro', J4: 'prata' } as Record<Round, 'bronze' | 'prata' | 'ouro' | null>, // confirmadas pelos resultados de cada jogada
  scoresByRound: {               // avaliação externa; reputacao = pontuação ESG global
    J1: { E: 5.65, S: 7.93, G: 7.39, longevidade: 6.27, designEmbalagem: 3.28, producao: 7.38, reputacao: 5.99 },
    J2: { E: 5.94, S: 7.65, G: 5.97, longevidade: 7.06, designEmbalagem: 3.52, producao: 7.24, reputacao: 6.26 },
    J3: { E: 6.43, S: 6.53, G: 5, longevidade: 8.84, designEmbalagem: 3.51, producao: 6.94, reputacao: 6.24 }, // notas da Europa
    J4: { E: 5.49, S: 6.32, G: 5, longevidade: 7.97, designEmbalagem: 3.91, producao: 4.59, reputacao: 6.13 }, // notas da Europa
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
    byRound: {
      J1: { units: 137580, revenue: 81647000, marketShare: 16.9 },
      J2: { units: 576410, revenue: 339909000, marketShare: 25.7 },
      J3: { units: 1746050, revenue: 988813000, marketShare: 35.9 },
      J4: { units: 2621400, revenue: 1342893000, marketShare: 32.6 },
    },
  },
  asia: {
    name: 'Ásia', status: 'ativo', since: 'J3',
    countries: [
      // Ásia Oriental (M49), com Taiwan
      '156', '344', '446', '392', '496', '408', '410', '158',
      // Sudeste Asiático
      '096', '116', '360', '418', '458', '104', '608', '702', '764', '626', '704',
      // Ásia do Sul, sem o Irão
      '004', '050', '064', '356', '462', '524', '586', '144',
    ],
    byRound: { J1: null, J2: null, J3: { units: 367480, revenue: 214021000, marketShare: 24.4 }, J4: { units: 1656110, revenue: 889707000, marketShare: 29.8 } },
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
    // resultados do CESIM de 10/11/2026
    sharePrice: 51.57, revenue: 339909000, netProfit: 64984000, rd: 20000000, rank: 1,
    unitsBySegment: { europa: { C: 39.99, NM: 268.61, SC: 42.64, E: 225.18 }, asia: null } },
  { id: 'J3', deadline: '2026-11-16',
    strategy: 'Lançámos o Shifted Edge, um telemóvel de design Vanguarda, e entrámos na Ásia com ele. Levámos a gama ao novo limite de especificações e baixámos os preços entre 10 € e 30 €. Subimos a reparabilidade para o nível mais alto do simulador, decidimos comprar a certificação Ouro e duplicámos outra vez o investimento em I&D.',
    // resultados do CESIM de 16/11/2026
    sharePrice: 201.4, revenue: 1202833000, netProfit: 307241000, rd: 40000000, rank: 1,
    unitsBySegment: { europa: { C: 225.14, NM: 688.34, SC: 169.47, E: 663.1 }, asia: { CP: 8.63, NM: 157.18, SC: 28.97, CT: 172.7 } } },
  { id: 'J4', deadline: '2026-11-23',
    strategy: 'Levámos os seis telemóveis aos dois mercados e lançámos o Shifted Terra, o nosso modelo de entrada, em design Clássico. Levámos os outros cinco ao novo limite de especificações, baixámos os preços na Europa e fixámos preços próprios na Ásia. Passámos a comprar também à Micro Technologies, decidimos comprar a certificação Prata e mantivemos a reparabilidade no nível mais alto.',
    // resultados do CESIM de 23/11/2026 (última jogada)
    sharePrice: 472.88, revenue: 2232600000, netProfit: 729979000, rd: 10000000, rank: 1,
    unitsBySegment: { europa: { C: 763.27, NM: 790.85, SC: 390.49, E: 676.79 }, asia: { CP: 410.62, NM: 504.41, SC: 375.48, CT: 365.59 } } },
];

// Plano para o Ano 5, no fim da linha do tempo da estratégia em Quem somos; o bloco fica escondido enquanto for null.
// Para o preencher, troca o null do fim por { title: '…', points: ['…', '…'] }.
export const nextYear: { title: string; points: string[] } | null = {
  title: 'A nossa proposta para o próximo ano, que o simulador já não testa: o Lite e a campanha “Shift to Lite”.',
  points: [
    'Lançar o Shifted Lite, um telemóvel de design Clássico a 299 €, no lugar do Edge, nos dois mercados.',
    'Lançá-lo com a campanha “Shift to Lite”: influenciadores de tecnologia e de sustentabilidade recebem um Lite e testam-no sem guião, no YouTube, no Instagram e no TikTok.',
    'Dar mais especificações aos outros cinco telemóveis e baixar os preços, sobretudo na Ásia.',
    'Manter a certificação Prata, a reparabilidade no nível mais alto e os dois fornecedores.',
  ],
};

// Lançamento do Ano 5 (proposta da equipa, fora da loja): bloco no Início e em Telemóveis; escondido enquanto for null.
export const nextLaunch: {
  name: string;
  line: Line;
  label: string;                         // etiqueta no lugar de "Novo"
  tagline: string;
  price: Record<MarketId, number | null>; // euros
  lenses: 2 | 3;
  stacked: boolean;                      // lentes empilhadas, como no render da apresentação
  render: PhoneColors;
  note: string;                          // aviso de que é uma proposta
  campaign: { name: string; text: string } | null;
} | null = {
  name: 'Shifted Lite',
  line: 'Classic',
  label: 'Chega no Ano 5',
  tagline: 'A forma mais barata de ter um Shifted, com os mesmos fornecedores e as mesmas regras. Entra no lugar do Edge, nos dois mercados.',
  price: { europa: 299, asia: 299 },
  lenses: 2,
  stacked: true,
  render: { body: '#E3DEE8', body2: '#EFECF3', seam: '#F2704E', module: '#D1CBDA', ring: '#BDB5C9', mark: '#857F8E', frame: '#C9C4D0' },
  note: 'Proposta da equipa para o próximo ano: o simulador já não a testa, e o Lite ainda não está à venda.',
  campaign: {
    name: 'Shift to Lite',
    text: 'No lançamento, influenciadores de tecnologia e de sustentabilidade vão receber um Lite e testá-lo sem guião, no YouTube, no Instagram e no TikTok.',
  },
};
