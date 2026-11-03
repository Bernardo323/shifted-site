import { brand } from '@/data/shifted';
import { levelLabel } from '@/lib/levels';
import { lensCount, productHref, topProduct } from '@/lib/products';
import { ButtonLink } from '../Button';
import { PhoneRender } from '../PhoneRender';

// "The world shifted." + "Did you?" — a segunda frase é o momento de marca da página (gradiente).
function splitSlogan(slogan: string) {
  const cut = slogan.indexOf('. ');
  return cut === -1 ? [slogan, ''] : [slogan.slice(0, cut + 1), slogan.slice(cut + 2)];
}

export function Hero() {
  const product = topProduct;
  const color = product.colors[0].render;
  const [first, second] = splitSlogan(brand.slogan.en);

  return (
    <section aria-labelledby="hero-titulo" className="relative overflow-hidden">
      <div className="container-site flex flex-col items-center pt-10 text-center md:pt-14">
        <p className="t-label rounded-full border border-line px-4 py-1.5 text-muted">
          {product.name} · Linha {product.line} · {levelLabel('performance', product.performance)}
        </p>
        <h1 id="hero-titulo" lang="en" className="t-slogan mt-6">
          {first} {second && <span className="brand-gradient block pb-[0.08em]">{second}</span>}
        </h1>
        <p className="t-lead mt-5 font-semibold">{brand.slogan.pt}</p>
        <p className="mt-2 max-w-[44ch] text-muted">{product.tagline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={productHref(product)}>Ver o {product.name}</ButtonLink>
          <ButtonLink href="/telemoveis" variant="secondary">Ver todos os telemóveis</ButtonLink>
        </div>
      </div>

      <div className="relative mx-auto mt-10 h-[clamp(300px,40vw,540px)] w-full max-w-[900px]">
        {/* Brilhos numa camada mais larga, também esbatida em baixo, para não acabarem numa aresta */}
        <div aria-hidden="true" className="hero-glow absolute -inset-x-[20%] -top-[25%] bottom-0">
          <div className="absolute left-[20%] top-[34%] aspect-square w-[37%] rounded-full blur-3xl" style={{ background: 'var(--glow-1)' }} />
          <div className="absolute right-[18.5%] top-[28%] aspect-square w-[37%] rounded-full blur-3xl" style={{ background: 'var(--glow-2)' }} />
        </div>
        {/* A costura diagonal da marca atravessa o hero (desliza da esquerda ao abrir) */}
        <svg aria-hidden="true" className="hero-glow absolute inset-y-0 left-1/2 h-full w-screen -translate-x-1/2" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="hero-costura">
              <stop offset="0" style={{ stopColor: 'var(--accent)' }} stopOpacity="0" />
              <stop offset=".3" style={{ stopColor: 'var(--accent)' }} />
              <stop offset=".7" style={{ stopColor: 'var(--accent)' }} />
              <stop offset="1" style={{ stopColor: 'var(--accent)' }} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon className="seam-slide" points="0,74 100,30 100,31.2 0,75.2" fill="url(#hero-costura)" opacity=".6" />
        </svg>
        {/* A parte de baixo dos telemóveis esbate-se: o corte é intencional */}
        <div className="hero-fade absolute inset-x-0 -top-8 bottom-0 pt-8">
          <div className="slide-from-left absolute left-[17%] top-[calc(9%+2rem)] w-[36%]">
            <PhoneRender line={product.line} lenses={lensCount(product)} color={color} side="back" uid="hero-traseira" shadow={false} className="w-full -rotate-10 drop-shadow-2xl" />
          </div>
          <div className="slide-from-right absolute left-[46%] top-[calc(3%+2rem)] w-[36%]">
            <PhoneRender line={product.line} lenses={lensCount(product)} color={color} side="front" uid="hero-frente" shadow={false} className="w-full rotate-10 drop-shadow-2xl" />
          </div>
        </div>
        <p className="absolute bottom-3 right-4 z-10 rounded-full bg-bg/80 px-2 py-0.5 text-xs text-muted">Render ilustrativo</p>
      </div>
    </section>
  );
}
