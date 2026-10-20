import { esg } from '@/data/shifted';
import { formatNumber } from '@/lib/format';
import { ButtonLink } from '../Button';
import { Icon } from '../Icon';
import { Stars } from '../Stars';

const RECYCLING = { interna: 'Programa próprio de recolha e reciclagem dos nossos telemóveis.' } as const;
const PERSONAL_DATA = { 'nao-recolhe': 'Não recolhemos dados pessoais. Este site também não.' } as const;

export function ResponsibilityFacts() {
  return (
    <section aria-labelledby="factos-titulo" className="bg-surface-2 py-20 md:py-28">
      <div className="container-site">
        <h2 id="factos-titulo" className="t-h2">Responsabilidade, em factos</h2>
        <p className="t-lead mt-3 max-w-[52ch] text-muted">Só o que decidimos e podemos mostrar. As estrelas são a classificação do simulador CESIM.</p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="card p-6">
            <Icon name="award" className="size-7 text-accent-ink" />
            <h3 className="t-h3 mt-4">Fornecedor</h3>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="t-label text-muted">Qualidade</dt>
                <dd className="mt-1 text-4xl font-bold"><Stars value={esg.supplier.qualityStars} /></dd>
              </div>
              <div>
                <dt className="t-label text-muted">Sustentabilidade</dt>
                <dd className="mt-1 text-4xl font-bold"><Stars value={esg.supplier.sustainabilityStars} /></dd>
              </div>
            </dl>
          </li>
          <li className="card p-6">
            <Icon name="recycle" className="size-7 text-accent-ink" />
            <h3 className="t-h3 mt-4">Reciclagem</h3>
            <p className="mt-3 text-muted">{RECYCLING[esg.recycling as keyof typeof RECYCLING]}</p>
          </li>
          <li className="card p-6">
            <Icon name="people" className="size-7 text-accent-ink" />
            <h3 className="t-h3 mt-4">Pessoas</h3>
            <p className="mt-3">
              <span className="num text-4xl font-bold">{formatNumber(esg.laborPolicies.length)}</span>
              <span className="ml-2 font-semibold">políticas laborais</span>
            </p>
            <ul className="mt-3 grid gap-1 text-sm text-muted">
              {esg.laborPolicies.map((policy) => <li key={policy}>{policy}</li>)}
            </ul>
          </li>
          <li className="card p-6">
            <Icon name="privacy" className="size-7 text-accent-ink" />
            <h3 className="t-h3 mt-4">Privacidade</h3>
            <p className="mt-3 text-muted">{PERSONAL_DATA[esg.personalData as keyof typeof PERSONAL_DATA]}</p>
          </li>
        </ul>

        <ButtonLink href="/sustentabilidade" variant="text" className="mt-8">
          Ver tudo sobre sustentabilidade <Icon name="arrow" className="size-5" />
        </ButtonLink>
      </div>
    </section>
  );
}
