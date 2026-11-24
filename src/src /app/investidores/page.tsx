import type { ReactNode } from 'react';
import { esg, markets, rounds, type MarketId, type RoundData } from '@/data/shifted';
import { ButtonLink } from '@/components/Button';
import { ComingSoon } from '@/components/ComingSoon';
import { Icon } from '@/components/Icon';
import { LinePanel } from '@/components/LinePanel';
import { Section } from '@/components/Section';
import { SegmentSales } from '@/components/investors/SegmentSales';
import { SharePriceChart } from '@/components/investors/SharePriceChart';
import { scoreRatio, scoreScaleNote, scoreText } from '@/lib/esg';
import { formatEuro, formatMillions, formatPercent } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { hasResults, latestResultRound, rankText, resultRounds, roundName, roundTitle } from '@/lib/rounds';

const text = 'O preço da ação, a receita, o resultado e a quota de mercado da Shifted, jogada a jogada.';

export const metadata = pageMetadata('Investidores', text, '/investidores');

const marketIds = Object.keys(markets) as MarketId[];
const shareRounds = rounds.filter((round) => round.sharePrice !== null);
const lastShare = shareRounds.at(-1);
// Colunas de quota: só os mercados com quota em alguma jogada
const shareMarkets = marketIds.filter((id) => rounds.some((round) => markets[id].byRound[round.id]?.marketShare != null));
const segmentRounds = rounds.filter((round) => round.unitsBySegment && marketIds.some((id) => round.unitsBySegment?.[id]));
const esgRounds = rounds.filter((round) => esg.scoresByRound[round.id]);

const pill = 't-label inline-block rounded-full bg-surface-2 px-3 py-1 text-muted';
const emBreve = <span className={pill}>Em breve</span>;
const show = (value: number | null | undefined, format: (value: number) => string): ReactNode =>
  value == null ? emBreve : format(value);

// Comunicados (SPEC, secção 5, página 7): uma frase feita só com os dados da jogada; o que for null fica de fora
const listFormat = new Intl.ListFormat('pt-PT', { type: 'conjunction' });
const keep = (value: string) => value.replaceAll(' ', ' '); // sem quebra de linha entre o número e a unidade (81,6 M€)
function releaseSentence(round: RoundData) {
  const rank = round.rank === null ? '' : `${rankText(round.rank)} no ranking do simulador`;
  const opening = round.sharePrice === null
    ? `A Shifted fechou a ${roundName(round.id)}${rank && ` em ${rank}`}`
    : `A ação da Shifted fechou a ${roundName(round.id)} a ${keep(formatEuro(round.sharePrice, 2))}${rank && ` (${rank})`}`;
  const details = [
    ...(round.revenue === null ? [] : [`uma receita de ${keep(formatMillions(round.revenue))}`]),
    ...(round.netProfit === null ? [] : [`um resultado líquido de ${keep(formatMillions(round.netProfit))}`]),
    ...marketIds.flatMap((id) => {
      const share = markets[id].byRound[round.id]?.marketShare;
      return share == null ? [] : [`uma quota de ${formatPercent(share)} na ${markets[id].name}`];
    }),
  ];
  return `${opening}${details.length ? `, com ${listFormat.format(details)}` : ''}.`;
}

