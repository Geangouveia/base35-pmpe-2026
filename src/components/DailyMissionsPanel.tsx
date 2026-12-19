import React from 'react';
import { CheckCircle2, Flame, Shield, Sparkles, Target, Clock, Award } from 'lucide-react';
import type { DailyMissionsState, DailyMissionItem } from '../utils/dailyMissionsManager';
import { sound } from '../utils/sound';

interface DailyMissionsPanelProps {
  state: DailyMissionsState;
  onActionMission?: (mission: DailyMissionItem) => void;
}

export const DailyMissionsPanel: React.FC<DailyMissionsPanelProps> = ({
  state,
  onActionMission
}) => {
  const completedCount = state.missions.filter((m) => m.completed).length;
  const allDone = completedCount === state.missions.length;

  return (
    <div
      style={{
        padding: '1rem 1.15rem',
        borderRadius: '16px',
        background: allDone
          ? 'linear-gradient(135deg, rgba(20, 83, 45, 0.25) 0%, rgba(12, 14, 18, 0.96) 100%)'
          : 'linear-gradient(135deg, rgba(24, 21, 16, 0.96) 0%, rgba(11, 12, 16, 0.98) 100%)',
        border: allDone
          ? '1.5px solid rgba(34, 197, 94, 0.55)'
          : '1.5px solid rgba(201, 162, 107, 0.42)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.48)',
        marginBottom: '1rem'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: allDone ? 'rgba(34,197,94,0.2)' : 'rgba(201,162,107,0.18)',
            border: allDone ? '1px solid rgba(34,197,94,0.5)' : '1px solid rgba(201,162,107,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {allDone ? <Award size={20} color="#4ade80" /> : <Shield size={20} color="#e2c396" />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>
                Missões Diárias do Sargento
              </span>
              <span style={{
                fontSize: '0.68rem',
                fontWeight: 900,
                padding: '0.15rem 0.5rem',
                borderRadius: '999px',
                background: allDone ? 'rgba(34,197,94,0.22)' : 'rgba(201,162,107,0.18)',
                color: allDone ? '#86efac' : '#e2c396',
                border: allDone ? '1px solid rgba(34,197,94,0.5)' : '1px solid rgba(201,162,107,0.4)'
              }}>
                {completedCount}/3 CUMPRIDAS
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#a1a1aa' }}>
              {allDone
                ? 'Missão de hoje cumprida! +250 XP de Bônus de Disciplina creditado na conta.'
                : 'Cumpra as 3 ordens de hoje para ganhar +250 XP extras e manter o padrão de quartel.'}
            </div>
          </div>
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontSize: '0.75rem',
          fontWeight: 900,
          color: allDone ? '#4ade80' : '#fbbf24'
        }}>
          <Sparkles size={14} />
          {allDone ? 'BÔNUS +250 XP LIBERADO' : 'BÔNUS 3/3: +250 XP'}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.7rem' }}>
        {state.missions.map((m) => {
          const pct = Math.min(100, Math.round((m.progress / Math.max(1, m.target)) * 100));
          return (
            <div
              key={m.id}
              onClick={() => {
                if (!m.completed && onActionMission) {
                  sound.playClick();
                  onActionMission(m);
                }
              }}
              style={{
                padding: '0.75rem 0.85rem',
                borderRadius: '12px',
                background: m.completed ? 'rgba(22, 101, 52, 0.22)' : 'rgba(9, 10, 14, 0.88)',
                border: m.completed ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(255,255,255,0.09)',
                cursor: !m.completed && onActionMission ? 'pointer' : 'default',
                transition: 'border-color 0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.38rem', fontSize: '0.82rem', fontWeight: 800, color: m.completed ? '#86efac' : '#f4f4f5' }}>
                  {m.completed ? (
                    <CheckCircle2 size={15} color="#4ade80" />
                  ) : m.type === 'study_minutes' ? (
                    <Clock size={15} color="#e2c396" />
                  ) : m.type === 'correct_subject' ? (
                    <Target size={15} color="#f59e0b" />
                  ) : (
                    <Flame size={15} color="#ef4444" />
                  )}
                  <span>{m.title}</span>
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 900, color: m.completed ? '#4ade80' : '#c9a26b', whiteSpace: 'nowrap' }}>
                  +{m.xpReward} XP
                </span>
              </div>

              <div style={{ fontSize: '0.71rem', color: '#a1a1aa', marginBottom: '0.45rem', lineHeight: 1.35 }}>
                {m.subtitle}
              </div>

              <div style={{ height: '7px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden', marginBottom: '0.28rem' }}>
                <div style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: '999px',
                  background: m.completed ? '#22c55e' : 'linear-gradient(90deg, #c9a26b, #f59e0b)',
                  transition: 'width 0.3s ease'
                }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.69rem', fontWeight: 800, color: m.completed ? '#86efac' : '#cbd5e1' }}>
                <span>{m.progress} / {m.target} {m.type === 'study_minutes' ? 'min' : ''}</span>
                <span>{m.completed ? 'CONCLUÍDA ✅' : 'IR AGORA →'}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
