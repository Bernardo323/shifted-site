import type { ReactNode } from 'react';
import { esg, featureCopy, indexScale, markets, type Product } from '@/data/shifted';
import { recycling, repairability, repairService } from '@/lib/esg-copy';
import { formatNumber } from '@/lib/format';
import { levelLabel } from '@/lib/levels';
import { shopMarket, shopPrice } from '@/lib/products';
import { Price } from '../Price';
import { Stars } from '../Stars';
import { Gauge } from './Gauge';

type Reading = { label: string; value: ReactNode; note?: string; wide?: boolean };

// Ficha técnica em painel de instrumentos: a assinatura técnica do site (SPEC, secção 3).
// Usa a subpaleta da linha nos dois temas (texto claro sobre a cor base, contraste AA).
export function SpecPanel({ product }: { product: Product }) {
  const left: Reading[] = [
    { label: 'Linha', value: product.line, note: `Design ${product.simulatorDesign} no simulador` },
    { label: 'Características', value: `${formatNumber(product.features.length)} de ${formatNumber(Object.keys(featureCopy).length)}`, note: 'do simulador' },
    {
      label: 'Fornecedor',
      value: <><Stars value={esg.supplier.qualityStars} /> <span className="font-semibold">qualidade</span><br /><Stars value={esg.supplier.sustainabilityStars} /> <span className="font-semibold">sustentabilidade</span></>,
      note: 'Classificação do simulador',
      wide: true,
    },
  ];
  const right: Reading[] = [
    { label: 'Reciclagem', value: recycling.label },
    { label: 'Reparabilidade', value: repairability.label, note: repairService.label },
    { label: 'Mercados', value: product.markets.map((id) => markets[id].name).join(', ') },
    { label: 'Preço', value: <Price value={shopPrice(product)} />, note: `Na ${markets[shopMarket].name}` },
  ];

  return (
    <section id="ficha-tecnica" aria-label={`Ficha técnica do ${product.name}`} className="container-site scroll-mt-24 py-16 md:py-24">
      <div data-line={product.line.toLowerCase()} className="spec-panel relative overflow-hidden rounded-[32px] p-6 md:p-10 xl:p-14">
        <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points="86,0 100,0 100,26" style={{ fill: 'var(--line-base-2)' }} />
          <polygon points="85,0 86,0 100,26 100,27.8" style={{ fill: 'var(--line-accent)' }} />
        </svg>
        <div className="relative">
          <div className="border-b border-(--on-line)/20 pb-6">
            <p className="t-label text-(--line-accent)">Ficha técnica</p>
            <h2 id="ficha-titulo" className="t-h2 mt-2">{product.name}</h2>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] lg:items-center lg:gap-8">
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:order-2">
              <Gauge title="Índice de desempenho" value={product.performance} level={levelLabel('performance', product.performance)} />
              <Gauge title="Índice de autonomia" value={product.battery} level={levelLabel('battery', product.battery)} />
            </div>
            <Readings items={left} className="lg:order-1" />
            <Readings items={right} className="lg:order-3" />
          </div>

          <p className="mt-10 border-t border-(--on-line)/20 pt-5 text-sm text-(--on-line-muted)">
            Índices do simulador CESIM, de {formatNumber(indexScale.min)} a {formatNumber(indexScale.max)}.
          </p>
        </div>
      </div>
    </section>
  );
}

function Readings({ items, className = '' }: { items: Reading[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-1 ${className}`}>
      {items.map((item) => (
        <div key={item.label} className={`border-l-2 border-(--line-accent) pl-4 ${item.wide ? 'col-span-2 lg:col-span-1' : ''}`}>
          <dt className="t-label text-(--on-line-muted)">{item.label}</dt>
          <dd className="num mt-1 text-lg font-bold leading-snug">{item.value}</dd>
          {item.note && <dd className="text-sm text-(--on-line-muted)">{item.note}</dd>}
        </div>
      ))}
    </dl>
  );
}
