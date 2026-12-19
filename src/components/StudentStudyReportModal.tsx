import React, { useMemo, useState } from 'react';
import {
  X,
  Clock,
  Calendar,
  Activity,
  BarChart3,
  CheckCircle2,
  LogIn,
  LogOut,
  Copy,
  Printer,
  Target,
  Flame,
  TrendingUp,
  Layers,
  Award
} from 'lucide-react';
import type { PlayerStats } from '../types/game';
import {
  formatStudyDuration,
  getLocalTodayDate,
  type LiveStudentTelemetry
} from '../utils/platformTracker';
import { sound } from '../utils/sound';

interface StudentStudyReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  stats: PlayerStats;
  telemetry: LiveStudentTelemetry | null;
}

const SUBJECT_NAMES: Record<string, string> = {
  portugues: 'Língua Portuguesa',
  historia_pe: 'História de Pernambuco',
  raciocinio: 'Raciocínio Lógico (RLM)',
  informatica: 'Noções de Informática',
  constitucional: 'Direito Constitucional',
  humanos_leis: 'Direitos Humanos',
  legislacao_extravagante: 'Legislação Extravagante',
  legislacao_pmpe: 'Legislação PMPE'
};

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

function formatShortDate(yyyyMmDd: string): string {
  const parts = yyyyMmDd.split('-');
  if (parts.length !== 3) return yyyyMmDd;
  return `${parts[2]}/${parts[1]}`;
}

