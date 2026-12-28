# RULES

Regras fixas de desenvolvimento do Claudio:

- Código sempre em TypeScript.
- Funções tradicionais (`function`) em vez de arrow functions.
- Ao criar ou alterar código, informar o nome do arquivo no topo e destacar as mudanças com comentários.
- Banco de dados: `snake_case` sem aspas em tabelas e colunas.
- Validar antes de programar: pesquisa, mockup, contratos de dados/API, só então framework.
- Contratos, APIs e frontends desacoplados.
- Imagens: usar sempre o componente `Image` de `next/image` em vez de `<img>`, com `width`/`height` (ou `fill`) e `sizes` adequados ao layout; `priority` apenas na imagem principal acima da dobra. Exceções: SVG inline, tiles de mapa, e-mail e OG image. Domínios remotos devem estar em `remotePatterns` no `next.config`. Arquivos-fonte grandes devem ser otimizados na origem quando possível — `next/image` otimiza a entrega, não o repositório.
