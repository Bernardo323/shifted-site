'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { NAV } from './nav';

export function HeaderNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector('a')?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <nav aria-label="Principal" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={current(item.href)}
                className="whitespace-nowrap rounded-full px-3 py-2 font-semibold text-ink/85 hover:text-ink aria-[current=page]:bg-surface-2 aria-[current=page]:text-ink">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <button ref={buttonRef} type="button" className="grid size-11 place-items-center rounded-full hover:bg-surface-2 lg:hidden"
        aria-expanded={open} aria-controls="menu-movel" onClick={() => setOpen((value) => !value)}>
        <Icon name={open ? 'close' : 'menu'} />
        <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
      </button>

      <nav id="menu-movel" ref={panelRef} aria-label="Principal" hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-bg shadow-lg lg:hidden">
        <ul className="container-site flex flex-col py-3">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} aria-current={current(item.href)} onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-3 text-lg font-semibold aria-[current=page]:bg-surface-2">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
