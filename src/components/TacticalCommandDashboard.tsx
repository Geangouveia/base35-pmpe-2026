import React, { useMemo } from 'react';
import {
  ShieldCheck,
  Target,
  Flame,
  Award,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  FileText,
  BookOpen,
  Clock,
  BarChart3,
  Activity,
  Users,
  XCircle
} from 'lucide-react';
import type { PlayerStats } from '../types/game';
import { getAllStudents, type StudentProfile } from '../utils/studentAnalytics';
import { formatStudyDuration, type LiveStudentTelemetry } from '../utils/platformTracker';
import { sound } from '../utils/sound';
import { haptics } from '../utils/haptics';

interface TacticalCommandDashboardProps {
  userName: string;
  stats: PlayerStats;
  liveTelemetry?: LiveStudentTelemetry | null;
  pendingMistakesCount: number;
  onOpenSimulado: () => void;
  onOpenMistakes: () => void;
  onOpenRadar: () => void;
  onOpenPdf: () => void;
  onOpenSchedule: () => void;
  onOpenTaf: () => void;
  hasPaidTafAccess?: boolean;
  onOpenPegadinhas: () => void;
  onOpenLawBooklet: () => void;
  onOpenRedacao: () => void;
  onOpenAnalytics?: () => void;
  onOpenStudyReport?: () => void;
}

const SUBJECT_LABELS: { id: string; label: string }[] = [
  { id: 'portugues', label: 'Português' },
  { id: 'historia_pe', label: 'História PE' },
  { id: 'raciocinio', label: 'Raciocínio Lógico' },
  { id: 'informatica', label: 'Informática' },
  { id: 'constitucional', label: 'Constitucional' },
  { id: 'humanos_leis', label: 'Dir. Humanos' },
  { id: 'legislacao_extravagante', label: 'Leg. Extravagante' },
  { id: 'legislacao_pmpe', label: 'Leg. PMPE' },
];

