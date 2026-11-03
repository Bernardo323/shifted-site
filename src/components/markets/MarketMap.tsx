'use client';

import { useState, type KeyboardEvent } from 'react';
import { markets, rounds, type MarketId, type Round, type RoundMetrics } from '@/data/shifted';
import { RadioGroup } from '@/components/RadioGroup';
import { formatMillions, formatNumber, formatPercent } from '@/lib/format';
import type { WorldMap } from '@/lib/map';
import { roundName, roundTitle } from '@/lib/rounds';

const ids = Object.keys(markets) as MarketId[];
const roundIds = rounds.map((round) => round.id);
const roundOptions = roundIds.map((id) => ({ value: id, label: roundTitle(id) }));
const hasData = (metrics: RoundMetrics | null): metrics is RoundMetrics =>
  !!metrics && [metrics.units, metrics.revenue, metrics.marketShare].some((value) => value !== null);

// Começa na última jogada com resultados e no primeiro mercado ativo
const initialRound = [...roundIds].reverse().find((round) => ids.some((id) => hasData(markets[id].byRound[round]))) ?? roundIds[0];
const initialMarket = ids.find((id) => markets[id].status === 'ativo') ?? ids[0];

// Bolha proporcional às unidades vendidas (área), relativa ao máximo de todas as jogadas
const BUBBLE_MAX = 0.026; // raio máximo, em fração da largura do mapa
const maxUnits = Math.max(0, ...ids.flatMap((id) => roundIds.map((round) => markets[id].byRound[round]?.units ?? 0)));

type View = { kind: 'brevemente' | 'antes' | 'em-breve' } | { kind: 'dados'; metrics: RoundMetrics };

function viewOf(id: MarketId, round: Round): View {
  const market = markets[id];
  if (market.status !== 'ativo') return { kind: 'brevemente' };
  if (market.since && roundIds.indexOf(round) < roundIds.indexOf(market.since)) return { kind: 'antes' };
  const metrics = market.byRound[round];
  return hasData(metrics) ? { kind: 'dados', metrics } : { kind: 'em-breve' };
}

const pill = 't-label inline-block rounded-full px-3 py-1';
const emBreve = <span className={`${pill} bg-surface-2 text-muted`}>Em breve</span>;

