# Shifted — especificação do site da marca

Versão 3 · 21/10/2026 · J1 decidida pela equipa: produtos e preços confirmados.

## 0. Contexto

A Shifted é uma marca de smartphones criada por uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, na unidade curricular de Marketing (2026/27), dentro do simulador CESIM Marketing. A empresa existe no simulador: tem produtos, preços, mercados, decisões de sustentabilidade, resultados por jogada (J1 a J4) e um plano para o Ano 5. Compete com outras sete empresas.

Este site é a montra dessa empresa. Vai ser mostrado na apresentação final do trabalho, num projetor de 1920×1080, e aberto pela docente e pelos colegas no telemóvel através de um QR code. Tem de parecer o site de uma marca premium a sério, com catálogo, páginas de produto, sustentabilidade, mercados, investidores e quem somos. Tudo funciona menos a compra.

O site é também uma decisão de marketing. O estudo de mercado do simulador mostra uma tendência forte para a compra online em todos os segmentos; na Europa, 40% dos clientes Na moda preferem comprar online. Por isso cada página tem de ser coerente com o posicionamento e com as decisões reais da empresa.

## 1. Requisitos não negociáveis

1. **Língua.** PT-PT em todo o texto visível. Slogan principal em inglês, "The world shifted. Did you?"; versão portuguesa, "A mudança está nas tuas mãos".
2. **Sem compras reais.** "Adicionar ao carrinho" funciona (carrinho lateral guardado em `localStorage`). "Finalizar compra" abre sempre este aviso: "Loja de demonstração. A Shifted é uma marca criada por estudantes na UC de Marketing da ESGHT/UAlg, no simulador CESIM. As compras estão desativadas e não recolhemos dados." Sem formulários de pagamento; nunca pedir nome, email ou morada.
3. **Uma única fonte de dados.** Números, produtos, mercados, jogadas e opções ESG vivem só em `src/data/shifted.ts`, com tipos TypeScript. Um valor desconhecido é `null` e a interface mostra "Em breve" ou esconde o bloco, nunca "0" nem "NaN".
4. **Nada inventado.** Números só do ficheiro de dados. Sem especificações técnicas (mAh, GHz, megapíxeis, nm): usar os níveis da secção 4. Sem testemunhos, avaliações ou citações de clientes.
5. **Sem marcas alheias.** Nenhum logótipo, nome ou fotografia de outros fabricantes. Existe uma marca alemã real, SHIFT (SHIFTphone), também de telemóveis sustentáveis: o logótipo, as cores e a tipografia da Shifted não se podem parecer com os dela. Do simulador, não mostrar nomes de equipas nem de produtos concorrentes, só agregados (médias do mercado, quotas).
   A SHIFT usa o logótipo "sh↑ft" em minúsculas, com o i trocado por uma seta para cima, branco num círculo preto; o site é preto, branco e cinzento, com fotografias de telemóveis desmontados. Por isso:
   - nunca alterar o i;
   - nunca usar o wordmark só em minúsculas;
   - nunca pôr o logótipo dentro de um círculo;
   - nada de paleta só a preto e branco;
   - nada de imagens de telemóveis desmontados.
6. **Imagens próprias.** Os telemóveis são renders feitos no código (SVG/CSS), coerentes com a linha de cada modelo (Sport, Avant). Sem 3D.
7. **Honestidade.** Aviso académico discreto no rodapé de todas as páginas, explicado em Quem somos. `<meta name="robots" content="noindex, nofollow">` em todas as páginas. Sem analytics nem cookies de rastreio: a marca promete que não recolhe dados pessoais, e o site também não recolhe.
8. **Qualidade.** WCAG 2.1 AA, com `<html lang="pt-PT">`, uma ligação "Saltar para o conteúdo" no topo e anel de foco visível em todos os elementos interativos; responsivo de 390 px a 1920 px; modo claro e modo escuro, ambos obrigatórios (segue o sistema, com botão; o modo apresentação força o claro); `prefers-reduced-motion` respeitado; Lighthouse ≥ 90 em Desempenho, Acessibilidade e Boas práticas (o SEO fica abaixo de propósito, por causa do `noindex`); zero erros na consola.
9. **Funciona sem internet** depois de construído (exportação estática em `out/`), para o caso de a sala não ter rede. Sem pedidos a serviços externos em tempo de execução; fontes e mapa incluídos no projeto.

