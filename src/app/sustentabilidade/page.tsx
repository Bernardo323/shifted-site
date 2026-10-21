import { ComingSoon } from '@/components/ComingSoon';
import { pageMetadata } from '@/lib/metadata';

const text = 'A responsabilidade da Shifted, decisão a decisão: o fornecedor, a reciclagem, as políticas laborais e a pontuação ESG de cada jogada.';

export const metadata = pageMetadata('Sustentabilidade', text, '/sustentabilidade');

export default function SustentabilidadePage() {
  return <ComingSoon title="Sustentabilidade" text={text} />;
}
