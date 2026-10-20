import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/syne';
import '@fontsource-variable/manrope';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { THEME_KEY } from '@/lib/theme';
import { site } from '@/data/shifted';

// A imagem Open Graph precisa de URL absoluto: só é anunciada quando houver site.url.
const ogImage = site.url ? [{ url: site.og.image, width: 1200, height: 630, alt: site.og.title }] : undefined;

export const metadata: Metadata = {
  ...(site.url && { metadataBase: new URL(site.url) }),
  title: { default: site.og.title, template: '%s · Shifted' },
  description: site.og.description,
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    siteName: 'Shifted',
    title: site.og.title,
    description: site.og.description,
    ...(site.url && { url: site.url }),
    images: ogImage,
  },
  twitter: {
    card: ogImage ? 'summary_large_image' : 'summary',
    title: site.og.title,
    description: site.og.description,
    images: ogImage,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8F2F5' },
    { media: '(prefers-color-scheme: dark)', color: '#1D0F29' },
  ],
};

// Corre antes da primeira pintura: aplica a escolha guardada ou a preferência do sistema.
const themeScript = `(function(){var d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';try{var t=localStorage.getItem('${THEME_KEY}');d.dataset.theme=t==='dark'||t==='light'?t:m}catch(e){d.dataset.theme=m}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#conteudo" className="skip-link">Saltar para o conteúdo</a>
        <Header />
        <main id="conteudo" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
