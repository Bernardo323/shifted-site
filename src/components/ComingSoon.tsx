import { ButtonLink } from './Button';
import { LineBackdrop } from './home/LineBackdrop';
import { Logo } from './Logo';

// Página "Em breve" das secções que chegam na E4 e na E5: o menu nunca tem ligações partidas.
export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <section aria-labelledby="em-breve-titulo" className="container-site py-10 md:py-16">
      <div data-line="avant" className="relative overflow-hidden rounded-[32px] px-6 py-16 md:px-16 md:py-24"
        style={{ color: 'var(--on-line)', ['--focus' as string]: 'var(--line-accent)' }}>
        <LineBackdrop variant="panel" />
        <Logo variant="symbol" className="absolute right-[8%] top-1/2 hidden h-[70%] max-h-80 w-auto -translate-y-1/2 opacity-20 lg:block" />
        <div className="relative max-w-[44ch]">
          <p className="t-label inline-block rounded-full border border-(--line-accent) px-3 py-1 text-(--line-accent)">Em breve</p>
          <h1 id="em-breve-titulo" className="t-h1 mt-6">{title}</h1>
          <p className="t-lead mt-5">{text}</p>
          <ButtonLink href="/telemoveis" variant="coral" className="mt-10">Ver os telemóveis</ButtonLink>
        </div>
      </div>
    </section>
  );
}
