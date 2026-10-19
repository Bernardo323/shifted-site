# Shifted — especificação do site da marca

Versão 1 · 19/10/2026 · As secções 4 e 6 (produtos e dados) são revistas depois das decisões da J1.

## 0. Contexto

A Shifted é uma marca de smartphones criada por uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, na unidade curricular de Marketing (2026/27), dentro do simulador CESIM Marketing. A empresa existe no simulador: tem produtos, preços, mercados, decisões de sustentabilidade, resultados por jogada (J1 a J4) e um plano para o Ano 5. Compete com outras seis empresas.

Este site é a montra dessa empresa. Vai ser mostrado na apresentação final do trabalho, num projetor de 1920×1080, e aberto pela docente e pelos colegas no telemóvel através de um QR code. Tem de parecer o site de uma marca premium a sério, com catálogo, páginas de produto, sustentabilidade, mercados, investidores e quem somos. Tudo funciona menos a compra.

O site é também uma decisão de marketing. O estudo de mercado do simulador mostra uma tendência forte para a compra online em todos os segmentos; na Europa, 40% dos clientes Na moda já compram online. Por isso cada página tem de ser coerente com o posicionamento e com as decisões reais da empresa.

## 1. Requisitos não negociáveis

1. **Língua.** PT-PT em todo o texto visível. Slogan principal em inglês, "The world shifted. Did you?"; versão portuguesa, "A mudança está nas tuas mãos".
2. **Sem compras reais.** "Adicionar ao carrinho" funciona (carrinho lateral guardado em `localStorage`). "Finalizar compra" abre sempre este aviso: "Loja de demonstração. A Shifted é uma marca criada por estudantes na UC de Marketing da ESGHT/UAlg, no simulador CESIM. As compras estão desativadas e não recolhemos dados." Sem formulários de pagamento; nunca pedir nome, email ou morada.
3. **Uma única fonte de dados.** Números, produtos, mercados, jogadas e opções ESG vivem só em `src/data/shifted.ts`, com tipos TypeScript. Um valor desconhecido é `null` e a interface mostra "Em breve" ou esconde o bloco, nunca "0" nem "NaN".
4. **Nada inventado.** Números só do ficheiro de dados. Sem especificações técnicas (mAh, GHz, megapíxeis, nm): usar os níveis da secção 4. Sem testemunhos, avaliações ou citações de clientes.
5. **Sem marcas alheias.** Nenhum logótipo, nome ou fotografia de outros fabricantes. Existe uma marca alemã real, SHIFT (SHIFTphone), também de telemóveis sustentáveis: o logótipo, as cores e a tipografia da Shifted não se podem parecer com os dela. Do simulador, não mostrar nomes de equipas nem de produtos concorrentes, só agregados (médias do mercado, quotas).
6. **Imagens próprias.** Os telemóveis são renders feitos no código (SVG/CSS), coerentes com a linha de cada modelo (Sport, Avant). Sem 3D.
7. **Honestidade.** Aviso académico discreto no rodapé de todas as páginas, explicado em Quem somos. `<meta name="robots" content="noindex, nofollow">` em todas as páginas. Sem analytics nem cookies de rastreio: a marca promete que não recolhe dados pessoais, e o site também não recolhe.
8. **Qualidade.** WCAG 2.1 AA; responsivo de 390 px a 1920 px; modo claro e escuro; `prefers-reduced-motion` respeitado; Lighthouse ≥ 90 em Desempenho, Acessibilidade e Boas práticas (o SEO fica abaixo de propósito, por causa do `noindex`); zero erros na consola.
9. **Funciona sem internet** depois de construído (exportação estática em `out/`), para o caso de a sala não ter rede. Sem pedidos a serviços externos em tempo de execução; fontes e mapa incluídos no projeto.

## 2. Stack

- Next.js (App Router) com TypeScript, `output: 'export'` e `images: { unoptimized: true }`.
- Tailwind CSS; Motion (Framer Motion) para animações; Recharts para gráficos.
- Mapa em SVG próprio com d3-geo + topojson-client + world-atlas (TopoJSON incluído no projeto). Evitar o react-simple-maps, que pode dar conflitos de dependências com React 19.
- qrcode.react para o QR code. Fontes incluídas no projeto (por exemplo pacotes @fontsource), sem pedidos ao Google Fonts.
- Sem backend, base de dados ou chaves de API. Outras dependências só depois de perguntar.
- Git desde o primeiro minuto; um commit no fim de cada etapa.

