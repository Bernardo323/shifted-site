'use client';

import { cartCount, useCartItems } from '@/lib/cart';
import { plural } from '@/lib/format';
import { Icon } from '../Icon';
import { useCartDrawer } from './CartProvider';

// Ícone do cabeçalho: abre o carrinho lateral e diz quantos artigos tem.
export function CartButton({ className = '' }: { className?: string }) {
  const count = cartCount(useCartItems());
  const { openCart } = useCartDrawer();

  return (
    <button type="button" onClick={openCart} aria-haspopup="dialog"
      className={`relative grid size-11 place-items-center rounded-full hover:bg-surface-2 ${className}`}>
      <Icon name="bag" />
      {count > 0 && (
        <span aria-hidden="true" className="num absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-bold leading-5 text-on-primary">
          {count}
        </span>
      )}
      <span className="sr-only">{count > 0 ? `Carrinho, ${plural(count, 'artigo', 'artigos')}` : 'Carrinho, vazio'}</span>
    </button>
  );
}
