import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '@/data/shifted';
import { ProductHero } from '@/components/product/ProductHero';
import { Audience, Design, Features, Levels, OtherModels, Responsibility } from '@/components/product/ProductSections';
import { SpecPanel } from '@/components/product/SpecPanel';
import { pageMetadata } from '@/lib/metadata';
import { getProduct, productHref } from '@/lib/products';

// Uma página por produto, gerada a partir de shifted.ts; ids fora dos dados dão 404 (exportação estática).
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: PageProps<'/telemoveis/[id]'>): Promise<Metadata> {
  const product = getProduct((await params).id);
  if (!product) return {};
  return pageMetadata(product.name, `${product.name}, linha ${product.line}. ${product.tagline}`, productHref(product));
}

export default async function ProductPage({ params }: PageProps<'/telemoveis/[id]'>) {
  const product = getProduct((await params).id);
  if (!product) notFound();

  return (
    <div data-line={product.line.toLowerCase()}>
      <ProductHero product={product} />
      <Audience product={product} />
      <Levels product={product} />
      <Features product={product} />
      <Design product={product} />
      <Responsibility product={product} />
      <SpecPanel product={product} />
      <OtherModels product={product} />
    </div>
  );
}
