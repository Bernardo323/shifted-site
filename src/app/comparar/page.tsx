import { Suspense } from 'react';
import { Comparator, ComparatorFromUrl } from '@/components/compare/Comparator';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Comparar', 'Os telemóveis Shifted lado a lado: preço, linha, níveis, características e ficha técnica.', '/comparar');

export default function ComparePage() {
  return (
    <section aria-labelledby="comparar-titulo" className="container-site pb-20 pt-10 md:pb-28 md:pt-16">
      <h1 id="comparar-titulo" className="t-h1">Comparar</h1>
      <p className="t-lead mt-4 max-w-[56ch] text-muted">
        Escolhe dois ou três modelos e vê-os lado a lado. Cada um tem a sua razão de ser: o preço não diz qual é melhor para ti.
      </p>
      <div className="mt-10">
        {/* O HTML estático mostra a escolha por omissão; o ?modelos= lê-se no browser */}
        <Suspense fallback={<Comparator />}>
          <ComparatorFromUrl />
        </Suspense>
      </div>
    </section>
  );
}
