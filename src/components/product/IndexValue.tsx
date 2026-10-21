import { indexScale } from '@/data/shifted';
import { formatNumber } from '@/lib/format';

// Índice do simulador: "96" grande e "/100" mais pequeno, em algarismos tabulares
export function IndexValue({ value, className = '', scaleClassName = 'text-[0.45em]' }: { value: number; className?: string; scaleClassName?: string }) {
  return (
    <span className={`num whitespace-nowrap ${className}`}>
      {formatNumber(value)}<span className={`font-semibold opacity-75 ${scaleClassName}`}>/{formatNumber(indexScale.max)}</span>
    </span>
  );
}
