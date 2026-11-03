import { QRCodeSVG } from 'qrcode.react';
import { brand, insights, nextYear, rounds, site, team } from '@/data/shifted';
import type { IconName } from '@/components/Icon';
import { LinePanel } from '@/components/LinePanel';
import { Logo } from '@/components/Logo';
import { Section, Tile } from '@/components/Section';
import { formatDate, formatNumber } from '@/lib/format';
import { pageMetadata } from '@/lib/metadata';
import { roundName } from '@/lib/rounds';

export const metadata = pageMetadata(
  'Quem somos',
  'A história verdadeira da Shifted, um projeto académico da ESGHT/UAlg, com a missão, os valores e a estratégia de cada jogada.',
  '/quem-somos',
);

const VALUE_ICONS: Record<string, IconName> = {
  'Desempenho sem atalhos': 'bolt',
  'Fornecedores exigentes': 'award',
  'Respeito pelas pessoas': 'people',
  Privacidade: 'privacy',
  Transparência: 'eye',
};

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const siteHost = site.url?.replace(/^https?:\/\//, '').replace(/\/$/, '');

export default function QuemSomosPage() {
  return (
    <>
      <section aria-labelledby="quem-somos-titulo" className="container-site pt-10 md:pt-16">
        <LinePanel className="px-6 pb-40 pt-14 md:px-16 md:py-20">
          <Logo variant="symbol" className="absolute right-0 top-1/2 hidden h-[115%] max-h-80 w-auto -translate-y-1/2 opacity-20 lg:block" />
          <div className="max-w-[46ch]">
            <p className="t-label inline-block rounded-full border border-(--line-accent) px-3 py-1 text-(--line-accent)">A nossa história</p>
            <h1 id="quem-somos-titulo" className="t-h1 mt-6">Quem somos</h1>
            <p className="t-lead mt-5">{brand.origin}</p>
            <p className="mt-4 text-(--on-line-muted)">{brand.originLine}</p>
          </div>
        </LinePanel>
        <div className="card mt-4 flex flex-col gap-4 p-6 sm:flex-row sm:items-start md:p-8">
          <Tile icon="eye" />
          <div>
            <h2 className="t-h3">Um projeto académico, às claras</h2>
            <p className="mt-2 max-w-[72ch] text-muted">
              É por isso que o rodapé de todas as páginas tem um aviso: a Shifted não é uma empresa real fora do simulador,
              a loja é de demonstração, as compras estão desativadas e não recolhemos dados.
            </p>
          </div>
        </div>
      </section>

      <Section id="missao" title="O que nos move">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-6 md:p-8">
            <h3 className="t-label text-accent-ink">Missão</h3>
            <p className="t-lead mt-3 font-semibold">{brand.mission}</p>
          </div>
          <div className="card p-6 md:p-8">
            <h3 className="t-label text-accent-ink">Visão</h3>
            <p className="t-lead mt-3 font-semibold">{brand.vision}</p>
          </div>
        </div>
        <h3 className="t-h3 mt-12">Os nossos valores</h3>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {brand.values.map((value) => (
            <li key={value} className="card flex items-center gap-4 p-5 lg:flex-col lg:items-start lg:p-6">
              <Tile icon={VALUE_ICONS[value] ?? 'diagonal'} />
              <span className="font-bold">{value}</span>
            </li>
          ))}
        </ul>
      </Section>

      <section aria-labelledby="posicionamento-titulo" className="container-site">
        <LinePanel line="sport" className="px-6 pb-32 pt-12 md:px-16 md:py-16">
          <h2 id="posicionamento-titulo" className="t-h3 text-(--line-accent)">A nossa declaração de posicionamento</h2>
          <p className="t-h3 mt-5 max-w-[48ch] font-semibold md:text-[1.75rem] md:leading-snug">{brand.positioning}</p>
        </LinePanel>
      </section>

      <Section id="estrategia" title="A nossa estratégia, jogada a jogada"
        intro="O resumo de cada jogada no simulador CESIM, à medida que decidimos, e os dados de mercado que nos guiam.">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <ol className="relative grid gap-8 border-l-2 border-line pl-8 md:pl-10">
            {rounds.map((round) => (
              <li key={round.id} className="relative">
                <span aria-hidden="true"
                  className={`absolute -left-[41px] top-1 size-4 rounded-full md:-left-[49px] ${round.strategy ? 'bg-accent' : 'border-2 border-line bg-bg'}`} />
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="t-h3">{capitalize(roundName(round.id))}</h3>
                  <p className="t-label text-muted">Decisão até {formatDate(round.deadline)}</p>
                </div>
                {round.strategy
                  ? <p className="mt-3 max-w-[60ch]">{round.strategy}</p>
                  : <p className="t-label mt-3 inline-block rounded-full bg-surface-2 px-3 py-1 text-muted">Em breve</p>}
              </li>
            ))}
            {/* Ano 5: o ano a seguir à última jogada (cada jogada é um ano do simulador), lido de nextYear */}
            {nextYear && (
              <li className="relative">
                <span aria-hidden="true" className="absolute -left-[41px] top-1 size-4 rounded-full bg-lilac md:-left-[49px]" />
                <h3 className="t-h3">Ano {formatNumber(rounds.length + 1)}</h3>
                <p className="mt-3 max-w-[60ch] font-semibold">{nextYear.title}</p>
                <ul className="mt-3 grid max-w-[60ch] list-disc gap-2 pl-5">
                  {nextYear.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            )}
          </ol>
          <div className="card self-start p-6 md:p-8">
            <h3 id="dados-mercado-titulo" className="t-h3">Os dados de mercado que nos guiam</h3>
            <ul className="mt-6 grid gap-6">
              {insights.map((insight) => (
                <li key={insight.id} className="border-t-2 border-accent pt-4">
                  <p className="font-semibold">{insight.text}.</p>
                  <p className="mt-1 text-sm text-muted">Fonte: {insight.source}.</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {team && team.length > 0 && (
        <Section id="equipa" title="A equipa" className="pt-0 md:pt-0">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => <li key={member.name} className="card p-5 font-bold">{member.name}</li>)}
          </ul>
        </Section>
      )}

      {site.url && (
        <section aria-labelledby="qr-titulo" className="container-site pb-20 md:pb-28">
          <div className="card grid items-center gap-8 p-6 md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <h2 id="qr-titulo" className="t-h2">Abre o site no telemóvel</h2>
              <p className="t-lead mt-3 max-w-[40ch] text-muted">Aponta a câmara ao código e continua a ver a Shifted na palma da mão.</p>
              <p className="mt-4 font-bold break-all">{siteHost}</p>
            </div>
            {/* Escuro sobre branco nos dois temas, com margem, para ser lido num projetor */}
            <div className="justify-self-center rounded-3xl bg-white p-4 shadow-[0_0_0_1px_var(--line)] md:justify-self-end">
              <QRCodeSVG value={site.url} size={232} level="M" marginSize={2} fgColor="#22122E" bgColor="#FFFFFF"
                role="img" aria-label={`Código QR para abrir ${siteHost}`} className="h-auto w-[min(232px,60vw)]" />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
