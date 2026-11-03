import { markets, rounds, type MarketId } from '@/data/shifted';
import { MarketMap } from '@/components/markets/MarketMap';
import { formatEuro, formatNumber, formatPercent } from '@/lib/format';
import { worldMap } from '@/lib/map';
import { pageMetadata } from '@/lib/metadata';
import { roundTitle } from '@/lib/rounds';

const text = 'O mapa dos mercados onde vendemos e dos que vêm a seguir, com as vendas e a quota de cada jogada.';

export const metadata = pageMetadata('Onde estamos', text, '/onde-estamos');

const marketIds = Object.keys(markets) as MarketId[];
const emBreve = <span className="text-muted">Em breve</span>;

export default function OndeEstamosPage() {
  return (
    <>
      <section aria-labelledby="onde-estamos-titulo" className="container-site pt-10 md:pt-16">
        <h1 id="onde-estamos-titulo" className="t-h1">Onde estamos</h1>
        <p className="t-lead mt-4 max-w-[56ch] text-muted">{text}</p>
      </section>

      <section aria-label="Mapa dos mercados" className="container-site py-12 md:py-16">
        <MarketMap map={worldMap} />
        <p className="mt-4 text-sm text-muted">Regiões ilustrativas: no simulador, a Europa e a Ásia são dois mercados, sem países.</p>

        {/* Alternativa em texto ao mapa */}
        <details className="card mt-6 p-6 md:p-8">
          <summary className="cursor-pointer font-bold">Ver os dados do mapa em tabela</summary>
          <div className="mt-6 overflow-x-auto">
            <table className="num w-full min-w-[32rem] text-left">
              <caption className="sr-only">Unidades vendidas, receita e quota de mercado por mercado e por jogada</caption>
              <thead className="t-label text-muted">
                <tr className="border-b border-line">
                  <th scope="col" className="py-3 pr-4">Jogada</th>
                  <th scope="col" className="py-3 pr-4">Unidades vendidas</th>
                  <th scope="col" className="py-3 pr-4">Receita</th>
                  <th scope="col" className="py-3">Quota de mercado</th>
                </tr>
              </thead>
              {marketIds.map((id) => {
                const market = markets[id];
                return (
                  <tbody key={id}>
                    <tr>
                      <th scope="rowgroup" colSpan={4} className="pb-2 pt-6 font-bold">{market.name}</th>
                    </tr>
                    {market.status !== 'ativo' ? (
                      <tr className="border-t border-line">
                        <td colSpan={4} className="py-3 text-muted">Brevemente: ainda não vendemos neste mercado.</td>
                      </tr>
                    ) : rounds.map((round, index) => {
                      const metrics = market.byRound[round.id];
                      const before = market.since !== null && index < rounds.findIndex((item) => item.id === market.since);
                      return (
                        <tr key={round.id} className="border-t border-line">
                          <th scope="row" className="py-3 pr-4 font-semibold">{roundTitle(round.id)}</th>
                          {before ? <td colSpan={3} className="py-3 text-muted">Ainda não vendíamos neste mercado.</td> : metrics ? (
                            <>
                              <td className="py-3 pr-4">{metrics.units === null ? emBreve : formatNumber(metrics.units)}</td>
                              <td className="py-3 pr-4">{metrics.revenue === null ? emBreve : formatEuro(metrics.revenue)}</td>
                              <td className="py-3">{metrics.marketShare === null ? emBreve : formatPercent(metrics.marketShare)}</td>
                            </>
                          ) : <td colSpan={3} className="py-3">{emBreve}</td>}
                        </tr>
                      );
                    })}
                  </tbody>
                );
              })}
            </table>
          </div>
        </details>
      </section>
    </>
  );
}
