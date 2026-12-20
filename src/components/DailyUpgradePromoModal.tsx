import React from 'react';
import {
  Sparkles,
  X,
  QrCode,
  MessageCircle,
  KeyRound,
  BookOpen,
  Calendar,
  Camera,
  Star,
  Smartphone,
  ShieldCheck,
  Zap
} from 'lucide-react';
import {
  buildBase35UpgradeWhatsAppUrl,
  submitSupportRequest,
  type Base35UpdateConfig
} from '../utils/authManager';
import { sound } from '../utils/sound';

interface DailyUpgradePromoModalProps {
  userName: string;
  config: Base35UpdateConfig;
  priceReais?: number;
  onClose: () => void;
  onOpenPixCheckout: () => void;
  onOpenRedeemKey?: () => void;
}

const UPGRADE_ADVANTAGES = [
  {
    icon: BookOpen,
    title: '+400 Questões Inéditas AOCP (Total: 2.926 Questões)',
    desc: 'Acervo completo sem repetições cobrindo todos os blocos do edital PMPE 2026.'
  },
  {
    icon: Calendar,
    title: 'Simulado Novo Automático Todo Domingo (60Q)',
    desc: 'Prova inédita semanal estilo banca AOCP com cartão-resposta, nota de corte e evolução.'
  },
  {
    icon: Camera,
    title: 'Corretor de Redação por Foto (Câmera + OCR)',
    desc: 'Tire foto da redação manuscrita e receba nota 0–40 nos 5 critérios oficiais da banca.'
  },
  {
    icon: Star,
    title: 'Caderno de Ouro, Radar de Tempo & Portão de Prova',
    desc: 'Favorite questões com bizus pessoais, controle seu ritmo por matéria e revise 24h antes.'
  },
  {
    icon: Smartphone,
    title: 'Edital Verticalizado, Aulas/PDFs, Pomodoro & 2 Aparelhos',
    desc: 'Estude no celular e no computador com todo o progresso salvo na nuvem Supabase.'
  }
];

