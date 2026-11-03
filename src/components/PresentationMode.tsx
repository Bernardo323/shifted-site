'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { isPresenting, preferredTheme, PRESENTATION_KEY, PRESENTATION_PARAM } from '@/lib/theme';

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-apresentacao'] });
  return () => observer.disconnect();
};

const SHOW_MS = 4000; // o aviso fica à vista 4 segundos quando o modo liga (e depois de Esc)
const CORNER_PX = 48; // margem à volta do aviso que conta como canto inferior esquerdo

const NEXT = ['ArrowDown', 'ArrowRight', 'PageDown'];
const PREVIOUS = ['ArrowUp', 'ArrowLeft', 'PageUp'];

// As setas ficam para os controlos que já as usam (seletores, campos, gráficos, mapa) e para os diálogos abertos
const usesArrows = (target: EventTarget | null) =>
  target instanceof Element && !!target.closest('input, select, textarea, [contenteditable="true"], [role="radiogroup"], svg, .recharts-wrapper, dialog');

// Desloca para o início da secção seguinte (ou anterior) do Início; o cabeçalho fixo fica de fora pelo scroll-margin-top
function goToSection(step: 1 | -1) {
  const sections = [...document.querySelectorAll<HTMLElement>('main > section')];
  const offset = document.querySelector('header')?.getBoundingClientRect().height ?? 0;
  const tops = sections.map((section) => section.getBoundingClientRect().top - offset);
  const target = step === 1 ? sections.find((_, i) => tops[i] > 8) : sections.findLast((_, i) => tops[i] < -8);
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  target?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
}

function exit() {
  try {
    sessionStorage.removeItem(PRESENTATION_KEY);
  } catch {
    // sem armazenamento: o modo só durava esta página
  }
  const root = document.documentElement;
  delete root.dataset.apresentacao;
  root.dataset.theme = preferredTheme();
  const url = new URL(location.href);
  if (url.searchParams.has(PRESENTATION_PARAM)) {
    url.searchParams.delete(PRESENTATION_PARAM);
    history.replaceState(history.state, '', url);
  }
}

// Modo apresentação (SPEC, secção 5): aviso discreto com "Sair" e, no Início, setas para mudar de secção.
export function PresentationMode() {
  const presenting = useSyncExternalStore(subscribe, isPresenting, () => false);
  const home = usePathname() === '/';
  const [shown, setShown] = useState(true);
  const bar = useRef<HTMLElement>(null);

  // O aviso aparece 4 segundos quando o modo liga e depois esconde-se. Volta enquanto o rato estiver no canto inferior
  // esquerdo e durante 4 segundos depois de Esc; com o foco do teclado, o CSS mostra-o (:focus-within).
  useEffect(() => {
    if (!presenting) return;
    let corner = false;
    let timer = window.setTimeout(() => setShown(false), SHOW_MS);
    const onMove = (event: MouseEvent) => {
      const rect = bar.current?.getBoundingClientRect();
      const inside = !!rect && event.clientX <= rect.right + CORNER_PX && event.clientY >= rect.top - CORNER_PX;
      if (inside === corner) return;
      corner = inside;
      clearTimeout(timer);
      setShown(inside);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return; // o Esc de um diálogo é só para o fechar
      clearTimeout(timer);
      setShown(true);
      timer = window.setTimeout(() => !corner && setShown(false), SHOW_MS);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('keydown', onKey);
    };
  }, [presenting]);

  useEffect(() => {
    if (!presenting || !home) return;
    const onKey = (event: KeyboardEvent) => {
      const step = NEXT.includes(event.key) ? 1 : PREVIOUS.includes(event.key) ? -1 : 0;
      if (!step || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
      if (usesArrows(event.target) || document.querySelector('dialog[open]')) return;
      event.preventDefault();
      goToSection(step);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [presenting, home]);

  if (!presenting) return null;
  return (
    <aside ref={bar} aria-label="Modo apresentação" data-hidden={!shown || undefined} className="presentation-bar flex items-center gap-3 rounded-full bg-surface py-1.5 pl-4 pr-1.5 text-sm shadow-lg ring-1 ring-line">
      <p className="font-semibold">
        Modo apresentação
        {home && <span className="hidden font-normal text-muted lg:inline"> · setas para mudar de secção</span>}
      </p>
      <button type="button" onClick={exit} className="btn btn-secondary min-h-11 px-4 py-1.5 text-sm">
        Sair<span className="sr-only"> do modo apresentação</span>
      </button>
    </aside>
  );
}
