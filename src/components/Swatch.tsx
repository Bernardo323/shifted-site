import type { PhoneColors } from '@/data/shifted';

// Amostra de cor: as duas superfícies do verso e a costura diagonal.
export function Swatch({ color, className = 'size-8' }: { color: PhoneColors; className?: string }) {
  return (
    <span className={`block overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" className="block size-full" focusable="false">
        <rect width="40" height="40" fill={color.body2} />
        <polygon points="0,29 40,13 40,40 0,40" fill={color.body} />
        <polygon points="0,26 40,10 40,14 0,30" fill={color.seam} />
        <circle cx="20" cy="20" r="19.25" fill="none" stroke={color.frame} strokeWidth="1.5" />
      </svg>
    </span>
  );
}
