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

## Fotos maiores no popup do mapa (01/01/2027)

- [x] `components/public/TourMap.tsx`: foto `190px -> 260px` (desktop), `object-position: center 32%`, popup `min(440px, 86vw)`, Leaflet `maxWidth: 480` / `minWidth: 300`
- [x] Correção pós-QA: altura responsiva no mobile via `.linstour-popup-carousel` em `app/globals.css` (`clamp(115px, 17vh, 145px)` em `< 1024px`, `260px` em `lg+`), `autoPanPaddingTopLeft` dinâmico e deslocamento vertical no `flyTo` (`180px` desktop / `150px` mobile)
- [x] Validar no Mac: `bun run lint` (0 erros/warnings), `bun run build` (27/27 rotas) e QA visual 8/8 aprovado em `/tours/lisboa-fatima-obidos` (desktop e mobile, claro e escuro, Santuário e Batalha, 0 erros de console)
- [x] Commit e deploy (01/01/2027, `09da5d9`, `https://www.linstur.com`, verificado em produção)

## Seção "Seu carro" + CMS `/admin/car` (02/01/2027)

- [x] Banco: `bun run db:generate` e `bun run db:push` (tabela `car_image` criada no Supabase, demais tabelas intactas)
- [x] Correção no build: adicionado `"car"` em `MediaFolder` (`lib/storage.ts`) e `ALLOWED_FOLDERS` (`app/api/admin/upload/route.ts`)
- [x] Validar no Mac: `bun run lint` (0 erros/warnings) e `bun run build` (29/29 rotas)
- [x] QA em `http://localhost:3000`: Home com 4 placeholders (claro/escuro, desktop/mobile, 0 erros); `/admin/car` abre, adiciona foto com legenda e aparece na Home, ocultar esconde da Home e remover restaura placeholders; foto de teste removida
- [ ] Commit e deploy só após aprovação do Claudio

## Pendências conhecidas

- [ ] Otimizar a logo na origem (`linstur_lg_07.png`, 5,3 MB no repositório; entrega já otimizada via next/image)
- [ ] Licença RNAAT, depoimentos e capas duplicadas de Fátima/Sintra
