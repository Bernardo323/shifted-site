import { segments } from '@/data/shifted';
import { levelLabel } from '@/lib/levels';
import { lines, topProduct } from '@/lib/products';
import { Icon, type IconName } from '../Icon';

// Frase de cliente do segmento Na moda, para continuar a frase do pilar ("…desenhada para quem dita tendências.")
const trendsetters = segments.find((segment) => segment.id === 'NM')?.copy;

export function Pillars() {
  const pillars: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'bolt',
      title: 'Desempenho sem atalhos',
      text: `${levelLabel('performance', topProduct.performance)} no ${topProduct.name}, o nosso modelo de topo. Cada decisão começa pelo desempenho.`,
    },
    {
      icon: 'people',
      title: 'Feito com responsabilidade',
      text: 'Um fornecedor de referência em qualidade e sustentabilidade, um programa próprio de reciclagem e políticas laborais exigentes.',
    },
    {
      icon: 'diagonal',
      title: 'Design com carácter',
      text: `A costura diagonal é a assinatura das linhas ${lines.join(' e ')}: a mudança, desenhada${trendsetters ? ` ${trendsetters.charAt(0).toLowerCase()}${trendsetters.slice(1)}` : ''}.`,
    },
  ];

  return (
    <section aria-labelledby="pilares-titulo" className="container-site py-20 md:py-28">
      <h2 id="pilares-titulo" className="t-h2">O que nos move</h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <li key={pillar.title} className="card p-6 md:p-8">
            <span className="grid size-12 place-items-center rounded-2xl bg-surface-2 text-accent-ink">
              <Icon name={pillar.icon} />
            </span>
            <h3 className="t-h3 mt-6">{pillar.title}</h3>
            <p className="mt-3 text-muted">{pillar.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
