import { ComingSoon } from '@/components/ComingSoon';
import { pageMetadata } from '@/lib/metadata';

const text = 'A história da Shifted, a missão, os valores e a estratégia que seguimos em cada jogada.';

export const metadata = pageMetadata('Quem somos', text, '/quem-somos');

export default function QuemSomosPage() {
  return <ComingSoon title="Quem somos" text={text} />;
}
