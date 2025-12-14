# Guia: Configurar Mercado Pago PIX

## 📋 Pré-requisitos

- Conta no Mercado Pago (gratuita)
- CPF ou CNPJ
- 10 minutos

## Passo 1: Criar Conta no Mercado Pago

1. Acesse [Mercado Pago Developers](https://www.mercadopago.com.br/developers)
2. Clique em **"Criar conta"** (se não tiver)
3. Faça login com sua conta Mercado Pago

## Passo 2: Criar Aplicação

1. No painel, vá em **"Suas integrações"**
2. Clique em **"Criar aplicação"**
3. Preencha:
   - **Nome da aplicação**: `Barbearia Alpha`
   - **Descrição**: `Sistema de agendamento para barbearias`
   - **Modelo de integração**: `Pagamentos online e em loja física`
4. Clique em **"Criar aplicação"**

## Passo 3: Pegar Credenciais

### Modo Teste (Para testar sem pagar de verdade)

1. Na sua aplicação, vá em **"Credenciais"**
2. Selecione **"Credenciais de teste"**
3. Copie o **Access Token de teste**
4. Cole no `.env` do backend:

```env
MERCADOPAGO_ACCESS_TOKEN=TEST-123456789-...
```

### Modo Produção (Para receber pagamentos reais)

1. Na sua aplicação, vá em **"Credenciais"**
2. Selecione **"Credenciais de produção"**
3. **IMPORTANTE**: Você precisa ativar sua conta primeiro:
   - Vá em **"Configurações"** → **"Dados da conta"**
   - Complete os dados da sua empresa
   - Aguarde aprovação (leva ~24h)
4. Copie o **Access Token de produção**
5. Cole no `.env` do backend:

```env
MERCADOPAGO_ACCESS_TOKEN=APP-123456789-...
```

## Passo 4: Testar Integração

### 4.1 Instalar Dependências

```bash
cd backend
npm install
```

### 4.2 Iniciar Backend

```bash
npm start
```

### 4.3 Testar Criação de PIX

Faça uma requisição POST para testar:

```bash
curl -X POST http://localhost:5000/payment/create-pix \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@email.com","name":"Teste","cpf":"12345678900"}'
```

Deve retornar:

```json
{
  "id": "123456789",
  "status": "pending",
  "qr_code": "00020126...",
  "qr_code_base64": "iVBORw0KGgoAAAA...",
  "ticket_url": "https://www.mercadopago.com.br/payments/123456789/ticket"
}
```

## Passo 5: Testar Pagamento

### Modo Teste

1. Use o QR Code gerado
2. Use o app do Mercado Pago em **modo sandbox**
3. Ou use cartões de teste: [Lista de cartões](https://www.mercadopago.com.br/developers/pt/docs/checkout-api/additional-content/test-cards)

### Modo Produção

1. Use o QR Code gerado
2. Escaneie com qualquer app de banco
3. Pague normalmente
4. O dinheiro cai na sua conta Mercado Pago

## Passo 6: Verificar Status do Pagamento

```bash
curl http://localhost:5000/payment/status/123456789
```

Retorna:

```json
{
  "id": "123456789",
  "status": "approved",  // ou "pending", "rejected"
  "status_detail": "accredited"
}
```

## 🎉 Pronto

Agora o sistema está integrado com Mercado Pago PIX!

## 📱 Webhooks (Opcional - Avançado)

Para receber notificações automáticas quando o pagamento for aprovado:

1. No painel do Mercado Pago, vá em **"Webhooks"**
2. Adicione a URL: `https://seu-backend.com/payment/webhook`
3. Selecione eventos: `payment`
4. Implemente o endpoint no backend para processar notificações

## 🔧 Troubleshooting

### Erro: "invalid access_token"

- Verifique se copiou o token completo
- Certifique-se de usar o token correto (teste ou produção)

### Erro: "unauthorized"

- Sua conta pode não estar ativada
- Complete os dados da empresa no painel

### QR Code não aparece

- Verifique se está usando `payment_method_id: 'pix'`
- Certifique-se de que o valor é maior que R$ 0,01

## 💰 Taxas

- **PIX**: 0,99% por transação
- **Sem mensalidade**
- Saque para conta bancária: Grátis

## 🚀 Deploy

Quando for para produção:

1. Troque para credenciais de produção
2. Configure webhooks para sua URL de produção
3. Ative sua conta no Mercado Pago