export const DailyUpgradePromoModal: React.FC<DailyUpgradePromoModalProps> = ({
  userName,
  config,
  priceReais = 10,
  onClose,
  onOpenPixCheckout,
  onOpenRedeemKey
}) => {
  const formattedPrice = `R$ ${priceReais.toFixed(2).replace('.', ',')}`;
  const effectiveCfg: Base35UpdateConfig = {
    ...config,
    updatePriceLabel: config.updatePriceLabel?.trim() || formattedPrice
  };
  const whatsappUrl = buildBase35UpgradeWhatsAppUrl(
    userName,
    `Evolução p/ Nova Atualização BASE 35 (${formattedPrice})`,
    effectiveCfg
  );

  const handleOpenWhatsApp = () => {
    sound.playLevelUp();
    submitSupportRequest(
      userName || 'Aluno Matriculado',
      'atualizacao_base35',
      `Aluno já matriculado clicou no Pop-up Diário de Upgrade (${formattedPrice}) e abriu WhatsApp para evoluir para a Nova Atualização BASE 35!`,
      ''
    ).catch(() => {});
  };

  return (
    <div
      onClick={() => {
        sound.playClick();
        onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100025,
        background: 'rgba(4, 6, 10, 0.9)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        overflowY: 'auto'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '560px',
          maxHeight: '94vh',
          overflowY: 'auto',
          borderRadius: '22px',
          background: 'linear-gradient(180deg, #161822 0%, #090b10 100%)',
          border: '2px solid rgba(201, 162, 107, 0.72)',
          boxShadow: '0 28px 75px rgba(0, 0, 0, 0.94), 0 0 40px rgba(201, 162, 107, 0.22)',
          padding: '1.45rem',
          position: 'relative'
        }}
      >
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onClose();
          }}
          aria-label="Fechar aviso"
          style={{
            position: 'absolute',
            top: '0.95rem',
            right: '0.95rem',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: '#ffffff',
            borderRadius: '10px',
            padding: '0.42rem',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        {/* Selo Exclusivo Aluno Antigo */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.32rem 0.85rem',
            borderRadius: '999px',
            background: 'rgba(201, 162, 107, 0.18)',
            border: '1px solid rgba(226, 195, 150, 0.55)',
            color: '#fde68a',
            fontSize: '0.7rem',
            fontWeight: 900,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            marginBottom: '0.65rem'
          }}>
            <Sparkles size={13} color="#fbbf24" />
            <span>OFERTA EXCLUSIVA PARA QUEM JÁ É ALUNO</span>
          </div>

          <h2 style={{
            margin: '0 0 0.35rem',
            fontSize: '1.38rem',
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.2
          }}>
            Evolua sua Plataforma para a Nova Atualização BASE 35! 🚀
          </h2>

          <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.48 }}>
            Fala, <strong style={{ color: '#e2c396' }}>{userName}</strong>! Como você já adquiriu a plataforma anteriormente, pode <strong>upar sua conta</strong> para a nova versão com muito mais vantagens e funcionalidades!
          </p>
        </div>

        {/* Destaque do Preço R$ 10,00 */}
        <div style={{
          padding: '0.9rem 1rem',
          borderRadius: '15px',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(201, 162, 107, 0.14))',
          border: '1.5px solid rgba(52, 211, 153, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.6rem',
          marginBottom: '1rem'
        }}>
          <div>
            <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              UPGRADE ÚNICO • SEM MENSALIDADE
            </div>
            <div style={{ fontSize: '0.82rem', color: '#e4e4e7', fontWeight: 700 }}>
              Pague apenas uma vez e destrave tudo agora:
            </div>
          </div>
          <div style={{
            fontSize: '1.75rem',
            fontWeight: 900,
            color: '#4ade80',
            textShadow: '0 0 18px rgba(34, 197, 94, 0.45)',
            lineHeight: 1
          }}>
            {formattedPrice}
          </div>
        </div>

        {/* Lista de Vantagens */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.15rem' }}>
          {UPGRADE_ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.65rem',
                  padding: '0.62rem 0.78rem',
                  borderRadius: '11px',
                  background: 'rgba(255, 255, 255, 0.035)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '9px',
                  background: 'rgba(201, 162, 107, 0.16)',
                  border: '1px solid rgba(201, 162, 107, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={16} color="#e2c396" />
                </div>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#ffffff' }}>{item.title}</div>
                  <div style={{ fontSize: '0.73rem', color: '#a1a1aa', lineHeight: 1.38 }}>{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ações Principais */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          <button
            type="button"
            onClick={() => {
              sound.playLevelUp();
              onClose();
              onOpenPixCheckout();
            }}
            style={{
              width: '100%',
              padding: '0.92rem 1rem',
              borderRadius: '13px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              border: '1px solid #34d399',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.95rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              boxShadow: '0 10px 26px rgba(16, 185, 129, 0.35)'
            }}
          >
            <QrCode size={19} />
            <span>Evoluir Agora por {formattedPrice} no Pix</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={handleOpenWhatsApp}
            style={{
              width: '100%',
              padding: '0.78rem 1rem',
              borderRadius: '12px',
              background: 'rgba(37, 211, 102, 0.16)',
              border: '1px solid rgba(37, 211, 102, 0.5)',
              color: '#4ade80',
              fontWeight: 900,
              fontSize: '0.84rem',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem',
              boxSizing: 'border-box'
            }}
          >
            <MessageCircle size={17} />
            <span>Falar com Comandante Gean no WhatsApp</span>
          </a>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {onOpenRedeemKey && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onClose();
                  onOpenRedeemKey();
                }}
                style={{
                  flex: 1,
                  padding: '0.62rem 0.8rem',
                  borderRadius: '10px',
                  background: 'rgba(201, 162, 107, 0.14)',
                  border: '1px solid rgba(201, 162, 107, 0.4)',
                  color: '#fde68a',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
              >
                <KeyRound size={14} /> Já tenho Chave VIP
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                flex: 1,
                padding: '0.62rem 0.8rem',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                color: '#a1a1aa',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Agora não (fechar por hoje)
            </button>
          </div>
        </div>

        <div style={{
          marginTop: '0.85rem',
          fontSize: '0.7rem',
          color: '#94a3b8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.35rem'
        }}>
          <ShieldCheck size={13} color="#c9a26b" />
          <Zap size={12} color="#4ade80" />
          <span>Este aviso aparece no máximo 1x por dia até você ativar a atualização.</span>
        </div>
      </div>
    </div>
  );
};
