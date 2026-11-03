import { esg, rounds, type RepairabilityLevel, type Round } from '@/data/shifted';
import { formatNumber } from './format';
import { roundName } from './rounds';

// Textos das decisões ESG (SPEC, secção 7). Mudam sozinhos quando a decisão muda em shifted.ts.
export const RECYCLING = {
  interna: { label: 'Programa próprio', text: 'Programa próprio de recolha e reciclagem dos nossos telemóveis.' },
} as const;

export const PERSONAL_DATA = { 'nao-recolhe': 'Não recolhemos dados pessoais. Este site também não.' } as const;

export const REPAIR_SERVICE: Record<typeof esg.repairService, { label: string; text: string }> = {
  pago: { label: 'Serviço pago', text: 'Há serviço de reparação, pago pelo cliente.' },
  gratuito: { label: 'Serviço gratuito', text: 'Há serviço de reparação, sem custos para o cliente.' },
};

export const recycling = RECYCLING[esg.recycling as keyof typeof RECYCLING];
export const repairService = REPAIR_SERVICE[esg.repairService];

// Reparabilidade e suporte de software (SPEC, secção 5): lida da última jogada com valor; sem prometer anos de atualizações
const repairRounds = rounds.map((round) => round.id).filter((id) => esg.repairabilityByRound[id]);
const repairLevel = repairRounds.length ? esg.repairabilityByRound[repairRounds[repairRounds.length - 1]] : null;

// Primeira jogada com o nível atual (o início da sequência que acaba na última jogada com valor)
function repairabilitySince(level: RepairabilityLevel): Round {
  let index = repairRounds.length - 1;
  while (index > 0 && esg.repairabilityByRound[repairRounds[index - 1]] === level) index--;
  return repairRounds[index];
}

function describeRepairability(level: RepairabilityLevel) {
  const label = `${formatNumber(esg.repairabilityLevels.indexOf(level) + 1)}.º de ${formatNumber(esg.repairabilityLevels.length)} níveis`;
  const since = `Na ${roundName(repairabilitySince(level))}`;
  const text: Record<RepairabilityLevel, string> = {
    baixa: 'A reparabilidade e o suporte de software estão no nível mais baixo do simulador. É uma das coisas que ainda temos de melhorar, e preferimos dizê-lo com clareza.',
    mediocre: `${since}, subimos a reparabilidade e o suporte de software para o ${label} do simulador (medíocre). Ainda não é onde queremos estar.`,
    substancial: `${since}, subimos a reparabilidade e o suporte de software para o ${label} do simulador (substancial). Continuamos a trabalhar para chegar ao nível mais alto.`,
    elevada: 'A reparabilidade e o suporte de software estão no nível mais alto do simulador.',
  };
  const top = level === esg.repairabilityLevels[esg.repairabilityLevels.length - 1];
  // Só na lista "O que ainda temos de melhorar" (Sustentabilidade)
  const listText = level === 'mediocre' ? text[level].replace(/\.$/, ', por isso continua nesta lista.') : text[level];
  return { level, label, top, title: top ? 'Reparabilidade' : 'O que ainda temos de melhorar', text: text[level], listText };
}

// null enquanto nenhuma jogada tiver nível: a interface mostra "Em breve" ou esconde o bloco
export const repairability = repairLevel ? describeRepairability(repairLevel) : null;

// O que quer dizer cada política laboral, em linguagem de cliente (sem números nem metas que não decidimos)
export const LABOR_POLICY_COPY: Record<string, string> = {
  'Regulamentações laborais': 'Regras laborais exigentes para quem trabalha connosco.',
  'Relações empresa–sindicatos': 'Diálogo com os sindicatos que representam os trabalhadores.',
  'Quotas em cargos de gestão': 'Quotas nos cargos de gestão, para uma liderança mais diversa.',
};

// Componentes da avaliação ESG externa que mostramos em barras
export const ESG_COMPONENTS = [
  { key: 'E', label: 'Ambiente' },
  { key: 'S', label: 'Social' },
  { key: 'G', label: 'Governação' },
] as const;

export const CERTIFICATION_LABEL = { bronze: 'Bronze', prata: 'Prata', ouro: 'Ouro' } as const;
