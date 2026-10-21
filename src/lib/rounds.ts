import type { Round } from '@/data/shifted';

// "J1" → "jogada 1"
export const roundName = (id: Round) => `jogada ${id.slice(1)}`;
