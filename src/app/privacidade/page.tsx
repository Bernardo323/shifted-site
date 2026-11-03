import Link from 'next/link';
import type { ReactNode } from 'react';
import type { IconName } from '@/components/Icon';
import { Tile } from '@/components/Section';
import { pageMetadata } from '@/lib/metadata';

const promise = 'A Shifted não recolhe dados pessoais, e este site também não.';

export const metadata = pageMetadata('Privacidade', `${promise} Sem cookies, analytics nem serviços de terceiros.`, '/privacidade');

const link = 'font-semibold text-accent-ink underline underline-offset-4';

// Conteúdo do SPEC (secção 5, página 10): a forma pode mudar, o conteúdo não
const ITEMS: { id: string; icon: IconName; title: string; text: ReactNode }[] = [
  {
    id: 'terceiros',
    icon: 'shield',
    title: 'Sem cookies nem analytics',
    text: 'Não usamos cookies, analytics nem serviços de terceiros, e o site não faz pedidos a outros servidores.',
  },
  {
    id: 'browser',
    icon: 'screen',
    title: 'O que fica no teu browser',
    text: 'O teu browser guarda só o carrinho da loja de demonstração e a escolha de tema (localStorage) e, durante a visita, o modo apresentação (sessionStorage). Nada disto sai do teu dispositivo, e podes apagá-lo nas definições do browser.',
  },
  {
    id: 'alojamento',
    icon: 'lock',
    title: 'Alojamento',
    text: 'Como em qualquer site, o alojamento pode registar dados técnicos dos pedidos, como o endereço IP, por segurança e funcionamento. Não os usamos.',
  },
  {
    id: 'loja',
    icon: 'bag',
    title: 'Loja de demonstração',
    text: 'A loja é de demonstração: não pedimos nome, email, morada nem dados de pagamento.',
  },
  {
    id: 'projeto',
    icon: 'people',
    title: 'Um projeto académico',
    text: (
      <>
        A Shifted é um projeto académico da UC de Marketing da ESGHT, Universidade do Algarve, no simulador CESIM Marketing.
        Lê a história toda em <Link href="/quem-somos" className={link}>Quem somos</Link>.
      </>
    ),
  },
];

export default function PrivacidadePage() {
  return (
    <section aria-labelledby="privacidade-titulo" className="container-site grid gap-10 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
      <div>
        <h1 id="privacidade-titulo" className="t-h1">Privacidade</h1>
        <p className="t-lead mt-5 max-w-[34ch] font-semibold">{promise}</p>
      </div>
      <ul className="grid gap-4">
        {ITEMS.map((item) => (
          <li key={item.id} className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-start md:p-8">
            <Tile icon={item.icon} />
            <div>
              <h2 className="t-h3">{item.title}</h2>
              <p className="mt-2 text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
