import { levels } from '@/data/shifted';

// Índice do simulador → nível em linguagem de cliente (SPEC, secção 4)
export function levelLabel(kind: keyof typeof levels, index: number): string {
  const scale = levels[kind];
  return (scale.find((level) => index >= level.min) ?? scale[scale.length - 1]).label;
}
