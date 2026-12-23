import React, { useMemo, useState } from 'react';
import {
  X,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  Brain,
  Trophy,
  Target,
  Clock,
  Calendar,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Search,
  ChevronDown,
  ChevronUp,
  Play,
  BookOpen,
  Star,
  Copy,
  Printer,
  LogIn,
  LogOut,
  Layers,
  Zap,
  Lock,
  Sparkles,
  Award
} from 'lucide-react';
import type { CategoryId, PlayerStats, QuizQuestion } from '../types/game';
import { formatStudyDuration, type LiveStudentTelemetry } from '../utils/platformTracker';
import { formatSecondsClock } from '../utils/studyProFeatures';
import {
  buildStudentIntelligenceReport,
  SUBJECT_META,
  type DailyChartPoint
} from '../utils/studentIntelligence';
import { sound } from '../utils/sound';

export type PerformanceHubTab = 'evolucao' | 'sabedoria' | 'materias' | 'historico';

interface StudentPerformanceHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  stats: PlayerStats;
  telemetry: LiveStudentTelemetry | null;
  allQuestions: QuizQuestion[];
  initialTab?: PerformanceHubTab;
  isPaidAccess?: boolean;
  onRequestUpgrade?: () => void;
  onTrainSubject?: (categoryId: CategoryId) => void;
  onStartWeakPointsBlitz?: () => void;
  onOpenMistakes?: () => void;
  onOpenSundaySimulado?: () => void;
  onOpenTaf?: () => void;
  onOpenGoldenNotebook?: () => void;
}

