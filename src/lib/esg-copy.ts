import { esg } from '@/data/shifted';

// Textos das decisões ESG (SPEC, secção 7). Mudam sozinhos quando a decisão muda em shifted.ts.
export const RECYCLING = {
  interna: { label: 'Programa próprio', text: 'Programa próprio de recolha e reciclagem dos nossos telemóveis.' },
} as const;

export const PERSONAL_DATA = { 'nao-recolhe': 'Não recolhemos dados pessoais. Este site também não.' } as const;

export const REPAIR_SERVICE: Record<typeof esg.repairService, { label: string; text: string }> = {
  pago: { label: 'Serviço pago', text: 'Há serviço de reparação, pago pelo cliente.' },
  gratuito: { label: 'Serviço gratuito', text: 'Há serviço de reparação, sem custos para o cliente.' },
};

// Reparabilidade e suporte de software: sem prometer anos de atualizações
export const REPAIRABILITY: Record<typeof esg.repairability, { label: string; title: string; text: string }> = {
  baixa: {
    label: 'Baixa',
    title: 'O que ainda temos de melhorar',
    text: 'A reparabilidade e o suporte de software estão no nível baixo. É uma das coisas que ainda temos de melhorar, e preferimos dizê-lo com clareza.',
  },
  media: {
    label: 'Média',
    title: 'Reparabilidade',
    text: 'A reparabilidade e o suporte de software estão no nível médio. Continuamos a trabalhar para os melhorar.',
  },
  alta: {
    label: 'Alta',
    title: 'Reparabilidade',
    text: 'A reparabilidade e o suporte de software estão no nível alto.',
  },
};

export const recycling = RECYCLING[esg.recycling as keyof typeof RECYCLING];
export const repairService = REPAIR_SERVICE[esg.repairService];
export const repairability = REPAIRABILITY[esg.repairability];
