'use client';

import { Bar, BarChart, LabelList, Tooltip, XAxis, YAxis } from 'recharts';
import { rounds } from '@/data/shifted';
import { formatEuro } from '@/lib/format';
import { rankText, roundTitle } from '@/lib/rounds';
import { useReducedMotion } from '@/lib/use-reduced-motion';

type Point = { label: string; sharePrice: number; rank: number | null };

// Só as jogadas com preço da ação: o eixo nunca fica com jogadas vazias nem com "0"
const data: Point[] = rounds.flatMap((round) =>
  round.sharePrice === null ? [] : [{ label: roundTitle(round.id), sharePrice: round.sharePrice, rank: round.rank }]);

const describe = (point: Point) => `${point.label}: ${formatEuro(point.sharePrice, 2)}${point.rank === null ? '' : `, ${rankText(point.rank)}`}`;

// Rótulo do eixo em duas linhas: a jogada e a posição no ranking
function Tick({ x, y, payload }: { x?: number | string; y?: number | string; payload?: { value: string } }) {
  const point = data.find((item) => item.label === payload?.value);
  return (
    <text x={x} y={y} textAnchor="middle" className="text-sm">
      <tspan x={x} dy="1.4em" fill="var(--text)" fontWeight={700}>{payload?.value}</tspan>
      {point?.rank != null && <tspan x={x} dy="1.5em" fill="var(--muted)">{rankText(point.rank)}</tspan>}
    </text>
  );
}

// Preço da ação no fim de cada jogada (SPEC, secção 5, página 7), na cor da Shifted (secção 3).
// Com o teclado, as setas percorrem as jogadas (camada de acessibilidade do Recharts); a tabela da página tem os mesmos valores.
export function SharePriceChart() {
  const reduced = useReducedMotion();
  return (
    <BarChart data={data} responsive style={{ width: '100%', height: 320 }} margin={{ top: 40, right: 8, bottom: 8, left: 8 }}
      title="Preço da ação no fim de cada jogada" desc={data.map(describe).join('; ')}>
      <XAxis dataKey="label" interval={0} tickLine={false} axisLine={{ stroke: 'var(--muted)' }} height={56} tick={<Tick />} />
      <YAxis hide domain={[0, 'dataMax']} />
      <Tooltip cursor={{ fill: 'var(--surface-2)' }} isAnimationActive={false}
        content={({ active, payload }) => {
          const point = active ? (payload?.[0]?.payload as Point | undefined) : undefined;
          return point ? (
            <div className="rounded-2xl bg-surface px-4 py-3 shadow-lg ring-1 ring-line">
              <p className="font-bold">{point.label}</p>
              <p className="num">{formatEuro(point.sharePrice, 2)}</p>
              {point.rank !== null && <p className="text-sm text-muted">{rankText(point.rank)} no ranking</p>}
            </div>
          ) : null;
        }} />
      <Bar dataKey="sharePrice" name="Preço da ação" fill="var(--chart-shifted)" radius={[4, 4, 0, 0]} maxBarSize={96}
        isAnimationActive={!reduced} animationDuration={700}>
        <LabelList dataKey="sharePrice" position="top" offset={12} fill="var(--text)" fontWeight={700}
          formatter={(value) => formatEuro(Number(value), 2)} />
      </Bar>
    </BarChart>
  );
}
