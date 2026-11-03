# Shifted — especificação do site da marca

Versão 4 · 29/10/2026 · J2 decidida pela equipa: quatro modelos, todos na linha Sport. Resultados da J1 no ficheiro de dados.

## 0. Contexto

A Shifted é uma marca de smartphones criada por uma equipa de estudantes da Licenciatura em Gestão da ESGHT, Universidade do Algarve, na unidade curricular de Marketing (2026/27), dentro do simulador CESIM Marketing. A empresa existe no simulador: tem produtos, preços, mercados, decisões de sustentabilidade, resultados por jogada (J1 a J4) e um plano para o Ano 5. Compete com outras sete empresas.

Este site é a montra dessa empresa. Vai ser mostrado na apresentação final do trabalho, num projetor de 1920×1080, e aberto pela docente e pelos colegas no telemóvel através de um QR code. Tem de parecer o site de uma marca premium a sério, com catálogo, páginas de produto, sustentabilidade, mercados, investidores e quem somos. Tudo funciona menos a compra.

O site é também uma decisão de marketing. O estudo de mercado do simulador mostra uma tendência forte para a compra online em todos os segmentos; na Europa, 40% dos clientes Na moda preferem comprar online. Por isso cada página tem de ser coerente com o posicionamento e com as decisões reais da empresa.

## 1. Requisitos não negociáveis

1. **Língua.** PT-PT em todo o texto visível. Slogan principal em inglês, "The world shifted. Did you?"; versão portuguesa, "O mundo mudou. E tu?" (já traz pontuação: o código não lhe acrescenta ponto final).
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
6. **Imagens próprias.** Os telemóveis são renders feitos no código (SVG/CSS), coerentes com a linha de cada modelo (Sport, Avant, Classic) e com as suas características. Sem 3D.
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
- **Tipografia:** Syne só no logótipo, no H1 e nos H2 (pesos 600–700; o 800 só no slogan do hero). Nunca na navegação, nos botões, no texto corrido nem em números. Tudo o resto em Manrope. Números (preços, índices, tabelas, gráficos) em Manrope com algarismos tabulares. Na ficha técnica, o índice grande (119) com rótulos curtos, como num painel de instrumentos.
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

- **Subpaleta por linha**, com a mesma costura diagonal em todas:
  - Linha Sport (os quatro modelos da J2): grafite #26272D / #3A3B43 + coral #FF8A6B (coral em texto no tema claro: #B6401F);
  - Linha Avant (sem modelos desde a J2; fica pronta para um modelo Vanguarda): ameixa #4A2468 / #5C2F80 + lilás #CDB4FF (lilás em texto no tema claro: #6B3FA8);
  - Linha Classic (nova, ainda sem modelos; fica pronta para um modelo Clássico): azeitona #2F3A2C / #3E4B39 + areia #E2D3A6 (areia em texto no tema claro: #6A5A2B). Valores de partida: verificar o contraste AA como nas outras duas.
  - Uma linha sem modelos não aparece em lado nenhum do site.
