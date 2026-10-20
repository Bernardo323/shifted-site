import Link from 'next/link';
import { HeaderNav } from './HeaderNav';
import { Icon } from './Icon';
import { Logo } from './Logo';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="container-site relative flex h-18 items-center gap-6">
        <Link href="/" className="shrink-0 rounded-md" aria-label="Shifted, página inicial">
          <Logo className="h-7 w-auto" />
        </Link>
        <div className="ml-auto flex items-center gap-2 lg:ml-6 lg:flex-1 lg:justify-between">
          <HeaderNav />
          {/* Até à E3 o carrinho leva ao catálogo; na E3 abre o carrinho lateral */}
          <Link href="/telemoveis" className="order-first grid size-11 place-items-center rounded-full hover:bg-surface-2 lg:order-none">
            <Icon name="bag" />
            <span className="sr-only">Carrinho</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
