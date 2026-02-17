# Integração AbacatePay - Gateway de Pagamentos PIX

## 📋 Sobre o AbacatePay

AbacatePay é um gateway de pagamentos brasileiro focado em **PIX** e **boletos**, perfeito para SaaS que cobram mensalidades.

**Vantagens:**
- ✅ **PIX Instantâneo** - Cliente paga e você recebe na hora
- ✅ **Taxas baixas** - Geralmente 2-3% por transação (menor que cartão)
- ✅ **Webhooks** - Notificação automática quando cliente paga
- ✅ **API simples** - Integração fácil
- ✅ **Dashboard** - Controle de assinaturas e pagamentos

---

## 🔑 Credenciais (Configurar Depois da Aprovação)

Depois que seus documentos forem aprovados, você vai receber:

```env
# AbacatePay
ABACATEPAY_API_KEY=seu_api_key_aqui
ABACATEPAY_WEBHOOK_SECRET=seu_webhook_secret_aqui
```

Adicione no `.env.local`

---

## 🎯 Fluxo de Pagamento Premium

```
┌────────────┐
│  Usuário   │
│ Free Plan  │
└─────┬──────┘
      │
      │ Clica "Assinar Premium"
      │
      ▼
┌────────────────────────────┐
│  /dashboard/upgrade        │
│  Página de Checkout        │
└─────────────┬──────────────┘
              │
              │ Gera link de pagamento PIX
              │
              ▼
┌────────────────────────────┐
│  AbacatePay API            │
│  Cria cobrança PIX         │
└─────────────┬──────────────┘
              │
              │ Retorna QR Code + código copia-cola
              │
              ▼
┌────────────────────────────┐
│  Usuário paga PIX          │
│  (no app do banco)         │
└─────────────┬──────────────┘
              │
              │ Pagamento confirmado
              │
              ▼
┌────────────────────────────┐
│  Webhook AbacatePay        │
│  /api/webhooks/abacatepay  │
└─────────────┬──────────────┘
              │
              │ Atualiza Clerk metadata
              │
              ▼
┌────────────────────────────┐
│  Clerk API - Update User   │
│  isPremium: true           │
└─────────────┬──────────────┘
              │
              │ Usuário recarrega página
              │
              ▼
┌────────────────────────────┐
│  Dashboard Premium 🎉      │
│  20 jogadores desbloqueado │
└────────────────────────────┘
```

---

## 🛠️ Implementação (Quando Estiver Pronto)

### 1. Instalar SDK do AbacatePay

```bash
npm install @abacatepay/sdk
```

### 2. Criar API Route para Gerar Pagamento

**Arquivo:** `app/api/create-payment/route.ts`

```typescript
import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { AbacatePaySDK } from '@abacatepay/sdk'

const abacatepay = new AbacatePaySDK({
  apiKey: process.env.ABACATEPAY_API_KEY!
})

export async function POST() {
  const { userId } = await auth()
  
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Cria cobrança PIX de R$ 14,99
    const payment = await abacatepay.billing.create({
      frequency: 'monthly', // Recorrente mensal
      amount: 1499, // Em centavos (R$ 14,99)
      description: 'Plano Premium - Flick Videos',
      customer: {
        id: userId, // ID do Clerk
        email: 'email_do_usuario@example.com', // Pegar do Clerk
      },
      methods: ['pix'],
      returnUrl: 'https://www.flick-videos.online/dashboard?payment=success',
    })

    return NextResponse.json({
      paymentId: payment.id,
      pixCode: payment.pix.qrcode,
      pixCopyPaste: payment.pix.emv,
      expiresAt: payment.expiresAt,
    })
  } catch (error) {
    console.error('AbacatePay error:', error)
    return NextResponse.json({ error: 'Payment creation failed' }, { status: 500 })
  }
}
```

### 3. Criar Página de Checkout

**Arquivo:** `app/dashboard/upgrade/page.tsx`

```typescript
'use client'
import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

export default function UpgradePage() {
  const [loading, setLoading] = useState(false)
  const [payment, setPayment] = useState<any>(null)

  const handleUpgrade = async () => {
    setLoading(true)
    
    const res = await fetch('/api/create-payment', { method: 'POST' })
    const data = await res.json()
    
    setPayment(data)
    setLoading(false)
  }

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Assinar Plano Premium</h1>
      
      {!payment ? (
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">R$ 14,99/mês</h2>
            <ul className="space-y-2">
              <li>✅ Até 20 jogadores</li>
              <li>✅ Cards personalizados ilimitados</li>
              <li>✅ Stories automáticos de gols</li>
              <li>✅ Highlights das partidas</li>
              <li>✅ Suporte prioritário 24h</li>
            </ul>
            
            <button
              onClick={handleUpgrade}
              disabled={loading}
              className="w-full bg-[#37322F] text-white py-3 rounded-lg font-semibold hover:bg-[#49423D] disabled:opacity-50"
            >
              {loading ? 'Gerando PIX...' : 'Pagar com PIX'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
          <h2 className="text-xl font-bold mb-4">Escaneie o QR Code</h2>
          
          <div className="bg-white p-4 inline-block rounded-lg border-2 border-gray-200 mb-4">
            <QRCodeSVG value={payment.pixCode} size={256} />
          </div>
          
          <p className="text-sm text-gray-600 mb-4">Ou copie o código PIX:</p>
          
          <div className="bg-gray-50 p-4 rounded-lg mb-4 break-all text-sm">
            {payment.pixCopyPaste}
          </div>
          
          <button
            onClick={() => navigator.clipboard.writeText(payment.pixCopyPaste)}
            className="bg-[#37322F] text-white px-6 py-2 rounded-lg hover:bg-[#49423D]"
          >
            Copiar Código PIX
          </button>
          
          <p className="text-xs text-gray-500 mt-4">
            Após o pagamento, pode levar até 1 minuto para ativar o Premium
          </p>
        </div>
      )}
    </div>
  )
}
```

