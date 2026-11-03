import { esg, rounds } from '@/data/shifted';
import { ButtonLink } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { LinePanel } from '@/components/LinePanel';
import { Section, Tile } from '@/components/Section';
import { Stars } from '@/components/Stars';
import { certificationText, latestCertification, latestEsgRound, latestScores, scoreRatio, scoreScaleNote, scoreText, scoreValue } from '@/lib/esg';
import { CERTIFICATION_LABEL, ESG_COMPONENTS, LABOR_POLICY_COPY, PERSONAL_DATA, recycling, repairability } from '@/lib/esg-copy';
import { formatNumber } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { roundName } from '@/lib/rounds';

export const metadata = pageMetadata(
  'Sustentabilidade',
  'As decisões reais da Shifted: o fornecedor, a reciclagem, as políticas laborais, a privacidade e a avaliação externa de cada jogada.',
  '/sustentabilidade',
);

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const scoredRounds = rounds.filter((round) => esg.scoresByRound[round.id]);

export default function SustentabilidadePage() {
  const scores = latestScores;
  return (
    <>
      <section aria-labelledby="sustentabilidade-titulo" className="container-site pt-10 md:pt-16">
        <h1 id="sustentabilidade-titulo" className="t-h1">Sustentabilidade</h1>
        <p className="t-lead mt-4 max-w-[56ch] text-muted">
          Ser responsável começa nas decisões. Aqui estão as nossas, explicadas sem rodeios, e também o que ainda temos de melhorar.
        </p>
      </section>

      <Section id="decisoes" title="As nossas decisões" className="pt-12 md:pt-16"
        intro="As estrelas são a classificação do simulador CESIM. Quando uma decisão muda numa jogada, muda também aqui.">
        <ul className="grid gap-4 lg:grid-cols-3">
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="award" /><h3 className="t-h3">Fornecedor</h3></div>
            <p className="mt-4 text-muted">Escolhemos um fornecedor de referência em qualidade e sustentabilidade.</p>
            <dl className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <dt className="t-label text-muted">Qualidade</dt>
                <dd className="mt-1 text-4xl font-bold"><Stars value={esg.supplier.qualityStars} /></dd>
              </div>
              <div>
                <dt className="t-label text-muted">Sustentabilidade</dt>
                <dd className="mt-1 text-4xl font-bold"><Stars value={esg.supplier.sustainabilityStars} /></dd>
              </div>
            </dl>
          </li>
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="recycle" /><h3 className="t-h3">Reciclagem</h3></div>
            <p className="mt-4 font-semibold">{recycling.text}</p>
          </li>
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="privacy" /><h3 className="t-h3">Privacidade</h3></div>
            <p className="mt-4 font-semibold">{PERSONAL_DATA[esg.personalData as keyof typeof PERSONAL_DATA]}</p>
            <p className="mt-2 text-muted">Sem analytics nem cookies de rastreio. O carrinho e o tema ficam guardados só no teu navegador.</p>
          </li>
          <li className="card p-6 md:p-8 lg:col-span-3">
            <div className="flex items-center gap-4"><Tile icon="people" /><h3 className="t-h3">Pessoas</h3></div>
            <p className="mt-4 text-muted">As políticas laborais que escolhemos, e o que cada uma quer dizer:</p>
            <ul className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
              {esg.laborPolicies.map((policy) => (
                <li key={policy} className="border-t-2 border-accent pt-4">
                  <p className="font-bold">{policy}</p>
                  {LABOR_POLICY_COPY[policy] && <p className="mt-2 text-muted">{LABOR_POLICY_COPY[policy]}</p>}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </Section>

      <Section id="avaliacao" title="Avaliação externa" className="pt-0 md:pt-0"
        intro="Em cada jogada, uma empresa externa avalia os nossos produtos e a empresa em comparação com os concorrentes.">
        {scores && latestEsgRound ? (
          <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
            <LinePanel className="px-6 pb-28 pt-10 md:px-12 md:py-14">
              <p className="t-label text-(--line-accent)">Pontuação ESG · {capitalize(roundName(latestEsgRound))}</p>
              <p className="mt-4">
                <span className="t-metric">{scoreValue(scores.reputacao)}</span>
                <span className="t-h3 ml-2 font-bold">de {formatNumber(esg.scoreScale.max)}</span>
              </p>
              <p className="mt-4 max-w-[30ch] text-(--on-line-muted)">{scoreScaleNote}</p>
            </LinePanel>
            <dl className="card grid content-center gap-6 p-6 md:p-10">
              {ESG_COMPONENTS.map(({ key, label }) => (
                <div key={key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-bold">{label}</dt>
                    <dd className="num font-semibold">{scoreText(scores[key])}</dd>
                  </div>
                  <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-surface-2 ring-1 ring-line">
                    <div className="h-full rounded-full bg-(--chart-shifted)" style={{ width: `${scoreRatio(scores[key]) * 100}%` }} />
                  </div>
                </div>
              ))}
            </dl>
          </div>
        ) : (
          <LinePanel className="px-6 py-10 md:px-12 md:py-14">
            <div className="flex max-w-[44ch] flex-col items-start gap-5">
              <p className="t-label inline-block rounded-full border border-(--line-accent) px-3 py-1 text-(--line-accent)">Em breve</p>
              <p className="t-h3 font-bold">A primeira avaliação chega com os resultados da {roundName(rounds[0].id)}.</p>
            </div>
          </LinePanel>
        )}

        {scoredRounds.length > 1 && (
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-muted" aria-label="Pontuação ESG por jogada">
            {scoredRounds.map((round) => (
              <li key={round.id}>{capitalize(roundName(round.id))}: <span className="num font-semibold text-ink">{scoreText(esg.scoresByRound[round.id]!.reputacao)}</span></li>
            ))}
          </ul>
        )}

        {latestCertification && latestEsgRound && (
          <div className="card mt-6 p-6 md:p-8">
            <div className="flex items-center gap-4">
              <Tile icon="award" />
              <div>
                <p className="t-label text-muted">{capitalize(roundName(latestEsgRound))}</p>
                <h3 className="t-h3">Certificação {CERTIFICATION_LABEL[latestCertification]}</h3>
              </div>
            </div>
            <p className="mt-4 max-w-[72ch] text-muted">{certificationText(latestCertification)}</p>
          </div>
        )}
      </Section>

      {((repairability && !repairability.top) || scores) && (
        <Section id="melhorar" title="O que ainda temos de melhorar" className="pt-0 md:pt-0"
          intro="A transparência é um dos nossos valores. Por isso também te mostramos onde ainda ficamos aquém.">
          <ul className="grid gap-4 md:grid-cols-2">
            {repairability && !repairability.top && (
              <li className="card p-6 md:p-8">
                <div className="flex items-center gap-4"><Tile icon="wrench" /><h3 className="t-h3">Reparabilidade e suporte de software</h3></div>
                <p className="mt-4 text-muted">{repairability.listText}</p>
              </li>
            )}
            {scores && latestEsgRound && (
              <li className="card p-6 md:p-8">
                <div className="flex items-center gap-4"><Tile icon="improve" /><h3 className="t-h3">Design e embalagem</h3></div>
                <p className="mt-4 text-muted">
                  A avaliação externa da {roundName(latestEsgRound)} deu-nos <span className="num font-semibold text-ink">{scoreText(scores.designEmbalagem)}</span> nesta pontuação. É uma das que queremos subir.
                </p>
              </li>
            )}
          </ul>
          <ButtonLink href="/apoio" variant="text" className="mt-8">
            Dúvidas sobre reparações ou reciclagem? Vê o Apoio <Icon name="arrow" className="size-5" />
          </ButtonLink>
        </Section>
      )}
    </>
  );
}
