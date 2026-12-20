import React, { useEffect, useState } from 'react';
import { X, QrCode, Copy, Check, CheckCircle2, RefreshCw, MessageCircle, ShieldCheck, AlertTriangle } from 'lucide-react';
import {
  fetchPixConfigFromCloud,
  getLocalPixConfig,
  createPixCheckoutOrder,
  checkPixOrderStatus,
  type PixCheckoutConfig,
  type PixOrderRecord
} from '../utils/studyProFeatures';
import {
  getLocalBase35UpdateConfig,
  grantBase35UpdateAccess,
  grantScheduleAccess,
  convertTrialToFullStudent
} from '../utils/authManager';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface PixCheckoutModalProps {
  userName: string;
  initialPlan?: 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip';
  onClose: () => void;
  onPaymentConfirmed: (plan: 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip') => void;
}

const PLAN_DETAILS: Record<'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip', { label: string; desc: string }> = {
  matricula_completa: {
    label: 'Matrícula Completa BASE 35 (Acesso Total)',
    desc: 'Libera todas as 2.926 questões comentadas, Simulados todo domingo, Redação por Foto, Aulas/PDFs e Cronograma.'
  },
  atualizacao_base35: {
    label: 'Atualização BASE 35 (Para Alunos Matriculados)',
    desc: 'Libera os +400 lotes inéditos, Corretor de Redação por Foto, Caderno de Ouro e Simulado de Domingo.'
  },
  cronograma_vip: {
    label: 'Cronograma Inteligente VIP',
    desc: 'Libera o cronograma adaptativo completo com metas diárias e ciclo AOCP.'
  }
};

export const PixCheckoutModal: React.FC<PixCheckoutModalProps> = ({
  userName,
  initialPlan = 'atualizacao_base35',
  onClose,
  onPaymentConfirmed
}) => {
  const [plan, setPlan] = useState<'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip'>(initialPlan);
  const [pixCfg, setPixCfg] = useState<PixCheckoutConfig>(() => getLocalPixConfig());
  const [order, setOrder] = useState<PixOrderRecord | null>(null);
  const [qrUrl, setQrUrl] = useState<string>('');
  const [isAutomated, setIsAutomated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  const base35Cfg = getLocalBase35UpdateConfig();

  useEffect(() => {
    setPlan(initialPlan);
  }, [initialPlan]);

  useEffect(() => {
    fetchPixConfigFromCloud()
      .then((c) => setPixCfg(c))
      .catch(() => {});
  }, []);

  const toSafePrice = (val: unknown, fallback: number): number => {
    const n = Number(val);
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };

  const getPlanPrice = (p: 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip'): number => {
    if (p === 'matricula_completa') return toSafePrice(pixCfg?.matriculaAmountReais, 30);
    if (p === 'cronograma_vip') return toSafePrice(pixCfg?.cronogramaAmountReais, 9.9);
    return toSafePrice(pixCfg?.updateAmountReais, 10);
  };

  const selectedAmount = getPlanPrice(plan);

  const handleGeneratePix = async () => {
    setGenerating(true);
    setGenError(null);
    sound.playClick();
    try {
      const res = await createPixCheckoutOrder({
        userName,
        planType: plan,
        config: pixCfg
      });
      setOrder(res.order);
      setQrUrl(res.qrImageUrl);
      setIsAutomated(res.isAutomatedGateway);
      sound.playSuccess();
    } catch {
      sound.playError();
      setGenError('Não foi possível gerar o Pix agora. Verifique sua internet ou fale com o Comandante Gean no WhatsApp.');
    } finally {
      setGenerating(false);
    }
  };

  const applyUnlock = async (paidPlan: 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip') => {
    if (paidPlan === 'matricula_completa') {
      await convertTrialToFullStudent(userName, true);
      await grantBase35UpdateAccess(userName);
      await grantScheduleAccess(userName);
    } else if (paidPlan === 'atualizacao_base35') {
      await grantBase35UpdateAccess(userName);
    } else if (paidPlan === 'cronograma_vip') {
      await grantScheduleAccess(userName);
    }
    sound.playLevelUp();
    confetti({
      particleCount: 130,
      spread: 90,
      origin: { y: 0.45 },
      colors: ['#22c55e', '#c9a26b', '#e2c396', '#ffffff']
    });
    setConfirmed(true);
    onPaymentConfirmed(paidPlan);
  };

  // Polling automático a cada 5s enquanto o QR Code está aberto!
  useEffect(() => {
    if (!order || confirmed) return;
    const t = setInterval(async () => {
      const latest = await checkPixOrderStatus(order.id);
      if (latest?.status === 'paid') {
        await applyUnlock(order.plan_type);
      }
    }, 5000);
    return () => clearInterval(t);
  }, [order, confirmed]);

  const handleManualCheck = async () => {
    if (!order) return;
    setChecking(true);
    sound.playClick();
    try {
      const latest = await checkPixOrderStatus(order.id);
      if (latest?.status === 'paid') {
        await applyUnlock(order.plan_type);
      }
    } finally {
      setChecking(false);
    }
  };

  const waNumber = (base35Cfg.whatsappNumber || '').replace(/\D/g, '');
  const waReceiptText = `✅ Olá Comandante Gean! Acabei de fazer o Pix pelo app BASE 35!\n👤 Aluno: *${userName}*\n📦 Plano: *${PLAN_DETAILS[plan].label}*\n💰 Valor: *R$ ${selectedAmount.toFixed(2).replace('.', ',')}*\n🧾 Pedido: *${order?.id || ''}*\n\nSegue o comprovante para confirmação!`;
  const waHref = waNumber
    ? `https://wa.me/${waNumber.startsWith('55') ? waNumber : `55${waNumber}`}?text=${encodeURIComponent(waReceiptText)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(waReceiptText)}`;

  const hasPixConfigured = Boolean(String(pixCfg?.pixKey || '').trim()) || pixCfg?.gatewayProvider !== 'direct_pix';

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100080,
      background: 'rgba(4, 6, 10, 0.94)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      overflowY: 'auto'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '560px',
        maxHeight: '94vh',
        overflowY: 'auto',
        borderRadius: '20px',
        background: 'linear-gradient(180deg, #12151d 0%, #090a0e 100%)',
        border: '1.5px solid rgba(16, 185, 129, 0.55)',
        boxShadow: '0 24px 65px rgba(0,0,0,0.92)',
        padding: '1.35rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '11px',
              background: 'rgba(16,185,129,0.2)',
              border: '1px solid rgba(16,185,129,0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <QrCode size={22} color="#34d399" />
            </div>
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                CHECKOUT PIX SEGURO • BASE 35 PMPE
              </div>
              <h2 style={{ margin: 0, fontSize: '1.18rem', fontWeight: 900, color: '#ffffff' }}>
                Pagar com Pix Agora
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', borderRadius: '9px', padding: '0.45rem', cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
        </div>

        {confirmed ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <CheckCircle2 size={54} color="#22c55e" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ margin: '0 0 0.4rem', color: '#86efac', fontSize: '1.3rem', fontWeight: 900 }}>
              PAGAMENTO CONFIRMADO! 🎉
            </h3>
            <p style={{ color: '#e4e4e7', fontSize: '0.86rem', marginBottom: '1.25rem' }}>
              Seu acesso a <strong>{PLAN_DETAILS[plan].label}</strong> já foi desbloqueado na sua conta <strong>{userName}</strong>!
            </p>
            <button
              onClick={onClose}
              style={{ padding: '0.8rem 1.6rem', borderRadius: '11px', background: 'linear-gradient(135deg, #22c55e, #15803d)', border: 'none', color: '#ffffff', fontWeight: 900, cursor: 'pointer' }}
            >
              Entrar na Plataforma Liberada →
            </button>
          </div>
        ) : !order ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 800, color: '#cbd5e1' }}>
              Escolha o pacote que deseja desbloquear para <strong style={{ color: '#e2c396' }}>{userName}</strong>:
            </div>

            {(['atualizacao_base35', 'matricula_completa', 'cronograma_vip'] as const).map((p) => {
              const active = plan === p;
              const price = getPlanPrice(p);
              return (
                <div
                  key={p}
                  onClick={() => {
                    sound.playClick();
                    setPlan(p);
                  }}
                  style={{
                    cursor: 'pointer',
                    padding: '0.85rem 1rem',
                    borderRadius: '13px',
                    background: active ? 'rgba(16,185,129,0.14)' : 'rgba(255,255,255,0.03)',
                    border: active ? '1.5px solid #34d399' : '1px solid rgba(255,255,255,0.1)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.88rem' }}>{PLAN_DETAILS[p].label}</span>
                    <span style={{ fontWeight: 900, color: '#4ade80', fontSize: '0.96rem', whiteSpace: 'nowrap' }}>
                      R$ {price.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.73rem', color: '#a1a1aa', marginTop: '0.2rem', lineHeight: 1.4 }}>
                    {PLAN_DETAILS[p].desc}
                  </div>
                </div>
              );
            })}

            {genError && (
              <div style={{ padding: '0.7rem 0.85rem', borderRadius: '10px', background: 'rgba(239,68,68,0.16)', border: '1px solid rgba(239,68,68,0.45)', color: '#fca5a5', fontSize: '0.78rem', fontWeight: 700 }}>
                {genError}
              </div>
            )}

            {!hasPixConfigured ? (
              <div style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.45)', color: '#fde68a', fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 900 }}>
                  <AlertTriangle size={16} /> Chave Pix ainda não configurada pelo Comandante
                </div>
                <div>
                  Fale direto com o Comandante Gean no WhatsApp para receber a chave Pix e liberar seu acesso na hora!
                </div>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{ padding: '0.65rem', borderRadius: '9px', background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#ffffff', fontWeight: 900, textDecoration: 'none', textAlign: 'center' }}
                >
                  Solicitar Chave Pix no WhatsApp
                </a>
              </div>
            ) : (
              <button
                onClick={handleGeneratePix}
                disabled={generating}
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.94rem',
                  cursor: generating ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem'
                }}
              >
                <QrCode size={18} />
                {generating ? 'Gerando QR Code Pix...' : `Gerar QR Code Pix — R$ ${selectedAmount.toFixed(2).replace('.', ',')}`}
              </button>
            )}
          </div>
        ) : (
          /* TELA DO QR CODE PIX GERADO + COPIA E COLA */
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.9rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.82rem', color: '#e4e4e7' }}>
              Pedido <strong style={{ color: '#e2c396', fontFamily: 'monospace' }}>{order.id}</strong> •{' '}
              <strong style={{ color: '#4ade80' }}>R$ {(toSafePrice(order.amount_cents, selectedAmount * 100) / 100).toFixed(2).replace('.', ',')}</strong>
            </div>

            {qrUrl && (
              <div style={{ padding: '0.65rem', borderRadius: '18px', background: qrUrl.endsWith('.jpg') ? '#0c0b10' : '#ffffff', border: '1.5px solid rgba(16, 185, 129, 0.45)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                <img
                  src={qrUrl}
                  alt="QR Code Pix BASE 35"
                  style={{ width: '220px', height: '220px', display: 'block', objectFit: 'contain', borderRadius: '10px' }}
                />
              </div>
            )}

            <div style={{ fontSize: '0.74rem', color: '#cbd5e1', fontWeight: 700 }}>
              Favorecido: <strong style={{ color: '#e2c396' }}>{pixCfg.merchantName || 'Gean Gouveia da Silva Jun'}</strong>
            </div>

            <div style={{ width: '100%', textAlign: 'left' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#6ee7b7', marginBottom: '0.3rem', textTransform: 'uppercase' }}>
                Código Pix Copia-e-Cola (Padrão Banco Central):
              </div>
              <div style={{
                padding: '0.55rem 0.7rem',
                borderRadius: '9px',
                background: 'rgba(0,0,0,0.5)',
                border: '1px solid rgba(16,185,129,0.4)',
                fontSize: '0.68rem',
                color: '#cbd5e1',
                fontFamily: 'monospace',
                wordBreak: 'break-all',
                maxHeight: '68px',
                overflowY: 'auto'
              }}>
                {order.pix_payload}
              </div>
            </div>

            <button
              onClick={() => {
                sound.playSuccess();
                navigator.clipboard.writeText(order.pix_payload);
                setCopied(true);
                setTimeout(() => setCopied(false), 2500);
              }}
              style={{
                width: '100%',
                padding: '0.82rem',
                borderRadius: '11px',
                background: copied ? 'rgba(34,197,94,0.25)' : 'linear-gradient(135deg, #10b981, #059669)',
                border: copied ? '1px solid #22c55e' : 'none',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem'
              }}
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? 'Código Pix Copiado! Cole no app do seu banco!' : 'Copiar Código Pix Copia-e-Cola'}
            </button>

            <div style={{ fontSize: '0.74rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={14} color="#34d399" />
              <span>
                {isAutomated
                  ? 'Aguardando confirmação automática do banco (libera em até 5 segundos após pagar!).'
                  : 'Após pagar no banco, clique abaixo para verificar ou enviar o comprovante pro Comandante liberar.'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: '0.55rem', width: '100%', flexWrap: 'wrap' }}>
              <button
                onClick={handleManualCheck}
                disabled={checking}
                style={{
                  flex: 1,
                  padding: '0.68rem',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
              >
                <RefreshCw size={14} /> {checking ? 'Consultando...' : 'Já Paguei • Verificar'}
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                style={{
                  flex: 1,
                  padding: '0.68rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
              >
                <MessageCircle size={15} /> Enviar Comprovante
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
