import { ComingSoon } from '@/components/ComingSoon';
import { pageMetadata } from '@/lib/metadata';

const text = 'Respostas sobre reparações, reciclagem, entregas e a nossa loja de demonstração.';

export const metadata = pageMetadata('Apoio', text, '/apoio');

export default function ApoioPage() {
  return <ComingSoon title="Apoio" text={text} />;
}
