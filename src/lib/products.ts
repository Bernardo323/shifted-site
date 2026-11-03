import { brand, indexScale, markets, products, segments, type MarketId, type Product, type ProductColor } from '@/data/shifted';
import { latestStrategyRound } from './rounds';

// O modelo de topo é o de maior desempenho; o preço nunca decide "melhor".
export const productsByPerformance: Product[] = [...products].sort((a, b) => b.performance - a.performance);

export const topProduct: Product = productsByPerformance[0];

// Escala dos índices: do mínimo ao primeiro múltiplo de `indexScale.step` acima do índice mais alto da gama (SPEC, secção 4)
const highestIndex = Math.max(...products.flatMap((product) => [product.performance, product.battery]));
export const indexMax = (Math.floor(highestIndex / indexScale.step) + 1) * indexScale.step;

// Posição de um índice na escala, de 0 a 1 (mostrador e barras do comparador)
export const indexShare = (value: number) => Math.min(Math.max((value - indexScale.min) / (indexMax - indexScale.min), 0), 1);

// Grelhas de cartões: três colunas no ecrã largo, menos com 2 ou 4 modelos (ficam 2 + 2 em vez de 3 + 1)
export const threeColumns = (count: number) => count === 3 || count > 4;

// Três lentes nos modelos com a característica Câmara, duas nos outros (SPEC, secção 3)
export const lensCount = (product: Product) => (product.features.includes('camara') ? 3 : 2);

// Etiqueta "Novo": lançado na última jogada com estratégia; sai sozinha quando a jogada seguinte tiver estratégia
export const isNew = (product: Product) => product.launchedIn === latestStrategyRound?.id;

export const marketIds = Object.keys(markets) as MarketId[];

// A loja de demonstração vende no primeiro mercado ativo (hoje, a Europa).
export const shopMarket: MarketId = marketIds.find((id) => markets[id].status === 'ativo') ?? marketIds[0];

export const productHref = (product: Product) => `/telemoveis/${product.id}`;

// "Shifted Ultra" → "Ultra" (nos seletores estreitos do comparador)
export const shortName = (product: Product) => product.name.replace(new RegExp(`^${brand.name}\\s+`), '');

export const compareHref = (...ids: string[]) => `/comparar?modelos=${ids.join(',')}`;

export const getProduct = (id: string) => products.find((product) => product.id === id);

export const getColor = (product: Product, colorId: string): ProductColor | undefined =>
  product.colors.find((color) => color.id === colorId);

export const shopPrice = (product: Product) => product.price[shopMarket];

// Frases de cliente dos segmentos do produto, a principal primeiro
export const productSegments = (product: Product) =>
  product.segments.flatMap((id) => segments.find((segment) => segment.id === id && product.markets.includes(segment.market)) ?? []);
