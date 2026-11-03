import Link from 'next/link';
import { brand, esg, shop } from '@/data/shifted';
import { Accordion, type AccordionItem } from '@/components/Accordion';
import { PERSONAL_DATA, recycling, repairability, repairService } from '@/lib/esg-copy';
import { pageMetadata } from '@/lib/metadata';

const text = 'Respostas sobre reparações, reciclagem, entregas, pagamentos e a nossa loja de demonstração.';

export const metadata = pageMetadata('Apoio', text, '/apoio');

const link = 'font-semibold text-accent-ink underline underline-offset-4';

// Respostas coerentes com o SPEC (secção 7): só o que as decisões reais cumprem
const FAQ: AccordionItem[] = [
  {
    id: 'reparacoes',
    question: 'Posso reparar o meu Shifted?',
    answer: <p>{repairService.text}{repairability && ` ${repairability.text}`}</p>,
  },
  {
    id: 'reciclagem',
    question: 'Como funciona a reciclagem?',
    answer: (
      <p>
        {recycling.text} É uma decisão real da Shifted no simulador CESIM, que não define pontos de recolha nem prazos;
        por isso não os indicamos aqui. Vê as outras decisões em <Link href="/sustentabilidade" className={link}>Sustentabilidade</Link>.
      </p>
    ),
  },
  {
    id: 'entregas',
    question: 'Quanto tempo demora a entrega?',
    answer: <p>Loja de demonstração: não há entregas.</p>,
  },
  {
    id: 'pagamentos',
    question: 'Como posso pagar?',
    answer: (
      <p>
        Não podes, e não precisas: a loja não cobra nada. «Finalizar compra» abre um aviso e fica por aí.
        Não há formulários de pagamento e nunca te pedimos nome, email ou morada.
      </p>
    ),
  },
  {
    id: 'dados',
    question: 'Que dados guardam sobre mim?',
    answer: (
      <p>
        {PERSONAL_DATA[esg.personalData as keyof typeof PERSONAL_DATA]} Não há analytics nem cookies de rastreio.
        O carrinho e o tema que escolhes ficam guardados só no teu navegador.
      </p>
    ),
  },
  {
    id: 'loja',
    question: 'Posso mesmo comprar um Shifted?',
    answer: <p>{shop.notice}</p>,
  },
  {
    id: 'projeto',
    question: 'A Shifted é uma empresa real?',
    answer: (
      <p>
        {brand.originLine} Lê a história toda em <Link href="/quem-somos" className={link}>Quem somos</Link>.
      </p>
    ),
  },
];

export default function ApoioPage() {
  return (
    <section aria-labelledby="apoio-titulo" className="container-site pb-20 pt-10 md:pb-28 md:pt-16">
      <h1 id="apoio-titulo" className="t-h1">Apoio</h1>
      <p className="t-lead mt-4 max-w-[52ch] text-muted">
        Respostas curtas às perguntas que mais nos fazem. Se uma decisão mudar numa jogada, a resposta muda com ela.
      </p>
      <h2 className="t-h2 mt-12 md:mt-16">Perguntas frequentes</h2>
      <div className="mt-8 max-w-[960px]">
        <Accordion items={FAQ} />
      </div>
    </section>
  );
}
