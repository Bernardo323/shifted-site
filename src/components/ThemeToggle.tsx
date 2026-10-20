'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { THEME_KEY } from '@/lib/theme';

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
};
const getSnapshot = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const getServerSnapshot = () => null;

const savedTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};

// Segue o sistema até a pessoa escolher; a escolha fica só neste browser.
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const dark = theme === 'dark';

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      if (!savedTheme()) document.documentElement.dataset.theme = media.matches ? 'dark' : 'light';
    };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);

  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // sem armazenamento: o tema muda só nesta visita
    }
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={theme === null ? undefined : dark}
      className="inline-flex min-h-11 items-center gap-3 rounded-full px-1 font-semibold">
      <span aria-hidden="true" className="relative block h-6 w-11 shrink-0 rounded-full bg-surface-2 ring-1 ring-line">
        <span className={`absolute left-0 top-1 size-4 rounded-full bg-accent transition-transform duration-300 ${dark ? 'translate-x-6' : 'translate-x-1'}`} />
      </span>
      Modo escuro
    </button>
  );
}
