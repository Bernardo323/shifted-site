import Link from 'next/link';
import type { MarketId, Product } from '@/data/shifted';
import { compareHref, isNew, lensCount, productHref } from '@/lib/products';
import { ButtonLink } from './Button';
import { LineBackdrop } from './home/LineBackdrop';
import { Level } from './Level';
import { PhoneRender } from './PhoneRender';
import { Price } from './Price';
import { Swatch } from './Swatch';

type ProductCardProps = {
  product: Product;
  market: MarketId;
  uid: string;
};

// Cartão de catálogo: render, nome, linha, níveis, cores, preço, "Ver modelo" e "Comparar".
export function ProductCard({ product, market, uid }: ProductCardProps) {
  const color = product.colors[0];
  return (
    <article data-line={product.line.toLowerCase()} className="card flex h-full flex-col overflow-hidden">
      <div className="relative h-[clamp(260px,26vw,360px)] overflow-hidden">
        <LineBackdrop />
        <PhoneRender line={product.line} lenses={lensCount(product)} color={color.render} side="back" uid={uid} shadow={false}
          className="absolute left-1/2 top-[11%] w-[min(46%,210px)] -translate-x-1/2 -rotate-8 drop-shadow-2xl" />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <div>
          <p className="t-label flex flex-wrap items-center gap-x-3 gap-y-1 text-(--line-accent-ink)">
            <span>Linha {product.line}</span>
            {isNew(product) && <span className="badge-new"><span className="sr-only">, </span>Novo</span>}
            {product.leaving && <span className="badge-leaving"><span className="sr-only">, </span>{product.leaving}</span>}
          </p>
          <h3 className="t-h3 mt-1">
            <Link href={productHref(product)} className="rounded-sm hover:underline">{product.name}</Link>
          </h3>
        </div>
        <p className="text-muted">{product.tagline}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
          <li><Level kind="performance" index={product.performance} /></li>
          <li><Level kind="battery" index={product.battery} /></li>
        </ul>
        <p className="flex items-center gap-3 text-sm text-muted">
          <span className="flex -space-x-1.5">
            {product.colors.map((option) => <Swatch key={option.id} color={option.render} className="size-6 ring-2 ring-surface" />)}
          </span>
          {product.colors.map((option) => option.name).join(', ')}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <Price value={product.price[market]} className="text-2xl font-bold" />
          <div className="flex flex-wrap gap-2">
            <ButtonLink href={compareHref(product.id)} variant="secondary" aria-label={`Comparar o ${product.name}`}>Comparar</ButtonLink>
            <ButtonLink href={productHref(product)} aria-label={`Ver modelo: ${product.name}`}>Ver modelo</ButtonLink>
          </div>
        </div>
      </div>
    </article>
  );
}