// Mapa dos mercados (SPEC, secção 5, página 6): passar o rato, tocar ou focar num mercado mostra os resultados da jogada escolhida
export function MarketMap({ map }: { map: WorldMap }) {
  const [round, setRound] = useState<Round>(initialRound);
  const [active, setActive] = useState<MarketId>(initialMarket);
  const market = markets[active];
  const view = viewOf(active, round);

  const onKeyDown = (event: KeyboardEvent, id: MarketId) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    setActive(id);
  };

  const radius = (id: MarketId) => {
    const current = viewOf(id, round);
    const units = current.kind === 'dados' ? current.metrics.units : null;
    return units && maxUnits ? BUBBLE_MAX * map.width * Math.sqrt(units / maxUnits) : 0;
  };

  const metrics = view.kind === 'dados' ? [
    { label: 'Unidades vendidas', value: view.metrics.units === null ? null : formatNumber(view.metrics.units) },
    { label: 'Receita', value: view.metrics.revenue === null ? null : formatMillions(view.metrics.revenue) },
    { label: 'Quota de mercado', value: view.metrics.marketShare === null ? null : formatPercent(view.metrics.marketShare) },
  ] : [];

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="card p-4 md:p-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p id="mapa-jogada" className="font-bold">Jogada</p>
          <RadioGroup options={roundOptions} value={round} onChange={(value) => setRound(value as Round)} labelledBy="mapa-jogada"
            className="segmented" optionClassName="segmented-option num" renderOption={(option) => option.value} />
        </div>

        {/* No telemóvel, o mapa amplia-se na zona dos dois mercados */}
        <div className="mt-6 overflow-hidden">
          <div className="relative -ml-[72%] w-[180%] sm:ml-0 sm:w-full">
            <svg viewBox={`0 0 ${map.width} ${map.height}`} className="block h-auto w-full" role="group"
              aria-label="Mapa dos mercados. Escolhe um mercado para ver os resultados da jogada.">
              <defs>
                <pattern id="mapa-brevemente" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="7" stroke="var(--chart-2)" strokeWidth="2.5" />
                </pattern>
              </defs>
              <path d={map.rest} fill="var(--map-land)" />
              {map.regions.map(({ id, d }) => {
                const soon = markets[id].status !== 'ativo';
                return (
                  <path key={id} d={d} tabIndex={0} role="button" aria-pressed={active === id} aria-controls="mapa-painel"
                    aria-label={soon ? `${markets[id].name}, brevemente` : markets[id].name}
                    className="map-region" vectorEffect="non-scaling-stroke"
                    fill={soon ? 'url(#mapa-brevemente)' : 'var(--chart-shifted)'} fillOpacity={soon ? 1 : 0.32}
                    stroke={soon ? 'var(--chart-2)' : 'var(--chart-shifted)'} strokeWidth={active === id ? 2.5 : 1.25}
                    strokeDasharray={soon ? '5 3' : undefined}
                    onMouseEnter={() => setActive(id)} onFocus={() => setActive(id)} onClick={() => setActive(id)}
                    onKeyDown={(event) => onKeyDown(event, id)} />
                );
              })}
              {map.regions.filter(({ id }) => markets[id].status === 'ativo').map(({ id, x, y }) => (
                <circle key={id} cx={x} cy={y} className="map-bubble pointer-events-none" style={{ r: radius(id) }}
                  fill="var(--chart-shifted)" stroke="var(--surface)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            {/* Nomes dos mercados em HTML, legíveis em qualquer largura; o painel diz o mesmo aos leitores de ecrã */}
            {map.regions.map(({ id, x, y }) => (
              <span key={id} aria-hidden="true" style={{ left: `${(x / map.width) * 100}%`, top: `${((y + radius(id)) / map.height) * 100}%` }}
                className={`pointer-events-none absolute -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-full bg-surface px-2.5 py-0.5 text-xs font-bold shadow-sm ring-1 ring-line transition-[top] duration-700 sm:text-sm ${active === id ? 'text-ink' : 'text-muted'}`}>
                {markets[id].name}{markets[id].status !== 'ativo' && ' · Brevemente'}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">Passa o rato, toca ou usa a tecla Tab para escolher um mercado.</p>
      </div>

      <section id="mapa-painel" aria-live="polite" aria-labelledby="mapa-painel-titulo" className="card p-6 md:p-8">
        <p className="t-label text-muted">{roundTitle(round)}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h2 id="mapa-painel-titulo" className="t-h3">{market.name}</h2>
          {market.status === 'ativo'
            ? <span className={`${pill} border border-accent text-accent-ink`}>Mercado ativo</span>
            : <span className={`${pill} border border-lilac text-lilac`}>Brevemente</span>}
        </div>
        {view.kind === 'brevemente' && <p className="mt-4 text-muted">Ainda não vendemos neste mercado.</p>}
        {view.kind === 'antes' && <p className="mt-4 text-muted">Na {roundName(round)}, ainda não vendíamos neste mercado.</p>}
        {view.kind === 'em-breve' && (
          <>
            <p className="mt-6">{emBreve}</p>
            <p className="mt-3 text-muted">Os resultados da {roundName(round)} ainda não chegaram.</p>
          </>
        )}
        {view.kind === 'dados' && (
          <dl key={round} className="fade-in mt-6 grid gap-5">
            {metrics.map(({ label, value }) => (
              <div key={label} className="border-t border-line pt-4">
                <dt className="t-label text-muted">{label}</dt>
                <dd className="num mt-1 text-[clamp(1.5rem,1.3rem+0.6vw,2rem)] font-bold leading-tight">{value ?? emBreve}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>
    </div>
  );
}
