import { brand } from '@/data/shifted';
import { levelLabel } from '@/lib/levels';
import { productHref, topProduct } from '@/lib/products';
import { ButtonLink } from '../Button';
import { PhoneRender } from '../PhoneRender';

// "The world shifted." + "Did you?" — a segunda frase é o momento de marca da página (gradiente).
function splitSlogan(slogan: string) {
  const cut = slogan.indexOf('. ');
  return cut === -1 ? [slogan, ''] : [slogan.slice(0, cut + 1), slogan.slice(cut + 2)];
}

export function Hero() {
  const product = topProduct;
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
        <p className="t-lead mt-5 font-semibold">{brand.slogan.pt}.</p>
        <p className="mt-2 max-w-[44ch] text-muted">{product.tagline}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={productHref(product)}>Ver o {product.name}</ButtonLink>
          <ButtonLink href="/telemoveis" variant="secondary">Ver todos os telemóveis</ButtonLink>
        </div>
      </div>

      <div className="relative mx-auto mt-10 h-[clamp(300px,40vw,540px)] w-full max-w-[900px]">
        <div aria-hidden="true" className="absolute left-[8%] top-[18%] aspect-square w-[52%] rounded-full blur-3xl" style={{ background: 'var(--glow-1)' }} />
        <div aria-hidden="true" className="absolute right-[6%] top-[10%] aspect-square w-[52%] rounded-full blur-3xl" style={{ background: 'var(--glow-2)' }} />
        <div className="slide-from-left absolute left-[17%] top-[9%] w-[36%]">
          <PhoneRender line={product.line} side="back" uid="hero-traseira" className="w-full -rotate-10 drop-shadow-2xl" />
        </div>
        <div className="slide-from-right absolute left-[46%] top-[3%] w-[36%]">
          <PhoneRender line={product.line} side="front" uid="hero-frente" className="w-full rotate-10 drop-shadow-2xl" />
        </div>
        <p className="absolute bottom-3 right-4 z-10 rounded-full bg-bg/80 px-2 py-0.5 text-xs text-muted">Render ilustrativo</p>
      </div>
    </section>
  );
}
