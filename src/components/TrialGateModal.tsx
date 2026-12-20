import React, { useState } from 'react';
import {
  Lock,
  Sparkles,
  MessageCircle,
  RefreshCw,
  X,
  LogOut,
  Clock,
  BookOpen,
  Calendar,
  Camera,
  FileText,
  Target,
  ShieldCheck,
  Award
} from 'lucide-react';
import {
  buildTrialEnrollWhatsAppUrl,
  checkUserBase35UpdateFromCloud,
  submitSupportRequest,
  type Base35UpdateConfig,
  type TrialStatusInfo
} from '../utils/authManager';
import { PmpeBrasaoLogo } from './PmpeBrasaoLogo';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TrialGateModalProps {
  userName: string;
  phoneNumber?: string;
  config: Base35UpdateConfig;
  trial: TrialStatusInfo;
  featureLabel?: string;
  expired?: boolean;
  statsSummary?: {
    totalAnswered: number;
    correctAnswers: number;
    accuracy: number;
  };
  onClose?: () => void;
  onLogout?: () => void;
  onConvertedToFull: (newConfig: Base35UpdateConfig, hasBase35: boolean) => void;
  onOpenRedeemKey?: () => void;
  onOpenPixCheckout?: () => void;
}

const FULL_PLATFORM_BENEFITS = [
  {
    icon: BookOpen,
    title: 'Todas as 2.926 Questões Comentadas AOCP (Sem Limite)',
    desc: 'No teste você viu apenas 40 questões de amostra — na matrícula completa libera todo o acervo sem repetição.'
  },
  {
    icon: Calendar,
    title: 'Simulado Novo Automático Todo Domingo (60Q)',
    desc: 'Prova inédita toda semana com 3 Blocos oficiais, nota de corte, evolução domingo a domingo e retreino de erros.'
  },
  {
    icon: Camera,
    title: 'QG da Redação + Corretor por Foto (Câmera + OCR)',
    desc: 'Escreva no papel, tire uma foto e receba sua nota oficial de 0 a 40 pontos nos 5 critérios da banca AOCP.'
  },
  {
    icon: Target,
    title: 'Caderno de Erros, Leis Secas (Vade Mecum) & Pegadinhas',
    desc: 'Todas as leis do edital na íntegra, armadilhas da banca e revisão inteligente dos seus erros.'
  },
  {
    icon: FileText,
    title: 'PDFs p/ Imprimir, Cronograma, Podcast, Boss AOCP & Duelo 1v1',
    desc: 'Acesso ilimitado a todos os 12 módulos operacionais e 7 modos de treino gamificados.'
  }
];

