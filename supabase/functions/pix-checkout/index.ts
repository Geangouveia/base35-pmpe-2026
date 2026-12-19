// Supabase Edge Function: pix-checkout
// Gera cobranças Pix dinâmicas via Mercado Pago ou Asaas e recebe Webhook automático
// para liberar o aluno 24/7 em 5 segundos após o pagamento!
//
// Secrets opcionais no Supabase (Project Settings -> Edge Functions -> Secrets):
//   MERCADOPAGO_ACCESS_TOKEN  (para gateway Mercado Pago)
//   ASAAS_API_KEY             (para gateway Asaas)

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const body = await req.json();

    // 1. CRIAÇÃO DE COBRANÇA PIX DINÂMICA (MERCADO PAGO / ASAAS)
    if (body?.action === 'create_pix') {
      const { orderId, userName, userKey, planType, amountReais, provider } = body;

      if (provider === 'mercadopago') {
        const mpToken = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN');
        if (!mpToken) {
          return new Response(
            JSON.stringify({ error: 'MERCADOPAGO_ACCESS_TOKEN não configurado nos Secrets do Supabase.' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        const mpRes = await fetch('https://api.mercadopago.com/v1/payments', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${mpToken}`,
            'Content-Type': 'application/json',
            'X-Idempotency-Key': orderId
          },
          body: JSON.stringify({
            transaction_amount: Number(amountReais),
            description: `BASE 35 PMPE - ${planType} (${userName})`,
            payment_method_id: 'pix',
            external_reference: orderId,
            payer: {
              email: `${String(userKey || 'aluno').replace(/[^a-z0-9]/gi, '')}@base35pmpe.com.br`,
              first_name: String(userName || 'Guerreiro').slice(0, 40)
            }
          })
        });

        const mpData = await mpRes.json();
        const txData = mpData?.point_of_interaction?.transaction_data;
        if (!mpRes.ok || !txData?.qr_code) {
          return new Response(JSON.stringify({ error: 'Erro Mercado Pago', details: mpData }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }

        return new Response(
          JSON.stringify({
            orderId,
            externalId: String(mpData.id),
            pixPayload: txData.qr_code,
            qrCodeBase64: txData.qr_code_base64 || null
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      if (provider === 'asaas') {
        const asaasKey = Deno.env.get('ASAAS_API_KEY');
        if (!asaasKey) {
          return new Response(
            JSON.stringify({ error: 'ASAAS_API_KEY não configurado nos Secrets do Supabase.' }),
            { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }

        // Busca ou cria cliente padrão no Asaas
        const custRes = await fetch('https://api.asaas.com/v3/customers', {
          method: 'POST',
          headers: { access_token: asaasKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: String(userName || 'Aluno BASE 35') })
        });
        const cust = await custRes.json();

        const dueDate = new Date().toISOString().slice(0, 10);
        const payRes = await fetch('https://api.asaas.com/v3/payments', {
          method: 'POST',
          headers: { access_token: asaasKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer: cust.id,
            billingType: 'PIX',
            value: Number(amountReais),
            dueDate,
            externalReference: orderId,
            description: `BASE 35 PMPE - ${planType}`
          })
        });
        const pay = await payRes.json();
        const qrRes = await fetch(`https://api.asaas.com/v3/payments/${pay.id}/pixQrCode`, {
          headers: { access_token: asaasKey }
        });
        const qr = await qrRes.json();

        return new Response(
          JSON.stringify({
            orderId,
            externalId: String(pay.id),
            pixPayload: qr.payload,
            qrCodeBase64: qr.encodedImage || null
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(JSON.stringify({ error: 'Provider não suportado' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // 2. WEBHOOK AUTOMÁTICO MERCADO PAGO OU ASAAS (LIBERA O ALUNO EM 5 SEGUNDOS!)
    let paidOrderId: string | null = null;

    // Webhook Mercado Pago
    if (body?.type === 'payment' && body?.data?.id) {
      const mpToken = Deno.env.get('MERCADOPAGO_ACCESS_TOKEN');
      if (mpToken) {
        const checkRes = await fetch(`https://api.mercadopago.com/v1/payments/${body.data.id}`, {
          headers: { Authorization: `Bearer ${mpToken}` }
        });
        const paymentInfo = await checkRes.json();
        if (paymentInfo?.status === 'approved' && paymentInfo?.external_reference) {
          paidOrderId = String(paymentInfo.external_reference);
        }
      }
    }

    // Webhook Asaas
    if ((body?.event === 'PAYMENT_RECEIVED' || body?.event === 'PAYMENT_CONFIRMED') && body?.payment?.externalReference) {
      paidOrderId = String(body.payment.externalReference);
    }

    if (paidOrderId) {
      const { data: orderRow } = await supabase
        .from('base35_pix_orders')
        .select('*')
        .eq('id', paidOrderId)
        .single();

      if (orderRow && orderRow.status !== 'paid') {
        const nowIso = new Date().toISOString();
        await supabase
          .from('base35_pix_orders')
          .update({ status: 'paid', paid_at: nowIso })
          .eq('id', paidOrderId);

        // Registra automaticamente no Livro-Caixa Financeiro!
        await supabase.from('base35_payments').upsert({
          id: `pay_${paidOrderId}`,
          user_key: orderRow.user_key,
          user_name: orderRow.user_name,
          plan_type: orderRow.plan_type,
          amount_cents: orderRow.amount_cents,
          paid_at: nowIso,
          notes: `Pix Automático (${orderRow.provider}) • Pedido ${paidOrderId}`,
          created_at: nowIso
        });

        // Libera automaticamente o cadastro do aluno em auth_registry_pmpe_v2
        const { data: regRow } = await supabase
          .from('base35_kv_store')
          .select('value')
          .eq('key', 'auth_registry_pmpe_v2')
          .single();

        if (regRow?.value && typeof regRow.value === 'object') {
          const registry = regRow.value as Record<string, Record<string, unknown>>;
          const u = registry[orderRow.user_key];
          if (u) {
            if (orderRow.plan_type === 'matricula_completa') {
              u.isTrial = false;
              u.hasBase35Update = true;
              u.hasScheduleAccess = true;
              u.convertedFromTrialAt = nowIso;
              u.base35UpdatedAt = nowIso;
            } else if (orderRow.plan_type === 'atualizacao_base35') {
              u.hasBase35Update = true;
              u.base35UpdatedAt = nowIso;
            } else if (orderRow.plan_type === 'cronograma_vip') {
              u.hasScheduleAccess = true;
            }
            await supabase
              .from('base35_kv_store')
              .upsert({ key: 'auth_registry_pmpe_v2', value: registry, updated_at: nowIso });
          }
        }
      }
    }

    return new Response(JSON.stringify({ received: true, paidOrderId }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
});
