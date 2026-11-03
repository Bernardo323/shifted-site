'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { esg, featureCopy, markets, products, type FeatureId, type Product } from '@/data/shifted';
import { recycling, repairability, repairService } from '@/lib/esg-copy';
import { formatNumber } from '@/lib/format';
import { levelLabel } from '@/lib/levels';
import { MIN_COLUMNS, maxColumns, parseSelection } from '@/lib/compare';
import { getProduct, indexShare, lensCount, marketIds, productHref, productSegments, productsByPerformance, shortName } from '@/lib/products';
import { Icon } from '../Icon';
import { PhoneRender } from '../PhoneRender';
import { Price } from '../Price';
import { IndexValue } from '../product/IndexValue';
import { Stars } from '../Stars';

// `shared`: decisão da empresa, igual em todos os modelos (uma só célula)
type Row = { label: string; cell: (product: Product) => ReactNode; key: (product: Product) => string; shared?: boolean };
type Group = { title: string; rows: Row[] };

const indexRow = (label: string, pick: (product: Product) => number): Row => ({
  label,
  key: (product) => String(pick(product)),
  cell: (product) => (
    <>
      <IndexValue value={pick(product)} className="text-2xl font-bold" />
      <span aria-hidden="true" className="mt-2 block h-1.5 max-w-40 rounded-full bg-surface-2 ring-1 ring-line">
        <span className="block h-full rounded-full bg-(--line-accent-ink)"
          style={{ width: `${indexShare(pick(product)) * 100}%` }} />
      </span>
    </>
  ),
});

const GROUPS: Group[] = [
  {
    title: 'Preço e linha',
    rows: [
      ...marketIds.filter((id) => products.some((product) => product.price[id] !== null)).map((id): Row => ({
        label: `Preço na ${markets[id].name}`,
        key: (product) => String(product.price[id]),
        cell: (product) => <Price value={product.price[id]} className="text-xl font-bold" />,
      })),
      { label: 'Linha', key: (product) => product.line, cell: (product) => `Linha ${product.line}` },
    ],
  },
  {
    title: 'Desempenho e autonomia',
    rows: [
      { label: 'Desempenho', key: (p) => levelLabel('performance', p.performance), cell: (p) => <span className="font-semibold">{levelLabel('performance', p.performance)}</span> },
      { label: 'Autonomia', key: (p) => levelLabel('battery', p.battery), cell: (p) => <span className="font-semibold">{levelLabel('battery', p.battery)}</span> },
    ],
  },
  {
    title: 'Características',
    rows: (Object.keys(featureCopy) as FeatureId[]).map((feature): Row => ({
      label: featureCopy[feature],
      key: (product) => String(product.features.includes(feature)),
      cell: (product) => product.features.includes(feature)
        ? <><Icon name="check" className="size-6 text-(--line-accent-ink)" /><span className="sr-only">Sim</span></>
        : <><Icon name="dash" className="size-6 text-muted" /><span className="sr-only">Não</span></>,
    })),
  },
  {
    title: 'Para quem é',
    rows: [{
      label: 'Pensado para',
      key: (product) => product.segments.join(),
      cell: (product) => (
        <ul className="grid gap-1">
          {productSegments(product).map((segment, index) => <li key={segment.id} className={index === 0 ? 'font-semibold' : 'text-muted'}>{segment.copy}</li>)}
        </ul>
      ),
    }],
  },
  {
    title: 'Responsabilidade e assistência',
    rows: [
      {
        label: 'Fornecedor',
        shared: true,
        key: () => `${esg.supplier.qualityStars}-${esg.supplier.sustainabilityStars}`,
        cell: () => <><Stars value={esg.supplier.qualityStars} /> qualidade<br /><Stars value={esg.supplier.sustainabilityStars} /> sustentabilidade</>,
      },
      { label: 'Reciclagem', shared: true, key: () => recycling.label, cell: () => recycling.text },
      {
        label: 'Reparações',
        shared: true,
        key: () => repairService.label + (repairability?.label ?? ''),
        cell: () => <>{repairService.text}{repairability && <> Reparabilidade e suporte de software: {repairability.label} do simulador.</>}</>,
      },
    ],
  },
  {
    title: 'Mercados',
    rows: [{ label: 'Onde se vende', key: (p) => p.markets.join(), cell: (p) => p.markets.map((id) => markets[id].name).join(', ') }],
  },
  {
    title: 'Ficha técnica',
    rows: [
      indexRow('Índice de desempenho', (product) => product.performance),
      indexRow('Índice de autonomia', (product) => product.battery),
      { label: 'Design no simulador', key: (p) => p.simulatorDesign, cell: (p) => p.simulatorDesign },
    ],
  },
];

// Lê ?modelos= do URL; tem de estar dentro de <Suspense> (exportação estática)
export function ComparatorFromUrl() {
  const param = useSearchParams().get('modelos');
  return <Comparator selected={parseSelection(param)} interactive />;
}

