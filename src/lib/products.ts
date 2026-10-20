import { products, type Product } from '@/data/shifted';

// O modelo de topo é o de maior desempenho; o preço nunca decide "melhor".
export const productsByPerformance: Product[] = [...products].sort((a, b) => b.performance - a.performance);

export const topProduct: Product = productsByPerformance[0];

export const lines = [...new Set(products.map((product) => product.line))];

export const productHref = (product: Product) => `/telemoveis/${product.id}`;
