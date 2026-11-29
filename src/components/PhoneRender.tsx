import type { CSSProperties } from 'react';
import { lineDesigns, type Line, type PhoneColors } from '@/data/shifted';
import paths from './logo-paths.json';

type PhoneRenderProps = {
  line: Line;
  lenses: LensCount;            // 3 com a característica Câmara, 2 sem ela (lensCount em lib/products)
  color: PhoneColors;           // cor escolhida (products[].colors[].render)
  side: 'back' | 'front';
  uid: string;                  // prefixo único para os ids do SVG
  shadow?: boolean;             // sombra de contacto; desligar quando o render está rodado ou cortado
  stacked?: boolean;            // duas lentes uma por cima da outra, com o flash ao lado da de baixo (Lite)
  className?: string;
};

// Render próprio em SVG (sem 3D, nunca desmontado). Luz de cima à esquerda.
// O corpo vem da cor escolhida; o fundo de ecrã vem de [data-line] em globals.css.
// Costura diagonal em todas as linhas; o módulo da câmara segue lineDesigns (horizontal, vertical ou compacto).
export function PhoneRender({ line, lenses, color, side, uid, shadow = true, stacked = false, className }: PhoneRenderProps) {
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;
  const vars = {
    '--ph-body': color.body, '--ph-body-2': color.body2, '--ph-seam': color.seam, '--ph-module': color.module,
    '--ph-ring': color.ring, '--ph-mark': color.mark, '--ph-frame': color.frame,
  } as CSSProperties;
  const fill = (name: string) => ({ fill: `var(--ph-${name})` });
  const buttonX = side === 'front' ? 336 : 16;

  return (
    <svg viewBox="0 0 360 740" className={className} style={vars} data-line={line.toLowerCase()} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id('glass')}><rect x="26" y="21" width="308" height="678" rx="50" /></clipPath>
        <clipPath id={id('screen')}><rect x="33" y="28" width="294" height="664" rx="43" /></clipPath>
        {/* Metal: mais claro em cima e à esquerda, mais escuro em baixo e à direita */}
        <linearGradient id={id('metal')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".62" />
          <stop offset=".24" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset=".76" stopColor="#000" stopOpacity=".2" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={id('edge')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".34" stopColor="#fff" stopOpacity=".12" />
          <stop offset=".66" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={id('button')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        {/* Vidro: luz suave no canto de cima e reflexo em banda diagonal */}
        <linearGradient id={id('shade')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".42" stopColor="#fff" stopOpacity="0" />
          <stop offset=".68" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <linearGradient id={id('glare')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".55" stopColor="#fff" stopOpacity=".17" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id('lens')} cx=".4" cy=".36" r=".72">
          <stop offset="0" stopColor="#353A5C" />
          <stop offset=".5" stopColor="#0E0F1B" />
          <stop offset="1" stopColor="#020205" />
        </radialGradient>
        <radialGradient id={id('flash')} cx=".4" cy=".38" r=".7">
          <stop offset="0" stopColor="#FFFDF6" />
          <stop offset=".55" stopColor="#F1DBAE" />
          <stop offset="1" stopColor="#9F865C" />
        </radialGradient>
        <radialGradient id={id('glow')} cx=".78" cy=".12" r=".75">
          <stop offset="0" style={{ stopColor: 'var(--ph-screen-seam)' }} stopOpacity=".24" />
          <stop offset="1" style={{ stopColor: 'var(--ph-screen-seam)' }} stopOpacity="0" />
        </radialGradient>
        {/* Sombra interior: a luz de cima à esquerda escurece a aresta interior de cima */}
        <filter id={id('inner')} x="-10%" y="-10%" width="120%" height="120%">
          <feOffset in="SourceAlpha" dx="3" dy="5" />
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceAlpha" in2="blur" operator="out" result="edge" />
          <feFlood floodColor="#000" floodOpacity=".65" />
          <feComposite in2="edge" operator="in" result="shadow" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="shadow" /></feMerge>
        </filter>
        <filter id={id('blur')} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id={id('contact')} x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>

      {shadow && (
        <g>
          <ellipse cx="180" cy="712" rx="150" ry="11" fill="#000" fillOpacity=".38" filter={url('contact')} />
          <ellipse cx="184" cy="706" rx="118" ry="4" fill="#000" fillOpacity=".45" filter={url('blur')} />
        </g>
      )}

      {/* Botões laterais (à direita na frente, à esquerda no verso) */}
      {[[172, 76], [266, 44]].map(([y, h]) => (
        <g key={y}>
          <rect x={buttonX} y={y} width="8" height={h} rx="3" style={fill('frame')} />
          <rect x={buttonX} y={y} width="8" height={h} rx="3" fill={url('button')} />
          <rect x={buttonX + 1} y={y + 1} width="6" height="2" rx="1" fill="#fff" fillOpacity=".45" />
        </g>
      ))}

      {/* Aro metálico */}
      <rect x="20" y="15" width="320" height="690" rx="56" style={fill('frame')} />
      <rect x="20" y="15" width="320" height="690" rx="56" fill={url('metal')} />
      <rect x="21" y="16" width="318" height="688" rx="55" fill="none" stroke={url('edge')} strokeWidth="2" />

      {side === 'back' ? (
        <>
          <g clipPath={url('glass')}>
            <rect x="26" y="21" width="308" height="678" style={fill('body')} />
            <polygon points="20,15 340,15 340,262 20,452" style={fill('body-2')} />
            <polygon points="20,452 340,262 340,273 20,463" style={fill('seam')} />
            <line x1="20" y1="452" x2="340" y2="262" stroke="#fff" strokeOpacity=".38" strokeWidth="1.2" />
            <line x1="20" y1="464.5" x2="340" y2="274.5" stroke="#000" strokeOpacity=".22" strokeWidth="2.5" />
            <Symbol x={180} y={620} scale={0.46} />
            <rect x="26" y="21" width="308" height="678" fill={url('shade')} />
            <rect x="-70" y="-300" width="140" height="1400" transform="rotate(32 120 260)" fill={url('glare')} />
            <rect x="96" y="-300" width="30" height="1400" transform="rotate(32 120 260)" fill={url('glare')} opacity=".7" />
          </g>
          <rect x="26.5" y="21.5" width="307" height="677" rx="49.5" fill="none" stroke="#000" strokeOpacity=".3" />
          <CameraModule uid={uid} {...CAMERAS[lineDesigns[line].camera][lenses]} {...(stacked && lenses === 2 ? STACKED : {})} />
        </>
      ) : (
        <>
          {/* Frente: vidro preto, moldura fina e o fundo de ecrã da linha com o símbolo */}
          <rect x="26" y="21" width="308" height="678" rx="50" fill="#050507" />
          <g clipPath={url('screen')}>
            <rect x="33" y="28" width="294" height="664" style={fill('screen')} />
            <rect x="33" y="28" width="294" height="664" fill={url('glow')} />
            <polygon points="33,560 327,330 327,692 33,692" style={fill('screen-2')} />
            <polygon points="33,548 327,318 327,330 33,560" style={fill('screen-seam')} />
            <g transform="translate(180 250) scale(1.15) translate(-50 -50)" fill="none" strokeWidth={paths.symbol.strokeWidth}>
              <path d={paths.symbol.top} stroke="#FF8A6B" />
              <path d={paths.symbol.bottom} stroke="#F8EFF4" />
            </g>
          </g>
          <circle cx="180" cy="54" r="9" fill="#020203" />
          <circle cx="180" cy="54" r="4.5" fill="#1B1E30" />
          <circle cx="178.4" cy="52.4" r="1.6" fill="#fff" fillOpacity=".55" />
          <g clipPath={url('glass')}>
            <rect x="26" y="21" width="308" height="678" fill={url('shade')} opacity=".8" />
            <rect x="-70" y="-300" width="140" height="1400" transform="rotate(32 120 260)" fill={url('glare')} />
          </g>
        </>
      )}
    </svg>
  );
}

// Símbolo em relevo baixo no verso (sombra de 1 px para baixo e para a direita)
function Symbol({ x, y, scale }: { x: number; y: number; scale: number }) {
  const transform = (dx: number, dy: number) => `translate(${x + dx} ${y + dy}) scale(${scale}) translate(-50 -50)`;
  return (
    <g fill="none" strokeWidth={paths.symbol.strokeWidth}>
      <g transform={transform(1, 1.5)} stroke="#000" strokeOpacity=".28">
        <path d={paths.symbol.top} />
        <path d={paths.symbol.bottom} />
      </g>
      <g transform={transform(0, 0)} style={{ stroke: 'var(--ph-mark)' }}>
        <path d={paths.symbol.top} />
        <path d={paths.symbol.bottom} />
      </g>
    </g>
  );
}

type LensCount = 2 | 3;
type CameraLayout = {
  x: number; y: number; width: number; height: number; radius: number;
  lenses: [number, number][];
  lensScale?: number;           // as três lentes encolhem um pouco para caberem no mesmo módulo
  flash: [number, number];
};

// Geometria do módulo por desenho de linha (lineDesigns) e por número de lentes
const CAMERAS: Record<(typeof lineDesigns)[Line]['camera'], Record<LensCount, CameraLayout>> = {
  horizontal: {
    2: { x: 42, y: 42, width: 276, height: 120, radius: 44, lenses: [[104, 102], [192, 102]], flash: [266, 102] },
    3: { x: 42, y: 42, width: 276, height: 120, radius: 44, lenses: [[94, 102], [166, 102], [238, 102]], lensScale: 0.84, flash: [289, 102] },
  },
  vertical: {
    2: { x: 50, y: 46, width: 136, height: 218, radius: 46, lenses: [[118, 116], [118, 196]], flash: [164, 156] },
    3: { x: 50, y: 46, width: 136, height: 248, radius: 46, lenses: [[112, 99], [112, 170], [112, 241]], lensScale: 0.84, flash: [163, 170] },
  },
  // Compacto e quadrado (Classic): lentes em L com o flash no canto que sobra, ou em diagonal quando são duas
  compacta: {
    2: { x: 46, y: 46, width: 160, height: 160, radius: 42, lenses: [[92, 92], [160, 160]], lensScale: 0.8, flash: [160, 92] },
    3: { x: 46, y: 46, width: 160, height: 160, radius: 42, lenses: [[92, 92], [160, 92], [92, 160]], lensScale: 0.8, flash: [160, 160] },
  },
};

// Variante empilhada: as duas lentes na coluna da esquerda e o flash ao lado da de baixo
const STACKED: Pick<CameraLayout, 'lenses' | 'flash'> = { lenses: [[92, 92], [92, 160]], flash: [160, 160] };

type CameraModuleProps = CameraLayout & { uid: string };

// Moldura metálica em relevo com o vidro do módulo encaixado (sombra interior)
function CameraModule({ uid, x, y, width, height, radius, lenses, lensScale = 1, flash }: CameraModuleProps) {
  const url = (name: string) => `url(#${uid}-${name})`;
  const inset = 5;
  return (
    <g>
      <rect x={x + 3} y={y + 6} width={width} height={height} rx={radius} fill="#000" fillOpacity=".42" filter={url('blur')} />
      <rect x={x} y={y} width={width} height={height} rx={radius} style={{ fill: 'var(--ph-frame)' }} />
      <rect x={x} y={y} width={width} height={height} rx={radius} fill={url('metal')} />
      <rect x={x + 0.75} y={y + 0.75} width={width - 1.5} height={height - 1.5} rx={radius - 0.75} fill="none" stroke={url('edge')} strokeWidth="1.5" />
      <rect x={x + inset} y={y + inset} width={width - inset * 2} height={height - inset * 2} rx={radius - inset}
        style={{ fill: 'var(--ph-module)' }} filter={url('inner')} />
      <rect x={x + inset} y={y + inset} width={width - inset * 2} height={height - inset * 2} rx={radius - inset} fill={url('shade')} />
      {lenses.map(([cx, cy]) => <Lens key={`${cx}-${cy}`} cx={cx} cy={cy} scale={lensScale} uid={uid} />)}
      <circle cx={flash[0]} cy={flash[1]} r="8" fill={url('flash')} />
      <circle cx={flash[0]} cy={flash[1]} r="8" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="1.5" />
    </g>
  );
}

// Lente: anel metálico, anéis concêntricos e reflexo no vidro
function Lens({ cx, cy, scale, uid }: { cx: number; cy: number; scale: number; uid: string }) {
  const url = (name: string) => `url(#${uid}-${name})`;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle r="36" style={{ fill: 'var(--ph-ring)' }} />
      <circle r="36" fill={url('metal')} />
      <circle r="35.2" fill="none" stroke={url('edge')} strokeWidth="1.4" />
      <circle r="29" fill="#08080C" />
      <circle r="28" fill="none" stroke="#000" strokeOpacity=".7" strokeWidth="2" />
      <circle r="24" fill={url('lens')} />
      <circle r="19.5" fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="1.2" />
      <circle r="14" fill="none" stroke="#8C7AE6" strokeOpacity=".38" strokeWidth="2" />
      <circle r="8.5" fill="#030306" />
      <circle r="8.5" fill="none" stroke="#fff" strokeOpacity=".14" />
      <ellipse cx="-9" cy="-10" rx="7.5" ry="4.2" transform="rotate(-40 -9 -10)" fill="#fff" fillOpacity=".5" />
      <circle cx="8" cy="9" r="2" fill="#fff" fillOpacity=".22" />
    </g>
  );
}