### 4. Criar Webhook AbacatePay

**Arquivo:** `app/api/webhooks/abacatepay/route.ts`

```typescript
import { NextResponse } from 'next/server'
import { clerkClient } from '@clerk/nextjs/server'
import crypto from 'crypto'

export async function POST(req: Request) {
  const signature = req.headers.get('x-abacatepay-signature')
  const body = await req.text()

  // Verifica assinatura do webhook
  const isValid = verifyWebhookSignature(body, signature)
  
  if (!isValid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const event = JSON.parse(body)

  // Quando pagamento é confirmado
  if (event.type === 'billing.paid') {
    const userId = event.data.customer.id // ID do Clerk
    
    // Calcula data de expiração (30 dias)
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 30)

    // Atualiza metadata do usuário no Clerk
    await clerkClient.users.updateUser(userId, {
      publicMetadata: {
        isPremium: true,
        planExpiresAt: expiresAt.toISOString(),
        abacatepaySubscriptionId: event.data.id,
      },
    })

    console.log(`✅ User ${userId} upgraded to Premium`)
  }

  // Quando assinatura expira (não renovou)
  if (event.type === 'billing.overdue') {
    const userId = event.data.customer.id

    await clerkClient.users.updateUser(userId, {
      publicMetadata: {
        isPremium: false,
        planExpiresAt: null,
        abacatepaySubscriptionId: null,
      },
    })

    console.log(`❌ User ${userId} downgraded to Free`)
  }

  return NextResponse.json({ received: true })
}

function verifyWebhookSignature(body: string, signature: string | null): boolean {
  if (!signature) return false
  
  const expectedSignature = crypto
    .createHmac('sha256', process.env.ABACATEPAY_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex')
  
  return signature === expectedSignature
}
```

### 5. Configurar Webhook no AbacatePay Dashboard

**URL do Webhook:**
```
https://www.flick-videos.online/api/webhooks/abacatepay
```

**Eventos para Assinar:**
- ✅ `billing.paid` - Quando pagamento é confirmado
- ✅ `billing.overdue` - Quando assinatura não renova

---

## 🔒 Segurança

1. **Sempre verifique a assinatura do webhook** (HMAC SHA256)
2. **Use HTTPS** em produção
3. **Nunca exponha API keys** no frontend
4. **Valide valores antes de criar cobrança**

---

## 💰 Preços do AbacatePay (Estimativa)

- **PIX**: ~2,5% por transação
- **Boleto**: ~R$ 3,00 + 2,5%
- **Sem mensalidade fixa** (cobram apenas das transações)

Para R$ 14,99, você paga ~R$ 0,37 de taxa, sobrando **R$ 14,62** líquidos.

---

## 📊 Relatório de Assinaturas

Você pode consultar todas as assinaturas ativas direto no dashboard do AbacatePay:
- https://dashboard.abacatepay.com

Ou via API para exibir no seu próprio dashboard.

---

## 🚀 Próximos Passos (Após Aprovação)

1. ✅ Copiar API keys do AbacatePay
2. ✅ Adicionar no `.env.local`
3. ✅ Implementar as rotas acima
4. ✅ Configurar webhook no dashboard AbacatePay
5. ✅ Testar pagamento no modo sandbox primeiro
6. ✅ Deploy e testes em produção
7. ✅ Adicionar botão "Assinar Premium" no dashboard

---

## 📚 Documentação Oficial

- **AbacatePay Docs**: https://docs.abacatepay.com
- **API Reference**: https://docs.abacatepay.com/api
- **Webhooks**: https://docs.abacatepay.com/webhooks

---

## 🎯 Resultado Final

Depois de implementar:
1. Usuário clica em "Assinar Premium"
2. Paga R$ 14,99 via PIX (instantâneo)
3. Webhook confirma pagamento automaticamente
4. Clerk atualiza metadata `isPremium: true`
5. Usuário tem acesso imediato ao Premium 🚀

**Tudo automático, pagamento recorrente mensal via PIX!** 💚

---

Quando seus documentos forem aprovados, é só me avisar e ajudo a implementar tudo! 😎
