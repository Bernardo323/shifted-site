import { ComingSoon } from '@/components/ComingSoon';
import { rounds } from '@/data/shifted';
import { roundName } from '@/lib/rounds';
import { pageMetadata } from '@/lib/metadata';

const text = 'O mapa dos mercados onde vendemos e dos que vêm a seguir, com as vendas e a quota de cada jogada.';

export const metadata = pageMetadata('Onde estamos', text, '/onde-estamos');

export default function OndeEstamosPage() {
  return <ComingSoon title="Onde estamos" text={rounds.some((round) => round.revenue !== null) ? text : `${text} Os primeiros números chegam com os resultados da ${roundName(rounds[0].id)}.`} />;
}
