import { levels } from '@/data/shifted';

type Kind = keyof typeof levels;

const findLevel = (kind: Kind, index: number) => {
  const scale = levels[kind];
  return scale.find((level) => index >= level.min) ?? scale[scale.length - 1];
};

// Índice do simulador → nível em linguagem de cliente (SPEC, secção 4)
export function levelLabel(kind: Kind, index: number): string {
  return findLevel(kind, index).label;
}

// Escala do nível mais baixo para o mais alto, com o passo atual marcado ("Desempenho muito alto" → "muito alto")
export function levelSteps(kind: Kind, index: number) {
  const current = findLevel(kind, index);
  return [...levels[kind]].reverse().map((level) => ({
    label: level.label,
    short: level.label.slice(level.label.indexOf(' ') + 1),
    reached: level.min <= current.min,
    current: level === current,
  }));
}
