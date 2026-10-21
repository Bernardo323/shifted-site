import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/syne';
import '@fontsource-variable/manrope';
import './globals.css';
import { CartProvider } from '@/components/cart/CartProvider';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { baseOpenGraph, baseTwitter } from '@/lib/metadata';
import { THEME_KEY } from '@/lib/theme';
import { site } from '@/data/shifted';

export const metadata: Metadata = {
  ...(site.url && { metadataBase: new URL(site.url) }),
  title: { default: site.og.title, template: '%s · Shifted' },
  description: site.og.description,
  robots: { index: false, follow: false },
  openGraph: baseOpenGraph,
  twitter: baseTwitter,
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
        <CartProvider>
          <Header />
          <main id="conteudo" tabIndex={-1}>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
