import { ComingSoon } from '@/components/ComingSoon';
import { rounds } from '@/data/shifted';
import { roundName } from '@/lib/rounds';
import { pageMetadata } from '@/lib/metadata';

const text = 'O preço da ação, a receita, o resultado e a quota de mercado da Shifted, jogada a jogada.';

export const metadata = pageMetadata('Investidores', text, '/investidores');

export default function InvestidoresPage() {
  return <ComingSoon title="Investidores" text={rounds.some((round) => round.revenue !== null) ? text : `${text} Os primeiros números chegam com os resultados da ${roundName(rounds[0].id)}.`} />;
}