## 2. Stack

- Next.js (App Router) com TypeScript, `output: 'export'` e `images: { unoptimized: true }`.
- Tailwind CSS; Motion (Framer Motion) para animações; Recharts para gráficos.
- Mapa em SVG próprio com d3-geo + topojson-client + world-atlas (TopoJSON incluído no projeto). Evitar o react-simple-maps, que pode dar conflitos de dependências com React 19.
- qrcode.react para o QR code. Fontes incluídas no projeto com `@fontsource-variable/syne` e `@fontsource-variable/manrope`, sem pedidos ao Google Fonts.
- `playwright` como devDependency, só para as capturas (`npm run capturas`), usando o browser que já existir no ambiente.
- Sem backend, base de dados ou chaves de API. Outras dependências só depois de perguntar.
- Git desde o primeiro minuto; um commit no fim de cada etapa.

## 3. Identidade visual

- **Nome:** Shifted. **Posicionamento:** premium, desempenho de topo e responsabilidade.
- **Ideia gráfica:** "shift" é mudança de estado: camadas ligeiramente desalinhadas, um traço diagonal, transições que deslizam. Elegante, não ruidoso.
- **Direção escolhida na E1: C, Transição** (referência: `prototipos/direcoes.html`, secção C), com os ajustes abaixo para não parecer pouco técnica.
- **Logótipo:** símbolo "S" feito de duas metades desalinhadas (arco de cima em coral, arco de baixo na cor do texto) e o wordmark "Shifted" em Syne Bold, convertido em contornos SVG. O símbolo sozinho serve de favicon, ícone e marca no telemóvel. Escreve-se sempre "Shifted": nunca em maiúsculas, nunca só em minúsculas; "Shift" e "ed" nunca se separam por cor, peso ou espaço. Ver também o requisito 5.
- **Tipografia:** Syne só no logótipo, no H1 e nos H2 (pesos 600–700; o 800 só no slogan do hero). Nunca na navegação, nos botões, no texto corrido nem em números. Tudo o resto em Manrope. Números (preços, índices, tabelas, gráficos) em Manrope com algarismos tabulares. Na ficha técnica, o índice grande (96/100) com rótulos curtos, como num painel de instrumentos.
- **Paleta:** ameixa, coral e lilás; o coral é o acento da marca. Contraste AA verificado:

| Token | Tema escuro | Tema claro |
| --- | --- | --- |
| Fundo | #1D0F29 | #F8F2F5 |
| Cartão | #2B1939 | #FFFFFF |
| Texto | #F8EFF4 | #22122E |
| Texto secundário | #C8B5D1 | #66556E |
| Botão principal (fundo / texto) | #FF8A6B / #1D0F29 | #3B1D54 / #FFFFFF |
| Acento em texto (links) | #FF9C82 | #B6401F |
| Lilás | #CDB4FF | #5B2C8F |
| Gradiente do slogan (texto grande, mínimo 3:1) | #FF9C82 → #CDB4FF | #D2502F → #7A4FC0 |

- **Subpaleta por linha**, com a mesma costura diagonal nas duas:
  - Linha Avant (Ultra): ameixa #4A2468 / #5C2F80 + lilás #CDB4FF (lilás em texto no tema claro: #6B3FA8);
  - Linha Sport (Pro): grafite #26272D / #3A3B43 + coral #FF8A6B (coral em texto no tema claro: #B6401F).
