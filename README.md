# Leads Classifications

Plataforma fullstack para classificacao inteligente de leads com:
- Backend em `Node.js + TypeScript + Express + Socket.IO`.
- Frontend em `React + TypeScript + Tailwind`.
- Integracao com OpenAI (ChatGPT) para classificar leads.
- Webhook de WhatsApp em tempo real (Meta Cloud API).

## Sumario
- [Visao Geral](#visao-geral)
- [Arquitetura](#arquitetura)
- [Requisitos](#requisitos)
- [Estrutura do Repositorio](#estrutura-do-repositorio)
- [Configuracao de Ambiente](#configuracao-de-ambiente)
- [Como Rodar Localmente](#como-rodar-localmente)
- [API e Contratos](#api-e-contratos)
- [Tempo Real (Socket.IO)](#tempo-real-socketio)
- [Integracao com WhatsApp](#integracao-com-whatsapp)
- [Integracao com OpenAI](#integracao-com-openai)
- [Scripts](#scripts)
- [Troubleshooting](#troubleshooting)

## Visao Geral

O sistema recebe mensagens de leads (via formulario manual e/ou WhatsApp), classifica automaticamente e atualiza um dashboard em tempo real com:
- Interesse do cliente.
- Temperatura do lead (`frio`, `morno`, `quente`).
- Intencao (`compra`, `suporte`, `cancelamento`, `duvida`).
- Proxima acao sugerida.
- Resumo da conversa.
- Dados do cliente (`nome`, `telefone`, `email`, `mensagem`, `origem`, `status`).
- KPIs: quentes, mornos, frios, compra e suporte.

## Arquitetura

### Backend (`lead-intelligence-classifier`)
- API REST com Express.
- Validacao com Zod.
- Persistencia local em `data/leads.json`.
- Classificacao por OpenAI; fallback heuristico quando nao ha chave.
- Webhook WhatsApp (`GET/POST /webhooks/whatsapp`).
- Realtime com Socket.IO (`lead:update`, `dashboard:update`).

### Frontend (`lead-intelligence-frontend`)
- React + Vite + Tailwind.
- UI componentizada por dominio (`features/leads/components`).
- Estado de pagina em hook (`useLeadsDashboard`).
- Consumo da API + assinaturas Socket.IO para atualizacao em tempo real.

## Requisitos

- Node.js `20+`
- npm `9+` (ou compativel)
- Conta OpenAI (opcional, mas recomendada para classificacao IA real)
- Conta Meta Developer / WhatsApp Cloud API (opcional)

## Estrutura do Repositorio

```text
leads-classifications/
|-- lead-intelligence-classifier/   # backend
`-- lead-intelligence-frontend/     # frontend React + Tailwind
```

## Configuracao de Ambiente

### 1) Backend

No diretorio `lead-intelligence-classifier`, crie `.env` com base no `.env.example`:

```env
PORT=3333
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
WHATSAPP_VERIFY_TOKEN=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_AUTO_REPLY=false
CORS_ORIGIN=*
```

Descricao das variaveis:
- `PORT`: porta da API/backend.
- `OPENAI_API_KEY`: chave da OpenAI.
- `OPENAI_MODEL`: modelo usado na classificacao.
- `WHATSAPP_VERIFY_TOKEN`: token de verificacao do webhook Meta.
- `WHATSAPP_ACCESS_TOKEN`: token da API Graph (WhatsApp).
- `WHATSAPP_PHONE_NUMBER_ID`: ID do numero WhatsApp Cloud API.
- `WHATSAPP_AUTO_REPLY`: `true/false` para resposta automatica no WhatsApp.
- `CORS_ORIGIN`: origem permitida no CORS.

### 2) Frontend

No diretorio `lead-intelligence-frontend`, crie `.env` com base no `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3333
VITE_SOCKET_URL=http://localhost:3333
```

## Como Rodar Localmente

Abra dois terminais.

### Terminal 1: Backend

```bash
cd C:\www\leads-classifications\lead-intelligence-classifier
npm install
npm run dev
```

Backend disponivel em `http://localhost:3333`.

### Terminal 2: Frontend

```bash
cd C:\www\leads-classifications\lead-intelligence-frontend
npm install
npm run dev
```

Frontend disponivel em `http://localhost:5173`.

## API e Contratos

Base URL local: `http://localhost:3333`

### Healthcheck
- `GET /api/health`
- Resposta:

```json
{ "status": "ok" }
```

### Criar/classificar lead
- `POST /api/leads/classify`
- Exemplo de payload:

```json
{
  "nome": "Maria Souza",
  "telefone": "+5511999999999",
  "email": "maria@empresa.com",
  "mensagem": "Quero contratar hoje, qual o preco do plano?",
  "origem": "site",
  "status": "novo"
}
```

### Listar leads
- `GET /api/leads`
- Filtros opcionais:
  - `temperature=frio|morno|quente`
  - `intention=compra|suporte|cancelamento|duvida`
  - `status=novo|em_atendimento|qualificado|convertido|perdido`

### Atualizar status
- `PATCH /api/leads/:id/status`
- Payload:

```json
{ "status": "qualificado" }
```

### Dashboard/KPIs
- `GET /api/dashboard`

### Webhook WhatsApp
- `GET /webhooks/whatsapp` (verificacao Meta)
- `POST /webhooks/whatsapp` (mensagens recebidas)

## Tempo Real (Socket.IO)

Eventos emitidos pelo backend:
- `lead:update`: lista completa atualizada de leads.
- `dashboard:update`: KPIs atualizados.

O frontend assina esses eventos automaticamente.

## Integracao com WhatsApp

Para receber mensagens em tempo real no backend:

1. Configure app no Meta Developers e habilite WhatsApp Cloud API.
2. Aponte o webhook para:
   - URL: `https://SEU_DOMINIO_PUBLICO/webhooks/whatsapp`
   - Verify Token: mesmo valor de `WHATSAPP_VERIFY_TOKEN`.
3. Preencha no `.env`:
   - `WHATSAPP_ACCESS_TOKEN`
   - `WHATSAPP_PHONE_NUMBER_ID`
4. Para ambiente local, use tunel (ex.: ngrok/cloudflared) para expor `localhost:3333`.

Se `WHATSAPP_AUTO_REPLY=true`, o sistema envia resposta automatica com a proxima acao sugerida.

## Integracao com OpenAI

Se `OPENAI_API_KEY` estiver configurada:
- O backend chama OpenAI para classificar o lead.
- Retorna JSON estruturado com `interest`, `temperature`, `intention`, `nextAction`, `summary`.

Se `OPENAI_API_KEY` nao estiver configurada:
- O sistema usa classificador heuristico interno (fallback).

## Scripts

### Backend (`lead-intelligence-classifier`)
- `npm run dev` -> sobe em modo desenvolvimento (`tsx watch`).
- `npm run build` -> compila TypeScript para `dist`.
- `npm start` -> executa build em producao (`node dist/server.js`).

### Frontend (`lead-intelligence-frontend`)
- `npm run dev` -> sobe Vite em desenvolvimento.
- `npm run build` -> build de producao (`tsc -b && vite build`).
- `npm run preview` -> preview local do build.

## Troubleshooting

- Frontend nao conecta no backend:
  - Confirme se backend esta em `http://localhost:3333`.
  - Verifique `.env` do frontend (`VITE_API_BASE_URL`, `VITE_SOCKET_URL`).

- Classificacao IA nao funciona:
  - Verifique `OPENAI_API_KEY`.
  - Sem chave valida, o sistema cai para fallback heuristico.

- Webhook WhatsApp retorna `403`:
  - `WHATSAPP_VERIFY_TOKEN` diferente do token cadastrado na Meta.

- CORS bloqueando requisicoes:
  - Ajuste `CORS_ORIGIN` no backend.

- Dados nao persistem:
  - Verifique permissao de escrita no arquivo `lead-intelligence-classifier/data/leads.json`.

---

Se desejar, voce pode publicar este repositorio no GitHub exatamente com esta estrutura e este `README.md` na raiz.