## 3. Identidade visual

- **Nome:** Shifted. **Posicionamento:** premium, desempenho de topo e responsabilidade.
- **Ideia gráfica:** "shift" é mudança de estado: camadas ligeiramente desalinhadas, um traço diagonal, transições que deslizam. Elegante, não ruidoso.
- **Cores, tipografia e logótipo:** na E1, três direções visuais (paleta com contraste AA verificado, par tipográfico com fontes de licença livre, logótipo em SVG, exemplo do hero) num único ficheiro `prototipos/direcoes.html`. Espera pela minha escolha.
- **Tom de voz:** confiante, claro e honesto. Frases curtas. Nada de superlativos vazios.

## 4. Produtos (versão J1, a confirmar)

| Campo | Shifted Pro | Shifted Ultra |
| --- | --- | --- |
| Design no simulador → linha | Desportivo → linha Sport | Vanguarda → linha Avant |
| Índice de desempenho (0-100) | 80 | 96 |
| Índice de autonomia (0-100) | 70 | 55 |
| Características (as 5 do simulador) | Câmara, Memória, Resolução do ecrã, Ecrã resistente, Segurança | as mesmas cinco |
| Preço Europa | 499 € | 499 € |
| Mercados | Europa | Europa |
| Segmentos (principal primeiro) | Entusiastas, Na moda | Na moda, Entusiastas |
| Ideia de produto | Potência e autonomia em equilíbrio | O nosso telemóvel mais rápido, com um design que não passa despercebido |

**Índices em linguagem de cliente.** Mostrar o nível; o índice aparece só na ficha técnica ("Índice de desempenho 96/100, simulador CESIM").

| Índice | Desempenho | Autonomia |
| --- | --- | --- |
| 90 ou mais | Desempenho máximo | Autonomia máxima |
| 75 a 89 | Desempenho muito alto | Autonomia muito alta |
| 60 a 74 | Desempenho alto | Autonomia alta |
| abaixo de 60 | Desempenho equilibrado | Autonomia equilibrada |

**Características e segmentos na interface.** Usar os nomes de cliente de `featureCopy` e `segmentCopy` (secção 6), nunca os nomes técnicos. Os nomes técnicos (Entusiastas, Na moda...) só aparecem em Investidores e na linha do tempo da estratégia.

**Cores dos modelos:** podes propor nomes de cores (só estética, sem mudar o preço). Não inventar versões de memória nem preços diferentes.

## 5. Páginas

Cabeçalho comum: logótipo, Telemóveis, Sustentabilidade, Onde estamos, Investidores, Quem somos, Apoio, ícone do carrinho. Rodapé comum: links, aviso académico, botão de modo claro/escuro.

1. **Início (`/`)**: hero com o modelo de topo e o slogan; três pilares (Desempenho sem atalhos, Feito com responsabilidade, Design que se nota); modelos em destaque; faixa de sustentabilidade com factos reais do ficheiro de dados; chamada final para o catálogo.
2. **Telemóveis (`/telemoveis`)**: cartões dos modelos (render, nome, linha, níveis, preço, "Ver modelo", "Comparar"). Preparado para até 6 modelos e para filtrar por mercado.
3. **Página de produto (`/telemoveis/[id]`)**: render grande com seletor de cor; preço; "Adicionar ao carrinho"; níveis de desempenho e autonomia; características com ícones; "Para quem é"; a sustentabilidade deste modelo (fornecedor, reciclagem, embalagem); assistência e reparações; ficha técnica com os índices do simulador.
4. **Comparar (`/comparar`)**: tabela lado a lado de 2 ou 3 modelos.
5. **Sustentabilidade (`/sustentabilidade`)**: só as decisões reais: fornecedor e as suas estrelas de qualidade e sustentabilidade, programa de reciclagem, as três políticas laborais, embalagem, privacidade (não recolhemos dados pessoais), pontuação ESG e certificação por jogada (quando houver).
6. **Onde estamos (`/onde-estamos`)**: mapa-mundo plano. Europa realçada como mercado ativo; Ásia em estilo "Brevemente" enquanto o `status` não for `ativo`. Ao passar ou tocar num mercado: unidades vendidas, receita e quota. Seletor de jogada (J1 a J4) que anima a evolução.
7. **Investidores (`/investidores`)**: gráfico do preço da ação por jogada; cartões com receita, resultado líquido, quota e I&D da última jogada; tabela por jogada; vendas por segmento (quando houver dados); posição no ranking ("1.º de 7").
8. **Quem somos (`/quem-somos`)**: a história verdadeira (`brand.origin` e `brand.originLine`); missão, visão, valores; declaração de posicionamento; "A nossa estratégia, jogada a jogada" (linha do tempo com o resumo de cada jogada, de `rounds[].strategy`); equipa só com os nomes que autorizarem; QR code para abrir o site no telemóvel.
9. **Apoio (`/apoio`)**: perguntas frequentes sobre reparações, reciclagem, entregas e a loja de demonstração, coerentes com a secção 7.
10. **404** com a identidade da marca.