export default function InvestidoresPage() {
  const latest = latestResultRound;
  if (!latest) {
    return <ComingSoon title="Investidores" text={`${text} Os primeiros números chegam com os resultados da ${roundName(rounds[0].id)}.`} />;
  }

  const latestShares = shareMarkets.flatMap((id) => {
    const value = markets[id].byRound[latest.id]?.marketShare;
    return value == null ? [] : [{ id, value }];
  });
  const cards = [
    { label: 'Receita', value: show(latest.revenue, formatMillions), note: 'Vendas de telemóveis e reparações.' },
    { label: 'Resultado líquido', value: show(latest.netProfit, formatMillions), note: null },
    {
      label: 'Quota de mercado',
      value: latestShares.length ? latestShares.map(({ id, value }) => <span key={id} className="block">{formatPercent(value)}</span>) : emBreve,
      note: latestShares.map(({ id }) => markets[id].name).join(' e ') || null,
    },
    { label: 'I&D', value: show(latest.rd, formatMillions), note: 'Investimento em investigação e desenvolvimento.' },
  ];

  return (
    <>
      <section aria-labelledby="investidores-titulo" className="container-site pt-10 md:pt-16">
        <h1 id="investidores-titulo" className="t-h1">Investidores</h1>
        <p className="t-lead mt-4 max-w-[56ch] text-muted">{text}</p>
      </section>

      {lastShare && lastShare.sharePrice !== null && (
        <Section id="acao" title="Preço da ação" className="pt-12 md:pt-16"
          intro="No fim de cada jogada. A posição no ranking ordena as empresas do simulador pelo preço da ação.">
          <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
            <LinePanel className="px-6 pb-28 pt-10 md:px-12 md:py-14">
              <p className="t-label text-(--line-accent)">Preço da ação · {roundTitle(lastShare.id)}</p>
              <p className="t-metric mt-4">{formatEuro(lastShare.sharePrice, 2)}</p>
              {lastShare.rank !== null && (
                <p className="mt-6">
                  <span className="t-h3 num font-bold">{rankText(lastShare.rank)}</span>
                  <span className="mt-1 block text-(--on-line-muted)">no ranking do simulador</span>
                </p>
              )}
            </LinePanel>
            <div className="card px-2 pb-4 pt-6 md:px-6">
              <SharePriceChart />
            </div>
          </div>
        </Section>
      )}

      <Section id="resultados" title={`Resultados da ${roundName(latest.id)}`} className="pt-0 md:pt-0">
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ label, value, note }) => (
            <div key={label} className="card flex flex-col p-6 md:p-8">
              <dt className="t-label order-1 text-muted">{label}</dt>
              <dd className="num order-2 mt-3 text-[clamp(2rem,1.7rem+1.1vw,3rem)] font-bold leading-tight">{value}</dd>
              {note && <dd className="order-3 mt-3 text-sm text-muted">{note}</dd>}
            </div>
          ))}
        </dl>
      </Section>

      <Section id="jogadas" title="Jogada a jogada" className="pt-0 md:pt-0">
        <div role="region" aria-labelledby="jogadas-tabela" tabIndex={0} className="card overflow-x-auto">
          <table className="num w-full min-w-[60rem] text-left">
            <caption id="jogadas-tabela" className="sr-only">Resultados da Shifted por jogada</caption>
            <thead className="t-label text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="compare-label py-4">Jogada</th>
                <th scope="col" className="px-4 py-4">Preço da ação</th>
                <th scope="col" className="px-4 py-4">Posição</th>
                <th scope="col" className="px-4 py-4">Receita</th>
                <th scope="col" className="px-4 py-4">Resultado líquido</th>
                <th scope="col" className="px-4 py-4">I&amp;D</th>
                {shareMarkets.map((id) => <th key={id} scope="col" className="px-4 py-4">Quota · {markets[id].name}</th>)}
              </tr>
            </thead>
            <tbody>
              {rounds.map((round) => {
                const shares = shareMarkets.map((id) => markets[id].byRound[round.id]?.marketShare);
                return (
                  <tr key={round.id} className="border-t border-line first:border-t-0">
                    <th scope="row" className="compare-label py-4 font-bold">{roundTitle(round.id)}</th>
                    {hasResults(round) || shares.some((value) => value != null) ? (
                      <>
                        <td className="px-4 py-4">{show(round.sharePrice, (value) => formatEuro(value, 2))}</td>
                        <td className="px-4 py-4">{show(round.rank, rankText)}</td>
                        <td className="px-4 py-4">{show(round.revenue, formatEuro)}</td>
                        <td className="px-4 py-4">{show(round.netProfit, formatEuro)}</td>
                        <td className="px-4 py-4">{show(round.rd, formatEuro)}</td>
                        {shares.map((value, index) => <td key={shareMarkets[index]} className="px-4 py-4">{value == null && markets[shareMarkets[index]].since !== null && rounds.findIndex((item) => item.id === round.id) < rounds.findIndex((item) => item.id === markets[shareMarkets[index]].since) ? <span className="text-muted" title="Ainda não vendíamos neste mercado">—</span> : show(value, formatPercent)}</td>)}
                      </>
                    ) : <td colSpan={5 + shareMarkets.length} className="px-4 py-4">{emBreve}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">Valores em euros. A receita inclui as reparações.</p>
      </Section>

      {(segmentRounds.length > 0 || esgRounds.length > 0) && (
        <div className="container-site grid gap-16 pb-16 md:pb-24 lg:grid-cols-2 lg:gap-8">
          {segmentRounds.length > 0 && (
            <section aria-labelledby="segmentos-titulo">
              <h2 id="segmentos-titulo" className="t-h2">Vendas por segmento</h2>
              <p className="mt-3 max-w-[48ch] text-muted">Os telemóveis vendidos em cada segmento de clientes do simulador.</p>
              <div className="mt-8"><SegmentSales /></div>
            </section>
          )}
          {esgRounds.length > 0 && (
            <section aria-labelledby="esg-titulo">
              <h2 id="esg-titulo" className="t-h2">Pontuação ESG</h2>
              <p className="mt-3 max-w-[48ch] text-muted">A avaliação externa da empresa e dos produtos, em cada jogada.</p>
              <ul className="card mt-8 grid gap-6 p-6 md:p-10">
                {rounds.map((round) => {
                  const scores = esg.scoresByRound[round.id];
                  return (
                    <li key={round.id}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-bold">{roundTitle(round.id)}</span>
                        {scores ? <span className="num font-semibold">{scoreText(scores.reputacao)}</span> : emBreve}
                      </div>
                      {scores && (
                        <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-surface-2 ring-1 ring-line">
                          <div className="h-full rounded-full bg-(--chart-shifted)" style={{ width: `${scoreRatio(scores.reputacao) * 100}%` }} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-muted">{scoreScaleNote}</p>
              <ButtonLink href="/sustentabilidade" variant="text" className="mt-4">
                Ver a Sustentabilidade <Icon name="arrow" className="size-5" />
              </ButtonLink>
            </section>
          )}
        </div>
      )}

      <Section id="comunicados" title="Comunicados" className="pt-0 md:pt-0">
        <ol className="grid gap-4">
          {[...resultRounds].reverse().map((round) => (
            <li key={round.id}>
              <article aria-labelledby={`comunicado-${round.id}`} className="card grid gap-6 p-6 md:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
                <div>
                  <h3 id={`comunicado-${round.id}`} className="t-h3">Resultados da {roundName(round.id)}</h3>
                  <p className="t-lead mt-3">{releaseSentence(round)}</p>
                </div>
                {round.strategy && (
                  <div className="border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                    <h4 className="t-label text-muted">Estratégia</h4>
                    <p className="mt-2 text-muted">{round.strategy}</p>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
