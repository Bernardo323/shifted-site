import { formatNumber } from '@/lib/format';

// Índice do simulador em algarismos tabulares, sem "/100": o máximo sobe com a I&D (SPEC, secção 4)
export function IndexValue({ value, className = '' }: { value: number; className?: string }) {
  return <span className={`num whitespace-nowrap ${className}`}>{formatNumber(value)}</span>;
}
