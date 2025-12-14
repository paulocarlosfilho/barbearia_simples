# Guia Completo: Configurar Google Calendar API

## 📋 Pré-requisitos

- Conta Google (Gmail)
- Cartão de crédito para verificação (não será cobrado)
- 30 minutos de tempo

## Parte 1: Google Cloud Console

### 1.1 Criar Projeto

1. Acesse [Google Cloud Console](https://console.cloud.google.com)
2. Faça login com sua conta Google
3. No topo, clique em **"Select a project"** → **"NEW PROJECT"**
4. Nome do projeto: `Barbearia Alpha`
5. Clique em **"CREATE"**
6. Aguarde a criação (leva ~30 segundos)

### 1.2 Ativar Google Calendar API

1. No menu lateral, vá em **"APIs & Services"** → **"Library"**
2. Na busca, digite: `Google Calendar API`
3. Clique no resultado **"Google Calendar API"**
4. Clique em **"ENABLE"** (Ativar)
5. Aguarde a ativação

### 1.3 Configurar Tela de Consentimento OAuth

1. No menu lateral, vá em **"APIs & Services"** → **"OAuth consent screen"**
2. Selecione **"External"** (Externo)
3. Clique em **"CREATE"**

**Preencha os campos:**
- **App name**: `Barbearia Alpha`
- **User support email**: Seu email
- **App logo**: (opcional)
- **App domain**: Deixe em branco por enquanto
- **Developer contact information**: Seu email

4. Clique em **"SAVE AND CONTINUE"**

**Scopes (Escopos):**
5. Clique em **"ADD OR REMOVE SCOPES"**
6. Na busca, digite: `calendar`
7. Marque: `https://www.googleapis.com/auth/calendar`
8. Clique em **"UPDATE"**
9. Clique em **"SAVE AND CONTINUE"**

**Test users:**
10. Clique em **"ADD USERS"**
11. Adicione o email do barbeiro (que vai usar o calendário)
12. Clique em **"ADD"**
13. Clique em **"SAVE AND CONTINUE"**

14. Revise e clique em **"BACK TO DASHBOARD"**

### 1.4 Criar Credenciais OAuth 2.0

1. No menu lateral, vá em **"APIs & Services"** → **"Credentials"**
2. Clique em **"+ CREATE CREDENTIALS"** → **"OAuth client ID"**
3. Application type: **"Web application"**
4. Name: `Barbearia Alpha Web Client`

**Authorized redirect URIs:**
5. Clique em **"+ ADD URI"**
6. Cole: `http://localhost:5000/auth/google/callback`
7. Clique em **"CREATE"**

**IMPORTANTE:** Uma janela vai aparecer com:
- **Client ID**: `123456789-abc...googleusercontent.com`
- **Client Secret**: `GOCSPX-abc123...`

8. **COPIE AMBOS** e guarde em um lugar seguro!
9. Clique em **"OK"**

## Parte 2: Configurar Backend

### 2.1 Criar arquivo .env

1. Vá na pasta `backend/`
2. Copie `.env.example` para `.env`
3. Abra `.env` e preencha:

```env
# Cole as credenciais do Google Cloud
GOOGLE_CLIENT_ID=cole-aqui-o-client-id
GOOGLE_CLIENT_SECRET=cole-aqui-o-client-secret
GOOGLE_REDIRECT_URI=http://localhost:5000/auth/google/callback

# Supabase (já tem no .env.local do frontend)
SUPABASE_URL=https://xkksukyxmliyhyzgkgfy.supabase.co
SUPABASE_SERVICE_KEY=cole-aqui-a-service-key-do-supabase

# Server
PORT=5000
FRONTEND_URL=http://localhost:3000
```

**Como pegar a Supabase Service Key:**
1. Vá no [Supabase](https://supabase.com)
2. Abra seu projeto
3. Vá em **Settings** → **API**
4. Copie a **service_role key** (NÃO é a anon key!)

### 2.2 Instalar Dependências

```bash
cd backend
npm install
```

### 2.3 Executar Backend

```bash
npm start
```

Deve aparecer:
```
🚀 Backend running on http://localhost:5000
📅 Google Calendar integration ready
```

## Parte 3: Atualizar Supabase

### 3.1 Adicionar Campos para Tokens

1. Vá no [Supabase](https://supabase.com)
2. Abra seu projeto
3. Vá em **SQL Editor**
4. Clique em **"New Query"**
5. Cole o conteúdo do arquivo `supabase-tokens-migration.sql`
6. Clique em **"RUN"**

## Parte 4: Atualizar Frontend

### 4.1 Adicionar URL do Backend

1. Abra `.env.local` na raiz do projeto
2. Adicione:
```env
VITE_BACKEND_URL=http://localhost:5000
```

## Parte 5: Testar Integração

### 5.1 Fluxo Completo

1. **Inicie o backend**: `cd backend && npm start`
2. **Inicie o frontend**: `npm run dev` (na raiz)
3. **Acesse** `http://localhost:3000/admin`
4. **Faça login** (senha: `alpha2024`)
5. **Assine o plano** (R$ 200/mês)
6. **Clique em "Configurar Google Calendar"**
7. **Faça login com Google** (use o email que adicionou como test user)
8. **Autorize** o acesso ao calendário
9. **Deve redirecionar** de volta para o admin

### 5.2 Testar Criação de Evento

1. **Volte para a home** (`http://localhost:3000`)
2. **Clique em "Reservar"** em um serviço
3. **Preencha** o formulário
4. **Confirme** a reserva
5. **Abra o Google Calendar** do barbeiro
6. **Verifique** se o evento foi criado!

## 🎉 Pronto!

Agora o sistema está totalmente integrado com o Google Calendar!

## 🔧 Troubleshooting

### Erro: "redirect_uri_mismatch"
- Verifique se a URI no Google Cloud é exatamente: `http://localhost:5000/auth/google/callback`
- Não pode ter `/` no final
- Deve ser HTTP (não HTTPS) em desenvolvimento

### Erro: "invalid_client"
- Verifique se o Client ID e Secret estão corretos no `.env`
- Certifique-se de não ter espaços extras

### Erro: "Access blocked: This app's request is invalid"
- Adicione seu email como test user na tela de consentimento
- Aguarde alguns minutos após adicionar

### Backend não inicia
- Verifique se a porta 5000 está livre
- Rode: `npm install` novamente
- Verifique se o `.env` está preenchido corretamente

## 📱 Próximos Passos (Deploy)

Quando for colocar em produção:
1. Hospedar backend (Render, Railway, Vercel)
2. Atualizar redirect URI no Google Cloud para a URL de produção
3. Atualizar `FRONTEND_URL` e `GOOGLE_REDIRECT_URI` no `.env`
4. Mudar OAuth consent screen de "Testing" para "In production"
