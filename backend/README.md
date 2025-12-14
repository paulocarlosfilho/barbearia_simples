# Backend - Barbearia Alpha

Backend Node.js para integração com Google Calendar API.

## Instalação

```bash
cd backend
npm install
```

## Configuração

1. Copie `.env.example` para `.env`:
```bash
cp .env.example .env
```

2. Preencha as variáveis no `.env`:
- `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET`: Do Google Cloud Console
- `SUPABASE_URL` e `SUPABASE_SERVICE_KEY`: Do Supabase
- `PORT`: Porta do servidor (padrão: 5000)
- `FRONTEND_URL`: URL do frontend (padrão: http://localhost:3000)

## Executar

```bash
npm start
```

Ou com auto-reload:
```bash
npm run dev
```

## Endpoints

### GET /health
Health check do servidor

### GET /auth/google/url?subscriptionId=xxx
Retorna URL para OAuth do Google

### GET /auth/google/callback
Callback do OAuth (não chamar diretamente)

### POST /calendar/create-event
Cria evento no Google Calendar

Body:
```json
{
  "subscriptionId": "uuid",
  "serviceTitle": "Corte Masculino",
  "clientName": "João Silva",
  "clientPhone": "11999999999",
  "bookingDate": "2024-12-15",
  "bookingTime": "14:00"
}
```
