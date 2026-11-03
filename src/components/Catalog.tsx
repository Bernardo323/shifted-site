'use client';

import { useState } from 'react';
import { markets, type MarketId } from '@/data/shifted';
import { plural } from '@/lib/format';
import { marketIds, productsByPerformance, shopMarket, threeColumns } from '@/lib/products';
import { ButtonLink } from './Button';
import { ProductCard } from './ProductCard';
import { RadioGroup } from './RadioGroup';

// Catálogo com filtro por mercado; a grelha está pronta para até 6 modelos.
export function Catalog() {
  const [market, setMarket] = useState<MarketId>(shopMarket);
  const { name, status } = markets[market];
  const list = status === 'ativo' ? productsByPerformance.filter((product) => product.markets.includes(market)) : [];

  return (
    <>
      <h2 className="sr-only">Modelos</h2>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span id="mercado-label" className="font-semibold">Mercado</span>
        <RadioGroup options={marketIds.map((id) => ({ value: id, label: markets[id].name }))} value={market}
          onChange={(value) => setMarket(value as MarketId)} labelledBy="mercado-label" className="segmented" optionClassName="segmented-option" />
        <p aria-live="polite" className="text-sm text-muted sm:ml-auto">
          {list.length ? `${plural(list.length, 'modelo', 'modelos')} à venda na ${name}` : ''}
        </p>
      </div>

      {list.length ? (
        <ul className={`mt-8 grid gap-6 md:grid-cols-2 ${threeColumns(list.length) ? 'xl:grid-cols-3' : ''}`}>
          {list.map((product) => (
            <li key={product.id}><ProductCard product={product} market={market} uid={`catalogo-${product.id}`} /></li>
          ))}
        </ul>
      ) : (
        <div className="card mt-8 flex flex-col items-start gap-5 p-8 md:p-12">
          <p className="t-h3 font-bold">
            {status === 'ativo' ? `Ainda não temos modelos à venda na ${name}.` : `Ainda não vendemos na ${name}. Brevemente.`}
          </p>
          <ButtonLink href="/onde-estamos" variant="text">Ver onde estamos</ButtonLink>
        </div>
      )}
    </>
  );
}