**Modo apresentação:** com `?apresentacao=1`, letra maior, animações curtas e navegação por teclado (setas para avançar entre as secções do Início).

## 6. Dados (`src/data/shifted.ts`)

Cria os tipos e começa com estes valores. Tudo o que é resultado fica `null` até termos as jogadas.

```ts
export type Round = 'J1' | 'J2' | 'J3' | 'J4';
export type MarketId = 'europa' | 'asia';

export type RoundMetrics = {
  units: number | null;        // unidades vendidas
  revenue: number | null;      // euros
  marketShare: number | null;  // percentagem
};

export const competition = { teams: 7 };

export const brand = {
  name: 'Shifted',
  slogan: { en: 'The world shifted. Did you?', pt: 'A mudança está nas tuas mãos' },
  origin: 'A Shifted nasceu em outubro de 2026, numa sala de aula. É a empresa de uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, criada na unidade curricular de Marketing, no simulador CESIM Marketing.',
  originLine: 'A Shifted não existe fora do simulador. As decisões, sim: cada preço, cada fornecedor e cada política foram escolhidos por nós e postos à prova contra seis empresas concorrentes.',
  mission: 'Criar smartphones de alto desempenho que durem e pesem menos no planeta.', // rascunho
  vision: 'Mostrar que tecnologia de topo e responsabilidade podem andar juntas, na Europa e, a seguir, na Ásia.', // rascunho
  values: ['Desempenho sem atalhos', 'Responsabilidade na cadeia de fornecimento', 'Respeito pelas pessoas', 'Privacidade', 'Transparência'], // rascunho
  positioning: 'Para quem exige desempenho de topo e um design que se nota, a Shifted é a marca premium que junta tecnologia de ponta a uma cadeia de fornecimento responsável.', // rascunho
};

export const featureCopy = {
  camara: 'Câmara avançada',
  memoria: 'Mais memória',
  'resolucao-ecra': 'Ecrã de alta resolução',
  'ecra-resistente': 'Ecrã resistente',
  seguranca: 'Segurança reforçada',
};

export const segmentCopy = {
  entusiastas: 'Para quem vive a tecnologia',
  'na-moda': 'Para quem dita tendências',
  conservadores: 'Para quem quer o essencial bem feito',
  'socialmente-conscientes': 'Para quem escolhe com consciência',
};

export const products = [
  { id: 'shifted-pro', name: 'Shifted Pro', line: 'Sport', simulatorDesign: 'Desportivo', performance: 80, battery: 70,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 499, asia: null }, markets: ['europa'], segments: ['entusiastas', 'na-moda'],
    tagline: 'Potência e autonomia em equilíbrio.', launchedIn: 'J1' },
  { id: 'shifted-ultra', name: 'Shifted Ultra', line: 'Avant', simulatorDesign: 'Vanguarda', performance: 96, battery: 55,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 499, asia: null }, markets: ['europa'], segments: ['na-moda', 'entusiastas'],
    tagline: 'O nosso telemóvel mais rápido, com um design que não passa despercebido.', launchedIn: 'J1' },
];

export const esg = {
  supplier: { name: 'Dallas Instruments', qualityStars: 4.5, sustainabilityStars: 4 }, // estrelas do simulador
  recycling: 'interna',              // programa próprio de recolha e reciclagem
  laborPolicies: ['Regulamentações laborais', 'Relações empresa–sindicatos', 'Quotas em cargos de gestão'],
  packaging: { europa: 'dinamica', asia: null },
  personalData: 'nao-recolhe',
  repairability: 'baixa',            // não prometer reparabilidade alta nem anos de atualizações
  repairService: 'pago',             // há serviço de reparação, pago pelo cliente
  scoreByRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, number | null>,
  certificationByRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, 'bronze' | 'prata' | 'ouro' | null>,
};

export const markets = {
  europa: { status: 'ativo', since: 'J1', countries: [] as string[], // códigos ISO 3166 numéricos do world-atlas, definir na E5
    byRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, RoundMetrics | null> },
  asia: { status: 'planeado', since: null, countries: [] as string[],
    byRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, RoundMetrics | null> },
};

export const rounds = [
  { id: 'J1', deadline: '2026-10-26', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J2', deadline: '2026-11-09', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J3', deadline: '2026-11-16', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J4', deadline: '2026-11-23', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
];
```

