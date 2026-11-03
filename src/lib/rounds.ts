import { competition, rounds, type Round, type RoundData } from '@/data/shifted';
import { formatNumber } from './format';

// "J1" → "jogada 1"
export const roundName = (id: Round) => `jogada ${id.slice(1)}`;

// "J1" → "Jogada 1"
export const roundTitle = (id: Round) => `Jogada ${id.slice(1)}`;

// Jogadas com resultados do simulador; as outras mostram "Em breve"
export const hasResults = (round: RoundData) =>
  [round.sharePrice, round.revenue, round.netProfit, round.rd, round.rank].some((value) => value !== null);
export const resultRounds = rounds.filter(hasResults);
export const latestResultRound = resultRounds.at(-1) ?? null;

// Última jogada com estratégia decidida: os modelos lançados nela levam a etiqueta "Novo" (SPEC, secção 5)
export const latestStrategyRound = rounds.findLast((round) => round.strategy !== null) ?? null;

// Posição pelo preço da ação no fim da jogada: "1.º de 8"
export const rankText = (rank: number) => `${formatNumber(rank)}.º de ${formatNumber(competition.teams)}`;
