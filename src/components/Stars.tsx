import { formatNumber, formatStars } from '@/lib/format';

// Classificação em estrelas do simulador, só em texto (não a mostramos como "de 5").
export function Stars({ value, className = '' }: { value: number; className?: string }) {
  return (
    <span className={`num ${className}`}>
      <span aria-hidden="true">{formatStars(value)}</span>
      <span className="sr-only">{formatNumber(value, Number.isInteger(value) ? 0 : 1)} estrelas</span>
    </span>
  );
}