- **Gradiente coral→lilás:** só no slogan do hero e, no máximo, num momento de marca por página. Nunca atrás de texto pequeno nem em gráficos.
- **Gráficos:** a Shifted em coral (#FF8A6B escuro, #D2502F claro), o mercado e as médias em cinzento neutro (#8F8796 / #8A8291), uma 2.ª série em lilás (#CDB4FF / #7A4FC0). Traços com contraste de pelo menos 3:1 sobre o fundo e o cartão.
- **Temas:** o site segue a preferência do sistema, com botão no rodapé. O modo apresentação força o tema claro, porque num projetor o ameixa escuro perde contraste.
- **Renders:** SVG próprios, com a costura diagonal nas duas linhas e o módulo da câmara diferente entre Sport e Avant. Na E3 ganham realismo (reflexo no vidro, brilho no aro). Nunca desmontados nem em vista explodida.
- **Tom de voz:** confiante, claro e honesto. Frases curtas. Nada de superlativos vazios.

## 4. Produtos (J1, decididos a 21/10/2026)

| Campo | Shifted Pro | Shifted Ultra |
| --- | --- | --- |
| Design no simulador → linha | Desportivo → linha Sport | Vanguarda → linha Avant |
| Índice de desempenho (0-100) | 80 | 96 |
| Índice de autonomia (0-100) | 70 | 55 |
| Características (as 5 do simulador) | Câmara, Memória, Resolução do ecrã, Ecrã resistente, Segurança | as mesmas cinco |
| Preço Europa (J1) | 549 € | 579 € |
| Mercados | Europa | Europa |
| Segmentos (principal primeiro) | Entusiastas, Na moda | Na moda, Entusiastas |
| Ideia de produto | Potência e autonomia em equilíbrio | O nosso telemóvel mais rápido, com um design que não passa despercebido |

**Topo de gama:** o Ultra, pelo desempenho. O comparador e os textos nunca deduzem "melhor" a partir do preço. Os preços podem mudar a cada jogada e mudam só no ficheiro de dados.

**Índices em linguagem de cliente.** Mostrar o nível; o índice aparece só na ficha técnica ("Índice de desempenho 96/100, simulador CESIM"), que existe em dois sítios: na página de produto e no fim do comparador. Os limiares e os rótulos vivem em `levels`, no ficheiro de dados.

| Índice | Desempenho | Autonomia |
| --- | --- | --- |
| 90 ou mais | Desempenho máximo | Autonomia máxima |
| 75 a 89 | Desempenho muito alto | Autonomia muito alta |
| 60 a 74 | Desempenho alto | Autonomia alta |
| abaixo de 60 | Desempenho equilibrado | Autonomia equilibrada |

**Características e segmentos na interface.** Usar os nomes de cliente de `featureCopy` e a frase de cliente de `segments` (secção 6), nunca os nomes técnicos. Os nomes técnicos (Entusiastas, Na moda...) só aparecem em Investidores e na linha do tempo da estratégia.

**Cores dos modelos:** só estética, sem mudar o preço; vivem em `products[].colors` (a primeira é a cor por omissão). Ultra: Ameixa, Lilás e Ónix. Pro: Grafite, Gelo e Coral. Não inventar versões de memória nem preços diferentes.

## 5. Páginas

Cabeçalho comum: logótipo, Telemóveis, Sustentabilidade, Onde estamos, Investidores, Quem somos, Apoio, ícone do carrinho. Rodapé comum: links, aviso académico, botão de modo claro/escuro.

Metadados comuns: Open Graph (título, descrição com o aviso académico, imagem 1200×630, de `site` no ficheiro de dados), para o link ficar bem quando partilhado. O `noindex` mantém-se.

1. **Início (`/`)**: hero com o modelo de topo e o slogan; três pilares (Desempenho sem atalhos, Feito com responsabilidade, Design que se nota); modelos em destaque; faixa "Responsabilidade, em factos" com factos reais do ficheiro de dados (o título não repete o pilar); chamada final para o catálogo.
2. **Telemóveis (`/telemoveis`)**: cartões dos modelos (render, nome, linha, níveis, preço, "Ver modelo", "Comparar"). Preparado para até 6 modelos e para filtrar por mercado.
3. **Página de produto (`/telemoveis/[id]`)**: render grande com seletor de cor; preço; "Adicionar ao carrinho"; níveis de desempenho e autonomia; características com ícones; "Para quem é"; a sustentabilidade deste modelo (fornecedor e reciclagem; a embalagem não se apresenta, ver secção 7); assistência e reparações; ficha técnica com os índices do simulador, em estilo painel de instrumentos.
4. **Comparar (`/comparar`)**: tabela lado a lado de 2 ou 3 modelos. Nunca deduz "melhor" a partir do preço.
5. **Sustentabilidade (`/sustentabilidade`)**: só as decisões reais: fornecedor e as suas estrelas de qualidade e sustentabilidade, programa de reciclagem, as três políticas laborais, privacidade (não recolhemos dados pessoais), pontuação ESG por jogada (quando houver). A embalagem não se apresenta.
   - **Pontuação ESG:** uma só fonte, `esg.scoresByRound[jogada].reputacao` (também na certificação e nos Investidores). Mostra-se como "5,2 de 10", com a nota "escala de 1 (pior) a 10 (melhor) da avaliação externa"; a escala vem de `esg.scoreScale`.
   - **Certificação:** só aparece quando `esg.certificationByRound` tiver valor, com esta frase: "Certificação de sustentabilidade [nível] nesta jogada, atribuída por uma empresa externa que avalia os nossos produtos e a empresa em comparação com os concorrentes. Vale só para a jogada em que é adquirida e exige uma pontuação ESG mínima (Bronze 4,75; Prata 5,50; Ouro 6,25)." Os mínimos vêm de `esg.certificationMinScore` e comparam-se com a `reputacao` da jogada.
   - **"O que ainda temos de melhorar":** a reparabilidade (nível baixo) e a pontuação externa de design e embalagem da última jogada, lida de `esg.scoresByRound`. A transparência é um dos nossos valores.
6. **Onde estamos (`/onde-estamos`)**: mapa-mundo plano. Europa realçada como mercado ativo; Ásia em estilo "Brevemente" enquanto o `status` não for `ativo`. Ao passar ou tocar num mercado: unidades vendidas, receita e quota. Seletor de jogada (J1 a J4) que anima a evolução.
   - Europa = UE-27, Reino Unido, Noruega, Islândia, Suíça e os seis países dos Balcãs Ocidentais. Ásia = Ásia Oriental, do Sudeste e do Sul (classificação M49 da ONU), sem Médio Oriente nem Ásia Central: o Irão fica de fora e Taiwan (158) entra. As listas ISO 3166 numéricas vivem em `markets.*.countries`; o Kosovo não tem código numérico e identifica-se pelo nome no mapa (E5).
   - Nota sob o mapa: "Regiões ilustrativas: no simulador, a Europa e a Ásia são dois mercados, sem países."
7. **Investidores (`/investidores`)**: gráfico do preço da ação por jogada; cartões com receita, resultado líquido, quota e I&D da última jogada; tabela por jogada; vendas por segmento, de `rounds[].unitsBySegment` (quando houver dados); pontuação ESG por jogada (`reputacao`); posição no ranking pelo preço da ação no fim de cada jogada ("1.º de 8").
8. **Quem somos (`/quem-somos`)**: a história verdadeira (`brand.origin` e `brand.originLine`); missão, visão, valores; declaração de posicionamento; "A nossa estratégia, jogada a jogada" (linha do tempo com o resumo de cada jogada, de `rounds[].strategy`, e os dados de mercado de `insights`); equipa só com os nomes que autorizarem (escondida enquanto `team` for `null`); QR code para abrir o site no telemóvel (escondido enquanto `site.url` for `null`).
9. **Apoio (`/apoio`)**: perguntas frequentes sobre reparações, reciclagem, entregas e a loja de demonstração, coerentes com a secção 7. Entregas: "Loja de demonstração: não há entregas."
10. **404** com a identidade da marca.

**Modo apresentação:** com `?apresentacao=1`, tema claro forçado, letra maior, animações curtas e navegação por teclado (setas para avançar entre as secções do Início).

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

// Segmentos do simulador, numa só tabela (ver `segments` abaixo)
export type EuropaSegment = 'C' | 'NM' | 'SC' | 'E';
export type AsiaSegment = 'CP' | 'NM' | 'SC' | 'CT';
export type SegmentId = EuropaSegment | AsiaSegment;
export type UnitsBySegment = {   // milhares de unidades
  europa: Record<EuropaSegment, number> | null;
  asia: Record<AsiaSegment, number> | null;
};

// Avaliação ESG externa, por jogada
export type EsgScores = { E: number; S: number; G: number; longevidade: number; designEmbalagem: number; producao: number; reputacao: number };

export const site = {
  url: null as string | null,    // URL público; o QR fica escondido enquanto for null
  og: {                          // Open Graph; o noindex mantém-se
    title: 'Shifted · The world shifted. Did you?',
    description: 'Projeto académico: a Shifted é uma marca de smartphones criada por estudantes da ESGHT/UAlg no simulador CESIM Marketing. Loja de demonstração.',
    image: '/og.png',            // 1200×630
  },
};

export const team = null as { name: string }[] | null;  // só nomes autorizados; secção escondida enquanto for null

export const levels = {          // índice → nível (secção 4)
  performance: [{ min: 90, label: 'Desempenho máximo' }, { min: 75, label: 'Desempenho muito alto' }, { min: 60, label: 'Desempenho alto' }, { min: 0, label: 'Desempenho equilibrado' }],
  battery: [{ min: 90, label: 'Autonomia máxima' }, { min: 75, label: 'Autonomia muito alta' }, { min: 60, label: 'Autonomia alta' }, { min: 0, label: 'Autonomia equilibrada' }],
};

export const insights = [        // só em Quem somos, na estratégia
  { id: 'online-na-moda', text: '40% dos clientes Na moda na Europa preferem comprar online', source: 'Estudo de mercado do simulador CESIM' },
];

export const competition = { teams: 8 };

export const brand = {
  name: 'Shifted',
  slogan: { en: 'The world shifted. Did you?', pt: 'A mudança está nas tuas mãos' },
  origin: 'A Shifted nasceu em outubro de 2026, numa sala de aula. É a empresa de uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, criada na unidade curricular de Marketing, no simulador CESIM Marketing.',
  originLine: 'A Shifted não existe fora do simulador. As decisões, sim: cada preço, cada fornecedor e cada política foram escolhidos por nós e postos à prova contra sete empresas concorrentes.',
  // rascunho v2, a validar pelo grupo
  mission: 'Pôr desempenho de topo nas mãos de quem vive a tecnologia e dita tendências, com uma cadeia de fornecimento responsável e políticas justas para as pessoas.',
  vision: 'Ser a marca premium que mostra que desempenho e responsabilidade cabem no mesmo telemóvel: primeiro na Europa, depois na Ásia.',
  values: ['Desempenho sem atalhos', 'Fornecedores exigentes', 'Respeito pelas pessoas', 'Privacidade', 'Transparência'],
  positioning: 'Para quem exige desempenho de topo e um design que se nota, a Shifted é a marca premium que junta tecnologia de ponta a um fornecedor de referência em qualidade e sustentabilidade e a políticas laborais exigentes.',
};

export const featureCopy = {
  camara: 'Câmara avançada',
  memoria: 'Mais memória',
  'resolucao-ecra': 'Ecrã de alta resolução',
  'ecra-resistente': 'Ecrã resistente',
  seguranca: 'Segurança reforçada',
};

export const segments = [        // id curto + mercado; NM e SC existem nos dois mercados
  { id: 'C', market: 'europa', name: 'Conservadores', copy: 'Para quem quer o essencial bem feito' },
  { id: 'NM', market: 'europa', name: 'Na moda', copy: 'Para quem dita tendências' },
  { id: 'SC', market: 'europa', name: 'Socialmente conscientes', copy: 'Para quem escolhe com consciência' },
  { id: 'E', market: 'europa', name: 'Entusiastas', copy: 'Para quem vive a tecnologia' },
  { id: 'CP', market: 'asia', name: 'Conscientes do preço', copy: 'Para quem quer o melhor pelo preço certo' },
  { id: 'NM', market: 'asia', name: 'Na moda', copy: 'Para quem dita tendências' },
  { id: 'SC', market: 'asia', name: 'Socialmente conscientes', copy: 'Para quem escolhe com consciência' },
  { id: 'CT', market: 'asia', name: 'Conhecedores de tecnologia', copy: 'Para quem conhece a tecnologia por dentro' },
];

export const products = [
  { id: 'shifted-pro', name: 'Shifted Pro', line: 'Sport', simulatorDesign: 'Desportivo', performance: 80, battery: 70,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 549, asia: null }, // preço da J1
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'Potência e autonomia em equilíbrio.', launchedIn: 'J1' },
  { id: 'shifted-ultra', name: 'Shifted Ultra', line: 'Avant', simulatorDesign: 'Vanguarda', performance: 96, battery: 55,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 579, asia: null }, // preço da J1
    markets: ['europa'], segments: ['NM', 'E'],
    tagline: 'O nosso telemóvel mais rápido, com um design que não passa despercebido.', launchedIn: 'J1' },
];

