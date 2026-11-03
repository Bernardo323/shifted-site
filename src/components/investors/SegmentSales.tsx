'use client';

import { useState } from 'react';
import { markets, products, rounds, segments, type MarketId, type Round } from '@/data/shifted';
import { RadioGroup } from '@/components/RadioGroup';
import { formatNumber } from '@/lib/format';
import { roundTitle } from '@/lib/rounds';

const marketIds = Object.keys(markets) as MarketId[];
const unitsOf = (round: Round, market: MarketId) =>
  rounds.find((item) => item.id === round)?.unitsBySegment?.[market] as Record<string, number> | null | undefined;

// Jogadas com vendas por segmento; as barras usam a mesma escala em todas, para a evolução se ver ao mudar de jogada
const segmentRounds = rounds.filter((round) => marketIds.some((id) => unitsOf(round.id, id)));
const options = segmentRounds.map((round) => ({ value: round.id, label: roundTitle(round.id) }));
const max = Math.max(0, ...segmentRounds.flatMap((round) => marketIds.flatMap((id) => Object.values(unitsOf(round.id, id) ?? {}))));
const isTarget = (market: MarketId, segment: string) =>
  products.some((product) => product.markets.includes(market) && product.segments.includes(segment as never));

// Vendas por segmento (SPEC, secção 5, página 7), em milhares de unidades; os valores estão em texto ao lado de cada barra
export function SegmentSales() {
  const [round, setRound] = useState<Round | undefined>(segmentRounds.at(-1)?.id);
  if (!round) return null;
  return (
    <div className="card p-6 md:p-10">
      {options.length > 1 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p id="segmentos-jogada" className="font-bold">Jogada</p>
          <RadioGroup options={options} value={round} onChange={(value) => setRound(value as Round)} labelledBy="segmentos-jogada"
            className="segmented" optionClassName="segmented-option num" renderOption={(option) => option.value} />
        </div>
      ) : <p className="t-label text-muted">{roundTitle(round)}</p>}
      {marketIds.map((id) => {
        const units = unitsOf(round, id);
        if (!units) return null;
        return (
          <div key={id} className="mt-8">
            <h3 className="t-h3">{markets[id].name}</h3>
            <dl className="mt-4 grid gap-5">
              {segments.filter((segment) => segment.market === id).map((segment) => (
                <div key={segment.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <dt className="font-bold">
                      {segment.name}
                      {isTarget(id, segment.id) && <span className="t-label ml-2 font-semibold text-muted">Segmento-alvo</span>}
                    </dt>
                    <dd className="num font-semibold">{formatNumber(units[segment.id], 2)} mil</dd>
                  </div>
                  <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-surface-2 ring-1 ring-line">
                    <div className="h-full rounded-full bg-(--chart-shifted) transition-[width] duration-700"
                      style={{ width: `${max ? (units[segment.id] / max) * 100 : 0}%` }} />
                  </div>
                </div>
              ))}
            </dl>
          </div>
        );
      })}
      <p className="mt-8 text-sm text-muted">Milhares de unidades vendidas, por segmento do simulador.</p>
    </div>
  );
}
