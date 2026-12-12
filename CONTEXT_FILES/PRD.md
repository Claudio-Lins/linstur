# PRD — Linstour (Product Requirements Document)

**Versão:** 1.0  
**Data:** 2026-12-08  
**Projeto:** Linstour — Vitrine de Passeios Privativos em Portugal & CMS  

---

## 1. Visão Geral e Objetivo do Produto

A **Linstour** é uma plataforma web full-stack voltada para apresentar os passeios turísticos privativos oferecidos pela empresa em Portugal (com foco em Lisboa e arredores).

O objetivo é unir uma **experiência visual minimalista e imersiva** para turistas (nacionais e internacionais) com um **CMS administrativo completo** para gestão autônoma de passeios, roteiros no mapa, imagens, solicitações de reserva e depoimentos de clientes.

---

## 2. Público-Alvo e Personas

1. **Visitante / Turista (Público Geral)**
   - Idiomas: Português (`PT`), Inglês (`EN`) e Espanhol (`ES`).
   - Moedas de visualização: Euro (`EUR` - base), Real (`BRL`), Dólar (`USD`) e Libra (`GBP`).
   - Busca clareza no roteiro, visualização geográfica dos pontos visitados, clima local, transparência de preços por grupo/veículo e um canal rápido para solicitar reserva/orçamento.
2. **Administrador / Equipe Linstour (CMS)**
   - Gerencia o catálogo de passeios, pontos de parada no mapa, faixas de preço, imagens de fundo da Home (*Hero*), caixa de entrada de solicitações de reserva e moderação de depoimentos.

---

## 3. Escopo Funcional (v1)

### 3.1. Experiência Pública (Vitrine & Passeios)

1. **Tela Inicial (Home Minimalista)**
   - **Hero Fullscreen Dinâmico**: Imagem em tela cheia ocupando o viewport, com transição suave automática a cada **3 minutos (180 segundos)** entre as imagens ativas cadastradas no CMS (com fallback para as imagens em `public/home/`).
   - **Cards Glassmorphism**: Apresentação dos passeios ativos em cards com fundo translúcido/vidro (`backdrop-blur`), exibindo foto de capa, título, duração estimada e preço inicial (*"A partir de €X"* convertido na moeda selecionada).
   - **Header Minimalista**: Seletor de idioma (`PT` / `EN` / `ES`), seletor de moeda (`EUR` / `BRL` / `USD` / `GBP`) e widget discreto com o **clima atual de Lisboa**.
   - **Depoimentos em Destaque**: Bloco discreto exibindo depoimentos aprovados e marcados como destaque (`isFeatured`) pelo Admin.

2. **Visualização do Passeio (`/tours/[slug]` ou Drawer Fullscreen)**
   - **Área Principal — Mapa Interativo**:
     - Mapa minimalista (MapLibre GL / Leaflet + tiles OpenStreetMap/Carto) centralizado na rota do passeio.
     - Marcadores numerados seguindo a ordem do roteiro.
     - **Tooltips interativos** ao clicar/passar o mouse sobre cada ponto, exibindo nome do local, descrição resumida e foto opcional do ponto.
   - **Barra Lateral Fixa (Detalhes & Conversão)**:
     - Título, descrição completa e destaques do passeio (no idioma ativo, com fallback para `PT`).
     - **Clima do Destino**: Previsão/clima atual da cidade principal do passeio.
     - **Itinerário Detalhado**: Lista sequencial das paradas (sincronizada com os pontos do mapa).
     - **Tabela de Preços**: Faixas por veículo/grupo (ex.: *Carro Privado até 4 pax*, *Van até 8 pax*) com valor convertido em tempo real para a moeda selecionada.
     - **Formulário de Solicitação de Reserva/Orçamento**: Nome, e-mail, telefone/WhatsApp, data pretendida, número de passageiros, faixa selecionada e observações.
     - **Depoimentos do Passeio + Envio de Avaliação**: Lista de depoimentos aprovados vinculados ao passeio e formulário para o cliente enviar um novo depoimento (que entra em fila de moderação).

### 3.2. Notificações e Integrações Externas

1. **E-mails Transacionais (Resend)**
   - Ao enviar uma solicitação de reserva:
     - **E-mail 1 (Admin)**: Notificação para a equipe Linstour com todos os dados da solicitação, passeio, faixa de preço e idioma/moeda escolhidos.
     - **E-mail 2 (Cliente)**: Confirmação automática enviada ao visitante no idioma selecionado (`PT`, `EN` ou `ES`).
2. **Previsão do Tempo (OpenWeatherMap)**
   - Consumo server-side utilizando a chave configurada no `.env`, com cache de **30 a 60 minutos** para proteger a cota da API.
3. **Conversão de Moedas (Frankfurter API)**
   - Consumo da API gratuita `api.frankfurter.dev` (taxas oficiais do Banco Central Europeu, sem necessidade de API key) com base `EUR` para `BRL`, `USD` e `GBP`, com cache server-side e fallback seguro para `EUR`.

### 3.3. Painel Administrativo / CMS (`/admin`)

Acesso restrito exclusivamente à equipe Linstour autenticado via **Better Auth**.

1. **Gestão de Passeios**
   - Criar, editar, reordenar, ativar/desativar e excluir passeios.
   - Edição multi-idioma (`PT`, `EN`, `ES`) para título, subtítulo, descrição e destaques.
   - Upload de foto de capa para o **Supabase Storage**.
   - Gerenciador de **Pontos do Mapa** (ordem, latitude, longitude, foto opcional e textos `PT`/`EN`/`ES` para tooltip e itinerário).
   - Gerenciador de **Faixas de Preço** (rótulo `PT`/`EN`/`ES`, limite de passageiros, valor em `EUR`).
2. **Gestão de Imagens do Hero**
   - Upload de imagens para o Supabase Storage, título/localização, ordem de exibição e status ativo/inativo.
3. **Gestão de Solicitações (Leads)**
   - Listagem das solicitações de reserva recebidas com filtros e atualização de status (`NEW`, `CONTACTED`, `CONFIRMED`, `ARCHIVED`).
4. **Moderação de Depoimentos**
   - Fila de depoimentos enviados pelos clientes (`PENDING`).
   - Ações: **Aprovar** (`APPROVED`), **Rejeitar** (`REJECTED`), marcar/desmarcar como **Destaque na Home** (`isFeatured`), além de criação/edição manual de depoimentos pelo Admin.

---

## 4. Passeios Iniciais (Seed)

O sistema deverá iniciar populado com 3 passeios reais em `PT`, `EN` e `ES`:
1. **Lisboa – Fátima – Batalha – Alcobaça – Nazaré – Óbidos – Lisboa**
2. **Lisboa – Évora (com visitas a Cartuxa ou Esporão) – Lisboa**
3. **Lisboa – Bacalhôa – Serra da Arrábida – Cabo Espichel – Lisboa**

---

## 5. Requisitos Não-Funcionais

- **Performance & Resiliência**: Cache de clima e câmbio no servidor; degradação graciosa caso APIs externas falhem; otimização de imagens com `next/image`.
- **Segurança**: Rotas `/admin` e endpoints de escrita administrativa protegidos por sessão Better Auth; validação de inputs no servidor (Zod); proteção anti-spam básica (rate limit/honeypot) nos formulários públicos de reserva e depoimento.
- **Fora de Escopo na v1**: Pagamento online (Stripe), área logada para clientes finais, blog/artigos e tradução automática por IA em tempo real.
