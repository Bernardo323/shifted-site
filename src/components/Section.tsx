import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

// Secção com H2 e introdução opcional (páginas de produto e da marca)
export function Section({ id, title, intro, children, className = '' }: { id: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={`${id}-titulo`} className={`container-site py-16 md:py-24 ${className}`}>
      <h2 id={`${id}-titulo`} className="t-h2">{title}</h2>
      {intro && <p className="t-lead mt-3 max-w-[56ch] text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

// Ícone num quadrado suave, no acento da linha (ou no da marca, fora de uma linha)
export function Tile({ icon }: { icon: IconName }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface-2 text-[var(--line-accent-ink,var(--accent-ink))]">
      <Icon name={icon} />
    </span>
  );
}
