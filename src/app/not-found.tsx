import type { Metadata } from 'next';
import { ButtonLink } from '@/components/Button';
import { LinePanel } from '@/components/LinePanel';
import { Logo } from '@/components/Logo';

export const metadata: Metadata = { title: 'Página não encontrada' };

export default function NotFound() {
  return (
    <section aria-labelledby="erro-titulo" className="container-site py-10 md:py-16">
      <LinePanel className="px-6 py-16 md:px-16 md:py-24">
        <Logo variant="symbol" className="absolute right-0 top-1/2 hidden h-[130%] max-h-80 w-auto -translate-y-1/2 opacity-20 lg:block" />
        <div className="max-w-[44ch]">
          <p className="t-label inline-block rounded-full border border-(--line-accent) px-3 py-1 text-(--line-accent)">Página não encontrada</p>
          <h1 id="erro-titulo" className="t-h1 mt-6">Esta página não existe</h1>
          <p className="t-lead mt-5">O endereço pode estar errado ou a página mudou de sítio. Recomeça pelo Início ou vê os nossos telemóveis.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="coral">Ir para o Início</ButtonLink>
            <ButtonLink href="/telemoveis" variant="secondary" className="text-(--on-line) hover:bg-white/10">Ver os telemóveis</ButtonLink>
          </div>
        </div>
      </LinePanel>
    </section>
  );
}
