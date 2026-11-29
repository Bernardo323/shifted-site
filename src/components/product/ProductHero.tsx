'use client';

import { useEffect, useRef, useState } from 'react';
import { shop, type Product } from '@/data/shifted';
import { addItem, useCartItems } from '@/lib/cart';
import { plural } from '@/lib/format';
import { compareHref, getColor, isNew, lensCount, shopPrice } from '@/lib/products';
import { ButtonLink } from '../Button';
import { useCartDrawer } from '../cart/CartProvider';
import { Icon } from '../Icon';
import { PhoneRender } from '../PhoneRender';
import { Price } from '../Price';
import { RadioGroup } from '../RadioGroup';
import { Swatch } from '../Swatch';

const SIDES = [{ value: 'front', label: 'Frente' }, { value: 'back', label: 'Verso' }] as const;

// Topo da página de produto: render com Frente/Verso, seletor de cor, preço e carrinho.
export function ProductHero({ product }: { product: Product }) {
  const [colorId, setColorId] = useState(product.colors[0].id);
  const [side, setSide] = useState<'front' | 'back'>('back');
  const [status, setStatus] = useState('');
  const [added, setAdded] = useState<boolean | null>(null);
  const [showBar, setShowBar] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const items = useCartItems();
  const { openCart } = useCartDrawer();
  const color = getColor(product, colorId) ?? product.colors[0];
  const price = shopPrice(product);

  // A barra fixa do telemóvel só aparece quando o botão principal sai do ecrã por cima
  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  const add = () => {
    const inCart = items.find((item) => item.id === product.id && item.color === color.id)?.qty ?? 0;
    const ok = addItem(product.id, color.id);
    setAdded(ok);
    setStatus(ok
      ? `Adicionado ao carrinho: ${product.name}, ${color.name} (${plural(inCart + 1, 'unidade', 'unidades')}).`
      : `Já tens ${plural(shop.maxQuantity, 'unidade', 'unidades')} do ${product.name}, ${color.name}: é o máximo por artigo.`);
  };

  const cartButton = (className = '') => (
    <button type="button" onClick={add} className={`btn btn-primary ${className}`}>
      <Icon name="bag" className="size-5" /> Adicionar ao carrinho
    </button>
  );

  return (
    <>
      <section aria-labelledby="produto-titulo" className="container-site grid gap-8 pb-16 pt-6 md:pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:pb-24">
        <div>
          <div className="stage relative grid h-[clamp(460px,58vw,760px)] place-items-center overflow-hidden rounded-[32px] bg-surface-2">
            <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polygon points="0,78 100,40 100,41 0,79" style={{ fill: 'var(--line-accent)' }} opacity=".45" />
            </svg>
            <div key={side} className="fade-in absolute inset-y-[5%] left-1/2 aspect-[360/740] -translate-x-1/2">
              <PhoneRender line={product.line} lenses={lensCount(product)} color={color.render} side={side} uid={`produto-${side}`} className="size-full" />
            </div>
            <p className="absolute bottom-3 right-4 rounded-full bg-bg/80 px-2 py-0.5 text-xs text-muted">Render ilustrativo</p>
          </div>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span id="vista-label" className="sr-only">Vista</span>
            <RadioGroup options={[...SIDES]} value={side} onChange={(value) => setSide(value as 'front' | 'back')} labelledBy="vista-label"
              className="segmented" optionClassName="segmented-option" />
          </div>
        </div>

        <div>
          <p className="t-label flex flex-wrap items-center gap-x-3 gap-y-1 text-(--line-accent-ink)">
            <span>Linha {product.line}</span>
            {isNew(product) && <span className="badge-new"><span className="sr-only">, </span>Novo</span>}
            {product.leaving && <span className="badge-leaving"><span className="sr-only">, </span>{product.leaving}</span>}
          </p>
          <h1 id="produto-titulo" className="t-h1 mt-2">{product.name}</h1>
          <p className="t-lead mt-4 max-w-[40ch] text-muted">{product.tagline}</p>

          <div className="mt-8">
            <p id="cor-label" className="font-semibold">Cor: <span key={color.id} className="fade-in inline-block font-bold">{color.name}</span></p>
            <RadioGroup options={product.colors.map((option) => ({ value: option.id, label: option.name, render: option.render }))}
              value={color.id} onChange={setColorId} labelledBy="cor-label" className="mt-3 flex flex-wrap gap-3"
              optionClassName="swatch-option" renderOption={(option) => <Swatch color={option.render} className="size-9" />} />
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <Price value={price} className="t-metric" />
            {price !== null && <p className="mt-2 text-sm text-muted">Preço igual em todas as cores.</p>}
          </div>

          <div ref={ctaRef} className="mt-6 flex flex-wrap gap-3">
            {price !== null && cartButton()}
            <ButtonLink href={compareHref(product.id)} variant="secondary" aria-label={`Comparar o ${product.name}`}>Comparar</ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">Loja de demonstração: as compras estão desativadas.</p>

          <div className="mt-4 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1">
            <p role="status" className="inline-flex items-center gap-2 font-semibold">
              {status && <><Icon name="check" className="size-5 shrink-0 text-accent-ink" />{status}</>}
            </p>
            {status && <button type="button" onClick={openCart} className="btn btn-text">Ver carrinho</button>}
          </div>
        </div>
      </section>

      {price !== null && (
        <div inert={!showBar} className={`sticky-buy fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 backdrop-blur transition-[translate,visibility] duration-300 lg:hidden ${showBar ? 'visible' : 'invisible translate-y-full'}`}>
          <div className="container-site flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm text-muted">
                {added === null ? `${product.name} · ${color.name}` : added ? 'Adicionado ao carrinho' : 'Máximo por artigo'}
              </p>
              <Price value={price} className="text-xl font-bold" />
            </div>
            {cartButton('shrink-0 px-5')}
          </div>
        </div>
      )}
    </>
  );
}
