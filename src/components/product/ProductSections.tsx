import Link from 'next/link';
import type { ReactNode } from 'react';
import { esg, featureCopy, lineDesigns, seamStory, type Product } from '@/data/shifted';
import { recycling, repairability, repairService } from '@/lib/esg-copy';
import { levelLabel, levelSteps } from '@/lib/levels';
import { compareHref, productSegments, productsByPerformance, shopMarket } from '@/lib/products';
import { ButtonLink } from '../Button';
import { LineBackdrop } from '../home/LineBackdrop';
import { featureIcon, Icon, type IconName } from '../Icon';
import { PhoneRender } from '../PhoneRender';
import { ProductCard } from '../ProductCard';
import { Stars } from '../Stars';

function Section({ id, title, intro, children, className = '' }: { id: string; title: string; intro?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={`${id}-titulo`} className={`container-site py-16 md:py-24 ${className}`}>
      <h2 id={`${id}-titulo`} className="t-h2">{title}</h2>
      {intro && <p className="t-lead mt-3 max-w-[56ch] text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Tile({ icon }: { icon: IconName }) {
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface-2 text-(--line-accent-ink)">
      <Icon name={icon} />
    </span>
  );
}

// 2. Para quem é: as frases de cliente de `segments`, a principal primeiro
export function Audience({ product }: { product: Product }) {
  const list = productSegments(product);
  return (
    <Section id="para-quem" title="Para quem é">
      <ul className="grid gap-4 md:grid-cols-2">
        {list.map((segment, index) => (
          <li key={segment.id} className={index === 0 ? 'relative overflow-hidden rounded-3xl p-6 md:p-8' : 'card p-6 md:p-8'}
            style={index === 0 ? { color: 'var(--on-line)' } : undefined}>
            {index === 0 && <LineBackdrop variant="panel" />}
            <div className="relative">
              <p className={`t-label ${index === 0 ? 'text-(--line-accent)' : 'text-muted'}`}>{index === 0 ? 'Pensado primeiro' : 'E também'}</p>
              <p className="t-h3 mt-3 font-bold">{segment.copy}.</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// 3. Desempenho e autonomia: só os níveis; o índice fica na ficha técnica
export function Levels({ product }: { product: Product }) {
  const rows = [
    { kind: 'performance' as const, icon: 'bolt' as const, index: product.performance },
    { kind: 'battery' as const, icon: 'battery' as const, index: product.battery },
  ];
  return (
    <Section id="niveis" title="Desempenho e autonomia"
      intro={<>Os níveis resumem os índices do simulador CESIM. Os valores exatos estão na <Link href="#ficha-tecnica" className="text-accent-ink underline underline-offset-4">ficha técnica</Link>.</>}>
      <ul className="grid gap-4 md:grid-cols-2">
        {rows.map(({ kind, icon, index }) => {
          const steps = levelSteps(kind, index);
          return (
            <li key={kind} className="card p-6 md:p-8">
              <div className="flex items-center gap-4">
                <Tile icon={icon} />
                <h3 className="t-h3">{levelLabel(kind, index)}</h3>
              </div>
              <ol className="mt-8 grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
                {steps.map((step) => (
                  <li key={step.label} aria-current={step.current ? 'step' : undefined}>
                    <span aria-hidden="true" className={`block h-2.5 rounded-full ${step.reached ? 'bg-(--line-accent-ink)' : 'bg-surface-2 ring-1 ring-line'}`} />
                    <span className={`mt-2 block text-sm ${step.current ? 'font-bold' : 'text-muted'}`}>{step.short}</span>
                  </li>
                ))}
              </ol>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

// 4. Características: as do produto, com os nomes de cliente de `featureCopy`
export function Features({ product }: { product: Product }) {
  return (
    <Section id="caracteristicas" title="Características" className="pt-0 md:pt-0">
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {product.features.map((feature) => (
          <li key={feature} className="card flex flex-col items-start gap-4 p-5 lg:p-6">
            <Tile icon={featureIcon[feature]} />
            <span className="font-bold">{featureCopy[feature]}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// 5. Design: a história da linha e da costura diagonal, com as cores do modelo
export function Design({ product }: { product: Product }) {
  return (
    <section aria-labelledby="design-titulo" className="bg-surface-2 py-16 md:py-24">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="t-label text-(--line-accent-ink)">Linha {product.line}</p>
          <h2 id="design-titulo" className="t-h2 mt-2">Design</h2>
          <p className="t-lead mt-5">{lineDesigns[product.line].story}</p>
          <p className="mt-4 text-muted">{seamStory}</p>
          <p className="mt-6 font-semibold">Cores: {product.colors.map((color) => color.name).join(', ')}.</p>
        </div>
        <div className="relative h-[clamp(320px,40vw,520px)] overflow-hidden rounded-[32px]">
          <LineBackdrop />
          {centerFirst(product.colors).map((color, index, all) => {
            const offset = index - (all.length - 1) / 2;
            return (
              <div key={color.id} className="absolute left-1/2 top-[12%] w-[min(30%,190px)]"
                style={{ transform: `translateX(calc(-50% + ${offset * 72}%)) rotate(${offset * 8}deg)`, zIndex: all.length - Math.abs(Math.round(offset * 2)) }}>
                <PhoneRender line={product.line} color={color.render} side="back" uid={`design-${color.id}`} shadow={false} className="w-full drop-shadow-2xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// A cor por omissão ao centro e as outras alternadas à esquerda e à direita
function centerFirst<T>(list: T[]): T[] {
  const [first, ...rest] = list;
  return [...rest.filter((_, i) => i % 2 === 0).reverse(), first, ...rest.filter((_, i) => i % 2 === 1)];
}

// 6 e 7. Responsabilidade neste modelo; assistência e reparações (SPEC, secção 7)
export function Responsibility({ product }: { product: Product }) {
  return (
    <div className="container-site grid gap-16 py-16 md:py-24 lg:grid-cols-2 lg:gap-10">
      <section aria-labelledby="responsabilidade-titulo">
        <h2 id="responsabilidade-titulo" className="t-h2">Responsabilidade neste modelo</h2>
        <ul className="mt-10 grid gap-4">
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="award" /><h3 className="t-h3">Fornecedor</h3></div>
            <p className="mt-4 text-muted">O {product.name} é feito com um fornecedor de referência. Classificação do simulador CESIM:</p>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="t-label text-muted">Qualidade</dt>
                <dd className="mt-1 text-3xl font-bold"><Stars value={esg.supplier.qualityStars} /></dd>
              </div>
              <div>
                <dt className="t-label text-muted">Sustentabilidade</dt>
                <dd className="mt-1 text-3xl font-bold"><Stars value={esg.supplier.sustainabilityStars} /></dd>
              </div>
            </dl>
          </li>
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="recycle" /><h3 className="t-h3">Reciclagem</h3></div>
            <p className="mt-4 text-muted">{recycling.text}</p>
          </li>
        </ul>
      </section>
      <section aria-labelledby="assistencia-titulo">
        <h2 id="assistencia-titulo" className="t-h2">Assistência e reparações</h2>
        <ul className="mt-10 grid gap-4">
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="wrench" /><h3 className="t-h3">Serviço de reparação</h3></div>
            <p className="mt-4 text-muted">{repairService.text}</p>
          </li>
          <li className="card p-6 md:p-8">
            <div className="flex items-center gap-4"><Tile icon="improve" /><h3 className="t-h3">{repairability.title}</h3></div>
            <p className="mt-4 text-muted">{repairability.text}</p>
            <ButtonLink href="/sustentabilidade" variant="text" className="mt-4">
              Ver a nossa sustentabilidade <Icon name="arrow" className="size-5" />
            </ButtonLink>
          </li>
        </ul>
      </section>
    </div>
  );
}

// 9. No fim: os outros modelos e "Comparar os dois"
export function OtherModels({ product }: { product: Product }) {
  const others = productsByPerformance.filter((other) => other.id !== product.id);
  if (!others.length) return null;
  const single = others.length === 1;
  return (
    <section aria-labelledby="outros-titulo" className="container-site pb-20 md:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="outros-titulo" className="t-h2">{single ? 'O outro modelo' : 'Os outros modelos'}</h2>
        {!single && <ButtonLink href={compareHref(product.id)} variant="secondary">Comparar modelos</ButtonLink>}
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {others.map((other) => (
          <li key={other.id}><ProductCard product={other} market={shopMarket} uid={`outro-${other.id}`} /></li>
        ))}
        {single && (
          <li className="card flex flex-col items-center justify-center gap-8 p-8 text-center md:p-12">
            <div className="flex items-end justify-center gap-4" aria-hidden="true">
              {[product, others[0]].map((item) => (
                <PhoneRender key={item.id} line={item.line} color={item.colors[0].render} side="back" uid={`par-${item.id}`}
                  className="h-[clamp(200px,22vw,300px)] w-auto" />
              ))}
            </div>
            <div>
              <p className="t-h3 font-bold">{product.name} ou {others[0].name}?</p>
              <p className="mt-2 text-muted">Vê-os lado a lado, das características à ficha técnica.</p>
            </div>
            <ButtonLink href={compareHref(product.id, others[0].id)}>Comparar os dois</ButtonLink>
          </li>
        )}
      </ul>
    </section>
  );
}
