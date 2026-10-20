import type { Line } from '@/data/shifted';
import paths from './logo-paths.json';

type PhoneRenderProps = {
  line: Line;
  side: 'back' | 'front';
  uid: string;                  // prefixo único para os ids do SVG
  className?: string;
};

// Render próprio em SVG (sem 3D). As cores vêm de [data-line] em globals.css.
// Costura diagonal nas duas linhas; o módulo da câmara muda entre Avant (vertical) e Sport (horizontal).
export function PhoneRender({ line, side, uid, className }: PhoneRenderProps) {
  const clip = `${uid}-clip`;
  const sheen = `${uid}-sheen`;
  const fill = (name: string) => ({ fill: `var(--ph-${name})` });

  return (
    <svg viewBox="0 0 360 720" className={className} data-line={line.toLowerCase()} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clip}><rect x="20" y="15" width="320" height="690" rx="56" /></clipPath>
        <linearGradient id={sheen} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          <stop offset=".62" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".24" />
        </linearGradient>
      </defs>

      {side === 'back' ? (
        <>
          <rect x="340" y="170" width="5" height="74" rx="2.5" style={fill('body-2')} />
          <rect x="340" y="262" width="5" height="44" rx="2.5" style={fill('body-2')} />
          <rect x="20" y="15" width="320" height="690" rx="56" style={fill('body')} />
          <g clipPath={`url(#${clip})`}>
            <polygon points="20,15 340,15 340,262 20,452" style={fill('body-2')} />
            <polygon points="20,452 340,262 340,272 20,462" style={fill('seam')} />
          </g>
          {line === 'Avant' ? (
            <g>
              <rect x="52" y="48" width="132" height="214" rx="44" style={fill('module')} />
              <Lens cx={118} cy={114} />
              <Lens cx={118} cy={198} />
              <circle cx="168" cy="156" r="7" fill="#FFF6E8" fillOpacity=".9" />
            </g>
          ) : (
            <g>
              <rect x="44" y="44" width="272" height="116" rx="42" style={fill('module')} />
              <Lens cx={108} cy={102} />
              <Lens cx={196} cy={102} />
              <circle cx="268" cy="102" r="8" fill="#FFF6E8" fillOpacity=".9" />
            </g>
          )}
          <g transform="translate(162 600) scale(.4)" fill="none" strokeWidth={paths.symbol.strokeWidth} style={{ stroke: 'var(--ph-mark)' }}>
            <path d={paths.symbol.top} />
            <path d={paths.symbol.bottom} />
          </g>
          <rect x="20" y="15" width="320" height="690" rx="56" fill={`url(#${sheen})`} />
          <rect x="21" y="16" width="318" height="688" rx="55" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="20" y="15" width="320" height="690" rx="56" style={fill('frame')} />
          <rect x="30" y="25" width="300" height="670" rx="48" fill="#050507" />
          <g clipPath={`url(#${clip})`}>
            <rect x="32" y="27" width="296" height="666" rx="46" style={fill('screen')} />
            <polygon points="32,560 328,330 328,693 32,693" style={fill('screen-2')} />
            <polygon points="32,548 328,318 328,330 32,560" style={fill('screen-seam')} />
          </g>
          <circle cx="180" cy="54" r="9" fill="#050507" />
          <rect x="20" y="15" width="320" height="690" rx="56" fill={`url(#${sheen})`} opacity=".7" />
        </>
      )}
    </svg>
  );
}

function Lens({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="40" style={{ fill: 'var(--ph-ring)' }} />
      <circle cx={cx} cy={cy} r="27" fill="#07070B" />
      <circle cx={cx} cy={cy} r="16" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
      <circle cx={cx - 9} cy={cy - 9} r="6" fill="#fff" fillOpacity=".38" />
    </g>
  );
}
