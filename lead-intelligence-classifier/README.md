# Classificador Inteligente de Leads

Projeto fullstack com:
- Classificacao de interesse do cliente.
- Temperatura do lead: frio, morno, quente.
- Intencao: compra, suporte, cancelamento, duvida.
- Proxima acao sugerida.
- Resumo da conversa.
- Integracao WhatsApp em tempo real (webhook + dashboard ao vivo).
- Integracao com ChatGPT via OpenAI API.
- Dados do cliente: nome, telefone, email, mensagem, origem, status.
- Dashboard com contadores: quentes, mornos, frios, compra, suporte.

## Requisitos
- Node.js 20+
- NPM

## Setup
1. Copie `.env.example` para `.env`.
2. Preencha as credenciais (OpenAI e WhatsApp).
3. Instale dependencias:
   ```bash
   npm install
   ```
4. Rode em desenvolvimento:
   ```bash
   npm run dev
   ```
5. Abra: `http://localhost:3333`

## Endpoints principais
- `POST /api/leads/classify`: classifica mensagem manualmente.
- `GET /api/leads`: lista leads.
- `PATCH /api/leads/:id/status`: atualiza status.
- `GET /api/dashboard`: KPIs do dashboard.
- `GET /webhooks/whatsapp`: verificacao do webhook Meta.
- `POST /webhooks/whatsapp`: recebe mensagens do WhatsApp.

## Observacoes
- Sem `OPENAI_API_KEY`, o sistema usa fallback heuristico.
- Dashboard recebe eventos em tempo real via Socket.IO.