export const TacticalCommandDashboard: React.FC<TacticalCommandDashboardProps> = ({
  userName,
  stats,
  liveTelemetry,
  pendingMistakesCount,
  onOpenSimulado,
  onOpenMistakes,
  onOpenRadar,
  onOpenPdf,
  onOpenSchedule,
  onOpenTaf,
  hasPaidTafAccess = false,
  onOpenPegadinhas,
  onOpenLawBooklet,
  onOpenRedacao,
  onOpenAnalytics,
  onOpenStudyReport
}) => {
  const profile: StudentProfile | null = useMemo(() => {
    if (!userName) return null;
    const db = getAllStudents();
    const direct = db[userName.trim()];
    if (direct) return direct;
    const matchKey = Object.keys(db).find(k => k.toLowerCase() === userName.trim().toLowerCase());
    return matchKey ? db[matchKey] : null;
  }, [userName, stats.totalAnswered, liveTelemetry?.questionsTotal]);

  // Patente Espartana baseada no XP
  const militaryRank = useMemo(() => {
    const xp = stats.xp || 0;
    if (xp >= 20000) return { title: 'Subtenente BASE 35', badge: 'Elite Máxima ⭐⭐⭐', color: '#e2c396' };
    if (xp >= 12000) return { title: '1º Sargento BASE 35', badge: 'Veterano Espartano ⭐⭐', color: '#c9a26b' };
    if (xp >= 7000) return { title: '2º Sargento BASE 35', badge: 'Líder de Esquadra ⭐', color: '#c9a26b' };
    if (xp >= 3500) return { title: '3º Sargento BASE 35', badge: 'Comando de Grupo', color: '#d4b283' };
    if (xp >= 1500) return { title: 'Cabo Operacional', badge: 'Prontidão Ativa', color: '#c5cad2' };
    if (xp >= 500) return { title: 'Soldado 1ª Classe', badge: 'Combatente Formado', color: '#a5acb7' };
    return { title: 'Recruta Espartano', badge: 'Em Formação', color: '#9ca3af' };
  }, [stats.xp]);

  // Mescla subjectStats da telemetria em tempo real com StudentProfile
  const mergedSubjectStats = useMemo(() => {
    const out: Record<string, { answered: number; correct: number; accuracy: number }> = {};
    const sources = [profile?.subjectStats || {}, liveTelemetry?.subjectStats || {}];
    for (const src of sources) {
      for (const [key, val] of Object.entries(src)) {
        if (!out[key] || val.answered > out[key].answered) {
          out[key] = {
            answered: val.answered || 0,
            correct: val.correct || 0,
            accuracy: val.answered > 0 ? Math.round(((val.correct || 0) / val.answered) * 100) : 0
          };
        }
      }
    }
    return out;
  }, [profile, liveTelemetry]);

  // Totais consolidados em tempo real (acertos, erros, taxa %, hoje e tempo na plataforma)
  const totals = useMemo(() => {
    const totalAnswered = Math.max(
      stats.totalAnswered || 0,
      liveTelemetry?.questionsTotal || 0,
      profile?.totalAnswered || 0
    );
    const totalCorrect = Math.max(
      stats.correctAnswers || 0,
      liveTelemetry?.correctTotal || 0,
      profile?.totalCorrect || 0
    );
    const totalWrong = Math.max(0, totalAnswered - totalCorrect);
    const overallAcc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const todayAnswered = liveTelemetry?.questionsToday || profile?.todayAnswered || 0;
    const todayCorrect = liveTelemetry?.correctToday || profile?.todayCorrect || 0;
    const todayAcc = todayAnswered > 0 ? Math.round((todayCorrect / todayAnswered) * 100) : 0;

    const timeToday = liveTelemetry?.timeTodaySeconds || profile?.timeTodaySeconds || 0;
    const timeTotal = Math.max(timeToday, liveTelemetry?.totalTimeSeconds || profile?.totalTimeSpentSeconds || 0);

    return {
      totalAnswered,
      totalCorrect,
      totalWrong,
      overallAcc,
      todayAnswered,
      todayCorrect,
      todayAcc,
      timeToday,
      timeTotal
    };
  }, [stats.totalAnswered, stats.correctAnswers, liveTelemetry, profile]);

  // Métricas dos 3 Blocos do Edital AOCP (incluindo legislacao_pmpe no Bloco III)
  const blocosMetrics = useMemo(() => {
    const s = mergedSubjectStats;

    const b1Answered = (s['portugues']?.answered || 0) + (s['historia_pe']?.answered || 0);
    const b1Correct = (s['portugues']?.correct || 0) + (s['historia_pe']?.correct || 0);
    const b1Acc = b1Answered > 0 ? Math.round((b1Correct / b1Answered) * 100) : 0;

    const b2Answered = (s['raciocinio']?.answered || 0) + (s['informatica']?.answered || 0);
    const b2Correct = (s['raciocinio']?.correct || 0) + (s['informatica']?.correct || 0);
    const b2Acc = b2Answered > 0 ? Math.round((b2Correct / b2Answered) * 100) : 0;

    const b3Answered =
      (s['constitucional']?.answered || 0) +
      (s['humanos_leis']?.answered || 0) +
      (s['legislacao_extravagante']?.answered || 0) +
      (s['legislacao_pmpe']?.answered || 0);
    const b3Correct =
      (s['constitucional']?.correct || 0) +
      (s['humanos_leis']?.correct || 0) +
      (s['legislacao_extravagante']?.correct || 0) +
      (s['legislacao_pmpe']?.correct || 0);
    const b3Acc = b3Answered > 0 ? Math.round((b3Correct / b3Answered) * 100) : 0;

    const totalQ = totals.totalAnswered;
    const globalAcc = totals.overallAcc;

    let statusText = 'INSTRUÇÃO INICIAL • RESOLVA QUESTÕES PARA O DIAGNÓSTICO';
    let statusColor = '#9ca3af';
    let statusBg = 'rgba(197, 202, 210, 0.06)';
    let statusBorder = 'rgba(197, 202, 210, 0.2)';
    let hasAlert = false;

    if (totalQ >= 15) {
      if ((b1Answered >= 5 && b1Acc < 30) || (b2Answered >= 5 && b2Acc < 30) || (b3Answered >= 5 && b3Acc < 30)) {
        hasAlert = true;
        statusText = 'ALERTA TÁTICO: BLOCO ABAIXO DO CORTE MÍNIMO DE 30%';
        statusColor = '#f87171';
        statusBg = 'rgba(185, 28, 28, 0.16)';
        statusBorder = 'rgba(220, 38, 38, 0.45)';
      } else if (globalAcc >= 70 && (b1Answered === 0 || b1Acc >= 50) && (b2Answered === 0 || b2Acc >= 50) && (b3Answered === 0 || b3Acc >= 50)) {
        statusText = 'DIAGNÓSTICO: APTO AO TAF • ACIMA DO PONTO DE CORTE';
        statusColor = '#e2c396';
        statusBg = 'rgba(201, 162, 107, 0.15)';
        statusBorder = 'rgba(201, 162, 107, 0.48)';
      } else {
        statusText = 'EM EVOLUÇÃO ESPARTANA • INTENSIFIQUE O TREINO NOS BLOCOS';
        statusColor = '#c9a26b';
        statusBg = 'rgba(201, 162, 107, 0.11)';
        statusBorder = 'rgba(201, 162, 107, 0.35)';
      }
    }

    return {
      b1: { answered: b1Answered, correct: b1Correct, acc: b1Acc },
      b2: { answered: b2Answered, correct: b2Correct, acc: b2Acc },
      b3: { answered: b3Answered, correct: b3Correct, acc: b3Acc },
      statusText,
      statusColor,
      statusBg,
      statusBorder,
      hasAlert
    };
  }, [mergedSubjectStats, totals]);

  return (
    <div style={{
      width: '100%',
      background: 'linear-gradient(150deg, rgba(19, 20, 25, 0.98) 0%, rgba(10, 11, 14, 0.99) 100%)',
      border: '1.5px solid rgba(201, 162, 107, 0.36)',
      borderRadius: '20px',
      padding: '1.4rem 1.6rem',
      marginBottom: '1.35rem',
      boxShadow: '0 18px 46px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(226, 195, 150, 0.12)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Halo Metálico Bronze Sutil */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: '280px',
        height: '280px',
        background: 'radial-gradient(circle, rgba(201, 162, 107, 0.09) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      {/* CABEÇALHO DO PAINEL BASE 35 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        paddingBottom: '1rem',
        borderBottom: '1px solid rgba(201, 162, 107, 0.22)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.22), rgba(148, 111, 64, 0.12))',
            border: '1.5px solid rgba(201, 162, 107, 0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 16px rgba(201, 162, 107, 0.2)',
            flexShrink: 0
          }}>
            <ShieldCheck size={26} color="#e2c396" />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.12rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.01em' }}>
                {userName || 'Guerreiro BASE 35'}
              </span>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 900,
                padding: '0.15rem 0.55rem',
                borderRadius: '6px',
                background: 'rgba(201, 162, 107, 0.14)',
                color: militaryRank.color,
                border: `1px solid ${militaryRank.color}`,
                letterSpacing: '0.04em'
              }}>
                {militaryRank.title} • {militaryRank.badge}
              </span>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.68rem',
                fontWeight: 800,
                padding: '0.15rem 0.5rem',
                borderRadius: '6px',
                background: 'rgba(34, 197, 94, 0.14)',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                color: '#86efac'
              }}>
                <span className="live-pulse-dot" style={{ width: '7px', height: '7px' }} />
                TELEMETRIA AO VIVO
              </span>
            </div>
            <div style={{ fontSize: '0.78rem', color: '#9ca3af', marginTop: '0.15rem' }}>
              Estatísticas de Acertos em Tempo Real & Tempo na Plataforma • BASE 35 (P. Santos)
            </div>
          </div>
        </div>

        {/* STATUS OFICIAL DA REGRA DO EDITAL */}
        <div style={{
          padding: '0.45rem 0.95rem',
          borderRadius: '10px',
          background: blocosMetrics.statusBg,
          border: `1.5px solid ${blocosMetrics.statusBorder}`,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          {blocosMetrics.hasAlert ? (
            <AlertTriangle size={16} color="#f87171" />
          ) : (
            <CheckCircle2 size={16} color={blocosMetrics.statusColor} />
          )}
          <span style={{
            fontSize: '0.73rem',
            fontWeight: 900,
            color: blocosMetrics.statusColor,
            letterSpacing: '0.04em'
          }}>
            {blocosMetrics.statusText}
          </span>
        </div>
      </div>

      {/* BARRA DE ESTATÍSTICAS EM TEMPO REAL: ACERTOS, ERROS, APROVEITAMENTO & TEMPO NA PLATAFORMA */}
      <div style={{
        marginTop: '1.1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
        gap: '0.75rem'
      }}>
        <div style={{
          padding: '0.85rem 1rem',
          borderRadius: '12px',
          background: 'rgba(0, 0, 0, 0.45)',
          border: '1px solid rgba(201, 162, 107, 0.25)'
        }}>
          <div style={{ fontSize: '0.68rem', color: '#9ca3af', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Taxa de Acertos
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 900, color: totals.overallAcc >= 70 ? '#34d399' : totals.overallAcc >= 30 ? '#e2c396' : '#f87171', marginTop: '0.15rem', lineHeight: 1.1 }}>
            {totals.overallAcc}%
          </div>
          <div style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '0.2rem' }}>
            {totals.totalAnswered} questões no total
          </div>
        </div>

        <div style={{
          padding: '0.85rem 1rem',
          borderRadius: '12px',
          background: 'rgba(16, 185, 129, 0.07)',
          border: '1px solid rgba(16, 185, 129, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.68rem', color: '#6ee7b7', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <CheckCircle2 size={12} /> Acertos Totais
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 900, color: '#34d399', marginTop: '0.15rem', lineHeight: 1.1 }}>
            {totals.totalCorrect}
          </div>
          <div style={{ fontSize: '0.7rem', color: '#a7f3d0', marginTop: '0.2rem' }}>
            Hoje: {totals.todayCorrect}/{totals.todayAnswered} ({totals.todayAcc}%)
          </div>
        </div>

        <div style={{
          padding: '0.85rem 1rem',
          borderRadius: '12px',
          background: 'rgba(220, 38, 38, 0.08)',
          border: '1px solid rgba(220, 38, 38, 0.3)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.68rem', color: '#fca5a5', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <XCircle size={12} /> Erros Registrados
          </div>
          <div style={{ fontSize: '1.55rem', fontWeight: 900, color: '#f87171', marginTop: '0.15rem', lineHeight: 1.1 }}>
            {totals.totalWrong}
          </div>
          <div style={{ fontSize: '0.7rem', color: '#fca5a5', marginTop: '0.2rem' }}>
            {pendingMistakesCount} pendentes no SRS
          </div>
        </div>

        <div
          onClick={() => {
            if (onOpenStudyReport) {
              sound.playClick();
              onOpenStudyReport();
            }
          }}
          style={{
            cursor: onOpenStudyReport ? 'pointer' : 'default',
            padding: '0.85rem 1rem',
            borderRadius: '12px',
            background: 'rgba(201, 162, 107, 0.1)',
            border: '1.5px solid rgba(201, 162, 107, 0.45)'
          }}
          title="Clique para abrir seu Relatório Completo de Tempo, Entradas/Saídas e Atividades"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.3rem', fontSize: '0.68rem', color: '#e2c396', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={12} /> Tempo na Conta
            </span>
            {onOpenStudyReport && (
              <span style={{ fontSize: '0.62rem', color: '#86efac', fontWeight: 900 }}>VER RELATÓRIO ➔</span>
            )}
          </div>
          <div style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem', lineHeight: 1.1, fontFamily: 'var(--font-mono)' }}>
            {formatStudyDuration(totals.timeTotal)}
          </div>
          <div style={{ fontSize: '0.7rem', color: '#c9a26b', marginTop: '0.2rem' }}>
            Hoje: <strong style={{ color: '#86efac' }}>{formatStudyDuration(totals.timeToday)}</strong> • {Math.max(liveTelemetry?.totalLoginsCount || 0, liveTelemetry?.sessionLogs?.length || 0, 1)} acesso(s)
          </div>
        </div>
      </div>

      {/* GRADE DOS 3 BLOCOS DO EDITAL AOCP (CÁLCULO EM TEMPO REAL) */}
      <div style={{
        marginTop: '1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '0.85rem'
      }}>
        {[
          { title: 'BLOCO I • Port. & História PE', data: blocosMetrics.b1 },
          { title: 'BLOCO II • RLM & Informática', data: blocosMetrics.b2 },
          { title: 'BLOCO III • Dir. Const., DH & Leis', data: blocosMetrics.b3 },
        ].map((bloco) => {
          const isLow = bloco.data.answered > 0 && bloco.data.acc < 30;
          return (
            <div
              key={bloco.title}
              style={{
                padding: '0.9rem 1rem',
                borderRadius: '12px',
                background: 'rgba(0, 0, 0, 0.45)',
                border: isLow ? '1px solid rgba(220, 38, 38, 0.5)' : '1px solid rgba(197, 202, 210, 0.14)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#d1d5db' }}>
                  {bloco.title}
                </span>
                <span style={{
                  fontSize: '0.82rem',
                  fontWeight: 900,
                  color: isLow ? '#f87171' : '#e2c396'
                }}>
                  {bloco.data.answered > 0 ? `${bloco.data.acc}%` : 'S/ DADOS'}
                </span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  width: `${Math.min(100, bloco.data.acc)}%`,
                  height: '100%',
                  background: isLow ? '#dc2626' : 'linear-gradient(90deg, #946f40, #c9a26b, #e2c396)',
                  transition: 'width 0.4s ease'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#8e95a1', marginTop: '0.35rem' }}>
                <span>{bloco.data.correct}/{bloco.data.answered} acertos</span>
                <span>Corte Mínimo: 30%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ESTATÍSTICAS DE ACERTOS POR MATÉRIA (8 DISCIPLINAS EM TEMPO REAL) */}
      <div style={{
        marginTop: '1rem',
        padding: '0.9rem 1rem',
        borderRadius: '12px',
        background: 'rgba(0, 0, 0, 0.36)',
        border: '1px solid rgba(197, 202, 210, 0.12)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            🎯 Desempenho de Acertos por Disciplina (Tempo Real)
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            {onOpenStudyReport && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenStudyReport();
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.25rem 0.68rem',
                  borderRadius: '8px',
                  background: 'rgba(34, 197, 94, 0.16)',
                  border: '1px solid rgba(34, 197, 94, 0.45)',
                  color: '#86efac',
                  fontSize: '0.7rem',
                  fontWeight: 900,
                  cursor: 'pointer'
                }}
              >
                <BarChart3 size={12} />
                <span>Meu Relatório Completo & Entradas</span>
              </button>
            )}
            {onOpenAnalytics && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onOpenAnalytics();
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '8px',
                  background: 'rgba(201, 162, 107, 0.14)',
                  border: '1px solid rgba(201, 162, 107, 0.38)',
                  color: '#e2c396',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                <Users size={12} />
                <span>Ver Todos os Alunos ao Vivo</span>
              </button>
            )}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '0.55rem'
        }}>
          {SUBJECT_LABELS.map((subj) => {
            const st = mergedSubjectStats[subj.id];
            const ans = st?.answered || 0;
            const cor = st?.correct || 0;
            const acc = ans > 0 ? Math.round((cor / ans) * 100) : 0;
            const barColor = ans === 0 ? '#4b505a' : acc >= 70 ? '#34d399' : acc >= 50 ? '#c9a26b' : '#ef4444';

            return (
              <div
                key={subj.id}
                style={{
                  padding: '0.55rem 0.7rem',
                  borderRadius: '9px',
                  background: 'rgba(255, 255, 255, 0.025)',
                  border: '1px solid rgba(197, 202, 210, 0.1)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', marginBottom: '0.28rem' }}>
                  <span style={{ color: '#d1d5db', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {subj.label}
                  </span>
                  <span style={{ color: barColor, fontWeight: 900, marginLeft: '0.3rem' }}>
                    {ans > 0 ? `${acc}%` : '--'}
                  </span>
                </div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${ans > 0 ? acc : 0}%`, height: '100%', background: barColor, transition: 'width 0.35s ease' }} />
                </div>
                <div style={{ fontSize: '0.64rem', color: '#8e95a1', marginTop: '0.22rem' }}>
                  {cor}/{ans} acertos
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4 CARDS ESTRATÉGICOS DE AÇÃO RÁPIDA */}
      <div style={{
        marginTop: '1.1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '0.85rem'
      }}>
        {/* Card 1: Simulado Real AOCP 60Q */}
        <div
          onClick={() => {
            sound.playClick();
            haptics.tap();
            onOpenSimulado();
          }}
          style={{
            cursor: 'pointer',
            padding: '1rem',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.13) 0%, rgba(148, 111, 64, 0.05) 100%)',
            border: '1.5px solid rgba(201, 162, 107, 0.42)',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e2c396', fontWeight: 900, fontSize: '0.86rem' }}>
                <Clock size={16} />
                <span>Simulado Oficial AOCP</span>
              </div>
              <span style={{ fontSize: '0.65rem', background: '#c9a26b', color: '#080809', padding: '0.1rem 0.4rem', borderRadius: '4px', fontWeight: 900 }}>
                60Q • 4H
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af', lineHeight: 1.4 }}>
              Caderno idêntico à prova real com folha óptica de gabarito e tempo regressivo contínuo.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#e2c396', fontWeight: 800, fontSize: '0.78rem', marginTop: '0.65rem' }}>
            <span>Entrar na Prova</span>
            <ArrowRight size={14} />
          </div>
        </div>

        {/* Card 2: Caderno de Erros */}
        <div
          onClick={() => {
            sound.playClick();
            haptics.tap();
            onOpenMistakes();
          }}
          style={{
            cursor: 'pointer',
            padding: '1rem',
            borderRadius: '14px',
            background: pendingMistakesCount > 0
              ? 'linear-gradient(135deg, rgba(185, 28, 28, 0.16) 0%, rgba(127, 29, 29, 0.06) 100%)'
              : 'rgba(197, 202, 210, 0.03)',
            border: pendingMistakesCount > 0 ? '1.5px solid rgba(220, 38, 38, 0.45)' : '1px solid rgba(197, 202, 210, 0.14)',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: pendingMistakesCount > 0 ? '#f87171' : '#d1d5db', fontWeight: 900, fontSize: '0.86rem' }}>
                <Target size={16} />
                <span>Caderno de Erros</span>
              </div>
              <span style={{
                fontSize: '0.65rem',
                background: pendingMistakesCount > 0 ? '#dc2626' : 'rgba(197, 202, 210, 0.14)',
                color: '#ffffff',
                padding: '0.1rem 0.45rem',
                borderRadius: '4px',
                fontWeight: 900
              }}>
                {pendingMistakesCount} FALHAS
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af', lineHeight: 1.4 }}>
              Treine taticamente apenas o que errou com repetição espaçada até zerar suas falhas.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: pendingMistakesCount > 0 ? '#f87171' : '#d1d5db', fontWeight: 800, fontSize: '0.78rem', marginTop: '0.65rem' }}>
            <span>Zerar Falhas Pendentes</span>
            <ArrowRight size={14} />
          </div>
        </div>

        {/* Card 3: Ofensiva Espartana */}
        <div
          onClick={() => {
            sound.playClick();
            haptics.tap();
            onOpenSchedule();
          }}
          style={{
            cursor: 'pointer',
            padding: '1rem',
            borderRadius: '14px',
            background: 'rgba(197, 202, 210, 0.03)',
            border: '1px solid rgba(201, 162, 107, 0.28)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e2c396', fontWeight: 900, fontSize: '0.86rem' }}>
                <Flame size={16} />
                <span>Ofensiva & Rotina</span>
              </div>
              <span style={{ fontSize: '0.65rem', background: 'rgba(201, 162, 107, 0.16)', color: '#e2c396', padding: '0.1rem 0.45rem', borderRadius: '4px', fontWeight: 900, border: '1px solid rgba(201, 162, 107, 0.35)' }}>
                DISCIPLINA
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af', lineHeight: 1.4 }}>
              <strong>{stats.streakDays || 1} {stats.streakDays === 1 ? 'dia consecutivo' : 'dias consecutivos'}</strong> de prontidão ativa na BASE 35.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.76rem', color: '#c9a26b', fontWeight: 800, marginTop: '0.65rem' }}>
            <span>Abrir Cronograma de Estudos</span>
            <ArrowRight size={14} />
          </div>
        </div>

        {/* Card 4: Telemetria & Gráficos */}
        <div
          onClick={() => {
            sound.playClick();
            haptics.tap();
            onOpenRadar();
          }}
          style={{
            cursor: 'pointer',
            padding: '1rem',
            borderRadius: '14px',
            background: 'rgba(197, 202, 210, 0.03)',
            border: '1px solid rgba(197, 202, 210, 0.14)',
            transition: 'all 0.2s ease',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#e2c396', fontWeight: 900, fontSize: '0.86rem' }}>
                <BarChart3 size={16} />
                <span>Radar de Proficiência</span>
              </div>
              <span style={{ fontSize: '0.65rem', background: 'rgba(197, 202, 210, 0.1)', color: '#d1d5db', padding: '0.1rem 0.45rem', borderRadius: '4px', fontWeight: 800 }}>
                RADAR 8X
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.74rem', color: '#9ca3af', lineHeight: 1.4 }}>
              Gráfico radar nas 8 disciplinas do edital destacando pontos fortes e matérias críticas.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#e2c396', fontWeight: 800, fontSize: '0.78rem', marginTop: '0.65rem' }}>
            <span>Abrir Raio-X Radar</span>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>

      {/* BARRA DE ATALHOS RÁPIDOS */}
      <div style={{
        marginTop: '1.1rem',
        paddingTop: '0.9rem',
        borderTop: '1px solid rgba(197, 202, 210, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.6rem'
      }}>
        <span style={{ fontSize: '0.72rem', color: '#8e95a1', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Atalhos de Combate:
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => { sound.playClick(); haptics.tap(); onOpenPdf(); }}
            style={{
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              background: 'rgba(201, 162, 107, 0.1)',
              border: '1px solid rgba(201, 162, 107, 0.35)',
              color: '#e2c396',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <FileText size={13} />
            <span>Baixar PDF p/ Imprimir</span>
          </button>

          <button
            type="button"
            onClick={() => { sound.playClick(); haptics.tap(); onOpenLawBooklet(); }}
            style={{
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              background: 'rgba(197, 202, 210, 0.06)',
              border: '1px solid rgba(197, 202, 210, 0.18)',
              color: '#d1d5db',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <BookOpen size={13} />
            <span>Vade Mecum Leis Secas</span>
          </button>

          <button
            type="button"
            onClick={() => { sound.playClick(); haptics.tap(); onOpenPegadinhas(); }}
            style={{
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              background: 'rgba(197, 202, 210, 0.06)',
              border: '1px solid rgba(197, 202, 210, 0.18)',
              color: '#d1d5db',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <AlertTriangle size={13} color="#c9a26b" />
            <span>Pegadinhas AOCP</span>
          </button>

          <button
            type="button"
            onClick={() => { sound.playClick(); haptics.tap(); onOpenTaf(); }}
            style={{
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              background: 'rgba(197, 202, 210, 0.06)',
              border: '1px solid rgba(197, 202, 210, 0.18)',
              color: '#d1d5db',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Activity size={13} color={hasPaidTafAccess ? '#22c55e' : '#ef4444'} />
            <span>{hasPaidTafAccess ? 'Central TAF & IA' : '🔒 TAF & IA (Pagantes)'}</span>
          </button>

          <button
            type="button"
            onClick={() => { sound.playClick(); haptics.tap(); onOpenRedacao(); }}
            style={{
              padding: '0.35rem 0.75rem',
              borderRadius: '8px',
              background: 'rgba(197, 202, 210, 0.06)',
              border: '1px solid rgba(197, 202, 210, 0.18)',
              color: '#d1d5db',
              fontSize: '0.74rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            <Award size={13} color="#c9a26b" />
            <span>Redação PMPE (40 Pts)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