export const esg = {
  supplier: { name: 'Dallas Instruments', qualityStars: 4.5, sustainabilityStars: 4 }, // estrelas do simulador
  recycling: 'interna',              // programa próprio de recolha e reciclagem
  laborPolicies: ['Regulamentações laborais', 'Relações empresa–sindicatos', 'Quotas em cargos de gestão'],
  packaging: { europa: 'dinamica', asia: null }, // decisão real, NÃO se apresenta ao cliente (secção 7)
  personalData: 'nao-recolhe',
  repairability: 'baixa',            // não prometer reparabilidade alta nem anos de atualizações
  repairService: 'pago',             // há serviço de reparação, pago pelo cliente
  certificationByRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, 'bronze' | 'prata' | 'ouro' | null>,
  scoresByRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, EsgScores | null>, // avaliação externa; reputacao = pontuação ESG global
  scoreScale: { min: 1, max: 10 },                          // 1 (pior) a 10 (melhor)
  certificationMinScore: { bronze: 4.75, prata: 5.5, ouro: 6.25 }, // mínimo de reputacao
};

export const markets = {
  // códigos ISO 3166 numéricos, como no world-atlas (secção 5, página 6)
  europa: { status: 'ativo', since: 'J1', countries: [/* UE-27, Reino Unido, Noruega, Islândia, Suíça, Balcãs Ocidentais */] as string[],
    byRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, RoundMetrics | null> },
  asia: { status: 'planeado', since: null, countries: [/* Ásia Oriental, do Sudeste e do Sul (M49) */] as string[],
    byRound: { J1: null, J2: null, J3: null, J4: null } as Record<Round, RoundMetrics | null> },
};

