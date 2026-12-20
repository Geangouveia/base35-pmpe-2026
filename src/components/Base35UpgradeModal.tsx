import React, { useState } from 'react';
import {
  Lock,
  Sparkles,
  MessageCircle,
  RefreshCw,
  X,
  LogOut,
  ShieldCheck,
  Mic,
  Camera,
  Calendar,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import {
  buildBase35UpgradeWhatsAppUrl,
  checkUserBase35UpdateFromCloud,
  submitSupportRequest,
  type Base35UpdateConfig
} from '../utils/authManager';
import { PmpeBrasaoLogo } from './PmpeBrasaoLogo';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface Base35UpgradeModalProps {
  userName: string;
  config: Base35UpdateConfig;
  featureLabel?: string;
  fullScreen?: boolean;
  onClose?: () => void;
  onLogout?: () => void;
  onUnlocked: (newConfig: Base35UpdateConfig) => void;
  onOpenRedeemKey?: () => void;
  onOpenPixCheckout?: () => void;
}

const UPDATE_HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: '+400 Questões Inéditas BASE 35 (Lote 1 + Lote 2)',
    desc: 'Banco expandido para 2.926 questões únicas estilo Instituto AOCP, sem repetições.'
  },
  {
    icon: Calendar,
    title: 'Simulado Novo Automático Todo Domingo (60Q)',
    desc: 'Prova inédita toda semana às 00:00 com auto-save, gráfico de evolução e retreino só dos seus erros.'
  },
  {
    icon: Camera,
    title: 'Corretor de Redação por Foto (Câmera + OCR)',
    desc: 'Tire foto da redação manuscrita e receba nota 0–40 nos 5 critérios oficiais da banca AOCP.'
  },
  {
    icon: Mic,
    title: 'Sargento BASE 35 (74 Cobranças & Elogios em Áudio PT-BR)',
    desc: 'Cobrança firme a cada erro, reconhecimento de sequências + Estúdio de Voz Real.'
  },
  {
    icon: TrendingUp,
    title: 'Histórico & Evolução Salvos na Nuvem',
    desc: 'Acompanhe sua subida domingo a domingo e nunca perca seu desempenho.'
  }
];

