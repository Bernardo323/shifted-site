'use client';

import { useSyncExternalStore } from 'react';

// prefers-reduced-motion para as animações feitas em JavaScript (as de CSS já o respeitam em globals.css)
const QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

export const useReducedMotion = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);
