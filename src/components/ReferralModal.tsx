import React, { useEffect, useState } from 'react';
import { X, Users, Copy, Check, Share2, Gift, Trophy, Sparkles } from 'lucide-react';
import {
  buildUserReferralCode,
  buildReferralShareUrl,
  getReferralLeaderboardFromRegistry,
  type ReferralEntry
} from '../utils/growthManager';
import { fetchRegistryFromCloud } from '../utils/authManager';
import { sound } from '../utils/sound';

interface ReferralModalProps {
  userName: string;
  onClose: () => void;
}

export const ReferralModal: React.FC<ReferralModalProps> = ({ userName, onClose }) => {
  const myCode = buildUserReferralCode(userName);
  const myLink = buildReferralShareUrl(userName);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [myRecruits, setMyRecruits] = useState<ReferralEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistryFromCloud()
      .then((reg) => {
        const board = getReferralLeaderboardFromRegistry(reg);
        const mine = board.entries.filter(
          (e) =>
            e.referrerCode.toUpperCase() === myCode.toUpperCase() ||
            e.referrerName.toLowerCase() === userName.toLowerCase()
        );
        setMyRecruits(mine);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [myCode, userName]);

  const paidCount = myRecruits.filter((r) => r.status === 'paid').length;
  const whatsappInvite = `⚔️ Fala guerreiro! Tô estudando pro concurso da PMPE 2026 na plataforma *BASE 35 • P. SANTOS* (2.926 questões comentadas, Simulado todo domingo, Redação com foto e Voz do Sargento!).\n\n🎁 Use meu link abaixo para ganhar *2 DIAS GRÁTIS* agora mesmo:\n${myLink}\n\n🔑 Meu código de indicação: *${myCode}*`;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99998,
        background: 'rgba(4, 6, 10, 0.92)',
        backdropFilter: 'blur(12px)',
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
          maxHeight: '92vh',
          overflowY: 'auto',
          borderRadius: '20px',
          background: 'linear-gradient(180deg, #12141a 0%, #090a0d 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.55)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.88)',
          padding: '1.35rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(201,162,107,0.18)',
              border: '1px solid rgba(201,162,107,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Users size={22} color="#e2c396" />
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                PROGRAMA DE INDICAÇÃO BASE 35
              </div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                Recrute um Guerreiro 🤝
              </h2>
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
              borderRadius: '10px',
              padding: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ margin: '0 0 1rem', fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
          Envie seu link exclusivo para amigos que vão prestar a <strong>PMPE 2026</strong>. Quem entrar pelo seu link libera <strong>2 dias grátis</strong> na hora e fica registrado no Painel do Comandante como indicação sua!
        </p>

        {/* Código + Link */}
        <div style={{
          padding: '1rem',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, rgba(201,162,107,0.16), rgba(15,17,24,0.95))',
          border: '1.5px dashed rgba(201,162,107,0.6)',
          marginBottom: '1rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                Seu Código de Recrutamento
              </div>
              <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#ffffff', fontFamily: 'monospace', letterSpacing: '0.08em' }}>
                {myCode}
              </div>
            </div>
            <button
              onClick={() => {
                sound.playClick();
                navigator.clipboard.writeText(myCode);
                setCopiedCode(true);
                setTimeout(() => setCopiedCode(false), 2200);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.5rem 0.85rem',
                borderRadius: '9px',
                background: copiedCode ? 'rgba(34,197,94,0.22)' : 'rgba(255,255,255,0.08)',
                border: copiedCode ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.16)',
                color: copiedCode ? '#86efac' : '#ffffff',
                fontWeight: 800,
                fontSize: '0.78rem',
                cursor: 'pointer'
              }}
            >
              {copiedCode ? <Check size={15} /> : <Copy size={15} />}
              {copiedCode ? 'Código Copiado!' : 'Copiar Código'}
            </button>
          </div>

          <div style={{
            fontSize: '0.74rem',
            color: '#93c5fd',
            background: 'rgba(0,0,0,0.45)',
            padding: '0.55rem 0.7rem',
            borderRadius: '9px',
            wordBreak: 'break-all',
            border: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '0.8rem'
          }}>
            {myLink}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappInvite)}`}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              style={{
                flex: 1,
                minWidth: '180px',
                padding: '0.75rem 1rem',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.84rem',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem'
              }}
            >
              <Share2 size={16} /> Convidar pelo WhatsApp
            </a>
            <button
              onClick={() => {
                sound.playClick();
                navigator.clipboard.writeText(myLink);
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2200);
              }}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: '11px',
                background: copiedLink ? 'rgba(34,197,94,0.22)' : 'rgba(201,162,107,0.18)',
                border: copiedLink ? '1px solid #22c55e' : '1px solid rgba(201,162,107,0.45)',
                color: copiedLink ? '#86efac' : '#e2c396',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              {copiedLink ? <Check size={15} /> : <Copy size={15} />}
              {copiedLink ? 'Link Copiado!' : 'Copiar Link'}
            </button>
          </div>
        </div>

        {/* Estatísticas & Lista de Recrutados */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.7rem', marginBottom: '0.9rem' }}>
          <div style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#a1a1aa' }}>AMIGOS RECRUTADOS</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#e2c396', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Gift size={18} /> {myRecruits.length}
            </div>
          </div>
          <div style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.09)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#a1a1aa' }}>MATRICULADOS EFETIVADOS</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#4ade80', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Trophy size={18} /> {paidCount}
            </div>
          </div>
        </div>

        <div style={{ padding: '0.85rem', borderRadius: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '0.76rem', fontWeight: 900, color: '#e2c396', marginBottom: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Sparkles size={14} /> Seus Recrutados Registrados
          </div>
          {loading ? (
            <div style={{ fontSize: '0.78rem', color: '#a1a1aa' }}>Consultando pelotão na nuvem...</div>
          ) : myRecruits.length === 0 ? (
            <div style={{ fontSize: '0.78rem', color: '#a1a1aa' }}>
              Nenhum amigo recrutado ainda. Compartilhe seu link no WhatsApp ou nos grupos de estudo PMPE!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {myRecruits.map((r) => (
                <div
                  key={r.referredKey}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.5rem 0.7rem',
                    borderRadius: '9px',
                    background: 'rgba(255,255,255,0.04)',
                    fontSize: '0.8rem'
                  }}
                >
                  <div>
                    <strong style={{ color: '#ffffff' }}>{r.referredName}</strong>
                    <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
                      Entrou em {new Date(r.joinedAt).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                  <span style={{
                    padding: '0.18rem 0.5rem',
                    borderRadius: '6px',
                    fontSize: '0.68rem',
                    fontWeight: 900,
                    background: r.status === 'paid' ? 'rgba(34,197,94,0.2)' : 'rgba(245,158,11,0.2)',
                    color: r.status === 'paid' ? '#86efac' : '#fde68a',
                    border: r.status === 'paid' ? '1px solid rgba(34,197,94,0.5)' : '1px solid rgba(245,158,11,0.45)'
                  }}>
                    {r.status === 'paid' ? '✅ MATRICULADO' : '🎁 TESTE 2 DIAS'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