export const Base35UpgradeModal: React.FC<Base35UpgradeModalProps> = ({
  userName,
  config,
  featureLabel,
  fullScreen = false,
  onClose,
  onLogout,
  onUnlocked,
  onOpenRedeemKey,
  onOpenPixCheckout
}) => {
  const [isChecking, setIsChecking] = useState(false);
  const [checkMsg, setCheckMsg] = useState<string | null>(null);
  const [hasClickedWhatsApp, setHasClickedWhatsApp] = useState(false);

  const whatsappUrl = buildBase35UpgradeWhatsAppUrl(userName, featureLabel, config);

  const handleOpenWhatsApp = () => {
    sound.playLevelUp();
    setHasClickedWhatsApp(true);
    setCheckMsg(null);
    // Registra o interesse automaticamente na Caixa de Pedidos do Painel do Comandante Gean
    submitSupportRequest(
      userName || 'Aluno Matriculado',
      'atualizacao_base35',
      `Aluno solicitou pagamento/liberação da Atualização BASE 35 via WhatsApp.${featureLabel ? ` Recurso clicado: ${featureLabel}.` : ''}${config.updatePriceLabel ? ` Valor exibido: ${config.updatePriceLabel}.` : ''}`
    ).catch(() => {});
  };

  const handleVerifyUnlock = async () => {
    sound.playClick();
    setIsChecking(true);
    setCheckMsg(null);
    try {
      const res = await checkUserBase35UpdateFromCloud(userName);
      if (res.unlocked) {
        sound.playMilitaryAchievement();
        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.45 },
          colors: ['#c9a26b', '#e2c396', '#22c55e', '#ffffff']
        });
        onUnlocked(res.config);
      } else {
        sound.playError();
        setCheckMsg(
          'Sua conta ainda consta aguardando confirmação de pagamento. Envie o comprovante no WhatsApp do Comandante Gean — assim que ele liberar no painel, clique aqui novamente!'
        );
      }
    } catch {
      sound.playError();
      setCheckMsg('Não foi possível consultar a nuvem agora. Verifique sua internet e tente novamente.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100000,
        background: fullScreen
          ? 'radial-gradient(circle at 50% 10%, #161820 0%, #06070a 65%, #030305 100%)'
          : 'rgba(3, 4, 7, 0.9)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        overflowY: 'auto'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '640px',
          maxHeight: '94vh',
          overflowY: 'auto',
          background: 'linear-gradient(150deg, #14161e 0%, #090a0e 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.55)',
          borderRadius: '22px',
          padding: '1.65rem 1.5rem',
          boxShadow: '0 28px 70px rgba(0, 0, 0, 0.92), 0 0 42px rgba(201, 162, 107, 0.18)',
          position: 'relative',
          color: '#ffffff'
        }}
      >
        {/* Botão Fechar (apenas em modo modal) */}
        {!fullScreen && onClose && (
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              color: '#e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
            title="Fechar"
          >
            <X size={18} />
          </button>
        )}

        {/* Cabeçalho */}
        <div style={{ textAlign: 'center', marginBottom: '1.15rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.6rem' }}>
            <PmpeBrasaoLogo size={76} showText={false} />
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.28rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(201, 162, 107, 0.18)',
              border: '1px solid rgba(201, 162, 107, 0.55)',
              color: '#e2c396',
              fontSize: '0.72rem',
              fontWeight: 900,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              marginBottom: '0.5rem'
            }}
          >
            <Lock size={13} color="#e2c396" />
            <span>Atualização Exclusiva BASE 35 • 2026</span>
          </div>

          <h2
            style={{
              margin: '0.2rem 0 0.35rem',
              fontSize: '1.42rem',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.25
            }}
          >
            {fullScreen
              ? `Atualize sua Conta para a Nova BASE 35, ${userName}!`
              : `Desbloqueie a Atualização BASE 35`}
          </h2>

          {featureLabel && (
            <div
              style={{
                display: 'inline-block',
                marginTop: '0.25rem',
                padding: '0.24rem 0.7rem',
                borderRadius: '8px',
                background: 'rgba(220, 38, 38, 0.18)',
                border: '1px solid rgba(239, 68, 68, 0.45)',
                color: '#fca5a5',
                fontSize: '0.78rem',
                fontWeight: 800
              }}
            >
              🔒 Recurso bloqueado: {featureLabel}
            </div>
          )}

          <p
            style={{
              margin: '0.55rem auto 0',
              fontSize: '0.84rem',
              color: '#cbd5e1',
              maxWidth: '520px',
              lineHeight: 1.5
            }}
          >
            Esta super atualização não está inclusa na matrícula antiga. Para liberar todos os recursos novos na sua conta (<strong>{userName}</strong>), acione o <strong>Comandante Gean</strong> no WhatsApp para efetuar o pagamento da atualização.
          </p>

          {config.updatePriceLabel && (
            <div
              style={{
                marginTop: '0.7rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.38rem 1rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(21, 128, 61, 0.25))',
                border: '1px solid rgba(34, 197, 94, 0.55)',
                color: '#86efac',
                fontSize: '0.88rem',
                fontWeight: 900
              }}
            >
              <Sparkles size={15} color="#4ade80" />
              <span>Taxa única de atualização: {config.updatePriceLabel}</span>
            </div>
          )}
        </div>

        {/* Lista de Novidades Inclusas */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.55rem',
            marginBottom: '1.2rem',
            background: 'rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(201, 162, 107, 0.25)',
            borderRadius: '14px',
            padding: '0.9rem 1rem'
          }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.15rem' }}>
            ✦ O que você libera imediatamente após o pagamento:
          </div>

          {UPDATE_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.65rem',
                  padding: '0.45rem 0.55rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.03)'
                }}
              >
                <div
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    background: 'rgba(201, 162, 107, 0.16)',
                    border: '1px solid rgba(201, 162, 107, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '1px'
                  }}
                >
                  <Icon size={15} color="#e2c396" />
                </div>
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 900, color: '#ffffff' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#9ca3af', lineHeight: 1.38 }}>
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Passo a Passo + Botão Principal WhatsApp */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem'
          }}
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenWhatsApp}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '0.95rem 1.25rem',
              borderRadius: '13px',
              background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
              border: '1px solid #4ade80',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.96rem',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              boxShadow: '0 8px 26px rgba(34, 197, 94, 0.38)',
              cursor: 'pointer'
            }}
          >
            <MessageCircle size={20} />
            <span>Chamar Comandante Gean no WhatsApp para Atualizar</span>
          </a>

          <button
            type="button"
            onClick={handleVerifyUnlock}
            disabled={isChecking}
            style={{
              width: '100%',
              padding: '0.78rem 1.1rem',
              borderRadius: '12px',
              background: hasClickedWhatsApp
                ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.25), rgba(148, 111, 64, 0.25))'
                : 'rgba(255, 255, 255, 0.06)',
              border: hasClickedWhatsApp
                ? '1.5px solid #e2c396'
                : '1px solid rgba(201, 162, 107, 0.35)',
              color: '#e2c396',
              fontWeight: 900,
              fontSize: '0.84rem',
              cursor: isChecking ? 'wait' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
          >
            <RefreshCw size={16} className={isChecking ? 'animate-spin' : ''} />
            <span>
              {isChecking
                ? 'Consultando liberação na nuvem...'
                : 'Já efetuei o pagamento — Verificar Liberação Agora'}
            </span>
          </button>

          {checkMsg && (
            <div
              style={{
                padding: '0.7rem 0.9rem',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#fecaca',
                fontSize: '0.78rem',
                lineHeight: 1.45,
                textAlign: 'center'
              }}
            >
              {checkMsg}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginTop: '0.25rem',
              paddingTop: '0.65rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '0.74rem',
              color: '#9ca3af'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={14} color="#c9a26b" />
              Liberação instantânea no seu login: <strong style={{ color: '#e2c396' }}>{userName}</strong>
            </span>

            {onOpenPixCheckout && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenPixCheckout();
                }}
                style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  border: '1px solid #34d399',
                  color: '#ffffff',
                  padding: '0.42rem 0.85rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 900,
                  cursor: 'pointer'
                }}
              >
                ⚡ Pagar com Pix Agora (QR Code no App)
              </button>
            )}

            {onOpenRedeemKey && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenRedeemKey();
                }}
                style={{
                  background: 'rgba(201, 162, 107, 0.16)',
                  border: '1px solid rgba(201, 162, 107, 0.5)',
                  color: '#fde68a',
                  padding: '0.38rem 0.8rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 900,
                  cursor: 'pointer'
                }}
              >
                🔑 Já tenho uma Chave VIP (Pós-Pix)
              </button>
            )}

            {fullScreen && onLogout ? (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onLogout();
                }}
                style={{
                  background: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#fca5a5',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '8px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <LogOut size={13} />
                <span>Sair da Conta</span>
              </button>
            ) : (
              onClose && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onClose();
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#94a3b8',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textDecoration: 'underline'
                  }}
                >
                  Continuar na versão antiga por enquanto
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
