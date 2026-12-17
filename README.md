# Shifted: smartphone brand website

**Live:** https://shifted-site.vercel.app

Website for Shifted, the smartphone brand my team ran in the CESIM Marketing simulator (Marketing course, ESGHT, University of Algarve, 2026/27). We finished 1st in all five rounds against seven other teams, and the course project was graded 20/20.

The site has a product catalogue, sustainability (ESG) results, investor results for each round and a demo store. All the figures come from one data file, `src/data/shifted.ts`.

**Built with:** Next.js, TypeScript, Tailwind CSS and a static export on Vercel. I built it with Claude Code.

Academic project: Shifted is not a real company and the store does not sell anything.

---

# Shifted — site da marca

Site da Shifted, a marca de smartphones criada no simulador CESIM Marketing (UC de Marketing, ESGHT/UAlg, 2026/27).
Projeto académico: a loja é de demonstração e o site não recolhe dados. A especificação completa está no [SPEC.md](SPEC.md).

O site está publicado na Vercel. Cada commit no `main` publica uma versão nova sozinho, em um ou dois minutos.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm ci` | instala as dependências (uma vez, ou depois de mudarem) |
| `npm run dev` | servidor local em http://localhost:3000, para trabalhar |
| `npm run build` | exportação estática para `out/` |
| `npm run lint` | verificação do código |
| `npm run capturas -- / /telemoveis` | capturas Playwright em `capturas/` (depois do build) |
| `npm run og` | regenera a imagem Open Graph (`public/og.png`) |

## Como atualizar os números depois de cada jogada

Todos os números, produtos, mercados e opções ESG vivem num só ficheiro: `src/data/shifted.ts`. Não é preciso mexer em mais nada: as páginas leem tudo daí.

### Passo a passo no GitHub

1. Abre o repositório no GitHub e entra em `src` → `data` → `shifted.ts`.
2. Carrega no lápis (**Edit this file**), no canto superior direito do ficheiro.
3. Faz as alterações da lista abaixo. Para encontrar cada campo, usa Ctrl+F (Cmd+F no Mac) e procura o nome, por exemplo `id: 'J2'`.
4. Carrega em **Commit changes…**, escreve uma mensagem curta (por exemplo, "Resultados da J2"), deixa marcado **Commit directly to the main branch** e confirma.
5. Espera um ou dois minutos e abre o site. Na página do commit aparece um ✓ verde quando a Vercel acabar.

Se aparecer um ✗ vermelho, a versão nova tem um erro (quase sempre uma vírgula ou uma aspa em falta) e o site continua com a versão anterior, sem estragos. Abre o ficheiro outra vez, corrige e faz novo commit.

### Regras de escrita no ficheiro

- Decimais com **ponto**, não vírgula: `12.77`, `16.9`. O site mostra-os em PT-PT (12,77 €; 16,9%).
- Sem espaços nem pontos de milhar: `81647000`, não `81 647 000`.
- Negativos com o hífen do teclado: `-1084000`. O site mostra "−1,1 M€".
- Um valor que ainda não existe fica `null`. O site mostra "Em breve" ou esconde o bloco; nunca escrever `0` no lugar de um valor desconhecido.
- Textos entre plicas: `'Assim.'`. Se o texto tiver uma plica, escreve `\'`.

### O que preencher em cada jogada

Os exemplos são os valores reais da J1, que já estão no ficheiro: na jogada nova, troca os `null` pelos valores do CESIM no mesmo formato.

1. **Resultados da jogada**, em `rounds`, no bloco da jogada (`id: 'J2'`, por exemplo). Na J1 ficou assim:
   ```ts
   sharePrice: 12.77, revenue: 81647000, netProfit: -1084000, rd: 10000000, rank: 1,
   unitsBySegment: { europa: { C: 6.11, NM: 65.81, SC: 8.37, E: 57.29 }, asia: null } },
   ```
   Preço da ação em euros; receita (vendas de telemóveis mais reparações), resultado líquido e I&D em euros; `rank` é a posição pelo preço da ação (1 a 8); vendas por segmento em **milhares** de unidades.
2. **Resumo da estratégia**, no mesmo bloco, em `strategy: '…'` (para a jogada seguinte, quando a decidirem). A etiqueta "Novo" passa sozinha para os modelos lançados nessa jogada (`launchedIn`) e sai dos outros.
3. **Mercados**, em `markets`, no `byRound` de cada mercado. Troca o `null` da jogada por um bloco como o da J1:
   ```ts
   byRound: { J1: { units: 137580, revenue: 81647000, marketShare: 16.9 }, J2: null, J3: null, J4: null },
   ```
   Unidades vendidas, receita em euros e quota em percentagem (16.9 quer dizer 16,9%).
