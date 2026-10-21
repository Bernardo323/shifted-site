import type { Metadata } from 'next';
import { site } from '@/data/shifted';

// A imagem Open Graph precisa de URL absoluto: só é anunciada quando houver site.url.
const ogImage = site.url ? [{ url: site.og.image, width: 1200, height: 630, alt: site.og.title }] : undefined;

// Open Graph comum; a descrição mantém sempre o aviso académico (SPEC, secção 5).
export const baseOpenGraph = {
  type: 'website',
  locale: 'pt_PT',
  siteName: 'Shifted',
  title: site.og.title,
  description: site.og.description,
  ...(site.url && { url: site.url }),
  images: ogImage,
} satisfies Metadata['openGraph'];

export const baseTwitter = {
  card: ogImage ? 'summary_large_image' : 'summary',
  title: site.og.title,
  description: site.og.description,
  images: ogImage,
} satisfies Metadata['twitter'];

// Metadados por página: o Next junta os campos de forma superficial, por isso o Open Graph repete a base.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} · Shifted`;
  return {
    title,
    description,
    openGraph: { ...baseOpenGraph, title: fullTitle, ...(site.url && { url: new URL(path, site.url).href }) },
    twitter: { ...baseTwitter, title: fullTitle },
  };
}
