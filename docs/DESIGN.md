# DESIGN.md — LinsTur

## Tema claro/escuro (27/12/2026)

- Direção aprovada: **vidro claro**. Mesmo layout e foto em tela cheia; no claro, véu quente luminoso sobre a foto, texto grafite e cards de vidro branco translúcido. No escuro, o visual original fica intacto.
- Primeira visita segue o tema do aparelho (`prefers-color-scheme`); a escolha manual no toggle vence e fica guardada em `localStorage` (`linstur-theme`). Script anti-flash em `app/layout.tsx`.
- Tokens semânticos em `app/globals.css` (`--background`, `--foreground`, `--surface`, `--surface-border`, `--accent`, `--success`, `--danger`, `--info` etc.), expostos ao Tailwind via `@theme inline`. Componentes públicos usam os tokens, não cores fixas.
- Paleta clara: fundo `#faf8f3`, texto `#1c1917`, destaque âmbar `#b45309`. Paleta escura: fundo `#09090b`, texto `#f4f4f5`, destaque `#fcd34d`.
- Pílulas sobre foto (duração no card, localização no hero) continuam escuras nos dois temas, por legibilidade.
- Logo `linstur_lg_07.png` funciona nos dois temas (selo com interior branco). Peso de 5,3 MB segue como otimização pendente.
- Overlay claro da home aprovado em 48% / 30% / 62% (topo/meio/base), para a foto aparecer; botão de tema sólido com ícone âmbar, para não sumir sobre o mapa claro.
- Escopo v1: site público. CMS `/admin` fora do tema.
