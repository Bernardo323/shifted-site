// Fundo de duas cores com a costura diagonal da linha (lê as cores de [data-line]).
// "panel" deixa o centro livre para texto: a segunda cor fica no canto inferior direito.
const SHAPES = {
  card: { tone: '0,0 100,0 100,34 0,70', seam: '0,70 100,34 100,35.6 0,71.6' },
  panel: { tone: '70,100 100,62 100,100', seam: '68.8,100 100,60.4 100,62 70,100' },
};

export function LineBackdrop({ variant = 'card' }: { variant?: keyof typeof SHAPES }) {
  const shape = SHAPES[variant];
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect width="100" height="100" style={{ fill: 'var(--line-base)' }} />
      <polygon points={shape.tone} style={{ fill: 'var(--line-base-2)' }} />
      <polygon points={shape.seam} style={{ fill: 'var(--line-accent)' }} />
    </svg>
  );
}
