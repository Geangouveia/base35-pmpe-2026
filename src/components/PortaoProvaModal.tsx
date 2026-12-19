import React, { useMemo, useState } from 'react';
import { X, Flame, Search, CheckCircle2, Clock, Brain, Landmark, Calculator, PenTool } from 'lucide-react';
import { PORTAO_PROVA_ITEMS, type CramItem } from '../data/portaoProvaData';
import { sound } from '../utils/sound';

interface PortaoProvaModalProps {
  onClose: () => void;
}

const MEMORIZED_KEY = 'base35_portao_prova_checked_v1';

export const PortaoProvaModal: React.FC<PortaoProvaModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<CramItem['tab']>('prazos');
  const [search, setSearch] = useState('');
  const [hideMemorized, setHideMemorized] = useState(false);
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(MEMORIZED_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {};
  });

  const toggleChecked = (id: string) => {
    sound.playClick();
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(MEMORIZED_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const tabs: Array<{ id: CramItem['tab']; label: string; icon: React.ReactNode }> = [
    { id: 'prazos', label: 'Prazos Fatais', icon: <Clock size={14} /> },
    { id: 'mnemonicos', label: 'Mnemônicos', icon: <Brain size={14} /> },
    { id: 'historia_pe', label: 'Datas PE', icon: <Landmark size={14} /> },
    { id: 'rlm', label: 'Fórmulas RLM', icon: <Calculator size={14} /> },
    { id: 'redacao', label: 'Redação 40pts', icon: <PenTool size={14} /> }
  ];

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PORTAO_PROVA_ITEMS.filter((item) => {
      if (!q && item.tab !== activeTab) return false;
      if (hideMemorized && checkedMap[item.id]) return false;
      if (!q) return true;
      return `${item.tag} ${item.title} ${item.highlight} ${item.detail}`.toLowerCase().includes(q);
    });
  }, [activeTab, search, hideMemorized, checkedMap]);

  const totalChecked = Object.values(checkedMap).filter(Boolean).length;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 99999,
      background: 'rgba(3, 4, 7, 0.97)',
      backdropFilter: 'blur(14px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0.8rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '940px',
        height: '94vh',
        borderRadius: '20px',
        background: 'linear-gradient(180deg, #101218 0%, #07080b 100%)',
        border: '1.5px solid rgba(239, 68, 68, 0.55)',
        boxShadow: '0 24px 70px rgba(0,0,0,0.95)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '1rem 1.3rem',
          borderBottom: '1px solid rgba(239,68,68,0.28)',
          background: 'linear-gradient(90deg, rgba(153,27,27,0.32), rgba(12,13,18,0.98))',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, #dc2626, #991b1b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff'
            }}>
              <Flame size={22} />
            </div>
            <div>
              <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#fca5a5', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                REVISÃO TURBO 24H ANTES • SÁBADO & FILA DO PORTÃO
              </div>
              <h2 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 900, color: '#ffffff' }}>
                Modo "Portão de Prova" PMPE 2026
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#4ade80' }}>
              Decorados: {totalChecked}/{PORTAO_PROVA_ITEMS.length}
            </span>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', borderRadius: '10px', padding: '0.48rem', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Barra de Abas + Busca */}
        <div style={{ padding: '0.75rem 1.3rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {tabs.map((t) => {
              const active = activeTab === t.id && !search.trim();
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    sound.playClick();
                    setSearch('');
                    setActiveTab(t.id);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.42rem 0.8rem',
                    borderRadius: '9px',
                    background: active ? 'rgba(239,68,68,0.26)' : 'rgba(255,255,255,0.05)',
                    border: active ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.12)',
                    color: active ? '#ffffff' : '#cbd5e1',
                    fontWeight: 900,
                    fontSize: '0.76rem',
                    cursor: 'pointer'
                  }}
                >
                  {t.icon} {t.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '210px', position: 'relative' }}>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Busca relâmpago em TODOS os cartões (Ex: 24h, MANÉ, Guararapes, Crase)..."
                style={{
                  width: '100%',
                  padding: '0.48rem 2rem 0.48rem 0.8rem',
                  borderRadius: '9px',
                  background: '#08090d',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#ffffff',
                  fontSize: '0.82rem',
                  boxSizing: 'border-box'
                }}
              />
              <Search size={15} color="#94a3b8" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.76rem', fontWeight: 800, color: '#cbd5e1', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={hideMemorized}
                onChange={(e) => setHideMemorized(e.target.checked)}
                style={{ accentColor: '#22c55e' }}
              />
              Ocultar já decorados
            </label>
          </div>
        </div>

        {/* Cartões Ultra-Rápidos */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '0.75rem', alignContent: 'start' }}>
          {items.map((item) => {
            const done = Boolean(checkedMap[item.id]);
            return (
              <div
                key={item.id}
                onClick={() => toggleChecked(item.id)}
                style={{
                  cursor: 'pointer',
                  padding: '0.9rem 1rem',
                  borderRadius: '13px',
                  background: done ? 'rgba(22, 101, 52, 0.18)' : 'rgba(17, 19, 27, 0.96)',
                  border: done ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(201, 162, 107, 0.3)',
                  opacity: done ? 0.78 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '0.67rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                    {item.tag}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.67rem', fontWeight: 900, color: done ? '#4ade80' : '#64748b' }}>
                    <CheckCircle2 size={13} /> {done ? 'DECORADO' : 'MARCAR'}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#ffffff' }}>{item.title}</div>
                <div style={{
                  padding: '0.4rem 0.6rem',
                  borderRadius: '8px',
                  background: 'rgba(239, 68, 68, 0.16)',
                  border: '1px solid rgba(239, 68, 68, 0.42)',
                  color: '#fde68a',
                  fontWeight: 900,
                  fontSize: '0.84rem'
                }}>
                  ⚡ {item.highlight}
                </div>
                <div style={{ fontSize: '0.76rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                  {item.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
