import { nextLaunch } from '@/data/shifted';
import { shopMarket } from '@/lib/products';
import { PhoneRender } from '../PhoneRender';
import { Price } from '../Price';
import { LineBackdrop } from './LineBackdrop';

// Lançamento do Ano 5 (nextLaunch): render, etiqueta, preço previsto e campanha. Fora da loja: sem carrinho nem página própria.
export function NextLaunch({ uid }: { uid: string }) {
  if (!nextLaunch) return null;
  const { name, line, label, tagline, price, lenses, stacked, render, note, campaign } = nextLaunch;
  return (
    <section aria-labelledby={`${uid}-titulo`} className="container-site pb-20 md:pb-28">
      <article data-line={line.toLowerCase()} className="card grid overflow-hidden md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative h-[clamp(300px,80vw,420px)] overflow-hidden md:h-auto md:min-h-[440px]">
          <LineBackdrop />
          <PhoneRender line={line} lenses={lenses} stacked={stacked} color={render} side="back" uid={uid} shadow={false}
            className="absolute left-1/2 top-[9%] w-[min(42%,220px)] -translate-x-1/2 -rotate-8 drop-shadow-2xl" />
          <p className="absolute bottom-3 right-4 rounded-full bg-bg/80 px-2 py-0.5 text-xs text-muted">Render ilustrativo</p>
        </div>
        <div className="flex flex-col gap-5 p-6 md:p-10">
          <p className="t-label flex flex-wrap items-center gap-x-3 gap-y-1 text-(--line-accent-ink)">
            <span>Linha {line}</span>
            <span className="badge-new"><span className="sr-only">, </span>{label}</span>
          </p>
          <div>
            <h2 id={`${uid}-titulo`} className="t-h2">{name}</h2>
            <p className="t-lead mt-3 max-w-[48ch] text-muted">{tagline}</p>
          </div>
          <p className="flex flex-wrap items-baseline gap-x-3">
            <Price value={price[shopMarket]} className="text-2xl font-bold" />
            <span className="text-sm text-muted">preço previsto</span>
          </p>
          {campaign && (
            <div className="rounded-3xl bg-surface-2 p-5 md:p-6">
              <p className="font-bold">Campanha “{campaign.name}”</p>
              <p className="mt-2 text-muted">{campaign.text}</p>
            </div>
          )}
          <p className="mt-auto text-sm text-muted">{note}</p>
        </div>
      </article>
    </section>
  );
}
