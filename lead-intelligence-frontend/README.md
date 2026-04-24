# Frontend React + Tailwind (Lead Intelligence)

Frontend separado para o backend em `C:\www\lead-intelligence-classifier`.

## Requisitos
- Node.js 20+

## Setup
1. Copie `.env.example` para `.env`.
2. Instale dependencias:
   ```bash
   npm install
   ```
3. Rode em dev:
   ```bash
   npm run dev
   ```
4. Acesse: `http://localhost:5173`

## Integracao com backend
- API: `VITE_API_BASE_URL` (default `http://localhost:3333`)
- Socket.IO: `VITE_SOCKET_URL` (default `http://localhost:3333`)

## Endpoints usados
- `GET /api/leads`
- `POST /api/leads/classify`
- `PATCH /api/leads/:id/status`
- `GET /api/dashboard`