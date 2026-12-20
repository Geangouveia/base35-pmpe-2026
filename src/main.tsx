import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initSecurityProtection } from './utils/securityProtection'

declare const __APP_BUILD_ID__: string;

initSecurityProtection();

// Recuperação automática quando o navegador tem aba aberta antiga após novo deploy (chunk hash alterado)
const RELOAD_GUARD_KEY = 'base35_chunk_reload_guard';

function forceFreshBuildNavigation(nextBuildId?: string) {
  const applyReload = () => {
    try {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('_v', nextBuildId || String(Date.now()));
      window.location.replace(nextUrl.toString());
    } catch {
      window.location.reload();
    }
  };

  if (typeof caches !== 'undefined') {
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .finally(applyReload);
  } else {
    applyReload();
  }
}

// Verifica automaticamente se existe versão mais nova publicada (burla cache HTTP/PWA antigo)
if (import.meta.env.PROD && typeof __APP_BUILD_ID__ === 'string') {
  const checkLiveBuildVersion = async () => {
    try {
      const res = await fetch(`./version.json?_t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { buildId?: string };
      if (!data?.buildId || data.buildId === __APP_BUILD_ID__) return;
      const seenKey = 'base35_reloaded_for_build';
      if (sessionStorage.getItem(seenKey) === data.buildId) return;
      sessionStorage.setItem(seenKey, data.buildId);
      forceFreshBuildNavigation(data.buildId);
    } catch {
      // ignora quando offline
    }
  };

  setTimeout(() => {
    void checkLiveBuildVersion();
  }, 1200);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkLiveBuildVersion();
    }
  });
}

function triggerSafeAppReload() {
  try {
    const lastReload = Number(sessionStorage.getItem(RELOAD_GUARD_KEY) || '0');
    if (Date.now() - lastReload < 15000) return false;
    sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
  } catch {
    // segue com reload
  }
  if (typeof caches !== 'undefined') {
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).finally(() => {
      window.location.reload();
    });
  } else {
    window.location.reload();
  }
  return true;
}

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  triggerSafeAppReload();
});

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Erro inesperado ao carregar módulo.'
    };
  }

  componentDidCatch(error: Error) {
    const msg = String(error?.message || '');
    if (
      msg.includes('Failed to fetch dynamically imported module') ||
      msg.includes('Importing a module script failed') ||
      msg.includes('ChunkLoadError')
    ) {
      triggerSafeAppReload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          background: '#080809',
          color: '#ffffff',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '420px',
            width: '100%',
            padding: '1.75rem',
            borderRadius: '18px',
            background: '#13151d',
            border: '1.5px solid rgba(201, 162, 107, 0.55)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)'
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚔️</div>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.15rem', fontWeight: 900, color: '#e2c396' }}>
              Nova Atualização BASE 35 Pronta!
            </h2>
            <p style={{ margin: '0 0 1.2rem', fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
              A plataforma recebeu uma atualização recente. Clique abaixo para recarregar a versão mais nova e continuar de onde parou.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  sessionStorage.removeItem(RELOAD_GUARD_KEY);
                } catch {}
                if (typeof caches !== 'undefined') {
                  caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).finally(() => {
                    window.location.reload();
                  });
                } else {
                  window.location.reload();
                }
              }}
              style={{
                width: '100%',
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                border: 'none',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.92rem',
                cursor: 'pointer'
              }}
            >
              🔄 Atualizar e Abrir Agora
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
)
