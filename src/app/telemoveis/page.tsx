import { Catalog } from '@/components/Catalog';
import { NextLaunch } from '@/components/home/NextLaunch';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Telemóveis', 'Os telemóveis Shifted: desempenho de topo, com um papel claro para cada modelo.', '/telemoveis');

export default function PhonesPage() {
  return (
    <>
      <section aria-labelledby="catalogo-titulo" className="container-site pb-20 pt-10 md:pb-28 md:pt-16">
        <h1 id="catalogo-titulo" className="t-h1">Telemóveis</h1>
        <p className="t-lead mt-4 max-w-[52ch] text-muted">
          Desempenho de topo em cada modelo, com uma costura diagonal que se reconhece à distância. Escolhe o teu ou compara-os lado a lado.
        </p>
        <div className="mt-10">
          <Catalog />
        </div>
      </section>
      <NextLaunch uid="catalogo-lite" />
    </>
  );
}
