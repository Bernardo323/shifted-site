# Shifted — site da marca (regras do projeto)

Antes de qualquer tarefa, lê o SPEC.md. Ele manda; se algo aqui o contradisser, pergunta.

## Regras que nunca se quebram
- Texto visível em português de Portugal (PT-PT); o slogan principal fica em inglês.
- Números, produtos, mercados, jogadas e opções ESG só em `src/data/shifted.ts`. Nunca escrever números nos componentes. `null` = "Em breve" ou bloco escondido.
- Não inventar dados da empresa, especificações técnicas (mAh, GHz, megapíxeis, nm) nem testemunhos de clientes.
- Loja de demonstração: o checkout abre sempre o aviso; não pedir nem guardar dados pessoais; sem analytics nem cookies de rastreio.
- Nada de marcas, logótipos ou fotografias de outros fabricantes, e nada parecido com a marca real SHIFT (SHIFTphone). Telemóveis em renders próprios (SVG/CSS).
- Só promessas que as decisões reais cumprem (secção 7 do SPEC).
- Aviso académico no rodapé e `noindex` em todas as páginas.

## Como trabalhamos
- Uma etapa de cada vez (secção 8 do SPEC). No fim: `npm run build` e `npm run lint` sem erros, capturas com Playwright (1920×1080 e 390×844) das páginas novas, corrigir o que estiver mal (no máximo duas rondas), commit em git e parar com um resumo curto.
- Trabalha de forma económica: não explores alternativas que não pedi, edita só o necessário em vez de reescrever ficheiros inteiros e não instales dependências fora do SPEC sem perguntar.
- Se uma instrução for ambígua ou contraditória, pergunta em vez de assumir.
- Contas e serviços externos (GitHub, Vercel) são criados por mim; tu só dás as instruções.
- Mantém este ficheiro curto; os detalhes vão para o SPEC.md ou para o README.

## Comandos
- `npm run dev` — servidor local
- `npm run build` — exportação estática para `out/`
- `npm run lint` — verificação
- `npm run capturas -- / /rota [--estados]` — capturas Playwright (1920×1080 e 390×844, claro e escuro) em `capturas/`, depois do build; `--estados` junta cores, carrinho e aviso, pelo teclado
- `npm run og` — regenera `public/og.png` (Open Graph)
