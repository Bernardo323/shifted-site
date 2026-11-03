'use client';

import Link from 'next/link';
import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { shop } from '@/data/shifted';
import { cartCount, removeItem, resolveItems, setQuantity, useCartItems } from '@/lib/cart';
import { formatEuro, plural } from '@/lib/format';
import { lensCount, productHref } from '@/lib/products';
import { ButtonLink } from '../Button';
import { Dialog } from '../Dialog';
import { Icon } from '../Icon';
import { PhoneRender } from '../PhoneRender';

const CartContext = createContext<{ openCart: () => void }>({ openCart: () => {} });

export const useCartDrawer = () => useContext(CartContext);

// Carrinho lateral e aviso de "Finalizar compra", partilhados por todas as páginas.
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  return (
    <CartContext.Provider value={{ openCart: () => setCartOpen(true) }}>
      {children}
      <Dialog open={cartOpen} onClose={() => setCartOpen(false)} labelledBy="carrinho-titulo" className="drawer">
        <CartContents onClose={() => setCartOpen(false)} onCheckout={() => setNoticeOpen(true)} />
      </Dialog>
      <Dialog open={noticeOpen} onClose={() => setNoticeOpen(false)} labelledBy="aviso-titulo" className="notice">
        <CheckoutNotice onClose={() => setNoticeOpen(false)} />
      </Dialog>
    </CartContext.Provider>
  );
}

function CartContents({ onClose, onCheckout }: { onClose: () => void; onCheckout: () => void }) {
  const items = resolveItems(useCartItems());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const count = cartCount(items);
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);

  const remove = (id: string, color: string) => {
    removeItem(id, color);
    headingRef.current?.focus(); // o botão desaparece: o foco fica no diálogo
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-6">
        <h2 id="carrinho-titulo" ref={headingRef} tabIndex={-1} className="t-h3">
          Carrinho {count > 0 && <span className="num font-sans text-base font-semibold text-muted">({plural(count, 'artigo', 'artigos')})</span>}
        </h2>
        <button type="button" onClick={onClose} className="grid size-11 place-items-center rounded-full hover:bg-surface-2">
          <Icon name="close" />
          <span className="sr-only">Fechar carrinho</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-12 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-surface-2 text-accent-ink"><Icon name="bag" className="size-8" /></span>
          <p className="t-lead font-semibold">O teu carrinho está vazio.</p>
          <ButtonLink href="/telemoveis" onClick={onClose}>Ver os telemóveis</ButtonLink>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5 md:px-6">
            {items.map(({ product, color, qty, price }) => {
              const name = `${product.name}, ${color.name}`;
              const atMin = qty <= 1;
              const atMax = qty >= shop.maxQuantity;
              return (
                <li key={`${product.id}-${color.id}`} className="flex gap-4 py-5">
                  <div className="h-24 w-12 shrink-0">
                    <PhoneRender line={product.line} lenses={lensCount(product)} color={color.render} side="back" uid={`carrinho-${product.id}-${color.id}`}
                      shadow={false} className="h-full w-auto" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link href={productHref(product)} onClick={onClose} className="font-bold hover:underline">{product.name}</Link>
                        <p className="text-sm text-muted">Cor: {color.name}</p>
                      </div>
                      <p className="num font-bold">{formatEuro(price * qty)}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div role="group" aria-label={`Quantidade: ${name}`} className="inline-flex items-center rounded-full ring-1 ring-line">
                        <button type="button" aria-disabled={atMin} onClick={() => !atMin && setQuantity(product.id, color.id, qty - 1)}
                          className="grid size-11 place-items-center rounded-full hover:bg-surface-2 aria-disabled:opacity-40 aria-disabled:hover:bg-transparent">
                          <span aria-hidden="true" className="text-xl leading-none">−</span>
                          <span className="sr-only">Menos uma unidade</span>
                        </button>
                        <span aria-live="polite" className="num w-8 text-center font-bold">{qty}</span>
                        <button type="button" aria-disabled={atMax} onClick={() => !atMax && setQuantity(product.id, color.id, qty + 1)}
                          className="grid size-11 place-items-center rounded-full hover:bg-surface-2 aria-disabled:opacity-40 aria-disabled:hover:bg-transparent">
                          <span aria-hidden="true" className="text-xl leading-none">+</span>
                          <span className="sr-only">Mais uma unidade</span>
                        </button>
                      </div>
                      <button type="button" onClick={() => remove(product.id, color.id)} className="btn btn-text min-h-11 text-sm">
                        Remover<span className="sr-only">: {name}</span>
                      </button>
                    </div>
                    {atMax && <p className="mt-2 text-sm text-muted">Máximo de {plural(shop.maxQuantity, 'unidade', 'unidades')} por artigo.</p>}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-line px-5 py-5 md:px-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-semibold">Subtotal</span>
              <span className="num text-2xl font-bold">{formatEuro(subtotal)}</span>
            </div>
            <p className="mt-1 text-sm text-muted">Loja de demonstração: sem pagamentos nem entregas.</p>
            <button type="button" onClick={onCheckout} className="btn btn-primary mt-5 w-full">Finalizar compra</button>
          </div>
        </>
      )}
    </div>
  );
}

// Texto exato do requisito 2 do SPEC; sem formulários de nenhum tipo
function CheckoutNotice({ onClose }: { onClose: () => void }) {
  const cut = shop.notice.indexOf('. ') + 1;
  return (
    <div className="p-6 md:p-8">
      <span className="grid size-12 place-items-center rounded-2xl bg-surface-2 text-accent-ink"><Icon name="privacy" /></span>
      <h2 id="aviso-titulo" className="t-h3 mt-5">{shop.notice.slice(0, cut)}</h2>
      <p className="mt-3">{shop.notice.slice(cut + 1)}</p>
      <button type="button" onClick={onClose} className="btn btn-primary mt-6 w-full sm:w-auto">Percebi</button>
    </div>
  );
}