// 2 ou 3 modelos lado a lado (SPEC, secção 5). Sem vencedores: nada se deduz do preço.
// Sem `interactive` (HTML estático, antes de ler o URL) mostra a escolha por omissão.
export function Comparator({ selected = parseSelection(null), interactive = false }: { selected?: string[]; interactive?: boolean }) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const chosen = selected.flatMap((id) => getProduct(id) ?? []);
  const columns = chosen.length;

  const update = (ids: string[]) => {
    if (interactive) window.history.replaceState(null, '', `?modelos=${ids.join(',')}`);
  };
  const choose = (column: number, id: string) => {
    const next = [...selected];
    const other = next.indexOf(id);
    if (other !== -1) next[other] = next[column]; // já estava noutra coluna: trocam de lugar
    next[column] = id;
    update(next);
  };
  const add = () => update([...selected, productsByPerformance.find((product) => !selected.includes(product.id))!.id]);
  const remove = (column: number) => update(selected.filter((_, index) => index !== column));

  const groups = GROUPS.map((group) => ({
    ...group,
    rows: group.rows.filter((row) => !onlyDifferences || new Set(chosen.map(row.key)).size > 1),
  })).filter((group) => group.rows.length);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
          <input type="checkbox" checked={onlyDifferences} onChange={(event) => setOnlyDifferences(event.target.checked)}
            className="size-5 accent-(--primary)" />
          Mostrar só diferenças
        </label>
        {columns < maxColumns && (
          <button type="button" onClick={add} className="btn btn-secondary">Adicionar modelo</button>
        )}
      </div>

      <div role="region" aria-labelledby="tabela-legenda" tabIndex={0} className="compare-scroll relative mt-6 overflow-x-auto rounded-3xl border border-line bg-surface">
        <table className={`w-full table-fixed border-collapse text-left text-sm sm:text-base ${columns > MIN_COLUMNS ? 'min-w-[600px]' : ''}`}>
          <caption id="tabela-legenda" className="sr-only">Comparação de {chosen.map((product) => product.name).join(', ')}</caption>
          <colgroup>
            <col className="w-[30%] sm:w-[26%] lg:w-[22%]" />
            {chosen.map((product) => <col key={product.id} />)}
          </colgroup>
          <thead>
            <tr>
              <td className="compare-label align-bottom">
                <span className="t-label text-muted">Modelos</span>
              </td>
              {chosen.map((product, column) => (
                <td key={product.id} className="px-3 pb-2 pt-4 align-bottom sm:px-5">
                  <div className="flex items-center gap-1">
                    <label htmlFor={`modelo-${column}`} className="sr-only">Modelo na coluna {formatNumber(column + 1)}</label>
                    <select id={`modelo-${column}`} value={product.id} onChange={(event) => choose(column, event.target.value)}
                      className="compare-select min-h-11 w-full min-w-0 rounded-xl bg-surface-2 px-3 font-semibold ring-1 ring-line">
                      {products.map((option) => <option key={option.id} value={option.id}>{shortName(option)}</option>)}
                    </select>
                    {columns > MIN_COLUMNS && (
                      <button type="button" onClick={() => remove(column)} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-surface-2">
                        <Icon name="close" className="size-5" />
                        <span className="sr-only">Tirar o {product.name} da comparação</span>
                      </button>
                    )}
                  </div>
                </td>
              ))}
            </tr>
            <tr className="border-b border-line">
              <td className="compare-label" />
              {chosen.map((product, column) => (
                <th key={product.id} scope="col" data-line={product.line.toLowerCase()} className="px-3 pb-5 pt-2 align-top sm:px-5">
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                    <PhoneRender line={product.line} lenses={lensCount(product)} color={product.colors[0].render} side="back" uid={`comparar-${column}-${product.id}`}
                      shadow={false} className="h-24 w-auto shrink-0 sm:h-28" />
                    <span>
                      <span className="t-label block text-(--line-accent-ink)">Linha {product.line}</span>
                      <Link href={productHref(product)} className="t-h3 block font-bold hover:underline">{product.name}</Link>
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.title}>
              <tr>
                <th scope="rowgroup" colSpan={columns + 1} className="bg-surface-2 px-0 py-3 font-bold">
                  <span className="sticky left-0 px-4 sm:px-5">{group.title}</span>
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-t border-line first:border-t-0">
                  <th scope="row" className="compare-label py-4 align-top font-semibold">{row.label}</th>
                  {row.shared ? (
                    <td colSpan={columns} className="px-3 py-4 align-top sm:px-5">
                      {row.cell(chosen[0])}
                      <span className="mt-1 block text-sm text-muted">Igual em todos os modelos.</span>
                    </td>
                  ) : chosen.map((product) => (
                    <td key={product.id} data-line={product.line.toLowerCase()} className="px-3 py-4 align-top sm:px-5">{row.cell(product)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
          {!groups.length && (
            <tbody>
              <tr><td colSpan={columns + 1} className="px-5 py-8 text-center text-muted">Os modelos escolhidos são iguais em tudo o que comparamos.</td></tr>
            </tbody>
          )}
        </table>
      </div>
      <p className="mt-4 text-sm text-muted">Índices do simulador CESIM. O máximo possível sobe com o investimento em I&amp;D.</p>
    </div>
  );
}
