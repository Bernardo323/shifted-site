import { productsByPerformance, shopMarket } from '@/lib/products';
import { ButtonLink } from '../Button';
import { Icon } from '../Icon';
import { ProductCard } from '../ProductCard';

export function FeaturedModels() {
  return (
    <section aria-labelledby="modelos-titulo" className="container-site pb-20 md:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="modelos-titulo" className="t-h2">Os nossos telemóveis</h2>
          <p className="t-lead mt-3 max-w-[48ch] text-muted">Desempenho de topo, com um papel claro para cada modelo.</p>
        </div>
        <ButtonLink href="/telemoveis" variant="text">
          Ver todos e comparar <Icon name="arrow" className="size-5" />
        </ButtonLink>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {productsByPerformance.map((product) => (
          <li key={product.id}><ProductCard product={product} market={shopMarket} uid={`destaque-${product.id}`} /></li>
        ))}
      </ul>
    </section>
  );
}
