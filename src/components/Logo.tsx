import paths from './logo-paths.json';

type LogoProps = {
  variant?: 'lockup' | 'symbol';
  className?: string;
  title?: string;               // sem título, o logótipo é decorativo (aria-hidden)
};

// Símbolo: S feito de duas metades desalinhadas (arco de cima no acento, de baixo na cor do texto).
function SymbolArcs() {
  const { top, bottom, strokeWidth } = paths.symbol;
  return (
    <g fill="none" strokeWidth={strokeWidth}>
      <path d={top} style={{ stroke: 'var(--logo-accent, currentColor)' }} />
      <path d={bottom} stroke="currentColor" />
    </g>
  );
}

export function Logo({ variant = 'lockup', className, title }: LogoProps) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true };
  if (variant === 'symbol') {
    return (
      <svg viewBox={paths.symbol.viewBox} className={className} {...a11y}>
        <SymbolArcs />
      </svg>
    );
  }
  return (
    <svg viewBox="-1 -79 456 86" className={className} {...a11y}>
      <g transform="translate(-15.5 -76.8) scale(.84)">
        <SymbolArcs />
      </g>
      <path d={paths.wordmark.d} fill="currentColor" transform="translate(65.6 0)" />
    </svg>
  );
}
