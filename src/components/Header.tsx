import Link from 'next/link';
import { CartButton } from './cart/CartButton';
import { HeaderNav } from './HeaderNav';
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
          <CartButton className="order-first lg:order-none" />
        </div>
      </div>
    </header>
  );
}
