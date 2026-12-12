# SPEC — Linstour (Especificação Técnica & Arquitetura)

**Versão:** 1.0  
**Data:** 2026-12-08  
**Referência:** [PRD.md](file:///Users/claudio-lins/Documents/www/linstour/CONTEXT_FILES/PRD.md)  

---

## 1. Stack Tecnológica

- **Framework**: Next.js `16.5.1` (App Router, Server Components, Route Handlers, Server Actions) + React `19.3.1` + TypeScript `^5`
- **Estilização**: Tailwind CSS `v4` (`@tailwindcss/turbopack` `4.3.3`)
- **Banco de Dados**: Supabase PostgreSQL (`DATABASE_URL` via pooler `6543` e `DIRECT_URL` via sessão `5432`)
- **ORM**: Prisma (última versão estável)
- **Storage**: Supabase Storage (bucket público `linstour-media` para `hero/`, `tours/`, `stops/`)
- **Autenticação**: Better Auth (com Prisma Adapter, e-mail/senha para Admin)
- **Mapa Interativo**: `maplibre-gl` (ou `leaflet` + `react-leaflet`) com tiles gratuitos minimalistas (CartoDB Positron / OpenStreetMap) — sem necessidade de API Key
- **E-mail**: Resend (`resend` SDK)
- **Validação**: Zod
- **APIs Externas**:
  - **Clima**: OpenWeatherMap (`SECRET_KEY_WEATHER_LISBON` já no `.env`)
  - **Câmbio**: Frankfurter API (`https://api.frankfurter.dev/v2/rates?base=EUR&quotes=BRL,USD,GBP`)

---

## 2. Variáveis de Ambiente (`.env`)

Além das já existentes (`SECRET_KEY_WEATHER_LISBON`, `DATABASE_URL`, `DIRECT_URL`), o projeto utilizará:
- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side upload no Storage via CMS)
- `BETTER_AUTH_SECRET` e `BETTER_AUTH_URL`
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LINSTOUR_ADMIN_EMAIL`

---

## 3. Modelagem de Dados (Prisma Schema)

### 3.1. Enums
- `InquiryStatus`: `NEW`, `CONTACTED`, `CONFIRMED`, `ARCHIVED`
- `TestimonialStatus`: `PENDING`, `APPROVED`, `REJECTED`

### 3.2. Autenticação (Better Auth)
Modelos padrão exigidos pelo Better Auth (`User`, `Session`, `Account`, `Verification`), com campo `role` (`"admin"`) em `User`.

### 3.3. Domínio Linstour

```prisma
model HeroImage {
  id        String   @id @default(cuid())
  imageUrl  String
  title     String?
  location  String?
  order     Int      @default(0)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Tour {
  id            String            @id @default(cuid())
  slug          String            @unique
  isActive      Boolean           @default(true)
  order         Int               @default(0)
  durationHours Int
  weatherCity   String            @default("Lisbon")
  coverImageUrl String
  // Conteúdo multi-idioma estruturado em JSONB: { pt: {...}, en: {...}, es: {...} }
  // Campos: title, subtitle, description, highlights (string[])
  translations  Json
  stops         TourStop[]
  pricingTiers  TourPricingTier[]
  inquiries     BookingInquiry[]
  testimonials  Testimonial[]
  createdAt     DateTime          @default(now())
  updatedAt     DateTime          @updatedAt
}

model TourStop {
  id           String  @id @default(cuid())
  tourId       String
  tour         Tour    @relation(fields: [tourId], references: [id], onDelete: Cascade)
  order        Int
  latitude     Float
  longitude    Float
  imageUrl     String?
  // JSONB { pt: { name, shortDescription, details }, en: {...}, es: {...} }
  translations Json

  @@index([tourId, order])
}

model TourPricingTier {
  id           String           @id @default(cuid())
  tourId       String
  tour         Tour             @relation(fields: [tourId], references: [id], onDelete: Cascade)
  order        Int              @default(0)
  maxGuests    Int
  priceEur     Decimal          @db.Decimal(10, 2)
  // JSONB { pt: { label }, en: { label }, es: { label } }
  translations Json
  inquiries    BookingInquiry[]

  @@index([tourId, order])
}

model BookingInquiry {
  id            String           @id @default(cuid())
  tourId        String
  tour          Tour             @relation(fields: [tourId], references: [id], onDelete: Restrict)
  pricingTierId String?
  pricingTier   TourPricingTier? @relation(fields: [pricingTierId], references: [id], onDelete: SetNull)
  customerName  String
  customerEmail String
  customerPhone String
  preferredDate DateTime
  guestsCount   Int
  locale        String           @default("pt")
  currency      String           @default("EUR")
  notes         String?
  status        InquiryStatus    @default(NEW)
  createdAt     DateTime         @default(now())
  updatedAt     DateTime         @updatedAt

  @@index([status, createdAt])
}

model Testimonial {
  id          String            @id @default(cuid())
  tourId      String?
  tour        Tour?             @relation(fields: [tourId], references: [id], onDelete: SetNull)
  authorName  String
  authorCity  String?
  rating      Int               @default(5) // 1 a 5
  comment     String
  locale      String            @default("pt")
  status      TestimonialStatus @default(PENDING)
  isFeatured  Boolean           @default(false)
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt

  @@index([status, isFeatured])
  @@index([tourId, status])
}
```

> **Helper de Tradução**: Função `getLocalizedContent(translations, locale)` retorna o idioma solicitado (`pt` | `en` | `es`) e faz fallback automático para `pt` caso o campo esteja vazio.

---

## 4. Arquitetura de Rotas e API

### 4.1. Rotas Públicas (App Router)
- `/` — Home Minimalista:
  - Hero fullscreen com troca automática a cada `180_000ms` (3 min) + transição fade.
  - Grid/carrossel de Cards Glassmorphism dos passeios ativos.
  - Header com seletor de idioma (`PT`/`EN`/`ES`), moeda (`EUR`/`BRL`/`USD`/`GBP`) e widget de clima de Lisboa.
  - Bloco discreto de depoimentos em destaque (`status = APPROVED` e `isFeatured = true`).
- `/tours/[slug]` — Experiência do Passeio:
  - Mapa interativo ocupando a área principal (marcadores numerados + rota visual + tooltips com foto opcional).
  - Barra lateral fixa responsiva (drawer no mobile) com: resumo, clima de `tour.weatherCity`, itinerário sincronizado com o mapa, tabela de preços convertida, formulário de solicitação de reserva e seção de depoimentos do passeio (listagem aprovada + formulário de envio).

### 4.2. Rotas Administrativas (`/admin`)
- `/admin/login` — Login via Better Auth.
- `/admin` — Dashboard resumido (contadores de solicitações `NEW` e depoimentos `PENDING`).
- `/admin/tours` — Listagem, criação e edição de Passeios, Pontos do Mapa (`TourStop`) e Faixas de Preço (`TourPricingTier`).
- `/admin/hero` — Upload e ordenação de `HeroImage`.
- `/admin/inquiries` — Caixa de entrada de `BookingInquiry` com filtro e mudança de status.
- `/admin/testimonials` — Fila de moderação (`PENDING` / `APPROVED` / `REJECTED`), toggle `isFeatured` e criação/edição manual.

### 4.3. Endpoints / Route Handlers (`/api/...`)
- `GET /api/auth/[...all]` & `POST /api/auth/[...all]` — Better Auth handler.
- `GET /api/rates` — Proxy com cache (`revalidate = 3600`) para Frankfurter API (`EUR -> BRL, USD, GBP`). Retorna fallback `{ base: "EUR", rates: { EUR: 1 } }` em caso de erro.
- `GET /api/weather?city=Lisbon` — Proxy com cache (`revalidate = 1800`, 30 min) para OpenWeatherMap.
- `POST /api/inquiries` — Valida com Zod, verifica honeypot anti-spam, grava `BookingInquiry` e dispara os 2 e-mails via Resend (Admin + Cliente no idioma `locale`).
- `POST /api/testimonials` — Valida com Zod, verifica honeypot, grava `Testimonial` com `status = PENDING`.
- `POST /api/admin/upload` — Protegido por sessão Admin; envia imagem para o Supabase Storage e retorna `publicUrl`.
- Rotas/Server Actions protegidas para CRUD de `tours`, `hero`, `inquiries` e `testimonials`.

---

## 5. Estratégia de Seed Inicial

O script `prisma/seed.ts` deverá ser idempotente (`upsert`) e criar:
1. **Usuário Admin inicial** (via Better Auth / hash seguro com credenciais configuráveis via env ou padrão de dev).
2. **HeroImages iniciais** apontando para `/home/lisboa-castelo-sao-jorge.jpg`, `/home/rio-tejo.jpeg` e `/home/torre-de-belem.jpg`.
3. **3 Passeios completos (`PT`, `EN`, `ES`)** com coordenadas reais aproximadas de cada parada e faixas de preço exemplo:
   - `lisboa-fatima-obidos`: Lisboa → Fátima → Batalha → Alcobaça → Nazaré → Óbidos → Lisboa (`weatherCity: "Fatima"`).
   - `lisboa-evora`: Lisboa → Évora (Centro Histórico / Cartuxa / Herdade do Esporão) → Lisboa (`weatherCity: "Evora"`).
   - `lisboa-arrabida-espichel`: Lisboa → Azeitão (Bacalhôa) → Serra da Arrábida → Cabo Espichel → Lisboa (`weatherCity: "Setubal"`).

---

## 6. Marcos de Execução (Milestones)

1. **Marco 1 — Fundação & Banco de Dados**: Configurar Prisma + Supabase Postgres, Better Auth, Supabase Storage helper e `seed.ts` com os 3 passeios e Admin.
2. **Marco 2 — Serviços Externos & i18n**: Implementar cache de Câmbio (Frankfurter), Clima (OpenWeatherMap), serviço de E-mail (Resend) e dicionário de interface `PT`/`EN`/`ES`.
3. **Marco 3 — Vitrine Pública**: Home minimalista (Hero 3 min + Cards glassmorphism + Clima + Depoimentos destaque) e página `/tours/[slug]` (Mapa interativo com tooltips + Barra lateral completa + Formulários de reserva e depoimento).
4. **Marco 4 — CMS (`/admin`)**: Autenticação, CRUD de Passeios/Pontos/Preços, Upload no Storage, Gestão de Hero, Leads e Moderação de Depoimentos.
5. **Marco 5 — Verificação Final**: Build (`next build`), lint, testes de fluxo ponta a ponta (reserva, moderação de depoimento, troca de moeda/idioma).
