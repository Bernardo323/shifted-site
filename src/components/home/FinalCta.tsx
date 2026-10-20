import { ButtonLink } from '../Button';
import { LineBackdrop } from './LineBackdrop';

export function FinalCta() {
  return (
    <section aria-labelledby="cta-titulo" className="container-site py-20 md:py-28">
      <div data-line="avant" className="relative overflow-hidden rounded-[32px] px-6 py-16 text-center md:px-16 md:py-24"
        style={{ color: 'var(--on-line)', ['--focus' as string]: 'var(--line-accent)' }}>
        <LineBackdrop variant="panel" />
        <div className="relative">
          <h2 id="cta-titulo" className="t-h2">Escolhe o teu Shifted</h2>
          <p className="t-lead mx-auto mt-4 max-w-[46ch]">Compara os modelos lado a lado e encontra o que muda contigo.</p>
          <ButtonLink href="/telemoveis" variant="coral" className="mt-8">Ver os telemóveis</ButtonLink>
        </div>
      </div>
    </section>
  );
}
