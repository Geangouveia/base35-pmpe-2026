import React, { useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Brain,
  BarChart3,
  Clock,
  Zap,
  Lock,
  ChevronRight,
  Trophy,
  Target,
  Activity
} from 'lucide-react';
import type { CategoryId, PlayerStats, QuizQuestion } from '../types/game';
import { formatStudyDuration, type LiveStudentTelemetry } from '../utils/platformTracker';
import { buildStudentIntelligenceReport } from '../utils/studentIntelligence';
import type { PerformanceHubTab } from './StudentPerformanceHubModal';
import { sound } from '../utils/sound';

interface StudentEvolutionSpotlightCardProps {
  userName: string;
  stats: PlayerStats;
  telemetry: LiveStudentTelemetry | null;
  allQuestions: QuizQuestion[];
  isPaidAccess: boolean;
  isTrialUser: boolean;
  onOpenHub: (tab: PerformanceHubTab) => void;
  onTrainSubject: (categoryId: CategoryId) => void;
  onStartWeakPointsBlitz: () => void;
}

export const StudentEvolutionSpotlightCard: React.FC<StudentEvolutionSpotlightCardProps> = ({
  userName,
  stats,
  telemetry,
  allQuestions,
  isPaidAccess,
  isTrialUser,
  onOpenHub,
  onTrainSubject,
  onStartWeakPointsBlitz
}) => {
  const report = useMemo(
    () =>
      buildStudentIntelligenceReport({
        userName,
        stats,
        telemetry,
        allQuestions
      }),
    [userName, stats, telemetry, allQuestions]
  );

  // Versão bloqueada para não pagantes (Teste Grátis ou contas antigas sem upgrade BASE 35)
  if (!isPaidAccess) {
    return (
      <div
        onClick={() => {
          sound.playClick();
          onOpenHub('evolucao');
        }}
        style={{
          maxWidth: '1120px',
          margin: '0 auto 1.15rem',
          padding: '1.1rem 1.25rem',
          borderRadius: '16px',
          background: 'linear-gradient(135deg, rgba(19, 21, 29, 0.96) 0%, rgba(12, 13, 18, 0.98) 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.36)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.9rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', flex: 1, minWidth: '250px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '13px',
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.42)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f87171',
              flexShrink: 0
            }}
          >
            <Lock size={23} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1rem', fontWeight: 900, color: '#ffffff' }}>
                📊 Central de Estatísticas, Evolução &amp; Sabedoria do Aluno
              </span>
              <span
                style={{
                  fontSize: '0.67rem',
                  fontWeight: 900,
                  padding: '0.15rem 0.5rem',
                  borderRadius: '6px',
                  background: isTrialUser ? 'rgba(239, 68, 68, 0.18)' : 'rgba(245, 158, 11, 0.18)',
                  border: isTrialUser ? '1px solid rgba(239, 68, 68, 0.45)' : '1px solid rgba(245, 158, 11, 0.45)',
                  color: isTrialUser ? '#fca5a5' : '#fbbf24'
                }}
              >
                {isTrialUser ? '🔒 SÓ PAGANTES' : '🔒 UPGRADE R$ 10'}
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.2rem', lineHeight: 1.45 }}>
              Descubra em tempo real se você está <strong style={{ color: '#e2e8f0' }}>evoluindo ou regredindo</strong>, veja quais questões você mais domina e acompanhe tudo que já fez na plataforma.
            </div>
          </div>
        </div>

        <span
          style={{
            padding: '0.58rem 1rem',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #c9a26b, #9c7640)',
            color: '#08090c',
            fontWeight: 900,
            fontSize: '0.8rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <span>Desbloquear Painel</span>
          <ChevronRight size={15} />
        </span>
      </div>
    );
  }

  // Versão completa e 100% interativa para alunos pagantes & Comandante
  return (
    <div
      style={{
        maxWidth: '1120px',
        margin: '0 auto 1.2rem',
        padding: '1.15rem 1.25rem',
        borderRadius: '18px',
        background: report.trend.bg,
        border: `1.5px solid ${report.trend.border}`,
        boxShadow: '0 14px 36px rgba(0, 0, 0, 0.55)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem'
      }}
    >
      {/* Topo: Diagnóstico de Evolução/Regressão + Botão Abrir Central */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '260px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(0, 0, 0, 0.42)',
              border: `1px solid ${report.trend.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: report.trend.color,
              flexShrink: 0
            }}
          >
            {report.trend.direction === 'regressing' ? <TrendingDown size={22} /> : <TrendingUp size={22} />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#ffffff' }}>
                MINHA EVOLUÇÃO &amp; ESTATÍSTICAS
              </span>
              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 900,
                  padding: '0.16rem 0.55rem',
                  borderRadius: '999px',
                  background: 'rgba(0, 0, 0, 0.38)',
                  border: `1px solid ${report.trend.border}`,
                  color: report.trend.color
                }}
              >
                {report.trend.badge}
              </span>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#e2e8f0', marginTop: '0.18rem', lineHeight: 1.4 }}>
              {report.trend.headline}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenHub('evolucao');
          }}
          style={{
            padding: '0.62rem 1.05rem',
            borderRadius: '11px',
            background: 'linear-gradient(135deg, #c9a26b, #9c7640)',
            border: 'none',
            color: '#08090c',
            fontWeight: 900,
            fontSize: '0.82rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            boxShadow: '0 6px 20px rgba(201, 162, 107, 0.25)'
          }}
        >
          <BarChart3 size={16} />
          <span>Abrir Painel Completo</span>
          <ChevronRight size={15} />
        </button>
      </div>

      {/* 4 Cards Interativos Clicáveis no Painel do Aluno */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.65rem' }}>
        {/* KPI 1: Aproveitamento & Tendência */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenHub('evolucao');
          }}
          style={{
            textAlign: 'left',
            padding: '0.78rem 0.9rem',
            borderRadius: '12px',
            background: 'rgba(7, 9, 15, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#94a3b8', fontWeight: 800 }}>
            <span>APROVEITAMENTO REAL</span>
            <Activity size={13} color={report.trend.color} />
          </div>
          <div style={{ fontSize: '1.22rem', fontWeight: 900, color: report.trend.color }}>
            {report.overallAccuracy}%{' '}
            <span style={{ fontSize: '0.75rem', color: '#cbd5e1', fontWeight: 700 }}>
              ({report.totalCorrect}/{report.totalAnswered})
            </span>
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
            Cobertura: <strong style={{ color: '#e2e8f0' }}>{report.bankCoveragePct}%</strong> do banco ({report.uniqueAnsweredCount}Q)
          </div>
        </button>

        {/* KPI 2: Maior Sabedoria / Questões Dominadas */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenHub('sabedoria');
          }}
          style={{
            textAlign: 'left',
            padding: '0.78rem 0.9rem',
            borderRadius: '12px',
            background: 'rgba(7, 9, 15, 0.72)',
            border: '1px solid rgba(56, 189, 248, 0.28)',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#7dd3fc', fontWeight: 800 }}>
            <span>MAIOR SABEDORIA</span>
            <Trophy size={13} color="#fbbf24" />
          </div>
          <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {report.strongestSubject ? `${report.strongestSubject.shortName} (${report.strongestSubject.accuracy}%)` : 'Em construção'}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#86efac', fontWeight: 700 }}>
            🧠 {report.totalMasteredCount} questão(ões) dominada(s) →
          </div>
        </button>

        {/* KPI 3: Ponto que Mais Precisa de Reforço */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            if (report.weakestSubject) onTrainSubject(report.weakestSubject.id);
            else onStartWeakPointsBlitz();
          }}
          style={{
            textAlign: 'left',
            padding: '0.78rem 0.9rem',
            borderRadius: '12px',
            background: 'rgba(7, 9, 15, 0.72)',
            border: '1px solid rgba(239, 68, 68, 0.28)',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#fca5a5', fontWeight: 800 }}>
            <span>PONTO A REFORÇAR</span>
            <Target size={13} color="#f87171" />
          </div>
          <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {report.weakestSubject ? `${report.weakestSubject.shortName} (${report.weakestSubject.accuracy}%)` : 'Nenhum erro pendente'}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#fbbf24', fontWeight: 700 }}>
            ⚡ Clique para treinar agora →
          </div>
        </button>

        {/* KPI 4: Tudo que Você Já Fez */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenHub('historico');
          }}
          style={{
            textAlign: 'left',
            padding: '0.78rem 0.9rem',
            borderRadius: '12px',
            background: 'rgba(7, 9, 15, 0.72)',
            border: '1px solid rgba(201, 162, 107, 0.28)',
            color: '#ffffff',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.2rem'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#e2c396', fontWeight: 800 }}>
            <span>TUDO QUE FIZ NA BASE 35</span>
            <Clock size={13} color="#e2c396" />
          </div>
          <div style={{ fontSize: '1.14rem', fontWeight: 900, color: '#ffffff' }}>
            {formatStudyDuration(report.totalTimeSeconds)}{' '}
            <span style={{ fontSize: '0.74rem', color: '#94a3b8', fontWeight: 700 }}>
              • {report.totalLogins} acesso(s)
            </span>
          </div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
            {report.sundaySimulados.length} simulado(s) • {report.mistakesMastered} erros vencidos →
          </div>
        </button>
      </div>

      {/* Barra de Atalhos Interativos Rápidos */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenHub('sabedoria');
          }}
          style={{
            padding: '0.38rem 0.78rem',
            borderRadius: '8px',
            background: 'rgba(56, 189, 248, 0.14)',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            color: '#bae6fd',
            fontWeight: 800,
            fontSize: '0.75rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <Brain size={14} />
          <span>Ver Questões que Mais Domino</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onOpenHub('materias');
          }}
          style={{
            padding: '0.38rem 0.78rem',
            borderRadius: '8px',
            background: 'rgba(201, 162, 107, 0.14)',
            border: '1px solid rgba(201, 162, 107, 0.35)',
            color: '#e2c396',
            fontWeight: 800,
            fontSize: '0.75rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <Target size={14} />
          <span>Raio-X das 8 Matérias</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onStartWeakPointsBlitz();
          }}
          style={{
            padding: '0.38rem 0.78rem',
            borderRadius: '8px',
            background: 'rgba(34, 197, 94, 0.14)',
            border: '1px solid rgba(34, 197, 94, 0.38)',
            color: '#86efac',
            fontWeight: 800,
            fontSize: '0.75rem',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <Zap size={14} />
          <span>Bateria 10Q Pontos Fracos</span>
        </button>
      </div>
    </div>
  );
};