export const TrialGateModal: React.FC<TrialGateModalProps> = ({
  userName,
  phoneNumber,
  config,
  trial,
  featureLabel,
  expired = false,
  statsSummary,
  onClose,
  onLogout,
  onConvertedToFull,
  onOpenRedeemKey,
  onOpenPixCheckout
}) => {
  const [isChecking, setIsChecking] = useState(false);
  const [checkMsg, setCheckMsg] = useState<string | null>(null);
  const [hasClickedWhatsApp, setHasClickedWhatsApp] = useState(false);

  const whatsappUrl = buildTrialEnrollWhatsAppUrl(userName, phoneNumber, featureLabel, expired, config);

  const handleOpenWhatsApp = () => {
    sound.playLevelUp();
    setHasClickedWhatsApp(true);
    setCheckMsg(null);
    submitSupportRequest(
      userName || 'Aluno Teste Grátis',
      'teste_gratis_2dias',
      expired
        ? `Aluno com Teste Grátis de 2 Dias EXPIRADO clicou para efetivar matrícula completa no WhatsApp!`
        : `Aluno no Teste Grátis de 2 Dias clicou em "${featureLabel || 'Liberar Plataforma Completa'}" e chamou no WhatsApp para fechar matrícula!`,
      phoneNumber
    ).catch(() => {});
  };

  const handleCheckConversion = async () => {
    sound.playClick();
    setIsChecking(true);
    setCheckMsg(null);
    try {
      const res = await checkUserBase35UpdateFromCloud(userName);
      if (!res.trial.isTrial) {
        sound.playMilitaryAchievement();
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.45 },
          colors: ['#c9a26b', '#e2c396', '#22c55e', '#ffffff']
        });
        onConvertedToFull(res.config, res.unlocked);
      } else {
        sound.playError();
        setCheckMsg(
          'Sua conta ainda está em modo Teste Grátis. Assim que efetuar o pagamento no WhatsApp do Comandante Gean e ele efetivar sua matrícula no painel, clique aqui novamente!'
        );
      }
    } catch {
      sound.playError();
      setCheckMsg('Não foi possível verificar na nuvem agora. Confira sua conexão e tente novamente.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100001,
        background: expired
          ? 'radial-gradient(circle at 50% 10%, #1a1514 0%, #06070a 65%, #030305 100%)'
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
          border: expired ? '1.5px solid rgba(239, 68, 68, 0.65)' : '1.5px solid rgba(201, 162, 107, 0.6)',
          borderRadius: '22px',
          padding: '1.65rem 1.5rem',
          boxShadow: expired
            ? '0 28px 70px rgba(0, 0, 0, 0.94), 0 0 42px rgba(239, 68, 68, 0.2)'
            : '0 28px 70px rgba(0, 0, 0, 0.92), 0 0 42px rgba(201, 162, 107, 0.2)',
          position: 'relative',
          color: '#ffffff'
        }}
      >
        {!expired && onClose && (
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
            title="Voltar à degustação"
          >
            <X size={18} />
          </button>
        )}

        {/* Cabeçalho */}
        <div style={{ textAlign: 'center', marginBottom: '1.1rem' }}>
          <div style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '0.55rem' }}>
            <PmpeBrasaoLogo size={74} showText={false} />
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.28rem 0.85rem',
              borderRadius: '999px',
              background: expired ? 'rgba(239, 68, 68, 0.2)' : 'rgba(201, 162, 107, 0.18)',
              border: expired ? '1px solid #ef4444' : '1px solid rgba(201, 162, 107, 0.55)',
              color: expired ? '#fca5a5' : '#e2c396',
              fontSize: '0.72rem',
              fontWeight: 900,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              marginBottom: '0.45rem'
            }}
          >
            {expired ? <Clock size={13} /> : <Lock size={13} />}
            <span>
              {expired
                ? 'TESTE GRÁTIS DE 48 HORAS ENCERRADO'
                : `DEGUSTAÇÃO 2 DIAS • RESTAM ${trial.remainingLabel.toUpperCase()}`}
            </span>
          </div>

          <h2 style={{ margin: '0.2rem 0 0.35rem', fontSize: '1.42rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.25 }}>
            {expired
              ? `Seus 2 Dias Grátis Acabaram, ${userName}!`
              : 'Gostou da BASE 35? Desbloqueie a Plataforma Completa!'}
          </h2>

          {featureLabel && !expired && (
            <div
              style={{
                display: 'inline-block',
                marginTop: '0.25rem',
                padding: '0.25rem 0.72rem',
                borderRadius: '8px',
                background: 'rgba(220, 38, 38, 0.18)',
                border: '1px solid rgba(239, 68, 68, 0.45)',
                color: '#fca5a5',
                fontSize: '0.78rem',
                fontWeight: 800
              }}
            >
              🔒 Exclusivo para Alunos Matriculados: {featureLabel}
            </div>
          )}

          <p style={{ margin: '0.55rem auto 0', fontSize: '0.84rem', color: '#cbd5e1', maxWidth: '520px', lineHeight: 1.5 }}>
            {expired
              ? 'Você experimentou uma amostra do treinamento tático da BASE 35. Garanta agora sua matrícula oficial com o Comandante Gean pelo WhatsApp para liberar 100% da plataforma sem limites!'
              : 'No Teste Grátis de 2 Dias você tem acesso à degustação (40 questões de amostra, Flashcards e Guia RLM). Para destravar TODA a plataforma + Central TAF com IA Coach rumo à farda da PMPE, garanta sua matrícula com o Comandante Gean!'}
          </p>

          {/* Resumo do que o aluno já fez na degustação */}
          {statsSummary && statsSummary.totalAnswered > 0 && (
            <div
              style={{
                marginTop: '0.75rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.85rem',
                flexWrap: 'wrap',
                justifyContent: 'center',
                padding: '0.5rem 0.95rem',
                borderRadius: '11px',
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                fontSize: '0.78rem',
                color: '#dcfce7',
                fontWeight: 800
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Award size={14} color="#4ade80" />
                Seu saldo na degustação:
              </span>
              <span>🎯 {statsSummary.totalAnswered} questões feitas</span>
              <span>✅ {statsSummary.correctAnswers} acertos ({statsSummary.accuracy}%)</span>
            </div>
          )}
        </div>

        {/* Lista de Tudo que Libera na Matrícula Completa */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
            marginBottom: '1.15rem',
            background: 'rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(201, 162, 107, 0.25)',
            borderRadius: '14px',
            padding: '0.85rem 1rem'
          }}
        >
          <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.1rem' }}>
            ✦ O que você destrava na Matrícula Oficial BASE 35:
          </div>

          {FULL_PLATFORM_BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  padding: '0.42rem 0.5rem',
                  borderRadius: '9px',
                  background: 'rgba(255, 255, 255, 0.03)'
                }}
              >
                <div
                  style={{
                    width: '28px',
                    height: '28px',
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
                  <Icon size={14} color="#e2c396" />
                </div>
                <div>
                  <div style={{ fontSize: '0.83rem', fontWeight: 900, color: '#ffffff' }}>{item.title}</div>
                  <div style={{ fontSize: '0.73rem', color: '#9ca3af', lineHeight: 1.38 }}>{item.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Botões de Conversão */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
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
              gap: '0.55rem',
              boxShadow: '0 8px 26px rgba(34, 197, 94, 0.38)',
              cursor: 'pointer'
            }}
          >
            <MessageCircle size={20} />
            <span>Fazer Matrícula Completa pelo WhatsApp do Comandante</span>
          </a>

          <button
            type="button"
            onClick={handleCheckConversion}
            disabled={isChecking}
            style={{
              width: '100%',
              padding: '0.76rem 1.1rem',
              borderRadius: '12px',
              background: hasClickedWhatsApp
                ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.25), rgba(148, 111, 64, 0.25))'
                : 'rgba(255, 255, 255, 0.06)',
              border: hasClickedWhatsApp ? '1.5px solid #e2c396' : '1px solid rgba(201, 162, 107, 0.35)',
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
                ? 'Consultando efetivação na nuvem...'
                : 'Já fiz o pagamento — Verificar Matrícula Agora'}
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
              marginTop: '0.2rem',
              paddingTop: '0.6rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              fontSize: '0.74rem',
              color: '#9ca3af'
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={14} color="#c9a26b" />
              Seu progresso fica salvo na conta: <strong style={{ color: '#e2c396' }}>{userName}</strong>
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

            {expired && onLogout ? (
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
                    textDecoration: 'underline',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <Sparkles size={12} color="#c9a26b" />
                  <span>Voltar para minha degustação grátis</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
