import { levelLabel } from '@/lib/levels';
import { Icon } from './Icon';

// Nível em linguagem de cliente; o índice só aparece na ficha técnica.
export function Level({ kind, index }: { kind: 'performance' | 'battery'; index: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Icon name={kind === 'performance' ? 'bolt' : 'battery'} className="size-5 shrink-0 text-[var(--line-accent-ink,var(--accent-ink))]" />
      {levelLabel(kind, index)}
    </span>
  );
}
