import { esg, rounds, type Round } from '@/data/shifted';
import { CERTIFICATION_LABEL } from './esg-copy';
import { formatNumber } from './format';

type Level = keyof typeof CERTIFICATION_LABEL;

// Última jogada com avaliação externa ou certificação; null enquanto não houver resultados
export const latestEsgRound: Round | null =
  [...rounds].reverse().find((round) => esg.scoresByRound[round.id] || esg.certificationByRound[round.id])?.id ?? null;

export const latestScores = latestEsgRound ? esg.scoresByRound[latestEsgRound] : null;
export const latestCertification = latestEsgRound ? esg.certificationByRound[latestEsgRound] : null;

// Pontuação com as casas decimais dos dados: "5,2" ou "5,99"
export const scoreValue = (value: number) => formatNumber(value, Math.abs(value * 10 - Math.round(value * 10)) < 1e-9 ? 1 : 2);

// "5,2 de 10"
export const scoreText = (value: number) => `${scoreValue(value)} de ${formatNumber(esg.scoreScale.max)}`;

// Largura da barra (0 a 1) na escala da avaliação externa
export const scoreRatio = (value: number) =>
  Math.min(1, Math.max(0, (value - esg.scoreScale.min) / (esg.scoreScale.max - esg.scoreScale.min)));

export const scoreScaleNote =
  `Escala de ${formatNumber(esg.scoreScale.min)} (pior) a ${formatNumber(esg.scoreScale.max)} (melhor) da avaliação externa.`;

// Frase da certificação (SPEC, secção 5), com os mínimos de `certificationMinScore`
export function certificationText(level: Level) {
  const minimums = (Object.keys(CERTIFICATION_LABEL) as Level[])
    .map((key) => `${CERTIFICATION_LABEL[key]} ${formatNumber(esg.certificationMinScore[key], 2)}`)
    .join('; ');
  return `Certificação de sustentabilidade ${CERTIFICATION_LABEL[level]} nesta jogada, atribuída por uma empresa externa que avalia os nossos produtos e a empresa em comparação com os concorrentes. Vale só para a jogada em que é adquirida e exige uma pontuação ESG mínima (${minimums}).`;
}
