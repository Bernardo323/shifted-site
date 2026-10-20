import { formatEuro } from '@/lib/format';

export function Price({ value, className = '' }: { value: number | null; className?: string }) {
  if (value === null) return <span className={className}>Em breve</span>;
  return <span className={`num ${className}`}>{formatEuro(value)}</span>;
}