4. **Avaliação ESG**, em `esg.scoresByRound`: troca o `null` da jogada por um bloco completo, como o da J1:
   ```ts
   J1: { E: 5.65, S: 7.93, G: 7.39, longevidade: 6.27, designEmbalagem: 3.28, producao: 7.38, reputacao: 5.99 },
   ```
   A `reputacao` é a pontuação ESG global que aparece em Sustentabilidade e nos Investidores.
5. **Certificação**, em `esg.certificationByRound`: `J2: 'prata'` (ou `'bronze'`, `'ouro'`; `null` se não houver). Só quando os resultados a confirmarem.
6. **Reparabilidade**, em `esg.repairabilityByRound`: `J3: 'substancial'` (níveis: `'baixa'`, `'mediocre'`, `'substancial'`, `'elevada'`). O texto de Sustentabilidade muda sozinho.
7. **Preços, índices e características**, em `products`, quando mudarem numa jogada: `price: { europa: 569, asia: null }`, `performance`, `battery` e `features`.
8. **Ásia**: quando entrarmos, em `markets.asia`, muda `status: 'planeado'` para `status: 'ativo'` e `since: null` para a jogada (`since: 'J3'`). Nos produtos que lá se vendem, junta `'asia'` a `markets` e o preço em `price.asia`.
9. **Endereço e equipa**: `site.url` já tem o endereço público (é o do QR code em Quem somos). `team` fica `null` até haver nomes autorizados; depois, `[{ name: 'Nome Apelido' }, …]`.
10. **Plano do Ano 5**, em `nextYear`, quando o decidirem: troca o `null` do fim por `{ title: 'Título do plano', points: ['Primeiro ponto.', 'Segundo ponto.'] }`. Aparece no fim da linha do tempo da estratégia, em Quem somos.

### Modelo novo

1. Em `products`, copia o bloco inteiro de um modelo (de `{ id:` até ao `] },` das cores) e cola-o antes do `];` final.
2. Muda `id` (minúsculas e hífenes: `'shifted-lite'`; é o endereço da página), `name`, `tagline`, `performance`, `battery`, `features`, `price`, `markets` e `segments` (o principal primeiro).
3. A `line` vem do design no simulador: Desportivo → `'Sport'`, Vanguarda → `'Avant'`, Clássico → `'Classic'`. Põe o mesmo design em `simulatorDesign`.
4. `launchedIn` é a jogada do lançamento (`'J3'`).
5. Nas `colors`, apaga as três cores copiadas e cola as três de `spareColors` (Azeitona, Pérola e Bordéus). A primeira é a cor por omissão.
6. Commit. A página do modelo, o catálogo e o comparador aparecem sozinhos.

Quando a competência de I&D subir, revê os limiares de `levels` para cada modelo manter o seu papel (SPEC, secção 4).

## Como abrir o site sem internet

Para o caso de a sala não ter rede. É preciso o [Node.js](https://nodejs.org) (versão LTS) no computador.

**Antes da aula, com internet:**

1. Descarrega o projeto (no GitHub: **Code** → **Download ZIP**, e descompacta) ou faz `git clone`.
2. Abre um terminal na pasta do projeto e corre:
   ```bash
   npm ci
   ```
   ```bash
   npm run build
   ```
   Fica tudo em `out/`, com as fontes e o mapa incluídos.
3. Corre uma vez `npx serve out` e fecha com Ctrl+C: assim o `serve` fica guardado no computador e funciona depois sem rede.

**Na aula, sem internet:**

1. Na pasta do projeto:
   ```bash
   npx serve out
   ```
2. Abre http://localhost:3000 no browser. Para o projetor, abre http://localhost:3000/?apresentacao=1.

Abrir `out/index.html` com duplo clique não funciona (o browser bloqueia os ficheiros do site); usa sempre o `serve`. O QR code de Quem somos aponta para o site público, por isso só funciona nos telemóveis com rede.

## Modo apresentação

Com `?apresentacao=1` no fim do endereço: tema claro forçado e letra maior. No Início, as setas do teclado (ou Page Up / Page Down) passam de secção em secção. O modo mantém-se ao mudar de página, até carregar em **Sair** ou fechar o separador.

O aviso "Modo apresentação · Sair" aparece 4 segundos e depois esconde-se, para não ficar no projetor. Volta quando levas o rato ao canto inferior esquerdo, quando carregas em Esc ou quando lá chegas com o Tab.