export const StudentStudyReportModal: React.FC<StudentStudyReportModalProps> = ({
  isOpen,
  onClose,
  userName,
  stats,
  telemetry
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'sessions' | 'timeline'>('overview');
  const [chartMetric, setChartMetric] = useState<'time' | 'questions'>('time');
  const [copied, setCopied] = useState(false);

  const reportData = useMemo(() => {
    const totalTimeSeconds = Math.max(telemetry?.totalTimeSeconds || 0, telemetry?.timeTodaySeconds || 0);
    const timeTodaySeconds = telemetry?.timeTodaySeconds || 0;
    const totalAnswered = Math.max(stats.totalAnswered || 0, telemetry?.questionsTotal || 0);
    const totalCorrect = Math.max(stats.correctAnswers || 0, telemetry?.correctTotal || 0);
    const totalWrong = Math.max(0, totalAnswered - totalCorrect);
    const overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const sessionLogs = telemetry?.sessionLogs || [];
    const activityFeed = telemetry?.activityFeed || [];
    const dailyMap = telemetry?.dailyHistory || {};
    const moduleMap = telemetry?.moduleTimeSeconds || {};

    // Últimos 14 dias corridos para gráfico visual de constância
    const last14Days: { date: string; label: string; timeSeconds: number; questions: number; correct: number; sessions: number }[] = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const isoKey = getLocalTodayDate(d);
      const bucket = dailyMap[isoKey];
      const isToday = i === 0;
      last14Days.push({
        date: isoKey,
        label: formatShortDate(isoKey),
        timeSeconds: Math.max(bucket?.timeSeconds || 0, isToday ? timeTodaySeconds : 0),
        questions: Math.max(bucket?.questionsAnswered || 0, isToday ? (telemetry?.questionsToday || 0) : 0),
        correct: Math.max(bucket?.correctAnswers || 0, isToday ? (telemetry?.correctToday || 0) : 0),
        sessions: bucket?.sessionsCount || (isToday && sessionLogs.length > 0 ? 1 : 0)
      });
    }

    const activeDaysCount = Math.max(
      1,
      Object.values(dailyMap).filter((d) => (d.timeSeconds || 0) > 0 || (d.questionsAnswered || 0) > 0).length
    );
    const avgDailySeconds = Math.round(totalTimeSeconds / activeDaysCount);
    const totalLogins = Math.max(telemetry?.totalLoginsCount || 0, sessionLogs.length, 1);
    const avgSessionSeconds = Math.round(totalTimeSeconds / totalLogins);

    // Tempo por módulo ordenado do maior pro menor
    const modulesSorted = Object.entries(moduleMap)
      .filter(([, secs]) => secs > 0)
      .sort((a, b) => b[1] - a[1]);
    const totalModuleSecs = modulesSorted.reduce((acc, [, s]) => acc + s, 0) || 1;

    // Matérias ordenadas para diagnóstico
    const subjectsList = Object.entries(SUBJECT_NAMES).map(([id, name]) => {
      const st = telemetry?.subjectStats?.[id];
      const answered = st?.answered || 0;
      const correct = st?.correct || 0;
      const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
      return { id, name, answered, correct, accuracy };
    });

    const studiedSubjects = subjectsList.filter((s) => s.answered > 0).sort((a, b) => a.accuracy - b.accuracy);
    const weakestSubject = studiedSubjects[0] || null;
    const strongestSubject = studiedSubjects[studiedSubjects.length - 1] || null;

    return {
      totalTimeSeconds,
      timeTodaySeconds,
      totalAnswered,
      totalCorrect,
      totalWrong,
      overallAccuracy,
      sessionLogs,
      activityFeed,
      last14Days,
      activeDaysCount,
      avgDailySeconds,
      totalLogins,
      avgSessionSeconds,
      modulesSorted,
      totalModuleSecs,
      subjectsList,
      weakestSubject,
      strongestSubject
    };
  }, [stats, telemetry]);

  if (!isOpen) return null;

  const maxChartVal = Math.max(
    1,
    ...reportData.last14Days.map((d) => (chartMetric === 'time' ? d.timeSeconds : d.questions))
  );

  const buildReportText = () => {
    let txt = `📊 *[MEU RELATÓRIO DE ESTUDOS — BASE 35 PMPE 2026]*\n`;
    txt += `👤 *Aluno:* ${userName}\n`;
    txt += `⏱️ *Tempo Total Acumulado na Conta:* ${formatStudyDuration(reportData.totalTimeSeconds)}\n`;
    txt += `📅 *Tempo Hoje:* ${formatStudyDuration(reportData.timeTodaySeconds)} | *Média/Dia:* ${formatStudyDuration(reportData.avgDailySeconds)}\n`;
    txt += `🚪 *Total de Acessos:* ${reportData.totalLogins} sessões (${reportData.activeDaysCount} dias ativos)\n`;
    txt += `🎯 *Questões:* ${reportData.totalCorrect}/${reportData.totalAnswered} acertos (${reportData.overallAccuracy}%)\n`;
    txt += `🔥 *Ofensiva:* ${stats.streakDays || 1} dia(s) consecutivo(s)\n`;
    if (reportData.strongestSubject) {
      txt += `🏆 *Matéria Mais Forte:* ${reportData.strongestSubject.name} (${reportData.strongestSubject.accuracy}%)\n`;
    }
    if (reportData.weakestSubject) {
      txt += `🚨 *Ponto de Atenção:* ${reportData.weakestSubject.name} (${reportData.weakestSubject.accuracy}%)\n`;
    }
    if (reportData.sessionLogs.length > 0) {
      txt += `\n🕒 *Últimos Acessos (Entradas/Saídas):*\n`;
      reportData.sessionLogs.slice(0, 5).forEach((s) => {
        txt += `• ${formatDateBrFromIso(s.startedAt)} | ${formatTimeHHMM(s.startedAt)} → ${s.status === 'active' ? 'Agora' : formatTimeHHMM(s.endedAt)} (${formatStudyDuration(s.durationSeconds)}) • ${s.questionsAnswered}Q\n`;
      });
    }
    txt += `\n*BASE 35 • P. Santos — Disciplina & Constância*`;
    return txt;
  };

  const handleCopyReport = () => {
    sound.playSuccess();
    navigator.clipboard.writeText(buildReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrintReport = () => {
    sound.playClick();
    const w = window.open('', '_blank');
    if (!w) {
      alert('Autorize pop-ups para imprimir ou salvar o relatório em PDF.');
      return;
    }
    w.document.write(`
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <title>Relatório de Estudos BASE 35 - ${userName}</title>
        <style>
          body { font-family: Arial, sans-serif; color: #111; padding: 24px; max-width: 820px; margin: 0 auto; }
          h1 { margin: 0 0 4px; font-size: 20px; }
          .sub { color: #555; font-size: 13px; margin-bottom: 18px; }
          .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 20px; }
          .card { border: 1px solid #ccc; border-radius: 8px; padding: 10px; background: #f8fafc; }
          .card .k { font-size: 11px; color: #555; text-transform: uppercase; font-weight: bold; }
          .card .v { font-size: 18px; font-weight: 900; margin-top: 4px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
          th, td { border: 1px solid #ddd; padding: 7px 8px; text-align: left; }
          th { background: #f1f5f9; }
          h2 { font-size: 15px; margin: 20px 0 8px; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
        </style>
      </head>
      <body>
        <h1>BASE 35 • RELATÓRIO INDIVIDUAL DE ESTUDOS & TEMPO</h1>
        <div class="sub">Aluno: <strong>${userName}</strong> • Emitido em ${new Date().toLocaleString('pt-BR')}</div>
        <div class="grid">
          <div class="card"><div class="k">Tempo Total na Conta</div><div class="v">${formatStudyDuration(reportData.totalTimeSeconds)}</div></div>
          <div class="card"><div class="k">Tempo Hoje</div><div class="v">${formatStudyDuration(reportData.timeTodaySeconds)}</div></div>
          <div class="card"><div class="k">Total de Acessos</div><div class="v">${reportData.totalLogins} sessões</div></div>
          <div class="card"><div class="k">Aproveitamento</div><div class="v">${reportData.overallAccuracy}% (${reportData.totalCorrect}/${reportData.totalAnswered})</div></div>
        </div>
        <h2>Histórico de Entradas e Saídas (Últimas Sessões)</h2>
        <table>
          <thead><tr><th>Data</th><th>Entrada</th><th>Saída</th><th>Duração</th><th>Questões</th><th>Áreas Visitadas</th></tr></thead>
          <tbody>
            ${reportData.sessionLogs.slice(0, 20).map((s) => `
              <tr>
                <td>${formatDateBrFromIso(s.startedAt)}</td>
                <td>${formatTimeHHMM(s.startedAt)}</td>
                <td>${s.status === 'active' ? 'Em andamento' : formatTimeHHMM(s.endedAt)}</td>
                <td>${formatStudyDuration(s.durationSeconds)}</td>
                <td>${s.correctAnswers}/${s.questionsAnswered}</td>
                <td>${(s.activitiesVisited || []).join(', ')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <h2>Desempenho por Disciplina do Edital PMPE 2026</h2>
        <table>
          <thead><tr><th>Matéria</th><th>Respondidas</th><th>Acertos</th><th>Aproveitamento</th></tr></thead>
          <tbody>
            ${reportData.subjectsList.map((sub) => `
              <tr>
                <td>${sub.name}</td>
                <td>${sub.answered}</td>
                <td>${sub.correct}</td>
                <td>${sub.answered > 0 ? `${sub.accuracy}%` : 'Sem dados'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </body>
      </html>
    `);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99998,
        background: 'rgba(3, 4, 7, 0.92)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.85rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1040px',
          maxHeight: '94vh',
          background: 'linear-gradient(180deg, #101218 0%, #07080b 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.5)',
          borderRadius: '20px',
          boxShadow: '0 26px 70px rgba(0, 0, 0, 0.95)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          color: '#ffffff'
        }}
      >
        {/* CABEÇALHO */}
        <div
          style={{
            padding: '1rem 1.35rem',
            background: 'linear-gradient(90deg, rgba(22, 24, 32, 0.98), rgba(12, 13, 18, 0.98))',
            borderBottom: '1px solid rgba(201, 162, 107, 0.3)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #d7b27c, #8a6539)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#07080a'
              }}
            >
              <BarChart3 size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 900 }}>
                  MEU RELATÓRIO DE ESTUDOS & TEMPO • {userName.toUpperCase()}
                </h2>
                <span
                  style={{
                    fontSize: '0.66rem',
                    padding: '0.14rem 0.5rem',
                    borderRadius: '6px',
                    background: 'rgba(34, 197, 94, 0.2)',
                    border: '1px solid rgba(34, 197, 94, 0.5)',
                    color: '#86efac',
                    fontWeight: 900
                  }}
                >
                  💾 SALVO NA CONTA (NUNCA ZERA)
                </span>
              </div>
              <div style={{ fontSize: '0.76rem', color: '#9ca3af', marginTop: '0.15rem' }}>
                Acompanhe seu tempo acumulado real, histórico de entradas/saídas, módulos usados e evolução diária.
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* ABAS DE NAVEGAÇÃO */}
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            padding: '0.7rem 1.35rem',
            background: 'rgba(8, 9, 13, 0.96)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            flexWrap: 'wrap'
          }}
        >
          {[
            { id: 'overview' as const, label: '📊 Visão Geral & Evolução (14 Dias)' },
            { id: 'sessions' as const, label: `🕒 Histórico de Entradas & Saídas (${reportData.sessionLogs.length})` },
            { id: 'timeline' as const, label: `📋 Tudo que Você Fez (${reportData.activityFeed.length})` }
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  sound.playClick();
                  setActiveTab(tab.id);
                }}
                style={{
                  padding: '0.48rem 0.95rem',
                  borderRadius: '9px',
                  border: active ? '1px solid #e2c396' : '1px solid rgba(255,255,255,0.1)',
                  background: active ? 'linear-gradient(135deg, #c9a26b, #8a6539)' : 'rgba(255,255,255,0.04)',
                  color: active ? '#07080a' : '#cbd5e1',
                  fontWeight: 900,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* CORPO COM SCROLL */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.2rem 1.35rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {activeTab === 'overview' && (
            <>
              {/* 4 CARDS KPI PRINCIPAIS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(205px, 1fr))', gap: '0.8rem' }}>
                <div style={{ padding: '1rem', borderRadius: '14px', background: 'linear-gradient(145deg, rgba(28, 24, 18, 0.95), rgba(12, 13, 18, 0.98))', border: '1.5px solid rgba(201, 162, 107, 0.5)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: '#e2c396', fontWeight: 900, textTransform: 'uppercase' }}>
                    <Clock size={14} /> Tempo Total na Conta
                  </div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ffffff', marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>
                    {formatStudyDuration(reportData.totalTimeSeconds)}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    Hoje: <strong style={{ color: '#4ade80' }}>{formatStudyDuration(reportData.timeTodaySeconds)}</strong> • Média/dia: <strong style={{ color: '#e2c396' }}>{formatStudyDuration(reportData.avgDailySeconds)}</strong>
                  </div>
                </div>

                <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(18, 20, 27, 0.95)', border: '1px solid rgba(56, 189, 248, 0.35)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: '#7dd3fc', fontWeight: 900, textTransform: 'uppercase' }}>
                    <LogIn size={14} /> Acessos & Constância
                  </div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#ffffff', marginTop: '0.25rem' }}>
                    {reportData.totalLogins} <span style={{ fontSize: '0.92rem', color: '#9ca3af' }}>entradas</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    {reportData.activeDaysCount} dia(s) estudados • Média/sessão: <strong>{formatStudyDuration(reportData.avgSessionSeconds)}</strong>
                  </div>
                </div>

                <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(16, 26, 21, 0.95)', border: '1px solid rgba(34, 197, 94, 0.38)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: '#86efac', fontWeight: 900, textTransform: 'uppercase' }}>
                    <Target size={14} /> Desempenho em Questões
                  </div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#4ade80', marginTop: '0.25rem' }}>
                    {reportData.overallAccuracy}%
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    {reportData.totalCorrect} acertos / {reportData.totalWrong} erros ({reportData.totalAnswered} total)
                  </div>
                </div>

                <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(22, 18, 16, 0.95)', border: '1px solid rgba(201, 162, 107, 0.32)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: '#e2c396', fontWeight: 900, textTransform: 'uppercase' }}>
                    <Flame size={14} /> Disciplina & Foco
                  </div>
                  <div style={{ fontSize: '1.85rem', fontWeight: 900, color: '#e2c396', marginTop: '0.25rem' }}>
                    {stats.streakDays || 1} <span style={{ fontSize: '0.92rem', color: '#cbd5e1' }}>dia(s)</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#cbd5e1', marginTop: '0.25rem' }}>
                    Nível {stats.level} • {stats.xp.toLocaleString('pt-BR')} XP acumulados
                  </div>
                </div>
              </div>

              {/* GRÁFICO INTERATIVO DOS ÚLTIMOS 14 DIAS */}
              <div
                style={{
                  padding: '1.05rem 1.2rem',
                  borderRadius: '14px',
                  background: 'rgba(16, 18, 24, 0.96)',
                  border: '1px solid rgba(201, 162, 107, 0.32)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.9rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <TrendingUp size={17} color="#e2c396" />
                    <span style={{ fontSize: '0.92rem', fontWeight: 900 }}>
                      Evolução Diária (Últimos 14 Dias)
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button
                      type="button"
                      onClick={() => setChartMetric('time')}
                      style={{
                        padding: '0.28rem 0.68rem',
                        borderRadius: '7px',
                        border: 'none',
                        background: chartMetric === 'time' ? '#c9a26b' : 'rgba(255,255,255,0.07)',
                        color: chartMetric === 'time' ? '#07080a' : '#cbd5e1',
                        fontWeight: 900,
                        fontSize: '0.74rem',
                        cursor: 'pointer'
                      }}
                    >
                      ⏱️ Tempo Estudado
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartMetric('questions')}
                      style={{
                        padding: '0.28rem 0.68rem',
                        borderRadius: '7px',
                        border: 'none',
                        background: chartMetric === 'questions' ? '#22c55e' : 'rgba(255,255,255,0.07)',
                        color: chartMetric === 'questions' ? '#07080a' : '#cbd5e1',
                        fontWeight: 900,
                        fontSize: '0.74rem',
                        cursor: 'pointer'
                      }}
                    >
                      🎯 Questões Feitas
                    </button>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.35rem', height: '135px', paddingTop: '1rem' }}>
                  {reportData.last14Days.map((d, i) => {
                    const rawVal = chartMetric === 'time' ? d.timeSeconds : d.questions;
                    const hPct = rawVal > 0 ? Math.max(12, Math.round((rawVal / maxChartVal) * 100)) : 5;
                    const isToday = i === reportData.last14Days.length - 1;
                    return (
                      <div
                        key={d.date}
                        style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', gap: '0.25rem', minWidth: 0 }}
                        title={`${d.label}: ${formatStudyDuration(d.timeSeconds)} • ${d.correct}/${d.questions} questões • ${d.sessions} acesso(s)`}
                      >
                        <span style={{ fontSize: '0.62rem', fontWeight: 800, color: rawVal > 0 ? '#e2c396' : '#52525b', whiteSpace: 'nowrap' }}>
                          {rawVal > 0 ? (chartMetric === 'time' ? formatStudyDuration(rawVal) : `${rawVal}Q`) : ''}
                        </span>
                        <div
                          style={{
                            width: '100%',
                            maxWidth: '34px',
                            height: `${hPct}%`,
                            borderRadius: '6px 6px 2px 2px',
                            background: rawVal === 0
                              ? 'rgba(255,255,255,0.06)'
                              : chartMetric === 'time'
                                ? isToday
                                  ? 'linear-gradient(180deg, #e2c396, #946f40)'
                                  : 'rgba(201, 162, 107, 0.55)'
                                : isToday
                                  ? 'linear-gradient(180deg, #4ade80, #15803d)'
                                  : 'rgba(34, 197, 94, 0.55)',
                            border: isToday ? '1px solid #ffffff' : 'none'
                          }}
                        />
                        <span style={{ fontSize: '0.62rem', color: isToday ? '#ffffff' : '#9ca3af', fontWeight: isToday ? 900 : 600 }}>
                          {isToday ? 'Hoje' : d.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TEMPO POR MÓDULO + DIAGNÓSTICO DAS 8 MATÉRIAS */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '0.9rem' }}>
                {/* Onde você mais investiu seu tempo */}
                <div style={{ padding: '1rem 1.15rem', borderRadius: '14px', background: 'rgba(16, 18, 24, 0.96)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem' }}>
                    <Layers size={16} color="#e2c396" />
                    <span style={{ fontSize: '0.88rem', fontWeight: 900 }}>Tempo por Área da Plataforma</span>
                  </div>
                  {reportData.modulesSorted.length === 0 ? (
                    <div style={{ fontSize: '0.78rem', color: '#9ca3af' }}>
                      Continue estudando para ver a distribuição detalhada do seu tempo em cada módulo.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                      {reportData.modulesSorted.slice(0, 8).map(([modName, secs]) => {
                        const pct = Math.round((secs / reportData.totalModuleSecs) * 100);
                        return (
                          <div key={modName}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.2rem' }}>
                              <span style={{ color: '#e5e7eb', fontWeight: 700 }}>{modName}</span>
                              <span style={{ color: '#e2c396', fontWeight: 900, fontFamily: 'var(--font-mono)' }}>
                                {formatStudyDuration(secs)} ({pct}%)
                              </span>
                            </div>
                            <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                              <div style={{ width: `${Math.max(4, pct)}%`, height: '100%', background: 'linear-gradient(90deg, #946f40, #e2c396)', borderRadius: '999px' }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Desempenho por Matéria */}
                <div style={{ padding: '1rem 1.15rem', borderRadius: '14px', background: 'rgba(16, 18, 24, 0.96)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem' }}>
                    <Award size={16} color="#4ade80" />
                    <span style={{ fontSize: '0.88rem', fontWeight: 900 }}>Precisão nas 8 Matérias do Edital</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {reportData.subjectsList.map((sub) => {
                      const barColor = sub.answered === 0 ? '#52525b' : sub.accuracy >= 70 ? '#22c55e' : sub.accuracy >= 50 ? '#c9a26b' : '#ef4444';
                      return (
                        <div key={sub.id}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.18rem' }}>
                            <span style={{ color: '#e5e7eb', fontWeight: 700 }}>{sub.name}</span>
                            <span style={{ color: barColor, fontWeight: 900 }}>
                              {sub.answered > 0 ? `${sub.accuracy}% (${sub.correct}/${sub.answered})` : 'Sem dados'}
                            </span>
                          </div>
                          <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                            <div style={{ width: `${sub.answered > 0 ? sub.accuracy : 0}%`, height: '100%', background: barColor, borderRadius: '999px' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'sessions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '0.2rem' }}>
                Cada entrada e saída na sua conta fica registrada abaixo com horário exato, duração real ativa, questões resolvidas e áreas acessadas:
              </div>
              {reportData.sessionLogs.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.15)' }}>
                  Sua sessão atual está sendo registrada agora. Conforme você entrar e sair da plataforma, todo o histórico aparecerá aqui!
                </div>
              ) : (
                reportData.sessionLogs.map((sess) => {
                  const sessAcc = sess.questionsAnswered > 0 ? Math.round((sess.correctAnswers / sess.questionsAnswered) * 100) : 0;
                  return (
                    <div
                      key={sess.id}
                      style={{
                        padding: '0.9rem 1.05rem',
                        borderRadius: '13px',
                        background: sess.status === 'active' ? 'rgba(16, 32, 24, 0.9)' : 'rgba(18, 20, 27, 0.92)',
                        border: sess.status === 'active' ? '1.5px solid rgba(34, 197, 94, 0.55)' : '1px solid rgba(255,255,255,0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.45rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.84rem', fontWeight: 900, color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Calendar size={14} color="#c9a26b" />
                            {formatDateBrFromIso(sess.startedAt)}
                          </span>
                          <span style={{ fontSize: '0.78rem', color: '#86efac', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <LogIn size={13} /> Entrada: {formatTimeHHMM(sess.startedAt)}
                          </span>
                          <span style={{ fontSize: '0.78rem', color: sess.status === 'active' ? '#4ade80' : '#fca5a5', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                            <LogOut size={13} /> {sess.status === 'active' ? '🟢 Em andamento agora' : `Saída: ${formatTimeHHMM(sess.endedAt)}`}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ padding: '0.18rem 0.6rem', borderRadius: '8px', background: 'rgba(201, 162, 107, 0.18)', border: '1px solid rgba(201, 162, 107, 0.45)', color: '#e2c396', fontSize: '0.78rem', fontWeight: 900, fontFamily: 'var(--font-mono)' }}>
                            ⏱️ {formatStudyDuration(sess.durationSeconds)}
                          </span>
                          <span style={{ padding: '0.18rem 0.6rem', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', color: '#f8fafc', fontSize: '0.76rem', fontWeight: 800 }}>
                            🎯 {sess.correctAnswers}/{sess.questionsAnswered}Q {sess.questionsAnswered > 0 ? `(${sessAcc}%)` : ''}
                          </span>
                        </div>
                      </div>

                      {sess.activitiesVisited && sess.activitiesVisited.length > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.7rem', color: '#9ca3af', fontWeight: 700 }}>Áreas acessadas:</span>
                          {sess.activitiesVisited.map((act) => (
                            <span
                              key={act}
                              style={{
                                fontSize: '0.68rem',
                                padding: '0.12rem 0.48rem',
                                borderRadius: '6px',
                                background: 'rgba(255,255,255,0.06)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: '#d1d5db',
                                fontWeight: 700
                              }}
                            >
                              {act}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          )}

          {activeTab === 'timeline' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '0.2rem' }}>
                Registro cronológico de tudo o que você abriu, respondeu e concluiu na plataforma:
              </div>
              {reportData.activityFeed.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.15)' }}>
                  Nenhuma atividade registrada ainda. Navegue pelos módulos e resolva questões para preencher sua linha do tempo!
                </div>
              ) : (
                reportData.activityFeed.map((ev) => {
                  const badgeColor =
                    ev.type === 'login'
                      ? '#4ade80'
                      : ev.type === 'logout'
                        ? '#f87171'
                        : ev.type === 'quiz_finish' || ev.type === 'simulado_finish'
                          ? '#e2c396'
                          : '#38bdf8';
                  return (
                    <div
                      key={ev.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        flexWrap: 'wrap',
                        padding: '0.65rem 0.9rem',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.03)',
                        borderLeft: `3px solid ${badgeColor}`
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <Activity size={14} color={badgeColor} />
                        <div>
                          <div style={{ fontSize: '0.83rem', fontWeight: 800, color: '#ffffff' }}>{ev.label}</div>
                          {ev.detail && <div style={{ fontSize: '0.73rem', color: '#9ca3af' }}>{ev.detail}</div>}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#9ca3af', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                        {formatDateBrFromIso(ev.timestampIso)} • {formatTimeHHMM(ev.timestampIso)}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* RODAPÉ COM EXPORTAÇÃO */}
        <div
          style={{
            padding: '0.85rem 1.35rem',
            background: 'rgba(8, 9, 13, 0.98)',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.65rem'
          }}
        >
          <span style={{ fontSize: '0.74rem', color: '#9ca3af', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <CheckCircle2 size={14} color="#4ade80" />
            Todo o seu tempo e histórico ficam salvos automaticamente na sua conta (local + nuvem).
          </span>

          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={handleCopyReport}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '9px',
                background: copied ? 'rgba(34, 197, 94, 0.25)' : 'rgba(201, 162, 107, 0.16)',
                border: copied ? '1px solid #22c55e' : '1px solid rgba(201, 162, 107, 0.45)',
                color: copied ? '#86efac' : '#e2c396',
                fontWeight: 900,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Copy size={14} />
              <span>{copied ? 'Relatório Copiado!' : 'Copiar p/ WhatsApp'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintReport}
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '9px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Printer size={14} />
              <span>Imprimir / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
