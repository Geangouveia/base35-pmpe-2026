import React, { useEffect, useState } from 'react';
import { Smartphone, Download, Share, PlusSquare, CheckCircle2, X, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'base35_pwa_install_banner_dismissed_v1';

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const mq = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);
  return Boolean(mq || iosStandalone);
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

interface InstallPwaBannerProps {
  compact?: boolean;
}

export const InstallPwaBanner: React.FC<InstallPwaBannerProps> = ({ compact = false }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(() => detectStandalone());
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [installedJustNow, setInstalledJustNow] = useState(false);
  const isIos = detectIos();

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalledJustNow(true);
      setIsStandalone(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  if (isStandalone && !installedJustNow) return null;
  if (isDismissed && !showGuideModal && !compact) return null;

  const handleInstallClick = async () => {
    sound.playClick();
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          sound.playLevelUp();
          setInstalledJustNow(true);
          setDeferredPrompt(null);
        }
        return;
      } catch {
        // fallback para guia visual
      }
    }
    setShowGuideModal(true);
  };

  return (
    <>
      {installedJustNow ? (
        <div
          style={{
            padding: '0.78rem 1.05rem',
            borderRadius: '13px',
            background: 'rgba(22, 163, 74, 0.2)',
            border: '1px solid rgba(34, 197, 94, 0.5)',
            color: '#86efac',
            fontSize: '0.82rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '1rem'
          }}
        >
          <CheckCircle2 size={18} />
          <span>App BASE 35 instalado com sucesso! Abra direto pelo ícone na tela inicial do seu celular.</span>
        </div>
      ) : (
        <div
          style={{
            padding: compact ? '0.72rem 0.95rem' : '0.85rem 1.15rem',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, rgba(20, 22, 30, 0.98) 0%, rgba(12, 13, 18, 0.98) 100%)',
            border: '1.5px solid rgba(201, 162, 107, 0.45)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', flex: 1, minWidth: '220px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, rgba(201,162,107,0.22), rgba(148,111,64,0.14))',
              border: '1px solid rgba(201,162,107,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <Smartphone size={20} color="#e2c396" />
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#ffffff', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                <span>📲 Instalar App BASE 35 na Tela do Celular</span>
                <span style={{ fontSize: '0.64rem', padding: '0.1rem 0.42rem', borderRadius: '5px', background: 'rgba(34,197,94,0.2)', color: '#86efac', fontWeight: 900 }}>
                  {deferredPrompt ? '1 TOQUE' : isIos ? 'IPHONE / SAFARI' : 'ANDROID / PC'}
                </span>
              </div>
              <div style={{ fontSize: '0.74rem', color: '#a1a1aa', marginTop: '0.12rem' }}>
                Fica com ícone igual app da loja, abre em tela cheia mais rápido e sem barra do navegador!
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <button
              type="button"
              onClick={handleInstallClick}
              style={{
                padding: '0.52rem 0.95rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                border: 'none',
                color: '#090a0d',
                fontWeight: 900,
                fontSize: '0.78rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.38rem'
              }}
            >
              <Download size={15} />
              <span>{deferredPrompt ? 'Instalar Agora' : 'Como Instalar'}</span>
            </button>
            {!compact && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  try {
                    localStorage.setItem(DISMISS_KEY, 'true');
                  } catch {}
                  setIsDismissed(true);
                }}
                title="Ocultar aviso"
                style={{
                  padding: '0.42rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#94a3b8',
                  cursor: 'pointer'
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* MODAL GUIA PASSO A PASSO ANDROID + IPHONE */}
      {showGuideModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100001,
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
              maxWidth: '540px',
              borderRadius: '20px',
              background: 'linear-gradient(180deg, #13151d 0%, #090a0e 100%)',
              border: '1.5px solid rgba(201, 162, 107, 0.55)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.92)',
              padding: '1.35rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Sparkles size={20} color="#e2c396" />
                <h3 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 900, color: '#ffffff' }}>
                  Instalar App BASE 35 no Celular
                </h3>
              </div>
              <button
                onClick={() => {
                  sound.playClick();
                  setShowGuideModal(false);
                }}
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#e4e4e7',
                  borderRadius: '9px',
                  padding: '0.4rem',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              {/* Guia iPhone */}
              <div style={{
                padding: '0.95rem',
                borderRadius: '14px',
                background: isIos ? 'rgba(201,162,107,0.14)' : 'rgba(255,255,255,0.03)',
                border: isIos ? '1.5px solid #e2c396' : '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ fontWeight: 900, fontSize: '0.88rem', color: '#e2c396', marginBottom: '0.5rem' }}>
                  🍎 No iPhone / iPad (Safari):
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.81rem', color: '#e4e4e7', lineHeight: 1.6 }}>
                  <li>Toque no ícone <strong>Compartilhar</strong> <Share size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> na barra inferior do Safari.</li>
                  <li>Role as opções para baixo e toque em <strong>"Adicionar à Tela de Início"</strong> <PlusSquare size={13} style={{ display: 'inline', verticalAlign: 'middle' }} />.</li>
                  <li>Confirme em <strong>"Adicionar"</strong> no canto superior direito. Pronto!</li>
                </ol>
              </div>

              {/* Guia Android */}
              <div style={{
                padding: '0.95rem',
                borderRadius: '14px',
                background: !isIos ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.03)',
                border: !isIos ? '1.5px solid rgba(34,197,94,0.5)' : '1px solid rgba(255,255,255,0.1)'
              }}>
                <div style={{ fontWeight: 900, fontSize: '0.88rem', color: '#86efac', marginBottom: '0.5rem' }}>
                  🤖 No Android (Chrome / Samsung Internet):
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.81rem', color: '#e4e4e7', lineHeight: 1.6 }}>
                  <li>Toque nos <strong>3 pontinhos (⋮)</strong> no canto superior direito do Chrome.</li>
                  <li>Selecione <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.</li>
                  <li>Toque em <strong>"Instalar"</strong> — o ícone espartano da <strong>BASE 35</strong> aparece na hora junto dos seus apps!</li>
                </ol>
              </div>

              <button
                onClick={() => {
                  sound.playClick();
                  setShowGuideModal(false);
                }}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                  border: 'none',
                  color: '#090a0d',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                Entendido! Vou Instalar Agora
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
