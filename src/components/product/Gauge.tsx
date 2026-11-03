import { indexScale } from '@/data/shifted';
import { indexMax, indexShare } from '@/lib/products';
import { IndexValue } from './IndexValue';

// Mostrador em arco (270°) com marcas de escala, nas cores da subpaleta da linha.
// A escala vem da gama (indexMax): uma marca grande a cada `indexScale.step` e quatro pequenas entre elas.
const START = 135;
const SWEEP = 270;
const MINOR = 5;
const DIVISIONS = ((indexMax - indexScale.min) / indexScale.step) * MINOR;
const C = 100;
const R = 74;

const xy = (deg: number, radius: number) => {
  const rad = (deg * Math.PI) / 180;
  return [C + radius * Math.cos(rad), C + radius * Math.sin(rad)].map((n) => Number(n.toFixed(2)));
};
const arc = (from: number, to: number) => `M ${xy(from, R).join(' ')} A ${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${xy(to, R).join(' ')}`;

export function Gauge({ title, value, level }: { title: string; value: number; level: string }) {
  const end = START + SWEEP * indexShare(value);
  const [endX, endY] = xy(end, R);
  const ticks = Array.from({ length: DIVISIONS + 1 }, (_, i) => ({ angle: START + (SWEEP * i) / DIVISIONS, major: i % MINOR === 0 }));

  return (
    <figure className="flex flex-col items-center text-center">
      <figcaption className="t-label text-(--on-line-muted)">{title}</figcaption>
      <div className="relative mt-2 w-full max-w-[300px]">
        <svg viewBox="0 0 200 172" className="block w-full" aria-hidden="true" focusable="false">
          {ticks.map(({ angle, major }) => {
            const [x1, y1] = xy(angle, 86);
            const [x2, y2] = xy(angle, major ? 97 : 92);
            return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--on-line)" strokeOpacity={major ? 0.8 : 0.45}
              strokeWidth={major ? 2.25 : 1.25} strokeLinecap="round" />;
          })}
          <path d={arc(START, START + SWEEP)} fill="none" stroke="var(--on-line)" strokeOpacity=".16" strokeWidth="11" strokeLinecap="round" />
          <path d={arc(START, end)} fill="none" stroke="var(--line-accent)" strokeWidth="11" strokeLinecap="round" />
          <circle cx={endX} cy={endY} r="8.5" fill="var(--on-line)" stroke="var(--line-accent)" strokeWidth="3" />
        </svg>
        <p className="absolute inset-x-0 top-[38%] text-center">
          <IndexValue value={value} className="t-metric" />
        </p>
      </div>
      <p className="mt-1 font-bold">{level}</p>
    </figure>
  );
}