// rank: posição pelo preço da ação no fim da jogada; unitsBySegment: UnitsBySegment | null
export const rounds = [
  { id: 'J1', deadline: '2026-10-26', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J2', deadline: '2026-11-09', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J3', deadline: '2026-11-16', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J4', deadline: '2026-11-23', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
];
```

Unidades: receita, resultado e I&D em euros; quota em percentagem; preço da ação em euros; vendas por segmento em milhares de unidades. Formatar sempre em PT-PT (1 234,5 €; 12,3%).

## 7. O que podemos e não podemos dizer

- **Podemos:** fornecedor com 4,5★ de qualidade e 4★ de sustentabilidade (classificação do simulador); programa próprio de recolha e reciclagem; as três políticas laborais; não recolhemos dados pessoais; serviço de reparação (pago); preços; mercados onde vendemos; os números das jogadas; a certificação da jogada, só quando existir e com a frase da secção 5; o que ainda temos de melhorar (reparabilidade baixa, pontuação de design e embalagem). "Responsável" é a palavra certa para a marca.
- **Não podemos:** "sustentável" como rótulo principal ou "o telemóvel mais verde"; reparabilidade alta ou anos de atualizações garantidos (a reparabilidade está no nível baixo); certificações que não temos; neutralidade carbónica; prémios; testemunhos de clientes; números que não estejam no ficheiro de dados; apresentar a embalagem ao cliente (o simulador não define o que é a "dinâmica" e a avaliação ESG externa classifica-a como a opção menos sustentável); deduzir "melhor" a partir do preço.
- Quando uma decisão mudar numa jogada (certificação ou reparabilidade, por exemplo), o texto muda com ela, a partir do ficheiro de dados.

## 8. Etapas (para e mostra no fim de cada uma)

1. **E1, Plano e direções visuais.** Feita: direção C (Transição), com os ajustes da secção 3.
2. **E2, Base.** Projeto Next.js, design system (tokens dos dois temas e das duas linhas, escala tipográfica, botões, cartões, ícones), cabeçalho, rodapé, modo claro/escuro, ficheiro de dados, metadados Open Graph, `npm run capturas` e página Início. Antes de construir, um plano curto para aprovação.
3. **E3, Loja.** Catálogo, páginas de produto com renders e seletor de cor, comparador e carrinho de demonstração. Páginas "Em breve" para Sustentabilidade, Onde estamos, Investidores, Quem somos e Apoio até à E4 e à E5, para o menu não ter ligações partidas.
4. **E4, Marca.** Sustentabilidade, Quem somos e Apoio.
5. **E5, Dados vivos.** Onde estamos (mapa com seletor de jogada) e Investidores (gráficos), ligados ao ficheiro de dados.
6. **E6, Acabamento e publicação.** Animações, acessibilidade, Lighthouse, modo apresentação, página 404, exportação estática. Publicação em GitHub + Vercel com deploy automático a cada commit, para os números poderem ser atualizados editando `src/data/shifted.ts` no próprio GitHub. README com "Como atualizar os números depois de cada jogada" e "Como abrir o site sem internet" (`npx serve out`).

**Se for preciso cortar, corta por esta ordem:** modo apresentação; comparador; seletor de cor; página Apoio (passa a uma secção curta em Quem somos). Nunca cortar: aviso académico, ficheiro de dados único, modo escuro, Início, catálogo e páginas de produto, Sustentabilidade, Onde estamos, Investidores, Quem somos, exportação estática.

## 9. Como verificar cada etapa

- `npm run build` e `npm run lint` sem erros.
- Capturas de ecrã com `npm run capturas` (Playwright) das páginas novas em 1920×1080 e 390×844, em modo claro e escuro. Olha para elas e corrige antes de me mostrar, no máximo duas rondas de correções por etapa.
- Procurar números escritos fora de `src/data/shifted.ts` e passá-los para lá.
- Na E6: Lighthouse (metas da secção 1) e teste com a rede desligada a partir de `out/`.

## 10. Depois de cada jogada (para o README)

Editar só `src/data/shifted.ts`: preencher as métricas da jogada, o resumo da estratégia, a avaliação ESG (`scoresByRound`), a certificação, as vendas por segmento e a posição no ranking; acertar os preços quando mudarem; mudar a Ásia para `ativo` quando entrarmos; acrescentar produtos novos; preencher `site.url` quando houver endereço público e `team` quando houver nomes autorizados. O commit publica a nova versão.
