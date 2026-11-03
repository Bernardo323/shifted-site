import { geoCentroid, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, merge } from 'topojson-client';
import type { GeometryCollection, Polygon, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-110m.json';
import { markets, type MarketId } from '@/data/shifted';

// Mapa dos mercados (SPEC, secção 5, página 6), calculado no build a partir do world-atlas 110m incluído no projeto:
// o browser recebe só os caminhos SVG, sem pedidos externos. Os países muito pequenos para esta escala
// (Malta, Hong Kong, Macau, Singapura, Maldivas) não existem no 110m.

export type MapRegion = { id: MarketId; d: string; x: number; y: number };
export type WorldMap = { width: number; height: number; rest: string; regions: MapRegion[] };

const WIDTH = 1000;
const ANTARCTICA = '010';

// Caixa de cada mercado [oeste, sul, leste, norte], em graus: os territórios distantes de um país
// (a Guiana Francesa, por exemplo) ficam fora da região e são desenhados como o resto do mundo
const BOUNDS: Record<MarketId, [number, number, number, number]> = {
  europa: [-32, 27, 50, 82],
  asia: [60, -12, 150, 56],
};

type Countries = GeometryCollection<{ name: string }>;
const topology = world as unknown as Topology<{ countries: Countries }>;
const countries = topology.objects.countries.geometries.filter((country) => country.id !== ANTARCTICA);
const marketIds = Object.keys(markets) as MarketId[];

function inside(id: MarketId, polygon: Polygon) {
  const [west, south, east, north] = BOUNDS[id];
  const [x, y] = geoCentroid(feature(topology, polygon));
  return x >= west && x <= east && y >= south && y <= north;
}

// Cada polígono vai para o seu mercado (pelo código ISO ou, sem código, pelo nome) ou para o resto do mundo
const parts = { rest: [] as Polygon[], ...Object.fromEntries(marketIds.map((id) => [id, [] as Polygon[]])) } as Record<MarketId | 'rest', Polygon[]>;
for (const country of countries) {
  const code = country.id === undefined ? (country.properties as { name?: string } | undefined)?.name : String(country.id);
  const market = marketIds.find((id) => code !== undefined && markets[id].countries.includes(code));
  const polygons = country.type === 'Polygon' ? [country.arcs] : country.type === 'MultiPolygon' ? country.arcs : [];
  for (const arcs of polygons) {
    const polygon: Polygon = { type: 'Polygon', arcs };
    parts[market && inside(market, polygon) ? market : 'rest'].push(polygon);
  }
}

const projection = geoNaturalEarth1().fitWidth(WIDTH, feature(topology, { type: 'GeometryCollection', geometries: countries }));
const path = geoPath(projection).digits(1);
const shape = (polygons: Polygon[]) => merge(topology, polygons);

export const worldMap: WorldMap = {
  width: WIDTH,
  height: Math.ceil(path.bounds(shape([...parts.rest, ...marketIds.flatMap((id) => parts[id])]))[1][1]),
  rest: path(shape(parts.rest)) ?? '',
  regions: marketIds.map((id) => {
    const region = shape(parts[id]);
    const [x, y] = path.centroid(region);
    return { id, d: path(region) ?? '', x, y };
  }),
};
