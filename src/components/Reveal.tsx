'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Títulos das secções, introduções e cartões
const SELECTOR = 'main :is(section > h2, section > h2 + p, .card)';
const STAGGER = 80; // ms entre cartões que entram juntos

// Entradas suaves (SPEC, secção 3: transições que deslizam). Sem JavaScript ou com prefers-reduced-motion, tudo aparece logo;
// o que já está no ecrã ao abrir a página não se esconde.
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const hidden: HTMLElement[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry, index) => {
        const element = entry.target as HTMLElement;
        element.style.animationDelay = `${Math.min(index, 4) * STAGGER}ms`;
        element.dataset.reveal = 'in';
        observer.unobserve(element);
      });
    }, { rootMargin: '0px 0px -6% 0px' });

    for (const element of document.querySelectorAll<HTMLElement>(SELECTOR)) {
      if (element.dataset.reveal || element.closest('[data-reveal]')) continue;
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.dataset.reveal = 'hidden';
      hidden.push(element);
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of hidden) if (element.dataset.reveal === 'hidden') delete element.dataset.reveal;
    };
  }, [pathname]);

  return null;
}
