import type { FeatureId } from '@/data/shifted';

// Ícones próprios, traço de 1,75 sobre uma grelha de 24.
const ICONS = {
  bag: <><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></>,
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12.5 10 17.5 19 7" />,
  dash: <path d="M7 12h10" />,
  wrench: <path d="M14.5 4.5a4.5 4.5 0 0 0-5.6 5.9L4 15.3 6.7 18l4.9-4.9a4.5 4.5 0 0 0 5.9-5.6l-2.7 2.7-2.4-.6-.6-2.4 2.7-2.7Z" />,
  improve: <><path d="M4 17l5-5 4 4 7-7" /><path d="M15 9h5v5" /></>,
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5.5a2.5 2.5 0 0 1 0 5M17 14.2a5 5 0 0 1 4 5.8" /></>,
  diagonal: <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M6.5 16 17.5 8.5" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="M8.5 14 7 21l5-2.5 5 2.5-1.5-7" /></>,
  recycle: <><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9" /><path d="M20 4v5h-5" /><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15" /><path d="M4 20v-5h5" /></>,
  privacy: <><path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" /><path d="M9.5 12.5 11.3 14l3.2-4" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4V8Z" /><circle cx="12" cy="13.5" r="3.5" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  screen: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10 18.5h4" /></>,
  shield: <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Z" />,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7.5a4 4 0 0 1 8 0V11" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>,
  battery: <><rect x="3" y="7.5" width="16" height="9" rx="2" /><path d="M21 10.5v3M6.5 10.5v3M10 10.5v3" /></>,
} as const;

export type IconName = keyof typeof ICONS;

export const featureIcon: Record<FeatureId, IconName> = {
  camara: 'camera',
  memoria: 'chip',
  'resolucao-ecra': 'screen',
  'ecra-resistente': 'shield',
  seguranca: 'lock',
};

export function Icon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}
