import { brand, markets, products, segments, type MarketId, type Product, type ProductColor } from '@/data/shifted';

// O modelo de topo é o de maior desempenho; o preço nunca decide "melhor".
export const productsByPerformance: Product[] = [...products].sort((a, b) => b.performance - a.performance);

export const topProduct: Product = productsByPerformance[0];

export const lines = [...new Set(products.map((product) => product.line))];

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
