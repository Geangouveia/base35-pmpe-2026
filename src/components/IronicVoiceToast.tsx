import React, { useEffect, useState } from 'react';
import { Mic, VolumeX, X } from 'lucide-react';
import {
  IRONIC_VOICE_EVENT,
  stopIronicVoice,
  type IronicVoiceEventDetail
} from '../utils/ironicVoice';

export const IronicVoiceToast: React.FC = () => {
  const [activeAlert, setActiveAlert] = useState<IronicVoiceEventDetail | null>(null);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const handleVoiceEvent = (event: Event) => {
      const customEvent = event as CustomEvent<IronicVoiceEventDetail>;
      if (!customEvent.detail?.phrase) return;
      setActiveAlert(customEvent.detail);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        setActiveAlert(null);
      }, 7500);
    };

    window.addEventListener(IRONIC_VOICE_EVENT, handleVoiceEvent);
    return () => {
      window.removeEventListener(IRONIC_VOICE_EVENT, handleVoiceEvent);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (!activeAlert) return null;

  const isReal = activeAlert.voiceStyle === 'real';
  const isPraise = activeAlert.mode === 'praise';

  return (
    <div
      className="spartan-voice-toast"
      style={{
        position: 'fixed',
        right: '1.15rem',
        bottom: '1.15rem',
        zIndex: 99995,
        maxWidth: '445px',
        width: 'calc(100vw - 2.3rem)',
        background: isPraise
          ? 'linear-gradient(145deg, rgba(16, 26, 20, 0.98) 0%, rgba(10, 12, 14, 0.99) 100%)'
          : 'linear-gradient(145deg, rgba(24, 14, 14, 0.98) 0%, rgba(10, 10, 13, 0.99) 100%)',
        border: isPraise
          ? '1.5px solid rgba(201, 162, 107, 0.72)'
          : '1.5px solid rgba(220, 38, 38, 0.65)',
        borderRadius: '16px',
        padding: '0.95rem 1.05rem',
        boxShadow: isPraise
          ? '0 20px 50px rgba(0, 0, 0, 0.94), 0 0 28px rgba(34, 197, 94, 0.25)'
          : '0 20px 50px rgba(0, 0, 0, 0.94), 0 0 28px rgba(220, 38, 38, 0.25)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem'
      }}
    >
      <div
        style={{
          width: '42px',
          height: '42px',
          borderRadius: '11px',
          background: isPraise
            ? 'linear-gradient(135deg, #1b3624, #0d1a11)'
            : 'linear-gradient(135deg, #3b1212, #160909)',
          border: isPraise
            ? '1px solid rgba(74, 222, 128, 0.55)'
            : '1px solid rgba(239, 68, 68, 0.55)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: isPraise
            ? '0 0 14px rgba(34, 197, 94, 0.35)'
            : '0 0 14px rgba(220, 38, 38, 0.35)'
        }}
      >
        <Mic size={19} color={isPraise ? '#86efac' : '#fca5a5'} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '0.3rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: 900,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: isPraise ? '#86efac' : '#fca5a5'
              }}
            >
              {isReal ? 'Comandante BASE 35' : 'Sargento BASE 35'}
            </span>
            <span
              style={{
                fontSize: '0.6rem',
                fontWeight: 900,
                padding: '0.1rem 0.38rem',
                borderRadius: '5px',
                background: 'rgba(201, 162, 107, 0.18)',
                border: '1px solid rgba(201, 162, 107, 0.45)',
                color: '#f3d9b1'
              }}
            >
              {isReal ? 'VOZ REAL' : isPraise ? 'RECONHECIMENTO' : 'QUARTEL PT-BR'}
            </span>
            {isPraise && (activeAlert.consecutiveHits || 0) > 0 && (
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 900,
                  padding: '0.1rem 0.38rem',
                  borderRadius: '5px',
                  background: '#16a34a',
                  border: '1px solid #4ade80',
                  color: '#ffffff'
                }}
              >
                {activeAlert.consecutiveHits}x ACERTOS 🔥
              </span>
            )}
            {!isPraise && activeAlert.consecutiveErrors >= 2 && (
              <span
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 900,
                  padding: '0.1rem 0.38rem',
                  borderRadius: '5px',
                  background: '#dc2626',
                  border: '1px solid #ef4444',
                  color: '#ffffff'
                }}
              >
                {activeAlert.consecutiveErrors}x ERROS
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <button
              type="button"
              onClick={() => {
                stopIronicVoice();
                setActiveAlert(null);
              }}
              title="Calar cobrança atual"
              style={{
                padding: '0.2rem',
                borderRadius: '6px',
                color: '#9ca3af',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              <VolumeX size={14} />
            </button>
            <button
              type="button"
              onClick={() => setActiveAlert(null)}
              title="Fechar aviso"
              style={{
                padding: '0.2rem',
                borderRadius: '6px',
                color: '#9ca3af',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={14} />
            </button>
          </div>
        </div>

        <p
          style={{
            fontSize: '0.84rem',
            color: '#f8fafc',
            lineHeight: 1.45,
            fontWeight: 600,
            margin: 0
          }}
        >
          "{activeAlert.phrase}"
        </p>
      </div>
    </div>
  );
};