- **Gradiente coral→lilás:** só no slogan do hero e, no máximo, num momento de marca por página. Nunca atrás de texto pequeno nem em gráficos.
- **Gráficos:** a Shifted em coral (#FF8A6B escuro, #D2502F claro), o mercado e as médias em cinzento neutro (#8F8796 / #8A8291), uma 2.ª série em lilás (#CDB4FF / #7A4FC0). Traços com contraste de pelo menos 3:1 sobre o fundo e o cartão.
- **Temas:** o site segue a preferência do sistema, com botão no rodapé. O modo apresentação força o tema claro, porque num projetor o ameixa escuro perde contraste.
- **Renders:** SVG próprios, com a costura diagonal em todas as linhas e o módulo da câmara diferente em cada linha (Sport na horizontal, Avant na vertical, Classic compacto e quadrado). O módulo tem três lentes nos modelos com a característica Câmara e duas nos outros (na J2, só o Core tem duas). Na E3 ganham realismo (reflexo no vidro, brilho no aro). Nunca desmontados nem em vista explodida.
- **Tom de voz:** confiante, claro e honesto. Frases curtas. Nada de superlativos vazios.

## 4. Produtos (J2, confirmados pela equipa a 29/10/2026)

Na J2, a gama passou de dois para quatro modelos, e os quatro usam o design Desportivo do simulador (linha Sport). O Ultra deixou a Vanguarda e a linha Avant. O site mostra só a gama atual.

| Campo | Shifted Pro | Shifted Ultra | Shifted Core | Shifted Max |
| --- | --- | --- | --- | --- |
| Design no simulador → linha | Desportivo → Sport | Desportivo → Sport | Desportivo → Sport | Desportivo → Sport |
| Índice de desempenho | 84 | 119 | 104 | 69 |
| Índice de autonomia | 88 | 55 | 96 | 119 |
| Características do simulador | As cinco: Câmara, Memória, Resolução do ecrã, Ecrã resistente, Segurança | As cinco | Ecrã resistente, Segurança | Câmara, Memória, Resolução do ecrã, Segurança |
| Preço Europa (J2) | 569 € | 599 € | 549 € | 589 € |
| Mercados | Europa | Europa | Europa | Europa |
| Segmentos (principal primeiro) | Entusiastas, Na moda | Na moda, Entusiastas | Entusiastas, Na moda | Entusiastas, Na moda |
| Ideia de produto (`tagline`) | Potência e autonomia em equilíbrio. | O nosso telemóvel mais rápido. | O essencial, com desempenho e autonomia muito altos. | A nossa maior autonomia. |
| Lançado em | J1 | J1 | J2 | J2 |

Na J1, o Pro tinha 80/70 e custava 549 €; o Ultra era Vanguarda, com 96/55, a 579 €.

**Topo de gama:** o Ultra, pelo desempenho. O comparador e os textos nunca deduzem "melhor" a partir do preço. Os preços podem mudar a cada jogada e mudam só no ficheiro de dados.

**Índices acima de 100.** Os índices do simulador não param em 100: o máximo possível sobe com a I&D (na J2, a competência da Shifted chega a 119 em desempenho e 121 em autonomia). Por isso:
- o índice mostra-se sem "/100" ("Índice de desempenho 119, simulador CESIM");
- o mostrador da ficha técnica e as barras do comparador usam uma escala de 0 até ao primeiro múltiplo de `indexScale.step` (50) acima do índice mais alto da gama, calculada a partir de `products` (hoje, 150);
- a nota da ficha técnica e do comparador passa a "Índices do simulador CESIM. O máximo possível sobe com o investimento em I&D."

**Índices em linguagem de cliente.** Mostrar o nível; o índice aparece só na ficha técnica, que existe em dois sítios: na página de produto e no fim do comparador. Os limiares e os rótulos vivem em `levels`, no ficheiro de dados. Os limiares sobem com a competência do mercado (na J1 eram 90, 75 e 60). Com os da J2, cada modelo tem um papel claro: o Ultra com o desempenho máximo, o Max com a autonomia máxima, o Core com os dois muito altos e o Pro em equilíbrio.

| Índice | Desempenho | Autonomia |
| --- | --- | --- |
| 110 ou mais | Desempenho máximo | Autonomia máxima |
| 95 a 109 | Desempenho muito alto | Autonomia muito alta |
| 80 a 94 | Desempenho alto | Autonomia alta |
| abaixo de 80 | Desempenho equilibrado | Autonomia equilibrada |

**Características e segmentos na interface.** Usar os nomes de cliente de `featureCopy` e a frase de cliente de `segments` (secção 6), nunca os nomes técnicos. Os nomes técnicos (Entusiastas, Na moda...) só aparecem em Investidores e na linha do tempo da estratégia. O Core tem duas das cinco características: a página dele mostra as que tem, a ficha técnica mostra "2 de 5" e o comparador deixa ver as diferenças, sem frases sobre o que lhe falta.

**Cores dos modelos:** só estética, sem mudar o preço; vivem em `products[].colors` (a primeira é a cor por omissão). Pro: Grafite, Gelo e Coral. Ultra: Ameixa, Lilás e Ónix. Core: Salva, Areia e Ardósia. Max: Azul-petróleo, Névoa e Cobre. Os valores do render das cores novas seguem o padrão das atuais (corpo; corpo mais claro acima da costura; costura em contraste com o corpo; módulo mais escuro; anéis; símbolo; aro), e as cores por omissão dos quatro modelos distinguem-se bem lado a lado no catálogo. Há ainda três cores de reserva com o render completo em `spareColors` (Azeitona, Pérola e Bordéus), para um modelo novo entrar só com dados. Não inventar versões de memória nem preços diferentes.

## 5. Páginas

Cabeçalho comum: logótipo, Telemóveis, Sustentabilidade, Onde estamos, Investidores, Quem somos, Apoio, ícone do carrinho. Rodapé comum: links, ligação para a Privacidade, aviso académico, botão de modo claro/escuro.

Metadados comuns: Open Graph (título, descrição com o aviso académico, imagem 1200×630, de `site` no ficheiro de dados), para o link ficar bem quando partilhado. O `noindex` mantém-se.

1. **Início (`/`)**: hero com o modelo de topo e o slogan; três pilares (Desempenho sem atalhos, Feito com responsabilidade, Design com carácter); modelos em destaque; faixa "Responsabilidade, em factos" com factos reais do ficheiro de dados (o título não repete o pilar); chamada final para o catálogo. Nenhum texto do site assume um número fixo de modelos ou de linhas (por exemplo, "em linhas com personalidade própria" deixou de ser verdade com uma só linha).
2. **Telemóveis (`/telemoveis`)**: cartões dos modelos (render, nome, linha, níveis, preço, "Ver modelo", "Comparar"). Preparado para até 6 modelos e para filtrar por mercado.
3. **Página de produto (`/telemoveis/[id]`)**: render grande com seletor de cor; preço; "Adicionar ao carrinho"; níveis de desempenho e autonomia; características com ícones; "Para quem é"; a sustentabilidade deste modelo (fornecedor e reciclagem; a embalagem não se apresenta, ver secção 7); assistência e reparações; ficha técnica com os índices do simulador, em estilo painel de instrumentos.
4. **Comparar (`/comparar`)**: tabela lado a lado de 2 ou 3 modelos. Nunca deduz "melhor" a partir do preço.
5. **Sustentabilidade (`/sustentabilidade`)**: só as decisões reais: fornecedor e as suas estrelas de qualidade e sustentabilidade, programa de reciclagem, as três políticas laborais, privacidade (não recolhemos dados pessoais), pontuação ESG por jogada (quando houver). A embalagem não se apresenta.
   - **Pontuação ESG:** uma só fonte, `esg.scoresByRound[jogada].reputacao` (também na certificação e nos Investidores). Mostra-se como "5,2 de 10", com a nota "escala de 1 (pior) a 10 (melhor) da avaliação externa"; a escala vem de `esg.scoreScale`.
   - **Certificação:** só aparece quando `esg.certificationByRound` tiver valor, com esta frase: "Certificação de sustentabilidade [nível] nesta jogada, atribuída por uma empresa externa que avalia os nossos produtos e a empresa em comparação com os concorrentes. Vale só para a jogada em que é adquirida e exige uma pontuação ESG mínima (Bronze 4,75; Prata 5,50; Ouro 6,25)." Os mínimos vêm de `esg.certificationMinScore` e comparam-se com a `reputacao` da jogada.
   - **Reparabilidade:** lida da última jogada com valor em `esg.repairabilityByRound`, na escala de quatro níveis do simulador (`esg.repairabilityLevels`: baixa, medíocre, substancial, elevada). Rótulo curto, usado na ficha técnica e no comparador: "1.º de 4 níveis", "2.º de 4 níveis", e assim por diante, com a posição calculada a partir dos dados. Textos ([jogada] é a primeira jogada com o nível atual, lida dos dados):
     - baixa: "A reparabilidade e o suporte de software estão no nível mais baixo do simulador. É uma das coisas que ainda temos de melhorar, e preferimos dizê-lo com clareza."
     - medíocre: "Na [jogada], subimos a reparabilidade e o suporte de software para o 2.º de 4 níveis do simulador (medíocre). Ainda não é onde queremos estar, por isso continua nesta lista."
     - substancial: "Na [jogada], subimos a reparabilidade e o suporte de software para o 3.º de 4 níveis do simulador (substancial). Continuamos a trabalhar para chegar ao nível mais alto."
     - elevada: "A reparabilidade e o suporte de software estão no nível mais alto do simulador."
   - **"O que ainda temos de melhorar":** a reparabilidade, enquanto não estiver no nível elevado, e a pontuação externa de design e embalagem da última jogada, lida de `esg.scoresByRound`. A transparência é um dos nossos valores.
6. **Onde estamos (`/onde-estamos`)**: mapa-mundo plano. Europa realçada como mercado ativo; Ásia em estilo "Brevemente" enquanto o `status` não for `ativo`. Ao passar ou tocar num mercado: unidades vendidas, receita e quota. Seletor de jogada (J1 a J4) que anima a evolução.
   - Europa = UE-27, Reino Unido, Noruega, Islândia, Suíça e os seis países dos Balcãs Ocidentais. Ásia = Ásia Oriental, do Sudeste e do Sul (classificação M49 da ONU), sem Médio Oriente nem Ásia Central: o Irão fica de fora e Taiwan (158) entra. As listas ISO 3166 numéricas vivem em `markets.*.countries`; o Kosovo não tem código numérico e identifica-se pelo nome no mapa (E5).
   - Nota sob o mapa: "Regiões ilustrativas: no simulador, a Europa e a Ásia são dois mercados, sem países."
7. **Investidores (`/investidores`)**: gráfico do preço da ação por jogada; cartões com receita, resultado líquido, quota e I&D da última jogada; tabela por jogada; vendas por segmento, de `rounds[].unitsBySegment` (quando houver dados); pontuação ESG por jogada (`reputacao`); posição no ranking pelo preço da ação no fim de cada jogada ("1.º de 8").
   - **Comunicados:** um por jogada com resultados, o mais recente primeiro, gerado só a partir dos dados: título "Resultados da jogada N"; uma frase com o preço da ação e a posição, a receita, o resultado líquido e a quota na Europa; e o resumo da estratégia dessa jogada (`rounds[].strategy`). Sem datas nem números escritos no código.
8. **Quem somos (`/quem-somos`)**: a história verdadeira (`brand.origin` e `brand.originLine`); missão, visão, valores; declaração de posicionamento; "A nossa estratégia, jogada a jogada" (linha do tempo com o resumo de cada jogada, de `rounds[].strategy`, e os dados de mercado de `insights`); equipa só com os nomes que autorizarem (escondida enquanto `team` for `null`); QR code para abrir o site no telemóvel (escondido enquanto `site.url` for `null`).
   - **Ano 5:** a linha do tempo da estratégia acaba num bloco "Ano 5", lido de `nextYear` no ficheiro de dados (secção 6), escondido enquanto for `null`.
9. **Apoio (`/apoio`)**: perguntas frequentes sobre reparações, reciclagem, entregas e a loja de demonstração, coerentes com a secção 7. Entregas: "Loja de demonstração: não há entregas."
10. **Privacidade (`/privacidade`)**, ligada no rodapé, com este conteúdo (a forma pode mudar, o conteúdo não):
    - A Shifted não recolhe dados pessoais, e este site também não.
    - Não usamos cookies, analytics nem serviços de terceiros, e o site não faz pedidos a outros servidores.
    - O teu browser guarda só o carrinho da loja de demonstração e a escolha de tema (`localStorage`) e, durante a visita, o modo apresentação (`sessionStorage`). Nada disto sai do teu dispositivo, e podes apagá-lo nas definições do browser.
    - Como em qualquer site, o alojamento pode registar dados técnicos dos pedidos, como o endereço IP, por segurança e funcionamento. Não os usamos.
    - A loja é de demonstração: não pedimos nome, email, morada nem dados de pagamento.
    - A Shifted é um projeto académico da UC de Marketing da ESGHT, Universidade do Algarve, no simulador CESIM Marketing (com ligação para Quem somos).
11. **404** com a identidade da marca.

**Etiqueta "Novo":** nos modelos cujo `launchedIn` é a última jogada com estratégia decidida em `rounds` (hoje, o Core e o Max), nos cartões e na página do modelo. Sai sozinha quando a jogada seguinte tiver estratégia.

**Modo apresentação:** com `?apresentacao=1`, tema claro forçado, letra maior e navegação por teclado (setas para avançar entre as secções do Início). Não encurta as animações. É discreto: o aviso "Modo apresentação · Sair" aparece 4 segundos quando o modo liga e depois esconde-se; volta quando o rato vai ao canto inferior esquerdo, quando se carrega em Esc ou quando recebe o foco do teclado.

## 6. Dados (`src/data/shifted.ts`)

O ficheiro já existe e é a única fonte (requisito 3). Na E5, atualiza-o para os valores abaixo, sem apagar o que não aparece aqui (cores atuais, países, insights, textos da marca). Tudo o que é resultado de uma jogada ainda por fechar fica `null`.

```ts
export type Round = 'J1' | 'J2' | 'J3' | 'J4';
export type MarketId = 'europa' | 'asia';
export type Line = 'Sport' | 'Avant' | 'Classic';
export type RepairabilityLevel = 'baixa' | 'mediocre' | 'substancial' | 'elevada';

export type RoundMetrics = {
  units: number | null;        // unidades vendidas
  revenue: number | null;      // euros (inclui reparações)
  marketShare: number | null;  // percentagem
};

// EuropaSegment, AsiaSegment, SegmentId, UnitsBySegment, EsgScores, PhoneColors, ProductColor e RoundData: como estão.
// Product: como está; performance e battery são índices do simulador e podem passar de 100.

export const levels = {          // índice → nível (secção 4)
  performance: [{ min: 110, label: 'Desempenho máximo' }, { min: 95, label: 'Desempenho muito alto' }, { min: 80, label: 'Desempenho alto' }, { min: 0, label: 'Desempenho equilibrado' }],
  battery: [{ min: 110, label: 'Autonomia máxima' }, { min: 95, label: 'Autonomia muito alta' }, { min: 80, label: 'Autonomia alta' }, { min: 0, label: 'Autonomia equilibrada' }],
};

export const indexScale = { min: 0, step: 50 };  // a escala vai até ao múltiplo de step acima do índice mais alto da gama (secção 4)

export const lineDesigns = {     // uma linha nova é uma entrada aqui e os tokens [data-line] em globals.css
  Sport: { camera: 'horizontal', story: /* como está */ },
  Avant: { camera: 'vertical', story: /* como está */ },
  Classic: { camera: 'compacta', story: 'O módulo da câmara é compacto e quadrado, e as superfícies são sóbrias. É para quem prefere o essencial bem feito.' },
};

export const brand = {
  // como está, exceto:
  slogan: { en: 'The world shifted. Did you?', pt: 'O mundo mudou. E tu?' },
};

export const products: Product[] = [
  { id: 'shifted-pro', name: 'Shifted Pro', line: 'Sport', simulatorDesign: 'Desportivo', performance: 84, battery: 88,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 569, asia: null }, // preço da J2
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'Potência e autonomia em equilíbrio.', launchedIn: 'J1',
    colors: [/* Grafite, Gelo, Coral: como estão */] },
  { id: 'shifted-ultra', name: 'Shifted Ultra', line: 'Sport', simulatorDesign: 'Desportivo', performance: 119, battery: 55,
    features: ['camara', 'memoria', 'resolucao-ecra', 'ecra-resistente', 'seguranca'],
    price: { europa: 599, asia: null }, // preço da J2
    markets: ['europa'], segments: ['NM', 'E'],
    tagline: 'O nosso telemóvel mais rápido.', launchedIn: 'J1',
    colors: [/* Ameixa, Lilás, Ónix: como estão */] },
  { id: 'shifted-core', name: 'Shifted Core', line: 'Sport', simulatorDesign: 'Desportivo', performance: 104, battery: 96,
    features: ['ecra-resistente', 'seguranca'],
    price: { europa: 549, asia: null }, // preço da J2
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'O essencial, com desempenho e autonomia muito altos.', launchedIn: 'J2',
    colors: [/* Salva, Areia, Ardósia */] },
  { id: 'shifted-max', name: 'Shifted Max', line: 'Sport', simulatorDesign: 'Desportivo', performance: 69, battery: 119,
    features: ['camara', 'memoria', 'resolucao-ecra', 'seguranca'],
    price: { europa: 589, asia: null }, // preço da J2
    markets: ['europa'], segments: ['E', 'NM'],
    tagline: 'A nossa maior autonomia.', launchedIn: 'J2',
    colors: [/* Azul-petróleo, Névoa, Cobre */] },
];

export const spareColors: ProductColor[] = [/* Azeitona, Pérola, Bordéus: render completo, para um modelo novo */];

export const esg = {
  // fornecedor, reciclagem, políticas laborais, embalagem, dados pessoais e serviço de reparação: como estão
  repairabilityLevels: ['baixa', 'mediocre', 'substancial', 'elevada'] as RepairabilityLevel[], // do mais baixo para o mais alto
  repairabilityByRound: { J1: 'baixa', J2: 'mediocre', J3: null, J4: null } as Record<Round, RepairabilityLevel | null>, // substitui `repairability`
  certificationByRound: { J1: 'bronze', J2: null, J3: null, J4: null } as Record<Round, 'bronze' | 'prata' | 'ouro' | null>, // a Prata da J2 entra com os resultados de 10/11
  scoresByRound: {
    J1: { E: 5.65, S: 7.93, G: 7.39, longevidade: 6.27, designEmbalagem: 3.28, producao: 7.38, reputacao: 5.99 },
    J2: null, J3: null, J4: null,
  } as Record<Round, EsgScores | null>,
  // scoreScale e certificationMinScore: como estão
};

export const markets = {
  europa: { /* como está */ byRound: { J1: { units: 137580, revenue: 81647000, marketShare: 16.9 }, J2: null, J3: null, J4: null } },
  asia: { /* como está, planeado */ },
};

export const rounds: RoundData[] = [
  { id: 'J1', deadline: '2026-10-26', strategy: /* como está */,
    sharePrice: 12.77, revenue: 81647000, netProfit: -1084000, rd: 10000000, rank: 1,
    unitsBySegment: { europa: { C: 6.11, NM: 65.81, SC: 8.37, E: 57.29 }, asia: null } },
  { id: 'J2', deadline: '2026-11-09',
    strategy: 'Alargámos a gama para quatro telemóveis, com o lançamento do Shifted Core e do Shifted Max, cada um com um papel próprio. Levámos as especificações ao limite que a nossa competência permite e passámos a gama toda para o design Desportivo. Fixámos os preços entre 549 € e 599 €, subimos a reparabilidade, decidimos comprar a certificação Prata e duplicámos o investimento em I&D.',
    sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J3', deadline: '2026-11-16', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
  { id: 'J4', deadline: '2026-11-23', strategy: null, sharePrice: null, revenue: null, netProfit: null, rd: null, rank: null, unitsBySegment: null },
];

// E7: plano para o Ano 5, no fim da linha do tempo da estratégia em Quem somos; o bloco fica escondido enquanto for null (fica null por agora)
export const nextYear: { title: string; points: string[] } | null = null;
```

Fonte dos valores da J1: resultados do CESIM de 26/10/2026. A receita soma as vendas de telemóveis (77 331 mil €) e as reparações (4 316 mil €); a quota é de 137,6 mil telemóveis em 813,8 mil vendidos na Europa.

Unidades: receita, resultado e I&D em euros; quota em percentagem; preço da ação em euros; vendas por segmento em milhares de unidades. Formatar sempre em PT-PT (1 234,5 €; 12,3%).

## 7. O que podemos e não podemos dizer

- **Podemos:** fornecedor com 4,5★ de qualidade e 4★ de sustentabilidade (classificação do simulador); programa próprio de recolha e reciclagem; as três políticas laborais; não recolhemos dados pessoais; serviço de reparação (pago); preços; mercados onde vendemos; os números das jogadas; a certificação da jogada, só quando existir em `certificationByRound` e com a frase da secção 5; a subida da reparabilidade, no nível em que está; o que ainda temos de melhorar (a reparabilidade, enquanto não estiver no nível elevado, e a pontuação de design e embalagem). "Responsável" é a palavra certa para a marca.
- **Não podemos:** "sustentável" como rótulo principal ou "o telemóvel mais verde"; reparabilidade alta ou anos de atualizações garantidos (na J2, a reparabilidade está no 2.º de 4 níveis do simulador); certificações que não temos, incluindo a de uma jogada antes de os resultados a confirmarem (a Prata da J2 só entra a 10/11); neutralidade carbónica; prémios; testemunhos de clientes; números que não estejam no ficheiro de dados; apresentar a embalagem ao cliente (o simulador não define o que é a "dinâmica" e a avaliação ESG externa classifica-a como a opção menos sustentável); deduzir "melhor" a partir do preço.
- Quando uma decisão mudar numa jogada (certificação ou reparabilidade, por exemplo), o texto muda com ela, a partir do ficheiro de dados.

## 8. Etapas (para e mostra no fim de cada uma)

1. **E1, Plano e direções visuais.** Feita: direção C (Transição), com os ajustes da secção 3.
2. **E2, Base.** Feita: projeto Next.js, design system, cabeçalho, rodapé, modos claro e escuro, ficheiro de dados, Open Graph, `npm run capturas` e página Início.
3. **E3, Loja.** Feita: catálogo, páginas de produto com renders e seletor de cor, comparador e carrinho de demonstração.
4. **E4, Marca.** Feita: Sustentabilidade, Quem somos, Apoio e página 404.
5. **E5, Gama da J2 e dados vivos.** Em duas partes, com paragem no fim de cada uma.
   - **Parte 1, gama da J2 e resultados da J1.** O ficheiro de dados da secção 6 e o código que ele pede: índices acima de 100 (secção 4); reparabilidade por jogada (secção 5); linha Classic e módulo da câmara com três ou duas lentes (secção 3); cores novas e de reserva; slogan português sem ponto acrescentado, no Início, no rodapé e na imagem Open Graph (`npm run og`); textos que não dependem do número de modelos nem de linhas.
   - **Parte 2, dados vivos.** Onde estamos (mapa com seletor de jogada) e Investidores (gráficos), ligados ao ficheiro de dados. Hoje só a J1 tem resultados: as duas páginas ficam completas com uma jogada e prontas para quatro.
6. **E6, Acabamento e publicação.** Animações, acessibilidade, Lighthouse, modo apresentação, exportação estática. O site já está publicado na Vercel, com deploy automático a cada commit no main, para os números poderem ser atualizados editando `src/data/shifted.ts` no próprio GitHub. README com "Como atualizar os números depois de cada jogada" e "Como abrir o site sem internet" (`npx serve out`).
7. **E7, Toque final.** A última etapa com código: o site tem de parecer o de uma empresa real, também no projetor. Modo apresentação discreto, que deixa de encurtar as animações; etiqueta "Novo"; comunicados em Investidores; bloco "Ano 5" em Quem somos (`nextYear`, escondido enquanto for `null`); página Privacidade (`/privacidade`), ligada no rodapé. Os pormenores estão nas secções 5 e 6. Verificação: build, lint e capturas de `/`, `/telemoveis`, uma página de produto, `/investidores`, `/quem-somos`, `/privacidade` e `/?apresentacao=1`; Lighthouse só em `/investidores` e `/privacidade`.

**Se for preciso cortar, corta por esta ordem:** modo apresentação; comparador; seletor de cor; página Apoio (passa a uma secção curta em Quem somos). Nunca cortar: aviso académico, ficheiro de dados único, modo escuro, Início, catálogo e páginas de produto, Sustentabilidade, Onde estamos, Investidores, Quem somos, exportação estática.

## 9. Como verificar cada etapa

- `npm run build` e `npm run lint` sem erros.
- Capturas de ecrã com `npm run capturas` (Playwright) das páginas novas em 1920×1080 e 390×844, em modo claro e escuro. Olha para elas e corrige antes de me mostrar, no máximo duas rondas de correções por etapa.
- Procurar números escritos fora de `src/data/shifted.ts` e passá-los para lá.
- Na E5: os números no ecrã batem com o ficheiro de dados; nenhum índice sai do mostrador nem da barra do comparador; uma linha sem modelos não aparece; as jogadas sem resultados mostram "Em breve", nunca "0".
- Na E6: Lighthouse (metas da secção 1) e teste com a rede desligada a partir de `out/`.

## 10. Depois de cada jogada (para o README)

Editar só `src/data/shifted.ts`: preencher as métricas da jogada (`rounds` e `markets.*.byRound`), o resumo da estratégia, a avaliação ESG (`scoresByRound`), a certificação (`certificationByRound`), a reparabilidade (`repairabilityByRound`), as vendas por segmento e a posição no ranking; acertar preços, índices e características quando mudarem; mudar a Ásia para `ativo` quando entrarmos; preencher `site.url` quando houver endereço público e `team` quando houver nomes autorizados. O commit publica a nova versão.

**Modelo novo:** uma entrada em `products`, com a `line` a partir do design do simulador (Desportivo → Sport, Vanguarda → Avant, Clássico → Classic), três cores copiadas de `spareColors` e `launchedIn` na jogada do lançamento. A página do modelo, o catálogo e o comparador aparecem sozinhos. Quando a competência subir, rever os limiares de `levels` para cada modelo manter o seu papel (secção 4).
