import { products } from '@/data/shifted';
import { getProduct, productsByPerformance } from './products';

// O comparador mostra 2 ou 3 modelos (SPEC, secção 5)
export const MIN_COLUMNS = 2;
const MAX_COLUMNS = 3;
export const maxColumns = Math.min(MAX_COLUMNS, products.length);

// ?modelos=a,b → modelos escolhidos; os que faltam vêm por ordem de desempenho, até 3
export function parseSelection(param: string | null): string[] {
  const ids = (param ?? '').split(',').filter((id, index, all) => getProduct(id) && all.indexOf(id) === index).slice(0, maxColumns);
  const target = ids.length >= MIN_COLUMNS ? ids.length : maxColumns;
  for (const product of productsByPerformance) {
    if (ids.length >= target) break;
    if (!ids.includes(product.id)) ids.push(product.id);
  }
  return ids;
}
