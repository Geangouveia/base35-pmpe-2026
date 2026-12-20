import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  User, 
  KeyRound, 
  AlertTriangle, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  Quote, 
  RefreshCw, 
  ShieldCheck,
  Smartphone,
  ShieldAlert,
  Gift,
  Phone,
  MessageCircle,
  CreditCard
} from 'lucide-react';
import { PmpeBrasaoLogo } from './PmpeBrasaoLogo';
import { StreakFlame } from './StreakFlame';
import { getDailyMotivationalQuote, MOTIVATIONAL_QUOTES } from '../utils/motivationalQuotes';
import { 
  validateLoginAttempt, 
  setUserPersonalPassword, 
  isMasterUser,
  createAndRecordSession,
  verifyDeviceLock,
  registerFreeTrialUser,
  formatCpf,
  isValidCpf,
  normalizeCpf,
  getLocalBase35UpdateConfig,
  fetchBase35UpdateConfigFromCloud,
  buildTrialEnrollWhatsAppUrl,
  type Base35UpdateConfig
} from '../utils/authManager';
import {
  getPendingReferralCode,
  savePendingReferralCode,
  registerOrUnlockWithVipKey
} from '../utils/growthManager';
import { sound } from '../utils/sound';

interface LoginScreenProps {
  onLoginSuccess: (userName: string) => void;
  incomingChallengeCode?: string | null;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, incomingChallengeCode }) => {
  // Modo da Tela: Login Matriculado, Cadastro Grátis 2 Dias ou Resgate de Chave VIP Pós-Pix
  const initialRefFromUrl = typeof window !== 'undefined'
    ? (new URLSearchParams(window.location.search).get('ref') || getPendingReferralCode())
    : getPendingReferralCode();
  const [authTab, setAuthTab] = useState<'login' | 'trial' | 'vipkey'>(
    incomingChallengeCode || initialRefFromUrl ? 'trial' : 'login'
  );
  const [platformCfg, setPlatformCfg] = useState<Base35UpdateConfig>(() => getLocalBase35UpdateConfig());

  useEffect(() => {
    if (initialRefFromUrl) {
      savePendingReferralCode(initialRefFromUrl);
    }
    fetchBase35UpdateConfigFromCloud()
      .then((cfg) => setPlatformCfg(cfg))
      .catch(() => {});
  }, [initialRefFromUrl]);

  // Formulário de Login Único (Acesso Restrito)
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Formulário de Cadastro Grátis por 2 Dias (Novos Alunos)
  const [trialName, setTrialName] = useState('');
  const [trialCpf, setTrialCpf] = useState('');
  const [trialPhone, setTrialPhone] = useState('');
  const [trialPass, setTrialPass] = useState('');
  const [trialRefCode, setTrialRefCode] = useState(initialRefFromUrl ? initialRefFromUrl.toUpperCase() : '');
  const [showTrialPass, setShowTrialPass] = useState(false);
  const [trialAlreadyUsedDevice, setTrialAlreadyUsedDevice] = useState(false);

  // Formulário de Liberação Direta com Chave VIP Pós-Pix
  const [vipKeyName, setVipKeyName] = useState('');
  const [vipKeyPhone, setVipKeyPhone] = useState('');
  const [vipKeyPass, setVipKeyPass] = useState('');
  const [vipKeyCode, setVipKeyCode] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isDeviceBlocked, setIsDeviceBlocked] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  // Modal de Criação de Senha (caso use a chave padrão inicial)
  const [isFirstLoginNewPasswordModal, setIsFirstLoginNewPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [passwordModalError, setPasswordModalError] = useState('');
  const [isSubmittingPassword, setIsSubmittingPassword] = useState(false);

  // Citações motivacionais rotativas
  const currentQuote = MOTIVATIONAL_QUOTES[quoteIndex] || getDailyMotivationalQuote();

  const handleNextQuote = () => {
    sound.playClick();
    setQuoteIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
  };

  // Submit de Login Militar
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsDeviceBlocked(false);
    setSuccessMsg('');

    const trimmedName = name.trim();
    const cleanPass = password.trim();

    if (!trimmedName) {
      sound.playError();
      setErrorMsg('Informe seu nome de guerra ou identificação.');
      return;
    }

    if (!cleanPass) {
      sound.playError();
      setErrorMsg('Digite sua senha de acesso militar.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await validateLoginAttempt(trimmedName, cleanPass);

      if (res.allowed) {
        sound.playLevelUp();
        await createAndRecordSession(trimmedName);
        const userData = {
          name: trimmedName,
          authenticatedAt: new Date().toISOString(),
          isAdmin: isMasterUser(trimmedName)
        };
        if (rememberMe) {
          localStorage.setItem('pmpe_auth_user', JSON.stringify(userData));
        } else {
          sessionStorage.setItem('pmpe_auth_user', JSON.stringify(userData));
        }
        onLoginSuccess(trimmedName);
      } else if (res.status === 'device_locked') {
        sound.playError();
        setIsDeviceBlocked(true);
        setErrorMsg(res.message);
      } else if (res.status === 'needs_new_password') {
        sound.playSuccess();
        setIsFirstLoginNewPasswordModal(true);
      } else {
        sound.playError();
        setErrorMsg(res.message);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Falha de conexão com a rede de autenticação.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Concluir criação de senha pessoal
  const handleSaveFirstPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordModalError('');

    const trimmedNew = newPassword.trim();
    const trimmedConfirm = confirmPassword.trim();

    if (!trimmedNew || trimmedNew.length < 4) {
      sound.playError();
      setPasswordModalError('A nova senha deve ter no mínimo 4 caracteres.');
      return;
    }

    if (trimmedNew !== trimmedConfirm) {
      sound.playError();
      setPasswordModalError('A confirmação da senha não confere com a nova senha digitada.');
      return;
    }

    setIsSubmittingPassword(true);

    try {
      const trimmedName = name.trim();

      // Valida Trava Atômica de Dispositivo Único na Nuvem
      const devCheck = await verifyDeviceLock(trimmedName);
      if (!devCheck.allowed) {
        sound.playError();
        setPasswordModalError(devCheck.message || 'Dispositivo não autorizado para esta conta militar.');
        setIsSubmittingPassword(false);
        return;
      }

      await setUserPersonalPassword(trimmedName, trimmedNew);
      sound.playLevelUp();
      await createAndRecordSession(trimmedName);

      const userData = {
        name: trimmedName,
        authenticatedAt: new Date().toISOString(),
        isAdmin: isMasterUser(trimmedName)
      };

      if (rememberMe) {
        localStorage.setItem('pmpe_auth_user', JSON.stringify(userData));
      } else {
        sessionStorage.setItem('pmpe_auth_user', JSON.stringify(userData));
      }

      setIsFirstLoginNewPasswordModal(false);
      onLoginSuccess(trimmedName);
    } catch (err) {
      console.error(err);
      setPasswordModalError('Erro ao gravar sua nova senha.');
      setIsSubmittingPassword(false);
    }
  };

  // Submit de Cadastro Grátis por 2 Dias (48h de Degustação)
  const handleTrialSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsDeviceBlocked(false);
    setTrialAlreadyUsedDevice(false);

    const cleanName = trialName.trim();
    const cleanCpf = normalizeCpf(trialCpf);
    const cleanPhone = trialPhone.trim();
    const cleanPass = trialPass.trim();

    if (!cleanName || cleanName.length < 3) {
      sound.playError();
      setErrorMsg('Informe seu nome completo ou nome de guerra (mínimo 3 letras).');
      return;
    }
    if (!isValidCpf(cleanCpf)) {
      sound.playError();
      setErrorMsg('Informe um CPF válido (11 dígitos) para liberar seu teste grátis único.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 10) {
      sound.playError();
      setErrorMsg('Informe seu WhatsApp com DDD (ex: 81 99999-9999).');
      return;
    }
    if (!cleanPass || cleanPass.length < 4) {
      sound.playError();
      setErrorMsg('Crie uma senha com pelo menos 4 dígitos para seus 2 dias grátis.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await registerFreeTrialUser(cleanName, cleanCpf, cleanPhone, cleanPass, trialRefCode || getPendingReferralCode());
      if (res.success) {
        savePendingReferralCode(null);
        sound.playLevelUp();
        await createAndRecordSession(cleanName);
        const userData = {
          name: cleanName,
          authenticatedAt: new Date().toISOString(),
          isAdmin: false
        };
        localStorage.setItem('pmpe_auth_user', JSON.stringify(userData));
        setSuccessMsg(res.message);
        onLoginSuccess(cleanName);
      } else {
        sound.playError();
        if (res.alreadyUsedDevice) setTrialAlreadyUsedDevice(true);
        setErrorMsg(res.message);
      }
    } catch {
      sound.playError();
      setErrorMsg('Não foi possível ativar o teste grátis agora. Verifique sua conexão e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit de Ativação Imediata via Chave VIP Pós-Pix
  const handleVipKeySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsDeviceBlocked(false);
    setIsSubmitting(true);
    try {
      const res = await registerOrUnlockWithVipKey(
        vipKeyName,
        vipKeyPhone,
        vipKeyPass,
        vipKeyCode,
        trialRefCode || getPendingReferralCode()
      );
      if (res.success && res.userName) {
        sound.playLevelUp();
        await createAndRecordSession(res.userName);
        localStorage.setItem('pmpe_auth_user', JSON.stringify({
          name: res.userName,
          authenticatedAt: new Date().toISOString(),
          isAdmin: isMasterUser(res.userName)
        }));
        setSuccessMsg(res.message);
        onLoginSuccess(res.userName);
      } else {
        sound.playError();
        setErrorMsg(res.message);
      }
    } catch {
      sound.playError();
      setErrorMsg('Erro de rede ao validar a Chave VIP. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1.25rem',
      background: 'radial-gradient(circle at 50% 10%, #14151a 0%, #070709 55%, #040406 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Iluminação Espartana BASE 35 (Bronze Antigo & Reflexo de Aço Escovado) */}
      <div style={{
        position: 'absolute',
        top: '2%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '680px',
        height: '680px',
        background: 'radial-gradient(circle, rgba(201, 162, 107, 0.14) 0%, rgba(197, 202, 210, 0.04) 48%, transparent 75%)',
        borderRadius: '50%',
        filter: 'blur(75px)',
        pointerEvents: 'none'
      }} />

      {/* Grid Metálico de Fundo */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(201, 162, 107, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(197, 202, 210, 0.02) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        pointerEvents: 'none'
      }} />

      <div 
        className="login-card-container"
        style={{
          width: '100%',
          maxWidth: '500px',
          background: 'linear-gradient(148deg, rgba(18, 19, 24, 0.98) 0%, rgba(10, 11, 14, 0.99) 100%)',
          backdropFilter: 'blur(24px)',
          border: '1.5px solid rgba(201, 162, 107, 0.38)',
          borderRadius: '24px',
          padding: '2.25rem 2rem',
          boxShadow: '0 28px 65px -10px rgba(0, 0, 0, 0.96), 0 0 38px rgba(201, 162, 107, 0.14), inset 0 1px 0 rgba(226, 195, 150, 0.16)',
          position: 'relative',
          zIndex: 10,
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden'
        }}
      >
        {/* SELO DISCRETO NO TOPO: BASE 35 • POWERED BY GEAN */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          padding: '0.25rem 0.95rem',
          borderRadius: '20px',
          background: 'rgba(201, 162, 107, 0.09)',
          border: '1px solid rgba(201, 162, 107, 0.3)',
          width: 'fit-content',
          margin: '0 auto 1.15rem auto',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.4)'
        }}>
          <span style={{
            fontSize: '0.68rem',
            color: '#9ca3af',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            fontWeight: 800
          }}>
            Powered by
          </span>
          <span style={{
            fontFamily: '"Caveat", "Dancing Script", cursive',
            fontSize: '1.45rem',
            fontWeight: 900,
            background: 'linear-gradient(135deg, #f3f4f6 0%, #e2c396 52%, #c9a26b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.04em',
            filter: 'drop-shadow(0 0 10px rgba(201, 162, 107, 0.55))',
            transform: 'rotate(-2.5deg)',
            display: 'inline-block',
            lineHeight: 1
          }}>
            GEAN
          </span>
          <span style={{ fontSize: '0.65rem', color: '#c9a26b', opacity: 0.9 }}>✦</span>
        </div>

        {/* Logo Oficial BASE 35 • P. SANTOS no Topo */}
        <div style={{ textAlign: 'center', marginBottom: '1.35rem', position: 'relative' }}>
          <div style={{
            display: 'inline-block',
            position: 'relative',
            filter: 'drop-shadow(0 0 22px rgba(201, 162, 107, 0.32))'
          }}>
            <PmpeBrasaoLogo size={118} showText={false} />
          </div>

          {/* Insígnia Espartana e Título Oficial */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.3rem 0.9rem',
            borderRadius: '20px',
            background: 'rgba(201, 162, 107, 0.14)',
            border: '1px solid rgba(201, 162, 107, 0.45)',
            color: '#e2c396',
            fontSize: '0.76rem',
            fontWeight: 900,
            letterSpacing: '0.09em',
            marginTop: '0.9rem',
            textTransform: 'uppercase'
          }}>
            <ShieldCheck size={14} color="#c9a26b" />
            <span>BASE 35 • P. SANTOS</span>
          </div>

          <h1 style={{
            fontSize: '1.78rem',
            fontWeight: 900,
            background: 'linear-gradient(135deg, #ffffff 0%, #cfd4dc 52%, #c9a26b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: '0.5rem 0 0.2rem',
            letterSpacing: '0.02em',
            textTransform: 'uppercase'
          }}>
            BASE 35 — MISSÃO PMPE
          </h1>

          <p style={{
            fontSize: '0.84rem',
            color: '#c9a26b',
            fontWeight: 700,
            margin: 0,
            letterSpacing: '0.05em'
          }}>
            Preparatório Oficial Soldado 2026 • Instituto AOCP
          </p>
        </div>

        {/* Card Motivacional Espartano */}
        <div style={{
          background: 'linear-gradient(145deg, rgba(20, 21, 26, 0.96) 0%, rgba(11, 12, 15, 0.98) 100%)',
          border: '1px solid rgba(201, 162, 107, 0.34)',
          borderRadius: '14px',
          padding: '0.85rem 1rem',
          marginBottom: '1.25rem',
          position: 'relative',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.68)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <StreakFlame days={1} size="sm" showLabel={false} />
              <span style={{
                fontSize: '0.72rem',
                fontWeight: 900,
                color: '#e2c396',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}>
                Ordem do Dia • {currentQuote.tag}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNextQuote}
              title="Trocar Citação Motivacional"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '8px',
                padding: '0.2rem 0.45rem',
                color: '#94a3b8',
                fontSize: '0.7rem',
                cursor: 'pointer'
              }}
            >
              <RefreshCw size={11} />
              <span>Trocar</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
            <Quote size={18} color="#c9a26b" style={{ flexShrink: 0, opacity: 0.85, marginTop: '2px' }} />
            <div>
              <p style={{
                margin: 0,
                fontSize: '0.84rem',
                color: '#f1f3f5',
                fontWeight: 600,
                fontStyle: 'italic',
                lineHeight: 1.4
              }}>
                "{currentQuote.quote}"
              </p>
              <div style={{
                marginTop: '0.35rem',
                fontSize: '0.74rem',
                color: '#c9a26b',
                fontWeight: 800,
                letterSpacing: '0.03em'
              }}>
                — {currentQuote.author}
              </div>
            </div>
          </div>
        </div>

        {/* ALERTA ESPECIAL: DISPOSITIVO BLOQUEADO (TRAVA DE APARELHO ÚNICO) */}
        {isDeviceBlocked && (
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.75rem',
            padding: '1rem',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.25), rgba(69, 10, 10, 0.8))',
            border: '2px solid #ef4444',
            color: '#fecaca',
            fontSize: '0.86rem',
            lineHeight: 1.5,
            marginBottom: '1.25rem',
            animation: 'fadeIn 0.25s ease-out',
            boxShadow: '0 0 20px rgba(239, 68, 68, 0.3)'
          }}>
            <Smartphone size={24} color="#f87171" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontWeight: 900, color: '#ffffff', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                🚫 Limite de 2 Aparelhos Atingido • Dispositivo Não Autorizado
              </div>
              <div style={{ fontSize: '0.82rem', color: '#fca5a5' }}>
                {errorMsg}
              </div>
            </div>
          </div>
        )}

        {/* Mensagens de Sucesso e Outros Erros */}
        {successMsg && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.8rem 1rem',
            borderRadius: '12px',
            background: 'rgba(34, 197, 94, 0.2)',
            border: '1px solid rgba(34, 197, 94, 0.5)',
            color: '#86efac',
            fontSize: '0.84rem',
            fontWeight: 700,
            marginBottom: '1.15rem'
          }}>
            <CheckCircle2 size={18} color="#22c55e" style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* SELETOR DE ABA: JÁ MATRICULADO VS TESTE GRÁTIS 2 DIAS */}
        {platformCfg.trialEnabled !== false && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.45rem',
            padding: '0.3rem',
            borderRadius: '13px',
            background: 'rgba(0, 0, 0, 0.5)',
            border: '1px solid rgba(201, 162, 107, 0.28)',
            marginBottom: '1.1rem'
          }}>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setAuthTab('login');
                setErrorMsg('');
                setTrialAlreadyUsedDevice(false);
              }}
              style={{
                padding: '0.62rem 0.55rem',
                borderRadius: '10px',
                border: authTab === 'login' ? '1px solid rgba(226, 195, 150, 0.5)' : '1px solid transparent',
                background: authTab === 'login' ? 'linear-gradient(135deg, rgba(201, 162, 107, 0.24), rgba(148, 111, 64, 0.16))' : 'transparent',
                color: authTab === 'login' ? '#ffffff' : '#9ca3af',
                fontWeight: 900,
                fontSize: '0.79rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem'
              }}
            >
              <ShieldCheck size={15} color={authTab === 'login' ? '#e2c396' : '#9ca3af'} />
              <span>Já Sou Matriculado</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setAuthTab('trial');
                setErrorMsg('');
                setIsDeviceBlocked(false);
              }}
              style={{
                padding: '0.62rem 0.55rem',
                borderRadius: '10px',
                border: authTab === 'trial' ? '1px solid #4ade80' : '1px solid rgba(34, 197, 94, 0.35)',
                background: authTab === 'trial'
                  ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.28), rgba(21, 128, 61, 0.22))'
                  : 'rgba(34, 197, 94, 0.08)',
                color: authTab === 'trial' ? '#ffffff' : '#86efac',
                fontWeight: 900,
                fontSize: '0.79rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem',
                boxShadow: authTab === 'trial' ? '0 0 14px rgba(34, 197, 94, 0.25)' : 'none'
              }}
            >
              <Gift size={15} color="#4ade80" />
              <span>Testar 2 Dias Grátis</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setAuthTab('vipkey');
                setErrorMsg('');
                setIsDeviceBlocked(false);
              }}
              style={{
                gridColumn: '1 / -1',
                padding: '0.5rem 0.6rem',
                borderRadius: '9px',
                border: authTab === 'vipkey' ? '1px solid #e2c396' : '1px dashed rgba(201, 162, 107, 0.35)',
                background: authTab === 'vipkey' ? 'rgba(201, 162, 107, 0.22)' : 'rgba(201, 162, 107, 0.06)',
                color: authTab === 'vipkey' ? '#ffffff' : '#e2c396',
                fontWeight: 900,
                fontSize: '0.75rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.35rem'
              }}
            >
              <KeyRound size={14} color="#e2c396" />
              <span>Tenho uma Chave VIP (Pós-Pix)</span>
            </button>
          </div>
        )}

        {incomingChallengeCode && (
          <div style={{
            padding: '0.78rem 0.95rem',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.24), rgba(201, 162, 107, 0.14))',
            border: '1.5px solid rgba(239, 68, 68, 0.55)',
            color: '#fef2f2',
            fontSize: '0.8rem',
            lineHeight: 1.45,
            marginBottom: '1rem'
          }}>
            ⚔️ <strong>DESAFIO 1x1 RECEBIDO (Sala {incomingChallengeCode})!</strong> Entre na sua conta ou faça o <strong>Teste Grátis de 2 Dias</strong> abaixo para aceitar o combate nas mesmas questões!
          </div>
        )}

        {errorMsg && !isDeviceBlocked && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem',
            padding: '0.8rem 1rem',
            borderRadius: '12px',
            background: 'rgba(239, 68, 68, 0.18)',
            border: '1px solid rgba(239, 68, 68, 0.45)',
            color: '#fca5a5',
            fontSize: '0.84rem',
            marginBottom: '1.15rem',
            animation: 'fadeIn 0.25s ease-out'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <AlertTriangle size={18} color="#ef4444" style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
            {trialAlreadyUsedDevice && (
              <a
                href={buildTrialEnrollWhatsAppUrl(trialName || 'Interessado', trialPhone, 'Matrícula Completa BASE 35', true, platformCfg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '0.6rem 0.9rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #22c55e, #15803d)',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem'
                }}
              >
                <MessageCircle size={16} />
                <span>Chamar Comandante Gean no WhatsApp para Matricular</span>
              </a>
            )}
          </div>
        )}

        {authTab === 'trial' && platformCfg.trialEnabled !== false ? (
          /* FORMULÁRIO DE CADASTRO GRÁTIS POR 2 DIAS (DEGUSTAÇÃO PARCIAL) */
          <form onSubmit={handleTrialSignupSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <div style={{
              padding: '0.78rem 0.95rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(21, 128, 61, 0.2), rgba(15, 23, 20, 0.95))',
              border: '1px solid rgba(34, 197, 94, 0.45)',
              fontSize: '0.78rem',
              color: '#dcfce7',
              lineHeight: 1.45
            }}>
              <div style={{ fontWeight: 900, color: '#4ade80', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Gift size={14} />
                <span>EXPERIMENTE A BASE 35 GRÁTIS POR 48 HORAS!</span>
              </div>
              Libera na hora uma degustação real: <strong>40 questões comentadas AOCP</strong> (todas as 8 matérias), <strong>Flashcards 3D</strong>, <strong>Guia RLM</strong> e <strong>Simulador TAF</strong>!
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                Seu Nome / Nome de Guerra:
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#4ade80' }}>
                  <User size={18} />
                </div>
                <input
                  type="text"
                  placeholder="Ex: Lucas Silva"
                  value={trialName}
                  onChange={(e) => {
                    setTrialName(e.target.value);
                    setErrorMsg('');
                  }}
                  style={{
                    width: '100%',
                    padding: '0.82rem 1rem 0.82rem 2.8rem',
                    background: 'rgba(15, 16, 20, 0.96)',
                    border: '1.5px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.94rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                <span>Seu CPF (Obrigatório • 1 Teste por CPF):</span>
                {normalizeCpf(trialCpf).length === 11 && (
                  <span style={{
                    fontSize: '0.68rem',
                    fontWeight: 900,
                    color: isValidCpf(trialCpf) ? '#4ade80' : '#f87171'
                  }}>
                    {isValidCpf(trialCpf) ? '✓ CPF Válido' : '✕ CPF Inválido'}
                  </span>
                )}
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#4ade80' }}>
                  <CreditCard size={17} />
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={14}
                  placeholder="Ex: 000.000.000-00"
                  value={trialCpf}
                  onChange={(e) => {
                    setTrialCpf(formatCpf(e.target.value));
                    setErrorMsg('');
                  }}
                  style={{
                    width: '100%',
                    padding: '0.82rem 1rem 0.82rem 2.8rem',
                    background: 'rgba(15, 16, 20, 0.96)',
                    border: normalizeCpf(trialCpf).length === 11 && !isValidCpf(trialCpf)
                      ? '1.5px solid rgba(239, 68, 68, 0.7)'
                      : '1.5px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.94rem',
                    fontFamily: 'monospace',
                    letterSpacing: '0.04em',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                Seu WhatsApp (com DDD):
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#4ade80' }}>
                  <Phone size={17} />
                </div>
                <input
                  type="tel"
                  placeholder="Ex: (81) 99999-9999"
                  value={trialPhone}
                  onChange={(e) => {
                    setTrialPhone(e.target.value);
                    setErrorMsg('');
                  }}
                  style={{
                    width: '100%',
                    padding: '0.82rem 1rem 0.82rem 2.8rem',
                    background: 'rgba(15, 16, 20, 0.96)',
                    border: '1.5px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.94rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                Crie sua Senha de Acesso (mín. 4 dígitos):
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#4ade80' }}>
                  <Lock size={17} />
                </div>
                <input
                  type={showTrialPass ? 'text' : 'password'}
                  placeholder="Crie uma senha fácil de lembrar"
                  value={trialPass}
                  onChange={(e) => {
                    setTrialPass(e.target.value);
                    setErrorMsg('');
                  }}
                  style={{
                    width: '100%',
                    padding: '0.82rem 3rem 0.82rem 2.8rem',
                    background: 'rgba(15, 16, 20, 0.96)',
                    border: '1.5px solid rgba(34, 197, 94, 0.3)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '0.94rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowTrialPass(!showTrialPass)}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: '#a1a1aa',
                    cursor: 'pointer',
                    padding: '0.25rem'
                  }}
                >
                  {showTrialPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, color: '#e2c396', textTransform: 'uppercase', marginBottom: '0.32rem' }}>
                Código de Indicação de Amigo (opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: B35-GEAN42 (se recebeu convite)"
                value={trialRefCode}
                onChange={(e) => setTrialRefCode(e.target.value.toUpperCase())}
                style={{
                  width: '100%',
                  padding: '0.72rem 0.9rem',
                  background: 'rgba(15, 16, 20, 0.96)',
                  border: '1px solid rgba(201, 162, 107, 0.35)',
                  borderRadius: '11px',
                  color: '#fde68a',
                  fontFamily: 'monospace',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '0.95rem',
                borderRadius: '14px',
                border: '1px solid #4ade80',
                background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '1rem',
                letterSpacing: '0.04em',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.55rem',
                boxShadow: '0 8px 24px rgba(34, 197, 94, 0.35)',
                opacity: isSubmitting ? 0.8 : 1,
                textTransform: 'uppercase'
              }}
            >
              <Gift size={19} />
              <span>{isSubmitting ? 'Liberando seus 2 dias grátis...' : 'Ativar Meus 2 Dias Grátis ➔'}</span>
            </button>

            <div style={{ textAlign: 'center', fontSize: '0.72rem', color: '#9ca3af' }}>
              🔒 Limite de 1 teste gratuito de 48h por CPF e por aparelho • Sem cobrança automática.
            </div>
          </form>
        ) : authTab === 'vipkey' ? (
          /* FORMULÁRIO DE LIBERAÇÃO IMEDIATA VIA CHAVE VIP PÓS-PIX */
          <form onSubmit={handleVipKeySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{
              padding: '0.75rem 0.9rem',
              borderRadius: '12px',
              background: 'rgba(201, 162, 107, 0.14)',
              border: '1px solid rgba(201, 162, 107, 0.45)',
              fontSize: '0.77rem',
              color: '#fde68a',
              lineHeight: 1.45
            }}>
              🔑 <strong>Liberação Instantânea Pós-Pix:</strong> cole a Chave VIP enviada pelo Comandante Gean no WhatsApp para criar ou destravar sua conta completa na hora!
            </div>

            <input
              type="text"
              placeholder="Chave VIP (Ex: B35M-9X4K-2P7Q)"
              value={vipKeyCode}
              onChange={(e) => setVipKeyCode(e.target.value.toUpperCase())}
              required
              style={{
                width: '100%',
                padding: '0.82rem',
                background: 'rgba(0,0,0,0.6)',
                border: '1.5px solid rgba(201, 162, 107, 0.6)',
                borderRadius: '12px',
                color: '#fde68a',
                fontFamily: 'monospace',
                fontSize: '1.02rem',
                fontWeight: 900,
                letterSpacing: '0.08em',
                textAlign: 'center',
                boxSizing: 'border-box'
              }}
            />

            <input
              type="text"
              placeholder="Seu Nome / Nome de Guerra"
              value={vipKeyName}
              onChange={(e) => setVipKeyName(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.78rem 0.95rem',
                background: 'rgba(15, 16, 20, 0.96)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '11px',
                color: '#ffffff',
                fontSize: '0.9rem',
                boxSizing: 'border-box'
              }}
            />

            <input
              type="tel"
              placeholder="Seu WhatsApp com DDD (opcional)"
              value={vipKeyPhone}
              onChange={(e) => setVipKeyPhone(e.target.value)}
              style={{
                width: '100%',
                padding: '0.78rem 0.95rem',
                background: 'rgba(15, 16, 20, 0.96)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '11px',
                color: '#ffffff',
                fontSize: '0.9rem',
                boxSizing: 'border-box'
              }}
            />

            <input
              type="password"
              placeholder="Crie (ou informe) sua Senha (mín. 4 dígitos)"
              value={vipKeyPass}
              onChange={(e) => setVipKeyPass(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.78rem 0.95rem',
                background: 'rgba(15, 16, 20, 0.96)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '11px',
                color: '#ffffff',
                fontSize: '0.9rem',
                boxSizing: 'border-box'
              }}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '0.9rem',
                borderRadius: '13px',
                border: 'none',
                background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                color: '#090a0d',
                fontWeight: 900,
                fontSize: '0.95rem',
                cursor: isSubmitting ? 'wait' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem'
              }}
            >
              <KeyRound size={18} />
              <span>{isSubmitting ? 'Validando Chave VIP...' : 'Validar Chave & Entrar Agora ➔'}</span>
            </button>
          </form>
        ) : (
        /* FORMULÁRIO DE LOGIN MILITAR EXCLUSIVO */
        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase' }}>
                Identificação do Aluno / Nome de Guerra:
              </label>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Cadastro Militar</span>
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#c9a26b' }}>
                <User size={18} />
              </div>
              <input
                type="text"
                placeholder="Ex: Soldado Gean, Thiago, João..."
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrorMsg('');
                  setIsDeviceBlocked(false);
                }}
                style={{
                  width: '100%',
                  padding: '0.85rem 1rem 0.85rem 2.8rem',
                  background: 'rgba(15, 16, 20, 0.96)',
                  border: '1.5px solid rgba(197, 202, 210, 0.22)',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '0.95rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#c9a26b'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(197, 202, 210, 0.22)'}
                required
              />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#cbd5e1', textTransform: 'uppercase' }}>
                Senha de Acesso:
              </label>
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#c9a26b' }}>
                <Lock size={18} />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Digite sua senha de acesso"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMsg('');
                  setIsDeviceBlocked(false);
                }}
                style={{
                  width: '100%',
                  padding: '0.85rem 3rem 0.85rem 2.8rem',
                  background: 'rgba(15, 16, 20, 0.96)',
                  border: '1.5px solid rgba(197, 202, 210, 0.22)',
                  borderRadius: '12px',
                  color: '#ffffff',
                  fontSize: '0.95rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => e.target.style.borderColor = '#c9a26b'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(197, 202, 210, 0.22)'}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#a1a1aa',
                  cursor: 'pointer',
                  padding: '0.25rem'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.82rem', color: '#cbd5e1' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: '#c9a26b', width: '16px', height: '16px' }}
              />
              <span>Manter conectado neste dispositivo</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: '0.95rem',
              borderRadius: '14px',
              border: '1px solid rgba(226, 195, 150, 0.45)',
              background: 'linear-gradient(135deg, #d7b27c 0%, #b08652 55%, #8a6539 100%)',
              color: '#080809',
              fontWeight: 900,
              fontSize: '1.02rem',
              letterSpacing: '0.05em',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.65rem',
              boxShadow: '0 8px 24px rgba(201, 162, 107, 0.32)',
              transition: 'all 0.15s ease',
              opacity: isSubmitting ? 0.8 : 1,
              marginTop: '0.35rem',
              textTransform: 'uppercase'
            }}
          >
            {isSubmitting ? (
              <span>Validando Acesso BASE 35...</span>
            ) : (
              <>
                <CheckCircle2 size={19} color="#080809" />
                <span>Entrar na BASE 35 ➔</span>
              </>
            )}
          </button>
        </form>
        )}

        {/* AVISO INSTITUCIONAL DE ACESSO RESTRITO & DISPOSITIVO ÚNICO */}
        <div style={{
          marginTop: '1.75rem',
          padding: '0.85rem 1rem',
          borderRadius: '12px',
          background: 'rgba(0, 0, 0, 0.45)',
          border: '1px solid rgba(201, 162, 107, 0.25)',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            fontSize: '0.74rem',
            fontWeight: 800,
            color: '#e2c396',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: '0.25rem'
          }}>
            <ShieldAlert size={14} color="#c9a26b" />
            <span>Plataforma Restrita ao Efetivo Matriculado</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.76rem', color: '#9ca3af', lineHeight: 1.4 }}>
            Matrículas e senhas são geradas exclusivamente pelo <strong>Comandante Gean</strong>.<br />
            Por segurança operacional, cada conta possui autorização em <strong>apenas 1 dispositivo</strong>.
          </p>
        </div>

        {/* ASSINATURA OFICIAL DE AUTENTICIDADE DO CRIADOR (COMANDANTE GEAN) */}
        <div style={{
          marginTop: '1.25rem',
          padding: '1rem 1.25rem',
          borderRadius: '16px',
          background: 'radial-gradient(ellipse at 50% 0%, rgba(28, 24, 19, 0.96) 0%, rgba(11, 11, 13, 0.99) 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.45)',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.75), inset 0 0 20px rgba(201, 162, 107, 0.08)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Cabeçalho da Chancela */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(201, 162, 107, 0.24)',
            paddingBottom: '0.45rem',
            marginBottom: '0.65rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.64rem',
              fontWeight: 900,
              color: '#c9a26b',
              textTransform: 'uppercase',
              letterSpacing: '0.12em'
            }}>
              <span>✦ CHANCELA OFICIAL DE AUTORIA ✦</span>
            </div>
            <span style={{
              fontSize: '0.62rem',
              color: '#e2c396',
              background: 'rgba(201, 162, 107, 0.14)',
              padding: '0.15rem 0.45rem',
              borderRadius: '6px',
              border: '1px solid rgba(201, 162, 107, 0.35)',
              fontWeight: 800
            }}>
              BASE 35 • 2026
            </span>
          </div>

          {/* Área da Assinatura Manuscrita com Selo Bronze */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.68rem', color: '#9ca3af', fontWeight: 600, letterSpacing: '0.04em' }}>
                Idealizador & Desenvolvedor:
              </div>

              <div style={{ position: 'relative', display: 'inline-block', marginTop: '0.15rem' }}>
                <div style={{
                  fontFamily: '"Caveat", "Dancing Script", cursive',
                  fontSize: '2.1rem',
                  fontWeight: 700,
                  color: '#e2c396',
                  lineHeight: 1.1,
                  letterSpacing: '0.04em',
                  textShadow: '0 0 12px rgba(201, 162, 107, 0.5), 0 2px 4px rgba(0, 0, 0, 0.85)',
                  transform: 'rotate(-2deg)'
                }}>
                  Gean Gouveia
                </div>

                <svg width="190" height="18" viewBox="0 0 190 18" fill="none" style={{ display: 'block', marginTop: '-4px' }}>
                  <path
                    d="M 5 8 Q 45 15, 95 6 T 175 9 Q 185 10, 188 4"
                    stroke="url(#sigBronzeGrad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="sigBronzeGrad" x1="0" y1="0" x2="190" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#946f40" />
                      <stop offset="0.5" stopColor="#e2c396" />
                      <stop offset="1" stopColor="#c5cad2" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div style={{ fontSize: '0.68rem', color: '#c9a26b', fontWeight: 700, marginTop: '0.2rem' }}>
                Assinatura Oficial do Autor da Plataforma
              </div>
            </div>

            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #c9a26b 0%, #8a6539 70%, #4d371c 100%)',
              border: '2px solid #e2c396',
              boxShadow: '0 0 20px rgba(201, 162, 107, 0.45), inset 0 2px 4px rgba(255, 255, 255, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '0.9rem', lineHeight: 1, fontWeight: 900, color: '#080809' }}>35</span>
              <span style={{
                fontSize: '0.52rem',
                fontWeight: 900,
                color: '#080809',
                letterSpacing: '0.06em'
              }}>
                BASE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL DE PRIMEIRO ACESSO (DEFINIÇÃO DE SENHA PESSOAL) */}
      {isFirstLoginNewPasswordModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem',
          zIndex: 100
        }}>
          <div style={{
            maxWidth: '440px',
            width: '100%',
            background: 'linear-gradient(145deg, rgba(16, 18, 24, 0.98) 0%, rgba(10, 11, 15, 0.99) 100%)',
            border: '1.5px solid rgba(201, 162, 107, 0.45)',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.95), 0 0 35px rgba(201, 162, 107, 0.15)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(201, 162, 107, 0.12)',
                border: '1.5px solid #c9a26b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.75rem',
                color: '#c9a26b',
                boxShadow: '0 0 15px rgba(201, 162, 107, 0.25)'
              }}>
                <KeyRound size={26} />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#ffffff' }}>
                Primeiro Acesso: Cadastre Sua Senha
              </h3>
              <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: '#94a3b8' }}>
                Guerreiro <strong>{name}</strong>, defina sua senha pessoal definitiva para acessar a plataforma.
              </p>
            </div>

            {passwordModalError && (
              <div style={{
                padding: '0.75rem',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid #ef4444',
                color: '#fca5a5',
                fontSize: '0.82rem',
                marginBottom: '1rem'
              }}>
                ⚠️ {passwordModalError}
              </div>
            )}

            <form onSubmit={handleSaveFirstPassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.35rem' }}>
                  Nova Senha Pessoal (mínimo 4 caracteres):
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    placeholder="Digite sua nova senha"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.8rem 2.8rem 0.8rem 1rem',
                      background: 'rgba(18, 20, 27, 0.95)',
                      border: '1.5px solid rgba(201, 162, 107, 0.3)',
                      borderRadius: '10px',
                      color: '#ffffff',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#c9a26b'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(201, 162, 107, 0.3)'}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      border: 'none',
                      color: '#a1a1aa',
                      cursor: 'pointer'
                    }}
                  >
                    {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.35rem' }}>
                  Confirme a Nova Senha:
                </label>
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="Repita a senha para confirmar"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
                    background: 'rgba(18, 20, 27, 0.95)',
                    border: '1.5px solid rgba(201, 162, 107, 0.3)',
                    borderRadius: '10px',
                    color: '#ffffff',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#c9a26b'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(201, 162, 107, 0.3)'}
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingPassword}
                style={{
                  padding: '0.85rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(226, 195, 150, 0.45)',
                  background: 'linear-gradient(135deg, #d7b27c 0%, #b08652 55%, #8a6539 100%)',
                  color: '#080809',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  letterSpacing: '0.03em',
                  cursor: isSubmittingPassword ? 'not-allowed' : 'pointer',
                  boxShadow: '0 8px 24px rgba(201, 162, 107, 0.35)',
                  marginTop: '0.5rem'
                }}
              >
                {isSubmittingPassword ? 'Salvando Senha...' : 'Confirmar e Entrar na BASE 35'}
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setIsFirstLoginNewPasswordModal(false);
                  setPasswordModalError('');
                }}
                style={{
                  padding: '0.6rem',
                  borderRadius: '10px',
                  background: 'transparent',
                  border: '1px solid rgba(197, 202, 210, 0.2)',
                  color: '#9ca3af',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                Voltar ao Login
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
