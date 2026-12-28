# TASKS.md — LinsTur

## Tema claro/escuro

- [x] Auditoria das cores e superfícies públicas (27/12/2026)
- [x] Mockup da home em vidro claro aprovado (27/12/2026)
- [x] Tokens em `app/globals.css`, script anti-flash e `ThemeToggle`
- [x] Migração dos componentes públicos e páginas para os tokens
- [x] Validar no Mac: `bun run lint` e `bun run build` (27/12/2026)
- [x] QA visual claro/escuro: home, detalhe do passeio, minhas reservas, mobile e PT/EN/ES (27/12/2026)
- [x] Conferir contraste e o popup do mapa nos dois temas (27/12/2026 — corrigido `bg-background` sólido no `ThemeToggle`)
- [x] Commit e deploy só após aprovação do Claudio (27/12/2026, `6b287ca`, no ar)

## Imagens com next/image (28/12/2026)

- [x] Regra de imagens no `docs/RULES.md`
- [x] Migrar os 7 `<img>` JSX (TopBar, TourCard, SiteFooter, AdminNav, HeroManager, MultiMediaUploadField, admin/login) e o hero de background CSS para `next/image`
- [x] Logo nova (28/12/2026): só a positiva `linstur_pos_lg_00` nos dois temas, no CMS e no JSON-LD, via `BrandLogo`; negativa testada e não aprovada, arquivo mantido em `public/logos/` sem uso e fora do commit
- [x] Validar no Mac: lint sem warnings de `<img>`, build e QA visual (home, detalhe, admin) (28/12/2026 — corrigido `images.localPatterns` em `next.config.ts` para `/api/media?pathname=...`)
- [ ] Commit e deploy só após aprovação do Claudio

## Pendências conhecidas

- [ ] Otimizar a logo na origem (`linstur_lg_07.png`, 5,3 MB no repositório; entrega já otimizada via next/image)
- [ ] Licença RNAAT, depoimentos e capas duplicadas de Fátima/Sintra
