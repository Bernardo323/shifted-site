// Formatos PT-PT (SPEC, secção 6): 1 234,5 €; 12,3%.
const formatters = new Map<number, Intl.NumberFormat>();

export function formatNumber(value: number, digits = 0): string {
  let f = formatters.get(digits);
  if (!f) {
    f = new Intl.NumberFormat('pt-PT', { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: 'always' });
    formatters.set(digits, f);
  }
  return f.format(value);
}

export const formatEuro = (value: number, digits = 0) => `${formatNumber(value, digits)} €`;

export const formatPercent = (value: number, digits = 1) => `${formatNumber(value, digits)}%`;

export const formatStars = (value: number) => `${formatNumber(value, Number.isInteger(value) ? 0 : 1)}★`;
