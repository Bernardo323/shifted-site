import Link from 'next/link';
import { brand } from '@/data/shifted';
import { Logo } from './Logo';
import { NAV } from './nav';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-site grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_auto] md:py-16">
        <div>
          <Logo className="h-8 w-auto" title="Shifted" />
          <p lang="en" className="mt-5 font-bold">{brand.slogan.en}</p>
          <p className="text-muted">{brand.slogan.pt}</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="grid gap-1 sm:grid-cols-2 md:grid-cols-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block rounded-md py-1.5 font-semibold text-ink/85 hover:text-ink hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <ThemeToggle />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-2 py-6 text-sm md:flex-row md:items-start md:justify-between md:gap-12">
          <p className="max-w-[110ch] text-muted">
            Projeto académico. A Shifted é uma marca criada por estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve,
            na unidade curricular de Marketing, no simulador CESIM Marketing. Não é uma empresa real: a loja é de demonstração e não recolhemos dados.
          </p>
          <Link href="/privacidade" className="inline-block shrink-0 self-start rounded-md py-1 font-semibold text-ink/85 hover:text-ink hover:underline md:-mt-1">
            Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