Unidades: receita, resultado e I&D em euros; quota em percentagem; preço da ação em euros. Formatar sempre em PT-PT (1 234,5 €; 12,3%).

## 7. O que podemos e não podemos dizer

- **Podemos:** fornecedor com 4,5★ de qualidade e 4★ de sustentabilidade (classificação do simulador); programa próprio de recolha e reciclagem; as três políticas laborais; não recolhemos dados pessoais; serviço de reparação (pago); preços; mercados onde vendemos; os números das jogadas. "Responsável" é a palavra certa para a marca.
- **Não podemos:** "sustentável" como rótulo principal ou "o telemóvel mais verde"; reparabilidade alta ou anos de atualizações garantidos (a reparabilidade está no nível baixo); certificações que não temos; neutralidade carbónica; prémios; testemunhos de clientes; números que não estejam no ficheiro de dados.
- Quando uma decisão mudar numa jogada (certificação ou reparabilidade, por exemplo), o texto muda com ela, a partir do ficheiro de dados.

## 8. Etapas (para e mostra no fim de cada uma)

1. **E1, Plano e direções visuais.** Resumo do que vais construir, dúvidas sobre o SPEC, três direções visuais em `prototipos/direcoes.html`, plano das etapas seguintes. Sem projeto Next.js.
2. **E2, Base.** Projeto Next.js, design system (tokens de cor e tipografia, botões, cartões, ícones), cabeçalho, rodapé, modo claro/escuro, ficheiro de dados e página Início.
3. **E3, Loja.** Catálogo, páginas de produto com renders e seletor de cor, comparador e carrinho de demonstração.
4. **E4, Marca.** Sustentabilidade, Quem somos e Apoio.
5. **E5, Dados vivos.** Onde estamos (mapa com seletor de jogada) e Investidores (gráficos), ligados ao ficheiro de dados.
6. **E6, Acabamento e publicação.** Animações, acessibilidade, Lighthouse, modo apresentação, página 404, exportação estática. Publicação em GitHub + Vercel com deploy automático a cada commit, para os números poderem ser atualizados editando `src/data/shifted.ts` no próprio GitHub. README com "Como atualizar os números depois de cada jogada" e "Como abrir o site sem internet" (`npx serve out`).

**Se for preciso cortar, corta por esta ordem:** modo apresentação; comparador; seletor de cor; página Apoio (passa a uma secção curta em Quem somos); modo escuro. Nunca cortar: aviso académico, ficheiro de dados único, Início, catálogo e páginas de produto, Sustentabilidade, Onde estamos, Investidores, Quem somos, exportação estática.

## 9. Como verificar cada etapa

- `npm run build` e `npm run lint` sem erros.
- Capturas de ecrã com Playwright das páginas novas em 1920×1080 e 390×844, em modo claro e escuro. Olha para elas e corrige antes de me mostrar, no máximo duas rondas de correções por etapa.
- Procurar números escritos fora de `src/data/shifted.ts` e passá-los para lá.
- Na E6: Lighthouse (metas da secção 1) e teste com a rede desligada a partir de `out/`.

## 10. Depois de cada jogada (para o README)

Editar só `src/data/shifted.ts`: preencher as métricas da jogada, o resumo da estratégia, a pontuação ESG e a certificação; mudar a Ásia para `ativo` quando entrarmos; acrescentar produtos novos. O commit publica a nova versão.
