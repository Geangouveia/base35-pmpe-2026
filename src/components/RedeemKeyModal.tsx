import React, { useState } from 'react';
import { X, KeyRound, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { redeemVipKeyForLoggedStudent, type VipKeyPlan } from '../utils/growthManager';
import { sound } from '../utils/sound';
import confetti from 'canvas-confetti';

interface RedeemKeyModalProps {
  userName: string;
  onClose: () => void;
  onUnlocked: (plan: VipKeyPlan) => void;
}

export const RedeemKeyModal: React.FC<RedeemKeyModalProps> = ({
  userName,
  onClose,
  onUnlocked
}) => {
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    if (!code.trim()) {
      sound.playError();
      setErrorMsg('Cole a Chave VIP recebida pelo WhatsApp do Comandante.');
      return;
    }

    setIsLoading(true);
    try {
      const res = await redeemVipKeyForLoggedStudent(userName, code);
      if (res.success && res.plan) {
        sound.playLevelUp();
        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.45 },
          colors: ['#c9a26b', '#e2c396', '#22c55e', '#ffffff']
        });
        setSuccessMsg(res.message);
        onUnlocked(res.plan);
      } else {
        sound.playError();
        setErrorMsg(res.message);
      }
    } catch {
      sound.playError();
      setErrorMsg('Falha de rede ao validar a chave. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100080,
        background: 'rgba(4, 6, 10, 0.92)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '470px',
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #13151c 0%, #090a0e 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.55)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.9)',
          padding: '1.4rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '11px',
              background: 'rgba(201,162,107,0.18)',
              border: '1px solid rgba(201,162,107,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <KeyRound size={20} color="#e2c396" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
                Ativar Chave VIP (Pós-Pix)
              </h3>
              <div style={{ fontSize: '0.73rem', color: '#a1a1aa' }}>
                Liberação imediata sem aguardar aprovação manual
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#e4e4e7',
              borderRadius: '9px',
              padding: '0.4rem',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 800, color: '#e2c396', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
              Cole sua Chave VIP BASE 35 (Ex: B35U-9K4P-2M7X)
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="B35U-XXXX-XXXX"
              style={{
                width: '100%',
                padding: '0.85rem',
                borderRadius: '12px',
                background: 'rgba(0,0,0,0.55)',
                border: '1.5px solid rgba(201,162,107,0.5)',
                color: '#ffffff',
                fontFamily: 'monospace',
                fontSize: '1.1rem',
                fontWeight: 900,
                letterSpacing: '0.1em',
                textAlign: 'center',
                outline: 'none'
              }}
            />
          </div>

          {errorMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.7rem',
              borderRadius: '10px',
              background: 'rgba(220,38,38,0.18)',
              border: '1px solid rgba(239,68,68,0.5)',
              color: '#fca5a5',
              fontSize: '0.78rem',
              fontWeight: 700
            }}>
              <AlertTriangle size={16} style={{ flexShrink: 0 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.75rem',
              borderRadius: '10px',
              background: 'rgba(22,163,74,0.2)',
              border: '1px solid rgba(34,197,94,0.55)',
              color: '#86efac',
              fontSize: '0.8rem',
              fontWeight: 800
            }}>
              <CheckCircle2 size={17} style={{ flexShrink: 0 }} />
              <span>{successMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || Boolean(successMsg)}
            style={{
              width: '100%',
              padding: '0.85rem',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
              border: 'none',
              color: '#090a0d',
              fontWeight: 900,
              fontSize: '0.9rem',
              cursor: isLoading ? 'wait' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.45rem'
            }}
          >
            <Sparkles size={17} />
            {isLoading ? 'Validando na Nuvem...' : successMsg ? 'Desbloqueado com Sucesso!' : 'Validar e Liberar Acesso Agora'}
          </button>
        </form>
      </div>
    </div>
  );
};
