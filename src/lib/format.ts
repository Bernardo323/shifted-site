// Formatos PT-PT (SPEC, secção 6): 1 234,5 €; 12,3%; negativos com o sinal de menos tipográfico (−1,1 M€).
const formatters = new Map<number, Intl.NumberFormat>();

export function formatNumber(value: number, digits = 0): string {
  let f = formatters.get(digits);
  if (!f) {
    f = new Intl.NumberFormat('pt-PT', { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: 'always' });
    formatters.set(digits, f);
  }
  return f.format(value).replace('-', '\u2212');
}

export const formatEuro = (value: number, digits = 0) => `${formatNumber(value, digits)} €`;

// "81,6 M€" (cartões; as tabelas mostram o valor por extenso)
export const formatMillions = (value: number) => `${formatNumber(value / 1e6, 1)} M€`;

export const formatPercent = (value: number, digits = 1) => `${formatNumber(value, digits)}%`;

export const formatStars = (value: number) => `${formatNumber(value, Number.isInteger(value) ? 0 : 1)}★`;

const pluralRules = new Intl.PluralRules('pt-PT');

// "1 artigo", "2 artigos"
export const plural = (count: number, one: string, other: string) =>
  `${formatNumber(count)} ${pluralRules.select(count) === 'one' ? one : other}`;

// "2026-10-26" → "26 de outubro"
const dateFormat = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'long', timeZone: 'UTC' });
export const formatDate = (iso: string) => dateFormat.format(new Date(`${iso}T00:00:00Z`));
