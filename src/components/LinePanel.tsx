import type { ComponentProps } from 'react';
import { LineBackdrop } from './home/LineBackdrop';

// Painel com a subpaleta de uma linha (texto claro sobre a cor base, contraste AA nos dois temas)
export function LinePanel({ line = 'avant', className = '', style, children, ...props }: ComponentProps<'div'> & { line?: 'avant' | 'sport' }) {
  return (
    <div data-line={line} className={`relative overflow-hidden rounded-[32px] ${className}`}
      style={{ color: 'var(--on-line)', ['--focus' as string]: 'var(--line-accent)', ...style }} {...props}>
      <LineBackdrop variant="panel" />
      <div className="relative">{children}</div>
    </div>
  );
}
