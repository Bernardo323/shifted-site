import { productHref, productsByPerformance } from '@/lib/products';
import { ButtonLink } from '../Button';
import { Icon } from '../Icon';
import { Level } from '../Level';
import { PhoneRender } from '../PhoneRender';
import { Price } from '../Price';
import { LineBackdrop } from './LineBackdrop';

export function FeaturedModels() {
  return (
    <section aria-labelledby="modelos-titulo" className="container-site pb-20 md:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="modelos-titulo" className="t-h2">Os nossos telemóveis</h2>
          <p className="t-lead mt-3 max-w-[48ch] text-muted">Desempenho de topo, em linhas com personalidade própria.</p>
        </div>
        <ButtonLink href="/telemoveis" variant="text">
          Ver todos e comparar <Icon name="arrow" className="size-5" />
        </ButtonLink>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {productsByPerformance.map((product) => (
          <li key={product.id} data-line={product.line.toLowerCase()} className="card flex flex-col overflow-hidden">
            <div className="relative h-[clamp(260px,28vw,380px)] overflow-hidden">
              <LineBackdrop />
              <PhoneRender line={product.line} side="back" uid={`destaque-${product.id}`}
                className="absolute left-1/2 top-[11%] w-[min(46%,220px)] -translate-x-1/2 -rotate-8 drop-shadow-2xl" />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
              <div>
                <p className="t-label text-(--line-accent-ink)">Linha {product.line}</p>
                <h3 className="t-h3 mt-1">{product.name}</h3>
              </div>
              <p className="text-muted">{product.tagline}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                <li><Level kind="performance" index={product.performance} /></li>
                <li><Level kind="battery" index={product.battery} /></li>
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <Price value={product.price[product.markets[0]]} className="text-2xl font-bold" />
                <ButtonLink href={productHref(product)} aria-label={`Ver o ${product.name}`}>Ver modelo</ButtonLink>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
