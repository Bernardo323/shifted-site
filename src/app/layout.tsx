import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/syne';
import '@fontsource-variable/manrope';
import './globals.css';
import { CartProvider } from '@/components/cart/CartProvider';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { PresentationMode } from '@/components/PresentationMode';
import { Reveal } from '@/components/Reveal';
import { baseOpenGraph, baseTwitter } from '@/lib/metadata';
import { PRESENTATION_KEY, PRESENTATION_PARAM, THEME_KEY } from '@/lib/theme';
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
// Com ?apresentacao=1 liga o modo apresentação (fica nesta aba; ?apresentacao=0 desliga), que força o tema claro.
const themeScript = `(function(){var d=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',q=new URLSearchParams(location.search).get('${PRESENTATION_PARAM}'),p=q==='1',t=null;try{if(q==='1')sessionStorage.setItem('${PRESENTATION_KEY}','1');else if(q==='0')sessionStorage.removeItem('${PRESENTATION_KEY}');p=sessionStorage.getItem('${PRESENTATION_KEY}')==='1';t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(p)d.dataset.apresentacao='';d.dataset.theme=p?'light':t==='dark'||t==='light'?t:m})()`;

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
        <PresentationMode />
        <Reveal />
      </body>
    </html>
  );
}