function formatTimeHHMM(iso?: string): string {
  if (!iso) return '--:--';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '--:--';
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function formatDateBrFromIso(iso?: string): string {
  if (!iso) return '--/--/----';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '--/--/----';
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const StudentPerformanceHubModal: React.FC<StudentPerformanceHubModalProps> = ({
  isOpen,
  onClose,
  userName,
  stats,
  telemetry,
  allQuestions,
  initialTab = 'evolucao',
  isPaidAccess = false,
  onRequestUpgrade,
  onTrainSubject,
  onStartWeakPointsBlitz,
  onOpenMistakes,
  onOpenSundaySimulado,
  onOpenTaf,
  onOpenGoldenNotebook
}) => {
  const [activeTab, setActiveTab] = useState<PerformanceHubTab>(initialTab);
  const [chartMetric, setChartMetric] = useState<'accuracy' | 'questions' | 'time'>('accuracy');
  const [selectedDayIso, setSelectedDayIso] = useState<string | null>(null);
  const [masterySubjectFilter, setMasterySubjectFilter] = useState<CategoryId | 'all'>('all');
  const [masterySearch, setMasterySearch] = useState<string>('');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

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

  const filteredMastered = useMemo(() => {
    const q = masterySearch.trim().toLowerCase();
    return report.masteredQuestions.filter((item) => {
      if (masterySubjectFilter !== 'all' && item.question.categoryId !== masterySubjectFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.question.question.toLowerCase().includes(q) ||
        item.subjectName.toLowerCase().includes(q) ||
        (item.question.explanation || '').toLowerCase().includes(q)
      );
    });
  }, [report.masteredQuestions, masterySubjectFilter, masterySearch]);

  const selectedDayPoint: DailyChartPoint | null = useMemo(() => {
    if (selectedDayIso) {
      return report.last14Days.find((d) => d.date === selectedDayIso) || null;
    }
    const withData = [...report.last14Days].reverse().find((d) => d.questions > 0 || d.timeSeconds > 0);
    return withData || report.last14Days[report.last14Days.length - 1] || null;
  }, [report.last14Days, selectedDayIso]);

  if (!isOpen) return null;

  // Bloqueio defensivo estrito para não pagantes
  if (!isPaidAccess) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100065,
          background: 'rgba(3, 5, 10, 0.94)',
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
            maxWidth: '480px',
            background: 'linear-gradient(180deg, #12141c 0%, #090a0f 100%)',
            border: '1.5px solid rgba(201, 162, 107, 0.45)',
            borderRadius: '18px',
            padding: '1.75rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.9rem',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8)'
          }}
        >
          <div
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '14px',
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f87171'
            }}
          >
            <Lock size={28} />
          </div>
          <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 900, color: '#ffffff' }}>
            Central de Evolução &amp; Sabedoria — Exclusivo Pagantes
          </h3>
          <p style={{ margin: 0, fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.5 }}>
            O painel completo que detecta se você está <strong>evoluindo ou regredindo</strong>, mostra quais questões você mais domina e exibe todo o seu histórico na plataforma está liberado <strong>somente para alunos pagantes da BASE 35</strong>.
          </p>
          <div style={{ display: 'flex', gap: '0.65rem', width: '100%', marginTop: '0.35rem' }}>
            {onRequestUpgrade && (
              <button
                onClick={() => {
                  onClose();
                  onRequestUpgrade();
                }}
                style={{
                  flex: 1,
                  padding: '0.78rem 1rem',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #22c55e, #15803d)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.88rem',
                  cursor: 'pointer'
                }}
              >
                Liberar Acesso Agora
              </button>
            )}
            <button
              onClick={onClose}
              style={{
                padding: '0.78rem 1.1rem',
                borderRadius: '11px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#cbd5e1',
                fontWeight: 800,
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const maxChartVal = Math.max(
    1,
    ...report.last14Days.map((d) =>
      chartMetric === 'accuracy' ? d.accuracy || 0 : chartMetric === 'questions' ? d.questions : d.timeSeconds
    )
  );

  const handleCopySummary = () => {
    sound.playSuccess();
    let txt = `📊 *[BOLETIM DE EVOLUÇÃO & DOMÍNIO — BASE 35 PMPE]*\n`;
    txt += `👤 *Aluno:* ${userName}\n`;
    txt += `📈 *Tendência:* ${report.trend.badge}\n`;
    txt += `🎯 *Aproveitamento:* ${report.overallAccuracy}% (${report.totalCorrect}/${report.totalAnswered} acertos)\n`;
    txt += `🧠 *Questões Dominadas:* ${report.totalMasteredCount} • *Cobertura:* ${report.bankCoveragePct}%\n`;
    txt += `⏱️ *Tempo Total Acumulado:* ${formatStudyDuration(report.totalTimeSeconds)} (${report.activeDaysCount} dias ativos)\n`;
    if (report.strongestSubject) {
      txt += `🏆 *Maior Sabedoria:* ${report.strongestSubject.name} (${report.strongestSubject.accuracy}%)\n`;
    }
    if (report.weakestSubject) {
      txt += `🚨 *Ponto a Reforçar:* ${report.weakestSubject.name} (${report.weakestSubject.accuracy}%)\n`;
    }
    if (report.sundaySimulados.length > 0) {
      txt += `🗓️ *Simulados de Domingo:* ${report.sundaySimulados.length} feito(s) • Melhor: ${report.sundayBestPct}%\n`;
    }
    txt += `\n*BASE 35 • P. Santos — Disciplina & Evolução*`;
    navigator.clipboard.writeText(txt);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrintSummary = () => {
    sound.playClick();
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <title>Boletim Completo de Evolução BASE 35 - ${userName}</title>
        <style>
          @page { size: A4; margin: 14mm; }
          body { font-family: Arial, sans-serif; color: #111; font-size: 10.5pt; line-height: 1.45; }
          .head { border: 2px solid #111; padding: 12px; background: #f8fafc; text-align: center; margin-bottom: 14px; }
          .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 14px; }
          .box { border: 1px solid #cbd5e1; padding: 8px; border-radius: 6px; background: #fff; }
          .k { font-size: 9pt; color: #555; font-weight: bold; }
          .v { font-size: 13pt; font-weight: 900; margin-top: 2px; }
          .trend { padding: 10px 12px; border-left: 4px solid #16a34a; background: #f0fdf4; margin-bottom: 14px; }
          table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 9.5pt; }
          th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
          th { background: #e2e8f0; }
        </style>
      </head>
      <body>
        <div class="head">
          <h2 style="margin:0;">BASE 35 • CENTRAL DE EVOLUÇÃO, SABEDORIA E ESTATÍSTICAS DO ALUNO</h2>
          <div>Candidato: <strong>${userName}</strong> | Emitido em: <strong>${new Date().toLocaleString('pt-BR')}</strong></div>
        </div>
        <div class="trend">
          <strong>${report.trend.badge}</strong> — ${report.trend.headline}<br/>
          ${report.trend.detail}
        </div>
        <div class="grid">
          <div class="box"><div class="k">Aproveitamento</div><div class="v">${report.overallAccuracy}%</div></div>
          <div class="box"><div class="k">Questões Dominadas</div><div class="v">${report.totalMasteredCount}</div></div>
          <div class="box"><div class="k">Tempo Acumulado</div><div class="v">${formatStudyDuration(report.totalTimeSeconds)}</div></div>
          <div class="box"><div class="k">Cobertura Banco</div><div class="v">${report.bankCoveragePct}%</div></div>
        </div>
        <h3>Ranking de Sabedoria por Matéria</h3>
        <table>
          <thead><tr><th>Matéria</th><th>Nível</th><th>Acertos / Total</th><th>Taxa</th><th>Cobertura</th></tr></thead>
          <tbody>
            ${report.subjectsByMastery
              .map(
                (s) => `<tr><td>${s.name}</td><td>${s.tierLabel}</td><td>${s.correct}/${s.answered}</td><td><strong>${s.answered > 0 ? `${s.accuracy}%` : '—'}</strong></td><td>${s.coveragePct}%</td></tr>`
              )
              .join('')}
          </tbody>
        </table>
      </body>
      </html>
    `);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  };

  const tierStyle = (tier: string) => {
    if (tier === 'elite') return { color: '#4ade80', bg: 'rgba(34, 197, 94, 0.16)', border: 'rgba(34, 197, 94, 0.4)' };
    if (tier === 'bom') return { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.15)', border: 'rgba(56, 189, 248, 0.4)' };
    if (tier === 'atencao') return { color: '#fbbf24', bg: 'rgba(245, 158, 11, 0.15)', border: 'rgba(245, 158, 11, 0.4)' };
    if (tier === 'critico') return { color: '#f87171', bg: 'rgba(239, 68, 68, 0.16)', border: 'rgba(239, 68, 68, 0.42)' };
    return { color: '#94a3b8', bg: 'rgba(255, 255, 255, 0.05)', border: 'rgba(255, 255, 255, 0.12)' };
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100065,
        background: 'rgba(3, 5, 10, 0.94)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.5rem',
        animation: 'fadeIn 0.2s ease'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1260px',
          height: '96vh',
          background: 'linear-gradient(180deg, #0e1016 0%, #07080c 100%)',
          border: '1px solid rgba(201, 162, 107, 0.42)',
          borderRadius: '18px',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.9), 0 0 36px rgba(201, 162, 107, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          color: '#ffffff'
        }}
      >
        {/* ================= BARRA SUPERIOR COMPACTA ================= */}
        <div
          style={{
            padding: '0.72rem 1.15rem',
            background: 'linear-gradient(90deg, rgba(201, 162, 107, 0.12) 0%, rgba(16, 18, 25, 0.96) 55%, rgba(56, 189, 248, 0.08) 100%)',
            borderBottom: '1px solid rgba(201, 162, 107, 0.24)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.65rem',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #c9a26b, #8b6838)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#090a0e',
                flexShrink: 0
              }}
            >
              <BarChart3 size={21} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.04rem', fontWeight: 900, letterSpacing: '0.02em' }}>
                  MINHA CENTRAL DE EVOLUÇÃO &amp; SABEDORIA
                </h2>
                <span
                  style={{
                    fontSize: '0.66rem',
                    fontWeight: 900,
                    padding: '0.14rem 0.5rem',
                    borderRadius: '999px',
                    background: 'rgba(201, 162, 107, 0.16)',
                    border: '1px solid rgba(201, 162, 107, 0.45)',
                    color: '#e2c396'
                  }}
                >
                  {userName.toUpperCase()} • NÍVEL {report.level}
                </span>
              </div>
              <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
                Tendência de evolução/regressão, questões mais dominadas e raio-x completo de tudo que você fez na BASE 35
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleCopySummary}
              style={{
                padding: '0.4rem 0.72rem',
                borderRadius: '9px',
                background: copied ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                border: copied ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(255, 255, 255, 0.16)',
                color: copied ? '#86efac' : '#e2e8f0',
                fontSize: '0.75rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Copy size={14} />
              <span>{copied ? 'Copiado!' : 'Copiar'}</span>
            </button>
            <button
              onClick={handlePrintSummary}
              style={{
                padding: '0.4rem 0.72rem',
                borderRadius: '9px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                color: '#e2e8f0',
                fontSize: '0.75rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Printer size={14} />
              <span>Imprimir</span>
            </button>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              aria-label="Fechar central de estatísticas"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '9px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* ================= BARRA DE ABAS INTERATIVAS ================= */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.45rem',
            padding: '0.52rem 1.15rem',
            background: 'rgba(7, 9, 14, 0.92)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {(
              [
                { id: 'evolucao', label: 'Evolução vs Regressão', icon: <TrendingUp size={15} /> },
                {
                  id: 'sabedoria',
                  label: 'Questões que Mais Domino',
                  icon: <Brain size={15} />,
                  badge: `${report.totalMasteredCount}`
                },
                { id: 'materias', label: 'Raio-X Matérias & Módulos', icon: <Target size={15} /> },
                {
                  id: 'historico',
                  label: 'Tudo que Fiz (Acessos & Logs)',
                  icon: <Clock size={15} />,
                  badge: `${report.totalLogins}`
                }
              ] as Array<{ id: PerformanceHubTab; label: string; icon: React.ReactNode; badge?: string }>
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    sound.playClick();
                    setActiveTab(tab.id);
                  }}
                  style={{
                    padding: '0.44rem 0.9rem',
                    borderRadius: '10px',
                    background: active ? 'linear-gradient(135deg, #c9a26b, #9c7640)' : 'rgba(255, 255, 255, 0.04)',
                    color: active ? '#090a0e' : '#cbd5e1',
                    border: active ? 'none' : '1px solid rgba(255, 255, 255, 0.09)',
                    fontWeight: 900,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span
                      style={{
                        fontSize: '0.64rem',
                        padding: '0.06rem 0.36rem',
                        borderRadius: '6px',
                        background: active ? 'rgba(0,0,0,0.22)' : 'rgba(201,162,107,0.18)',
                        color: active ? '#090a0e' : '#e2c396'
                      }}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div style={{ fontSize: '0.73rem', color: '#86efac', fontWeight: 800 }}>
            💾 Salvo na sua conta • {formatStudyDuration(report.totalTimeSeconds)} acumulados
          </div>
        </div>

        {/* ================= CONTEÚDO ROLÁVEL AMPLO ================= */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.15rem 1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem'
          }}
        >
          {/* =============================================================== */}
          {/* ABA 1: EVOLUÇÃO VS REGRESSÃO + RAIO-X 360°                      */}
          {/* =============================================================== */}
          {activeTab === 'evolucao' && (
            <>
              {/* TERMÔMETRO PRINCIPAL: EVOLUINDO OU REGREDINDO */}
              <div
                style={{
                  borderRadius: '16px',
                  padding: '1.2rem 1.3rem',
                  background: report.trend.bg,
                  border: `1.5px solid ${report.trend.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        padding: '0.2rem 0.65rem',
                        borderRadius: '999px',
                        background: 'rgba(0, 0, 0, 0.35)',
                        border: `1px solid ${report.trend.border}`,
                        color: report.trend.color
                      }}
                    >
                      {report.trend.badge}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: '#cbd5e1', fontWeight: 800 }}>
                      Comparativo automático: período recente ({report.trend.recentQuestions}Q) vs período anterior ({report.trend.previousQuestions}Q)
                    </span>
                  </div>

                  {report.trend.direction === 'regressing' ? (
                    <TrendingDown size={22} color="#f87171" />
                  ) : (
                    <TrendingUp size={22} color={report.trend.color} />
                  )}
                </div>

                <div style={{ fontSize: '1.08rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.35 }}>
                  {report.trend.headline}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#e2e8f0', lineHeight: 1.5 }}>
                  {report.trend.detail}
                </div>

                {/* Comparativo numérico + Botões interativos de ação imediata */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.15rem' }}>
                  <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <div style={{ padding: '0.5rem 0.85rem', borderRadius: '10px', background: 'rgba(0,0,0,0.36)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ fontSize: '0.64rem', color: '#94a3b8', fontWeight: 800 }}>PERÍODO ANTERIOR</div>
                      <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#cbd5e1' }}>{report.trend.previousAccuracy}%</div>
                    </div>
                    <div style={{ padding: '0.5rem 0.85rem', borderRadius: '10px', background: 'rgba(0,0,0,0.36)', border: `1px solid ${report.trend.border}` }}>
                      <div style={{ fontSize: '0.64rem', color: '#94a3b8', fontWeight: 800 }}>PERÍODO RECENTE</div>
                      <div style={{ fontSize: '1.02rem', fontWeight: 900, color: report.trend.color }}>{report.trend.recentAccuracy}%</div>
                    </div>
                    <div style={{ padding: '0.5rem 0.85rem', borderRadius: '10px', background: 'rgba(0,0,0,0.36)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ fontSize: '0.64rem', color: '#94a3b8', fontWeight: 800 }}>VARIAÇÃO</div>
                      <div style={{ fontSize: '1.02rem', fontWeight: 900, color: report.trend.color }}>
                        {report.trend.deltaAccuracy > 0 ? `+${report.trend.deltaAccuracy}%` : `${report.trend.deltaAccuracy}%`}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                    {onTrainSubject && report.trend.recommendedSubjectId && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          onClose();
                          onTrainSubject(report.trend.recommendedSubjectId!);
                        }}
                        style={{
                          padding: '0.62rem 1.05rem',
                          borderRadius: '10px',
                          background: 'linear-gradient(135deg, #22c55e, #15803d)',
                          border: 'none',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        <Play size={15} />
                        <span>{report.trend.recommendedActionLabel}</span>
                      </button>
                    )}
                    {onStartWeakPointsBlitz && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          onClose();
                          onStartWeakPointsBlitz();
                        }}
                        style={{
                          padding: '0.62rem 0.95rem',
                          borderRadius: '10px',
                          background: 'rgba(201, 162, 107, 0.16)',
                          border: '1px solid rgba(201, 162, 107, 0.45)',
                          color: '#e2c396',
                          fontWeight: 900,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.38rem'
                        }}
                      >
                        <Zap size={15} />
                        <span>Bateria 10Q Pontos Fracos</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* GRÁFICO INTERATIVO DE 14 DIAS (CLIQUE NO DIA PARA INSPECIONAR!) */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.025)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 900 }}>
                      Curva Interativa dos Últimos 14 Dias (Clique em qualquer dia!)
                    </h3>
                    <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
                      Alterne entre % de acerto (evolução/regressão), quantidade de questões ou tempo estudado
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {(
                      [
                        { id: 'accuracy', label: '% Acerto (Evolução)' },
                        { id: 'questions', label: 'Questões/Dia' },
                        { id: 'time', label: 'Tempo/Dia' }
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        onClick={() => {
                          sound.playClick();
                          setChartMetric(m.id);
                        }}
                        style={{
                          padding: '0.32rem 0.68rem',
                          borderRadius: '8px',
                          border: 'none',
                          background: chartMetric === m.id ? '#c9a26b' : 'rgba(255,255,255,0.06)',
                          color: chartMetric === m.id ? '#090a0e' : '#cbd5e1',
                          fontWeight: 900,
                          fontSize: '0.74rem',
                          cursor: 'pointer'
                        }}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Barras Clicáveis */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(14, minmax(36px, 1fr))',
                    gap: '0.35rem',
                    alignItems: 'end',
                    height: '150px',
                    padding: '0.85rem 0.65rem 0.45rem',
                    borderRadius: '12px',
                    background: 'rgba(0, 0, 0, 0.36)',
                    border: '1px solid rgba(255, 255, 255, 0.07)',
                    overflowX: 'auto'
                  }}
                >
                  {report.last14Days.map((day) => {
                    const val =
                      chartMetric === 'accuracy'
                        ? day.accuracy || 0
                        : chartMetric === 'questions'
                          ? day.questions
                          : day.timeSeconds;
                    const barHeight =
                      chartMetric === 'accuracy'
                        ? day.accuracy !== null
                          ? Math.max(12, Math.round((day.accuracy / 100) * 96))
                          : 6
                        : val > 0
                          ? Math.max(12, Math.round((val / maxChartVal) * 96))
                          : 6;
                    const isSelected = selectedDayPoint?.date === day.date;
                    const barColor =
                      chartMetric === 'accuracy'
                        ? day.accuracy === null
                          ? 'rgba(255,255,255,0.1)'
                          : day.accuracy >= 75
                            ? 'linear-gradient(180deg, #4ade80, #16a34a)'
                            : day.accuracy >= 55
                              ? 'linear-gradient(180deg, #fbbf24, #d97706)'
                              : 'linear-gradient(180deg, #f87171, #dc2626)'
                        : val > 0
                          ? 'linear-gradient(180deg, #e2c396, #9c7640)'
                          : 'rgba(255,255,255,0.09)';

                    return (
                      <button
                        key={day.date}
                        onClick={() => {
                          sound.playClick();
                          setSelectedDayIso(day.date);
                        }}
                        style={{
                          background: isSelected ? 'rgba(201, 162, 107, 0.14)' : 'transparent',
                          border: isSelected ? '1px solid rgba(201, 162, 107, 0.5)' : '1px solid transparent',
                          borderRadius: '8px',
                          padding: '0.2rem 0.15rem',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'flex-end',
                          gap: '0.25rem',
                          height: '100%'
                        }}
                      >
                        <span style={{ fontSize: '0.62rem', fontWeight: 900, color: val > 0 ? '#ffffff' : '#64748b' }}>
                          {chartMetric === 'accuracy'
                            ? day.accuracy !== null
                              ? `${day.accuracy}%`
                              : '—'
                            : chartMetric === 'questions'
                              ? day.questions > 0
                                ? `${day.questions}`
                                : ''
                              : day.timeSeconds > 0
                                ? formatStudyDuration(day.timeSeconds)
                                : ''}
                        </span>
                        <div
                          style={{
                            width: '100%',
                            maxWidth: '28px',
                            height: `${barHeight}px`,
                            borderRadius: '6px 6px 3px 3px',
                            background: barColor,
                            transition: 'height 0.25s ease'
                          }}
                        />
                        <span style={{ fontSize: '0.62rem', color: isSelected ? '#e2c396' : '#94a3b8', fontWeight: 800 }}>
                          {day.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Detalhe do Dia Clicado */}
                {selectedDayPoint && (
                  <div
                    style={{
                      padding: '0.68rem 0.9rem',
                      borderRadius: '10px',
                      background: 'rgba(201, 162, 107, 0.08)',
                      border: '1px solid rgba(201, 162, 107, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      fontSize: '0.78rem'
                    }}
                  >
                    <span>
                      📅 <strong>Dia {selectedDayPoint.label}</strong>: {selectedDayPoint.questions} questão(ões) ({selectedDayPoint.correct} acertos / {selectedDayPoint.wrong} erros) • Aproveitamento:{' '}
                      <strong style={{ color: '#4ade80' }}>
                        {selectedDayPoint.accuracy !== null ? `${selectedDayPoint.accuracy}%` : 'Sem questões'}
                      </strong>
                    </span>
                    <span style={{ color: '#e2c396', fontWeight: 800 }}>
                      ⏱️ Tempo no dia: {formatStudyDuration(selectedDayPoint.timeSeconds)} • {selectedDayPoint.sessions} acesso(s)
                    </span>
                  </div>
                )}
              </div>

              {/* RAIO-X 360° DE TUDO QUE O ALUNO FEZ NA PLATAFORMA */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <Sparkles size={18} color="#e2c396" />
                  <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 900 }}>
                    Tudo que Você Já Fez na Plataforma (Raio-X 360°)
                  </h3>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))', gap: '0.8rem' }}>
                  {/* Card 1: Tempo & Constância */}
                  <div style={{ padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,162,107,0.28)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#e2c396', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>⏱️ TEMPO NA PLATAFORMA</span>
                      <Flame size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {formatStudyDuration(report.totalTimeSeconds)}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      Hoje: <strong style={{ color: '#ffffff' }}>{formatStudyDuration(report.timeTodaySeconds)}</strong> • Média/dia: <strong>{formatStudyDuration(report.avgDailySeconds)}</strong> • Ofensiva: <strong style={{ color: '#fbbf24' }}>{report.streakDays}d</strong>
                    </div>
                  </div>

                  {/* Card 2: Questões & Cobertura */}
                  <div style={{ padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(34,197,94,0.3)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4ade80', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>🎯 QUESTÕES &amp; COBERTURA</span>
                      <CheckCircle2 size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {report.overallAccuracy}% <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>({report.totalCorrect}/{report.totalAnswered})</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      Únicas resolvidas: <strong style={{ color: '#ffffff' }}>{report.uniqueAnsweredCount}/{report.bankTotalCount}</strong> ({report.bankCoveragePct}% do banco)
                    </div>
                  </div>

                  {/* Card 3: Maior Sabedoria */}
                  <div
                    onClick={() => {
                      sound.playClick();
                      setActiveTab('sabedoria');
                    }}
                    style={{ cursor: 'pointer', padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(56,189,248,0.34)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#38bdf8', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>🧠 MAIOR SABEDORIA</span>
                      <Trophy size={15} />
                    </div>
                    <div style={{ fontSize: '1.12rem', fontWeight: 900, marginTop: '0.28rem', color: '#ffffff' }}>
                      {report.strongestSubject ? report.strongestSubject.shortName : 'Resolva questões'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      {report.strongestSubject
                        ? `${report.strongestSubject.accuracy}% de acerto • ${report.totalMasteredCount} questões dominadas →`
                        : 'Clique para explorar seu domínio por questão'}
                    </div>
                  </div>

                  {/* Card 4: Simulados de Domingo */}
                  <div
                    onClick={() => {
                      if (onOpenSundaySimulado) {
                        sound.playClick();
                        onClose();
                        onOpenSundaySimulado();
                      }
                    }}
                    style={{ cursor: onOpenSundaySimulado ? 'pointer' : 'default', padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(168,85,247,0.34)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#c084fc', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>🗓️ SIMULADOS DE DOMINGO</span>
                      <Calendar size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {report.sundaySimulados.length} <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>feito(s)</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      {report.sundaySimulados.length > 0
                        ? `Melhor: ${report.sundayBestPct}% • Média: ${report.sundayAvgPct}%${report.sundayTrendDelta !== null ? ` (${report.sundayTrendDelta >= 0 ? `+${report.sundayTrendDelta}%` : `${report.sundayTrendDelta}%`})` : ''}`
                        : 'Clique para fazer o Simulado Oficial de Domingo →'}
                    </div>
                  </div>

                  {/* Card 5: Caderno de Erros */}
                  <div
                    onClick={() => {
                      if (onOpenMistakes) {
                        sound.playClick();
                        onClose();
                        onOpenMistakes();
                      }
                    }}
                    style={{ cursor: onOpenMistakes ? 'pointer' : 'default', padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(239,68,68,0.32)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#f87171', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>🔁 CADERNO DE ERROS (SRS)</span>
                      <AlertTriangle size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {report.mistakesMastered} <span style={{ fontSize: '0.82rem', color: '#4ade80' }}>superados</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      Pendentes p/ revisar: <strong style={{ color: report.mistakesPending > 0 ? '#fca5a5' : '#86efac' }}>{report.mistakesPending}</strong> • Total mapeados: {report.mistakesTotal}
                    </div>
                  </div>

                  {/* Card 6: Caderno de Ouro */}
                  <div
                    onClick={() => {
                      if (onOpenGoldenNotebook) {
                        sound.playClick();
                        onClose();
                        onOpenGoldenNotebook();
                      }
                    }}
                    style={{ cursor: onOpenGoldenNotebook ? 'pointer' : 'default', padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(251,191,36,0.34)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#fbbf24', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>⭐ CADERNO DE OURO</span>
                      <Star size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {report.bookmarksCount} <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>favoritas</span>
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      Anotações pessoais salvas na nuvem: <strong style={{ color: '#ffffff' }}>{report.notesCount}</strong>
                    </div>
                  </div>

                  {/* Card 7: Velocidade AOCP */}
                  <div style={{ padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(20,184,166,0.32)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2dd4bf', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>⚡ VELOCIDADE DE PROVA</span>
                      <Clock size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {report.avgSecondsPerQuestionOverall !== null
                        ? `${formatSecondsClock(report.avgSecondsPerQuestionOverall)}/Q`
                        : 'Sem medição'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      Meta AOCP: até <strong>03:00/Q</strong> • XP total: <strong style={{ color: '#e2c396' }}>{report.xp.toLocaleString('pt-BR')} XP</strong>
                    </div>
                  </div>

                  {/* Card 8: TAF IA Coach */}
                  <div
                    onClick={() => {
                      if (onOpenTaf) {
                        sound.playClick();
                        onClose();
                        onOpenTaf();
                      }
                    }}
                    style={{ cursor: onOpenTaf ? 'pointer' : 'default', padding: '0.95rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(34,197,94,0.34)' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#4ade80', fontSize: '0.73rem', fontWeight: 900 }}>
                      <span>🏃 TAF &amp; IA FÍSICA</span>
                      <Activity size={15} />
                    </div>
                    <div style={{ fontSize: '1.45rem', fontWeight: 900, marginTop: '0.25rem' }}>
                      {report.tafReadinessPct !== null ? `${report.tafReadinessPct}%` : 'Não iniciado'}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                      {report.tafReadinessPct !== null
                        ? `${report.tafTestsPassed}/5 provas no índice • ${report.tafCheckinsCount} check-in(s)`
                        : 'Clique para montar sua média de começo no TAF →'}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* =============================================================== */}
          {/* ABA 2: QUESTÕES QUE O ALUNO MAIS DOMINA (MAIOR SABEDORIA)       */}
          {/* =============================================================== */}
          {activeTab === 'sabedoria' && (
            <>
              {/* PÓDIO DE SABEDORIA (TOP 3 MATÉRIAS) */}
              <div
                style={{
                  borderRadius: '16px',
                  padding: '1.1rem',
                  background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.12), rgba(10, 14, 22, 0.96))',
                  border: '1px solid rgba(201, 162, 107, 0.32)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.8rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Award size={19} color="#e2c396" />
                    <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 900 }}>
                      Pódio da Sua Sabedoria (Onde Você Mais Domina)
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#86efac', fontWeight: 800 }}>
                    {report.totalMasteredCount} questão(ões) dominada(s) no banco
                  </span>
                </div>

                {report.topMasteredSubjects.length === 0 ? (
                  <div style={{ fontSize: '0.83rem', color: '#cbd5e1' }}>
                    Resolva questões nos modos Quiz, Sobrevivência ou Simulado para o sistema ranquear suas matérias de maior sabedoria!
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.75rem' }}>
                    {report.topMasteredSubjects.map((sub, idx) => (
                      <div
                        key={sub.id}
                        style={{
                          padding: '0.9rem',
                          borderRadius: '12px',
                          background: 'rgba(0, 0, 0, 0.36)',
                          border: idx === 0 ? '1.5px solid rgba(251, 191, 36, 0.55)' : '1px solid rgba(255, 255, 255, 0.1)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.35rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.7rem', fontWeight: 900, color: idx === 0 ? '#fbbf24' : '#e2c396' }}>
                            {idx === 0 ? '🥇 #1 MAIOR SABEDORIA' : idx === 1 ? '🥈 #2 DOMÍNIO' : '🥉 #3 DOMÍNIO'}
                          </span>
                          <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#4ade80' }}>
                            {sub.accuracy}%
                          </span>
                        </div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>{sub.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                          {sub.correct} acertos de {sub.answered} • {sub.tierLabel}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* EXPLORADOR INTERATIVO DAS QUESTÕES QUE VOCÊ MAIS DOMINA */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.025)',
                  border: '1px solid rgba(34, 197, 94, 0.28)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 900 }}>
                      🧠 Questões que Você Mais Domina ({filteredMastered.length})
                    </h3>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                      Clique em qualquer questão abaixo para expandir o enunciado, gabarito correto e explicação completa
                    </div>
                  </div>

                  {/* Busca e Filtro */}
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                      <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '9px', top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        type="text"
                        placeholder="Buscar tema ou palavra..."
                        value={masterySearch}
                        onChange={(e) => setMasterySearch(e.target.value)}
                        style={{
                          padding: '0.42rem 0.65rem 0.42rem 1.85rem',
                          borderRadius: '8px',
                          background: '#07090f',
                          border: '1px solid rgba(255,255,255,0.14)',
                          color: '#ffffff',
                          fontSize: '0.78rem',
                          width: '185px'
                        }}
                      />
                    </div>
                    <select
                      value={masterySubjectFilter}
                      onChange={(e) => setMasterySubjectFilter(e.target.value as CategoryId | 'all')}
                      style={{
                        padding: '0.42rem 0.6rem',
                        borderRadius: '8px',
                        background: '#07090f',
                        border: '1px solid rgba(255,255,255,0.14)',
                        color: '#e2e8f0',
                        fontSize: '0.78rem',
                        fontWeight: 700
                      }}
                    >
                      <option value="all">Todas as matérias</option>
                      {(Object.keys(SUBJECT_META) as CategoryId[]).map((id) => (
                        <option key={id} value={id}>
                          {SUBJECT_META[id].shortName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {filteredMastered.length === 0 ? (
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: '11px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px dashed rgba(255,255,255,0.15)',
                      fontSize: '0.83rem',
                      color: '#94a3b8'
                    }}
                  >
                    Nenhuma questão dominada encontrada com esse filtro ainda. Responda questões e acerte para construir sua biblioteca de domínio!
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxHeight: '340px', overflowY: 'auto' }}>
                    {filteredMastered.slice(0, 40).map((item) => {
                      const isExpanded = expandedQuestionId === item.question.id;
                      const correctIdx = item.question.correctIndex;
                      return (
                        <div
                          key={item.question.id}
                          style={{
                            borderRadius: '11px',
                            background: isExpanded ? 'rgba(34, 197, 94, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                            border: isExpanded ? '1px solid rgba(34, 197, 94, 0.45)' : '1px solid rgba(255, 255, 255, 0.08)',
                            overflow: 'hidden'
                          }}
                        >
                          <button
                            onClick={() => {
                              sound.playClick();
                              setExpandedQuestionId(isExpanded ? null : item.question.id);
                            }}
                            style={{
                              width: '100%',
                              textAlign: 'left',
                              background: 'transparent',
                              border: 'none',
                              padding: '0.72rem 0.9rem',
                              color: '#ffffff',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: '0.75rem'
                            }}
                          >
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.22rem' }}>
                                <span
                                  style={{
                                    fontSize: '0.66rem',
                                    fontWeight: 900,
                                    padding: '0.1rem 0.45rem',
                                    borderRadius: '6px',
                                    background: 'rgba(255,255,255,0.08)',
                                    color: item.subjectColor
                                  }}
                                >
                                  {item.subjectName}
                                </span>
                                <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#4ade80' }}>
                                  ✓ {item.hits}x acerto{item.streak >= 2 ? ` • ${item.streak}x seguidas` : ''} ({item.masteryPct}%)
                                </span>
                              </div>
                              <div
                                style={{
                                  fontSize: '0.82rem',
                                  color: '#e2e8f0',
                                  whiteSpace: isExpanded ? 'normal' : 'nowrap',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis'
                                }}
                              >
                                {item.question.question}
                              </div>
                            </div>
                            {isExpanded ? <ChevronUp size={16} color="#94a3b8" /> : <ChevronDown size={16} color="#94a3b8" />}
                          </button>

                          {isExpanded && (
                            <div
                              style={{
                                padding: '0 0.9rem 0.85rem',
                                borderTop: '1px solid rgba(255,255,255,0.07)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.45rem'
                              }}
                            >
                              <div style={{ fontSize: '0.8rem', color: '#86efac', fontWeight: 800, marginTop: '0.55rem' }}>
                                Gabarito Dominado: ({OPTION_LETTERS[correctIdx] || '?'}) {item.question.options[correctIdx]}
                              </div>
                              {item.question.explanation && (
                                <div style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.5, background: 'rgba(0,0,0,0.35)', padding: '0.6rem 0.75rem', borderRadius: '8px' }}>
                                  <strong>Comentário:</strong> {item.question.explanation}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* QUESTÕES QUE AINDA ESTÃO TRAVANDO (CONVERTER EM DOMÍNIO!) */}
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.05)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900, color: '#fca5a5' }}>
                      🚨 Questões que Ainda Precisam Virar Domínio ({report.strugglingQuestions.length})
                    </h3>
                    <div style={{ fontSize: '0.74rem', color: '#cbd5e1' }}>
                      Errar faz parte — transformar essas questões em acerto é o que eleva sua curva de evolução!
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {onOpenMistakes && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          onClose();
                          onOpenMistakes();
                        }}
                        style={{
                          padding: '0.45rem 0.85rem',
                          borderRadius: '9px',
                          background: '#ef4444',
                          border: 'none',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <BookOpen size={14} />
                        <span>Revisar Caderno de Erros</span>
                      </button>
                    )}
                    {onStartWeakPointsBlitz && (
                      <button
                        onClick={() => {
                          sound.playClick();
                          onClose();
                          onStartWeakPointsBlitz();
                        }}
                        style={{
                          padding: '0.45rem 0.85rem',
                          borderRadius: '9px',
                          background: 'rgba(201,162,107,0.18)',
                          border: '1px solid rgba(201,162,107,0.45)',
                          color: '#e2c396',
                          fontWeight: 900,
                          fontSize: '0.78rem',
                          cursor: 'pointer'
                        }}
                      >
                        ⚡ Treinar 10Q Pontos Fracos
                      </button>
                    )}
                  </div>
                </div>

                {report.strugglingQuestions.length === 0 ? (
                  <div style={{ fontSize: '0.82rem', color: '#86efac', fontWeight: 700 }}>
                    ✅ Nenhuma questão travada no momento! Excelente limpeza de erros.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxHeight: '220px', overflowY: 'auto' }}>
                    {report.strugglingQuestions.slice(0, 15).map((item) => (
                      <div
                        key={item.question.id}
                        style={{
                          padding: '0.62rem 0.85rem',
                          borderRadius: '10px',
                          background: 'rgba(0,0,0,0.35)',
                          border: '1px solid rgba(239,68,68,0.22)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.65rem',
                          flexWrap: 'wrap'
                        }}
                      >
                        <div style={{ flex: 1, minWidth: '200px' }}>
                          <div style={{ fontSize: '0.68rem', fontWeight: 900, color: item.subjectColor }}>
                            {item.subjectName} • Errou {item.failedCount}x {item.isDueNow ? '• ⏰ Revisão vencida' : ''}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#e2e8f0', marginTop: '0.14rem' }}>
                            {item.question.question.slice(0, 130)}
                            {item.question.question.length > 130 ? '...' : ''}
                          </div>
                        </div>
                        {onTrainSubject && (
                          <button
                            onClick={() => {
                              sound.playClick();
                              onClose();
                              onTrainSubject(item.question.categoryId);
                            }}
                            style={{
                              padding: '0.35rem 0.7rem',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.16)',
                              color: '#ffffff',
                              fontSize: '0.73rem',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            Treinar Matéria →
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* =============================================================== */}
          {/* ABA 3: RAIO-X DAS 8 MATÉRIAS & TEMPO POR MÓDULO                 */}
          {/* =============================================================== */}
          {activeTab === 'materias' && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 900 }}>
                  Ranking Completo das 8 Disciplinas do Edital PMPE (Clique em “Treinar” para agir na hora)
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.85rem' }}>
                  {report.subjectsByMastery.map((sub) => {
                    const st = tierStyle(sub.tier);
                    return (
                      <div
                        key={sub.id}
                        style={{
                          padding: '1rem',
                          borderRadius: '14px',
                          background: 'rgba(255,255,255,0.03)',
                          border: `1px solid ${st.border}`,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.55rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                          <div>
                            <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>{sub.block}</div>
                            <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>{sub.name}</div>
                          </div>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 900,
                              padding: '0.16rem 0.5rem',
                              borderRadius: '999px',
                              background: st.bg,
                              color: st.color
                            }}
                          >
                            {sub.tierLabel}
                          </span>
                        </div>

                        <div style={{ width: '100%', height: '7px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                          <div style={{ width: `${sub.answered > 0 ? Math.max(4, sub.accuracy) : 0}%`, height: '100%', background: st.color }} />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem', fontSize: '0.76rem', color: '#cbd5e1' }}>
                          <span>
                            Acerto: <strong style={{ color: st.color }}>{sub.answered > 0 ? `${sub.accuracy}%` : '—'}</strong> ({sub.correct}/{sub.answered})
                          </span>
                          <span>
                            Banco: <strong>{sub.uniqueAnsweredInBank}/{sub.bankTotal}</strong> ({sub.coveragePct}%)
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.15rem' }}>
                          <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                            ⏱️ Ritmo: {sub.avgSecondsPerQuestion !== null ? `${formatSecondsClock(sub.avgSecondsPerQuestion)}/Q` : 'Sem medição'}
                          </span>
                          {onTrainSubject && (
                            <button
                              onClick={() => {
                                sound.playClick();
                                onClose();
                                onTrainSubject(sub.id);
                              }}
                              style={{
                                padding: '0.34rem 0.72rem',
                                borderRadius: '8px',
                                background: 'rgba(201, 162, 107, 0.16)',
                                border: '1px solid rgba(201, 162, 107, 0.4)',
                                color: '#e2c396',
                                fontWeight: 900,
                                fontSize: '0.74rem',
                                cursor: 'pointer'
                              }}
                            >
                              Treinar Agora →
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ONDE VOCÊ MAIS PASSOU TEMPO NA PLATAFORMA */}
              <div
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={18} color="#38bdf8" />
                  <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900 }}>
                    Onde Você Investiu Seu Tempo na Plataforma
                  </h3>
                </div>

                {report.modulesSorted.length === 0 ? (
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                    Navegue pelos módulos de estudo para contabilizar a distribuição do seu tempo.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {report.modulesSorted.slice(0, 10).map(([modName, secs]) => {
                      const pct = Math.round((secs / report.totalModuleSecs) * 100);
                      return (
                        <div key={modName} style={{ display: 'flex', flexDirection: 'column', gap: '0.24rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                            <strong style={{ color: '#e2e8f0' }}>{modName}</strong>
                            <span style={{ color: '#e2c396', fontWeight: 800 }}>
                              {formatStudyDuration(secs)} ({pct}%)
                            </span>
                          </div>
                          <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                            <div style={{ width: `${Math.max(3, pct)}%`, height: '100%', background: 'linear-gradient(90deg, #c9a26b, #38bdf8)' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {/* =============================================================== */}
          {/* ABA 4: HISTÓRICO DE ACESSOS, SIMULADOS E LINHA DO TEMPO         */}
          {/* =============================================================== */}
          {activeTab === 'historico' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1rem' }}>
              {/* Histórico de Entradas e Saídas */}
              <div
                style={{
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900 }}>
                    🚪 Entradas e Saídas ({report.sessionLogs.length})
                  </h3>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    Média/sessão: {formatStudyDuration(report.avgSessionSeconds)}
                  </span>
                </div>

                {report.sessionLogs.length === 0 ? (
                  <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                    Sessão atual sendo contabilizada automaticamente na sua conta.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxHeight: '400px', overflowY: 'auto' }}>
                    {report.sessionLogs.slice(0, 25).map((s) => (
                      <div
                        key={s.id}
                        style={{
                          padding: '0.62rem 0.78rem',
                          borderRadius: '10px',
                          background: 'rgba(0,0,0,0.35)',
                          border: s.status === 'active' ? '1px solid rgba(34,197,94,0.4)' : '1px solid rgba(255,255,255,0.07)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.22rem',
                          fontSize: '0.76rem'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                          <strong style={{ color: '#e2c396' }}>{formatDateBrFromIso(s.startedAt)}</strong>
                          <span style={{ color: '#4ade80', fontWeight: 800 }}>
                            {formatStudyDuration(s.durationSeconds)} • {s.correctAnswers}/{s.questionsAnswered}Q
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: '#cbd5e1' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                            <LogIn size={12} color="#4ade80" /> {formatTimeHHMM(s.startedAt)}
                          </span>
                          <span>→</span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                            <LogOut size={12} color={s.status === 'active' ? '#4ade80' : '#f87171'} />{' '}
                            {s.status === 'active' ? 'Ativo agora' : formatTimeHHMM(s.endedAt)}
                          </span>
                        </div>
                        {s.activitiesVisited && s.activitiesVisited.length > 0 && (
                          <div style={{ fontSize: '0.71rem', color: '#94a3b8' }}>
                            Áreas: {s.activitiesVisited.join(' • ')}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Linha do Tempo + Simulados de Domingo */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Histórico de Simulados de Domingo */}
                <div
                  style={{
                    background: 'rgba(168,85,247,0.05)',
                    border: '1px solid rgba(168,85,247,0.3)',
                    borderRadius: '16px',
                    padding: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem'
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900 }}>
                    🗓️ Simulados de Domingo Realizados ({report.sundaySimulados.length})
                  </h3>
                  {report.sundaySimulados.length === 0 ? (
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                      Nenhum Simulado de Domingo concluído ainda.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxHeight: '170px', overflowY: 'auto' }}>
                      {report.sundaySimulados.slice(0, 10).map((att, idx) => (
                        <div
                          key={`${att.editionId}_${att.extraRound}_${idx}`}
                          style={{
                            padding: '0.55rem 0.75rem',
                            borderRadius: '9px',
                            background: 'rgba(0,0,0,0.35)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.77rem'
                          }}
                        >
                          <span>
                            <strong>Edição #{att.editionNumber}</strong> ({att.sundayDateStr})
                          </span>
                          <span style={{ fontWeight: 900, color: att.passedAllRules ? '#4ade80' : '#fbbf24' }}>
                            {att.correctCount}/{att.totalCount} ({att.percentage}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Feed de Atividades */}
                <div
                  style={{
                    background: 'rgba(255,255,255,0.025)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '1.1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.65rem'
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900 }}>
                    ⚡ Linha do Tempo de Atividades ({report.activityFeed.length})
                  </h3>
                  {report.activityFeed.length === 0 ? (
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                      Suas ações recentes na plataforma aparecerão aqui em tempo real.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '220px', overflowY: 'auto' }}>
                      {report.activityFeed.slice(0, 25).map((ev) => (
                        <div
                          key={ev.id}
                          style={{
                            padding: '0.48rem 0.72rem',
                            borderRadius: '8px',
                            background: 'rgba(0,0,0,0.32)',
                            fontSize: '0.75rem',
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '0.5rem'
                          }}
                        >
                          <div>
                            <strong style={{ color: '#e2e8f0' }}>{ev.label}</strong>
                            {ev.detail && <div style={{ fontSize: '0.71rem', color: '#94a3b8' }}>{ev.detail}</div>}
                          </div>
                          <span style={{ color: '#94a3b8', whiteSpace: 'nowrap', fontSize: '0.7rem' }}>
                            {formatTimeHHMM(ev.timestampIso)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
