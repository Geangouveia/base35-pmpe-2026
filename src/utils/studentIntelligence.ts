/**
 * MOTOR DE INTELIGÊNCIA, EVOLUÇÃO/REGRESSÃO & DOMÍNIO DO ALUNO — BASE 35 PMPE
 * Consolida TUDO o que o aluno fez na plataforma:
 * - Diagnóstico de Tendência (Evoluindo Forte / Evoluindo / Estável / Regredindo / Iniciando)
 * - Questões e Matérias de Maior Sabedoria (Domínio) vs Pontos que Travam
 * - Raio-X 360° (Tempo, Questões, Simulados de Domingo, Caderno de Erros SRS, Caderno de Ouro, TAF IA, Velocidade AOCP)
 */

import type { CategoryId, PlayerStats, QuizQuestion } from '../types/game';
import { getLocalTodayDate, type LiveStudentTelemetry } from './platformTracker';
import { getUserQuestionHistory } from './questionHistoryManager';
import { getAllMistakes } from './errorNotebookManager';
import { getLocalBookmarks, getSubjectTimingMap } from './studyProFeatures';
import { getSundaySimuladoHistory, type SundaySimuladoAttempt } from './sundaySimuladoManager';
import { getLocalTafCoachData, computeReadinessAndPasses } from './tafAiCoach';

export const SUBJECT_META: Record<
  string,
  { name: string; shortName: string; block: string; color: string }
> = {
  portugues: { name: 'Língua Portuguesa', shortName: 'Português', block: 'Bloco I', color: '#e2c396' },
  historia_pe: { name: 'História de Pernambuco', shortName: 'História PE', block: 'Bloco I', color: '#f59e0b' },
  raciocinio: { name: 'Raciocínio Lógico (RLM)', shortName: 'RLM', block: 'Bloco II', color: '#ef4444' },
  informatica: { name: 'Noções de Informática', shortName: 'Informática', block: 'Bloco II', color: '#38bdf8' },
  constitucional: { name: 'Direito Constitucional', shortName: 'Constitucional', block: 'Bloco III', color: '#a855f7' },
  humanos_leis: { name: 'Direitos Humanos', shortName: 'Dir. Humanos', block: 'Bloco III', color: '#ec4899' },
  legislacao_extravagante: { name: 'Legislação Extravagante', shortName: 'Leg. Extravag.', block: 'Bloco III', color: '#22c55e' },
  legislacao_pmpe: { name: 'Legislação PMPE', shortName: 'Estatuto PMPE', block: 'Bloco III', color: '#14b8a6' }
};

export type TrendDirection = 'evolving_strong' | 'evolving' | 'stable' | 'regressing' | 'starting';

export interface EvolutionTrendVerdict {
  direction: TrendDirection;
  badge: string;
  headline: string;
  detail: string;
  deltaAccuracy: number; // recentAccuracy - baselineAccuracy
  recentAccuracy: number;
  previousAccuracy: number;
  recentQuestions: number;
  previousQuestions: number;
  color: string;
  bg: string;
  border: string;
  recommendedActionLabel: string;
  recommendedSubjectId?: CategoryId;
}

export interface SubjectMasteryItem {
  id: CategoryId;
  name: string;
  shortName: string;
  block: string;
  color: string;
  answered: number;
  correct: number;
  wrong: number;
  accuracy: number;
  bankTotal: number;
  uniqueAnsweredInBank: number;
  coveragePct: number;
  avgSecondsPerQuestion: number | null;
  tier: 'elite' | 'bom' | 'atencao' | 'critico' | 'nao_iniciada';
  tierLabel: string;
  wisdomScore: number; // Combina taxa de acerto + volume de questões resolvidas
}

export interface MasteredQuestionEntry {
  question: QuizQuestion;
  subjectName: string;
  subjectColor: string;
  hits: number;
  misses: number;
  streak: number;
  masteryPct: number;
  lastAnsweredAt?: string;
}

export interface StrugglingQuestionEntry {
  question: QuizQuestion;
  subjectName: string;
  subjectColor: string;
  failedCount: number;
  srsStage: 'learning' | 'reviewing' | 'mastered';
  isDueNow: boolean;
}

export interface DailyChartPoint {
  date: string;
  label: string;
  timeSeconds: number;
  questions: number;
  correct: number;
  wrong: number;
  accuracy: number | null;
  sessions: number;
}

export interface StudentIntelligenceReport {
  // Tendência Evoluindo vs Regredindo
  trend: EvolutionTrendVerdict;

  // Resumo Global
  totalTimeSeconds: number;
  timeTodaySeconds: number;
  avgDailySeconds: number;
  avgSessionSeconds: number;
  activeDaysCount: number;
  totalLogins: number;
  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;
  overallAccuracy: number;
  uniqueAnsweredCount: number;
  bankTotalCount: number;
  bankCoveragePct: number;
  avgSecondsPerQuestionOverall: number | null;
  streakDays: number;
  xp: number;
  level: number;

  // Sabedoria & Domínio por Matéria
  subjectsByMastery: SubjectMasteryItem[];
  topMasteredSubjects: SubjectMasteryItem[];
  weakestSubjects: SubjectMasteryItem[];
  strongestSubject: SubjectMasteryItem | null;
  weakestSubject: SubjectMasteryItem | null;

  // Questões reais dominadas vs travando
  masteredQuestions: MasteredQuestionEntry[];
  strugglingQuestions: StrugglingQuestionEntry[];
  totalMasteredCount: number;

  // Módulos & Raio-X 360° da Plataforma
  sundaySimulados: SundaySimuladoAttempt[];
  sundayBestPct: number;
  sundayAvgPct: number;
  sundayTrendDelta: number | null;
  mistakesTotal: number;
  mistakesMastered: number;
  mistakesPending: number;
  bookmarksCount: number;
  notesCount: number;
  tafCheckinsCount: number;
  tafReadinessPct: number | null;
  tafTestsPassed: number | null;

  // Gráficos & Logs
  last14Days: DailyChartPoint[];
  modulesSorted: Array<[string, number]>;
  totalModuleSecs: number;
  sessionLogs: NonNullable<LiveStudentTelemetry['sessionLogs']>;
  activityFeed: NonNullable<LiveStudentTelemetry['activityFeed']>;
}

function formatShortBr(yyyyMmDd: string): string {
  const parts = yyyyMmDd.split('-');
  if (parts.length !== 3) return yyyyMmDd;
  return `${parts[2]}/${parts[1]}`;
}

export function buildStudentIntelligenceReport(params: {
  userName: string;
  stats: PlayerStats;
  telemetry: LiveStudentTelemetry | null;
  allQuestions: QuizQuestion[];
}): StudentIntelligenceReport {
  const { userName, stats, telemetry, allQuestions } = params;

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

  // Histórico real por questão + caderno de erros + favoritos + tempo por matéria + simulados + TAF
  const qHistory = getUserQuestionHistory(userName);
  const mistakesMap = getAllMistakes(userName);
  const bookmarksMap = getLocalBookmarks(userName);
  const timingMap = getSubjectTimingMap(userName);
  const sundaySimulados = getSundaySimuladoHistory(userName);
  const tafData = getLocalTafCoachData(userName, 'male');

  // Index de questões por ID e contagem por matéria
  const qById = new Map<string, QuizQuestion>();
  const bankCountByCat: Record<string, number> = {};
  for (const q of allQuestions) {
    qById.set(q.id, q);
    bankCountByCat[q.categoryId] = (bankCountByCat[q.categoryId] || 0) + 1;
  }

  const answeredSet = new Set(qHistory.answeredIds);
  const uniqueByCat: Record<string, number> = {};
  for (const qId of answeredSet) {
    const q = qById.get(qId);
    if (q) {
      uniqueByCat[q.categoryId] = (uniqueByCat[q.categoryId] || 0) + 1;
    }
  }

  // Últimos 14 dias corridos (com % de acertos diário para enxergar evolução/regressão)
  const last14Days: DailyChartPoint[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const isoKey = getLocalTodayDate(d);
    const bucket = dailyMap[isoKey];
    const isToday = i === 0;
    const questions = Math.max(bucket?.questionsAnswered || 0, isToday ? (telemetry?.questionsToday || 0) : 0);
    const correct = Math.max(bucket?.correctAnswers || 0, isToday ? (telemetry?.correctToday || 0) : 0);
    const wrong = Math.max(0, questions - correct);
    last14Days.push({
      date: isoKey,
      label: formatShortBr(isoKey),
      timeSeconds: Math.max(bucket?.timeSeconds || 0, isToday ? timeTodaySeconds : 0),
      questions,
      correct,
      wrong,
      accuracy: questions > 0 ? Math.round((correct / questions) * 100) : null,
      sessions: bucket?.sessionsCount || (isToday && sessionLogs.length > 0 ? 1 : 0)
    });
  }

  // Cálculo de Evolução vs Regressão (compara período recente com anterior — dias ou sessões!)
  const activeQuizDays = last14Days.filter((d) => d.questions > 0);
  let recentQuestions = 0;
  let recentCorrect = 0;
  let previousQuestions = 0;
  let previousCorrect = 0;

  if (activeQuizDays.length >= 2) {
    const splitIdx = Math.ceil(activeQuizDays.length / 2);
    const prevSlice = activeQuizDays.slice(0, splitIdx);
    const recSlice = activeQuizDays.slice(splitIdx);
    for (const d of prevSlice) {
      previousQuestions += d.questions;
      previousCorrect += d.correct;
    }
    for (const d of recSlice) {
      recentQuestions += d.questions;
      recentCorrect += d.correct;
    }
  } else if (sessionLogs.filter((s) => s.questionsAnswered > 0).length >= 2) {
    const qSessions = [...sessionLogs].filter((s) => s.questionsAnswered > 0).reverse();
    const splitIdx = Math.ceil(qSessions.length / 2);
    for (const s of qSessions.slice(0, splitIdx)) {
      previousQuestions += s.questionsAnswered;
      previousCorrect += s.correctAnswers;
    }
    for (const s of qSessions.slice(splitIdx)) {
      recentQuestions += s.questionsAnswered;
      recentCorrect += s.correctAnswers;
    }
  } else if ((telemetry?.questionsToday || 0) > 0 && totalAnswered > (telemetry?.questionsToday || 0)) {
    recentQuestions = telemetry?.questionsToday || 0;
    recentCorrect = telemetry?.correctToday || 0;
    previousQuestions = Math.max(1, totalAnswered - recentQuestions);
    previousCorrect = Math.max(0, totalCorrect - recentCorrect);
  } else {
    recentQuestions = totalAnswered;
    recentCorrect = totalCorrect;
  }

  const recentAccuracy = recentQuestions > 0 ? Math.round((recentCorrect / recentQuestions) * 100) : overallAccuracy;
  const previousAccuracy = previousQuestions > 0 ? Math.round((previousCorrect / previousQuestions) * 100) : recentAccuracy;
  const deltaAccuracy = previousQuestions > 0 ? recentAccuracy - previousAccuracy : 0;

  // Análise das 8 disciplinas por Sabedoria / Domínio
  const subjectIds = Object.keys(SUBJECT_META) as CategoryId[];
  const subjectsList: SubjectMasteryItem[] = subjectIds.map((id) => {
    const meta = SUBJECT_META[id];
    const st = telemetry?.subjectStats?.[id];
    const answered = st?.answered || 0;
    const correct = st?.correct || 0;
    const wrong = Math.max(0, answered - correct);
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const bankTotal = bankCountByCat[id] || 0;
    const uniqueAnsweredInBank = uniqueByCat[id] || 0;
    const coveragePct = bankTotal > 0 ? Math.min(100, Math.round((uniqueAnsweredInBank / bankTotal) * 100)) : 0;

    const timing = timingMap[id];
    const avgSecondsPerQuestion =
      timing && timing.answeredCount > 0 ? Math.round(timing.totalSeconds / timing.answeredCount) : null;

    let tier: SubjectMasteryItem['tier'] = 'nao_iniciada';
    let tierLabel = 'Não iniciada';
    if (answered > 0) {
      if (accuracy >= 80) {
        tier = 'elite';
        tierLabel = '🏆 Domínio Elite';
      } else if (accuracy >= 65) {
        tier = 'bom';
        tierLabel = '💪 Bom Domínio';
      } else if (accuracy >= 50) {
        tier = 'atencao';
        tierLabel = '⚠️ Zona de Atenção';
      } else {
        tier = 'critico';
        tierLabel = '🚨 Ponto Crítico';
      }
    }

    // Score de sabedoria pondera taxa de acerto + experiência prática (volume)
    const confidenceWeight = Math.min(1, answered / 12);
    const wisdomScore = answered > 0 ? Math.round(accuracy * (0.65 + 0.35 * confidenceWeight)) : 0;

    return {
      id,
      name: meta.name,
      shortName: meta.shortName,
      block: meta.block,
      color: meta.color,
      answered,
      correct,
      wrong,
      accuracy,
      bankTotal,
      uniqueAnsweredInBank,
      coveragePct,
      avgSecondsPerQuestion,
      tier,
      tierLabel,
      wisdomScore
    };
  });

  const subjectsByMastery = [...subjectsList].sort(
    (a, b) => b.wisdomScore - a.wisdomScore || b.accuracy - a.accuracy || b.answered - a.answered
  );
  const studiedSubjects = subjectsList.filter((s) => s.answered > 0);
  const topMasteredSubjects = [...studiedSubjects]
    .sort((a, b) => b.wisdomScore - a.wisdomScore || b.accuracy - a.accuracy)
    .slice(0, 3);
  const weakestSubjects = [...studiedSubjects]
    .sort((a, b) => a.accuracy - b.accuracy || b.wrong - a.wrong)
    .slice(0, 3);

  const strongestSubject = topMasteredSubjects[0] || null;
  const weakestSubject = weakestSubjects[0] || null;

  // Veredicto de Tendência (Evoluindo vs Regredindo)
  let trend: EvolutionTrendVerdict;
  if (totalAnswered < 5 || previousQuestions === 0) {
    trend = {
      direction: 'starting',
      badge: '🌱 BASE EM FORMAÇÃO',
      headline:
        totalAnswered === 0
          ? 'Resolva suas primeiras questões para ligar o Radar de Evolução!'
          : `Você já respondeu ${totalAnswered} questão(ões) (${overallAccuracy}% de acerto). Continue por 2 dias/sessões para medir sua curva!`,
      detail:
        'A plataforma compara automaticamente seu aproveitamento recente com seu histórico anterior para avisar na hora se você está evoluindo ou regredindo.',
      deltaAccuracy: 0,
      recentAccuracy,
      previousAccuracy,
      recentQuestions,
      previousQuestions,
      color: '#38bdf8',
      bg: 'linear-gradient(135deg, rgba(56, 189, 248, 0.14), rgba(10, 14, 22, 0.96))',
      border: 'rgba(56, 189, 248, 0.42)',
      recommendedActionLabel: 'Iniciar Bateria de Questões Agora',
      recommendedSubjectId: weakestSubject?.id || 'portugues'
    };
  } else if (deltaAccuracy >= 6) {
    trend = {
      direction: 'evolving_strong',
      badge: `🚀 EVOLUINDO FORTE (+${deltaAccuracy}%)`,
      headline: `Seu aproveitamento saltou de ${previousAccuracy}% para ${recentAccuracy}% nos últimos treinos!`,
      detail: strongestSubject
        ? `Ritmo excelente de aprovação! Sua maior sabedoria está em ${strongestSubject.name} (${strongestSubject.accuracy}%).${weakestSubject && weakestSubject.id !== strongestSubject.id ? ` Para subir ainda mais a nota, ataque ${weakestSubject.name} (${weakestSubject.accuracy}%).` : ''}`
        : 'Continue mantendo essa constância diária para consolidar a vaga na PMPE!',
      deltaAccuracy,
      recentAccuracy,
      previousAccuracy,
      recentQuestions,
      previousQuestions,
      color: '#4ade80',
      bg: 'linear-gradient(135deg, rgba(34, 197, 94, 0.18), rgba(10, 15, 22, 0.96))',
      border: 'rgba(34, 197, 94, 0.48)',
      recommendedActionLabel: weakestSubject ? `Reforçar ${weakestSubject.shortName}` : 'Manter Ritmo Forte',
      recommendedSubjectId: weakestSubject?.id
    };
  } else if (deltaAccuracy >= 2) {
    trend = {
      direction: 'evolving',
      badge: `📈 EM EVOLUÇÃO (+${deltaAccuracy}%)`,
      headline: `Você está subindo! Passou de ${previousAccuracy}% para ${recentAccuracy}% de acerto.`,
      detail: weakestSubject
        ? `Tendência positiva confirmada. O próximo salto grande da sua nota está em ${weakestSubject.name} (${weakestSubject.accuracy}%).`
        : 'Tendência positiva confirmada! Continue resolvendo questões comentadas todos os dias.',
      deltaAccuracy,
      recentAccuracy,
      previousAccuracy,
      recentQuestions,
      previousQuestions,
      color: '#86efac',
      bg: 'linear-gradient(135deg, rgba(34, 197, 94, 0.13), rgba(10, 15, 22, 0.96))',
      border: 'rgba(34, 197, 94, 0.38)',
      recommendedActionLabel: weakestSubject ? `Atacar ${weakestSubject.shortName}` : 'Fazer Nova Bateria',
      recommendedSubjectId: weakestSubject?.id
    };
  } else if (deltaAccuracy <= -4) {
    trend = {
      direction: 'regressing',
      badge: `📉 REGREDINDO (${deltaAccuracy}%) — ALERTA`,
      headline: `Atenção: seu acerto caiu de ${previousAccuracy}% para ${recentAccuracy}% nos últimos treinos!`,
      detail: weakestSubject
        ? `Detectamos queda de rendimento! O maior dreno de pontos agora é ${weakestSubject.name} (${weakestSubject.accuracy}%). Faça uma revisão focada no Caderno de Erros ou Bateria Relâmpago para virar esse jogo hoje mesmo.`
        : 'Detectamos queda de rendimento recente. Revise suas questões erradas e leia os comentários com calma para recuperar a curva de subida.',
      deltaAccuracy,
      recentAccuracy,
      previousAccuracy,
      recentQuestions,
      previousQuestions,
      color: '#f87171',
      bg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.18), rgba(14, 11, 16, 0.96))',
      border: 'rgba(239, 68, 68, 0.5)',
      recommendedActionLabel: weakestSubject
        ? `Recuperar em ${weakestSubject.shortName} Agora`
        : 'Virar o Jogo (Bateria Pontos Fracos)',
      recommendedSubjectId: weakestSubject?.id
    };
  } else {
    trend = {
      direction: 'stable',
      badge: `⚖️ ESTÁVEL (${deltaAccuracy >= 0 ? `+${deltaAccuracy}` : deltaAccuracy}%)`,
      headline: `Seu desempenho está estável em ${recentAccuracy}% (antes: ${previousAccuracy}%).`,
      detail:
        recentAccuracy >= 80
          ? 'Você mantém um patamar alto de aprovação! Agora expanda cobertura nas matérias menos respondidas para blindar a nota.'
          : weakestSubject
            ? `Você entrou em platô nos ${recentAccuracy}%. Para voltar a subir, mude o estímulo atacando ${weakestSubject.name} (${weakestSubject.accuracy}%) e revisando os erros!`
            : 'Para sair do platô, alterne entre questões inéditas e revisão dos erros comentados.',
      deltaAccuracy,
      recentAccuracy,
      previousAccuracy,
      recentQuestions,
      previousQuestions,
      color: '#fbbf24',
      bg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(12, 13, 19, 0.96))',
      border: 'rgba(245, 158, 11, 0.44)',
      recommendedActionLabel: weakestSubject ? `Quebrar Platô em ${weakestSubject.shortName}` : 'Treinar Pontos Fracos',
      recommendedSubjectId: weakestSubject?.id
    };
  }

  // Questões que o aluno MAIS DOMINA (Maior Sabedoria)
  const wrongSet = new Set(qHistory.wrongIds);
  const perQ = qHistory.perQuestion || {};
  const masteredQuestions: MasteredQuestionEntry[] = [];

  for (const qId of qHistory.correctIds) {
    if (wrongSet.has(qId)) continue;
    const q = qById.get(qId);
    if (!q) continue;
    const counter = perQ[qId];
    const hits = counter?.hits || 1;
    const misses = counter?.misses || 0;
    const streak = counter?.streak || 1;
    const masteryPct = Math.round((hits / Math.max(1, hits + misses)) * 100);
    const meta = SUBJECT_META[q.categoryId];
    masteredQuestions.push({
      question: q,
      subjectName: meta?.name || q.categoryId,
      subjectColor: meta?.color || '#c9a26b',
      hits,
      misses,
      streak,
      masteryPct,
      lastAnsweredAt: counter?.lastAnsweredAt
    });
  }

  masteredQuestions.sort(
    (a, b) =>
      b.streak - a.streak ||
      b.hits - a.hits ||
      b.masteryPct - a.masteryPct ||
      (b.lastAnsweredAt || '').localeCompare(a.lastAnsweredAt || '')
  );

  // Questões que estão travando o aluno (Erros pendentes)
  const nowMs = Date.now();
  const strugglingQuestions: StrugglingQuestionEntry[] = [];
  const seenStruggling = new Set<string>();

  for (const rec of Object.values(mistakesMap)) {
    if (rec.isResolved) continue;
    const q = qById.get(rec.questionId);
    if (!q) continue;
    seenStruggling.add(rec.questionId);
    const meta = SUBJECT_META[q.categoryId];
    strugglingQuestions.push({
      question: q,
      subjectName: meta?.name || q.categoryId,
      subjectColor: meta?.color || '#f87171',
      failedCount: rec.failedCount,
      srsStage: rec.srsStage,
      isDueNow: new Date(rec.nextReviewDate).getTime() <= nowMs
    });
  }

  for (const qId of qHistory.wrongIds) {
    if (seenStruggling.has(qId)) continue;
    const q = qById.get(qId);
    if (!q) continue;
    const meta = SUBJECT_META[q.categoryId];
    strugglingQuestions.push({
      question: q,
      subjectName: meta?.name || q.categoryId,
      subjectColor: meta?.color || '#f87171',
      failedCount: perQ[qId]?.misses || 1,
      srsStage: 'learning',
      isDueNow: true
    });
  }

  strugglingQuestions.sort((a, b) => b.failedCount - a.failedCount || Number(b.isDueNow) - Number(a.isDueNow));

  // Estatísticas auxiliares 360°
  const activeDaysCount = Math.max(
    1,
    Object.values(dailyMap).filter((d) => (d.timeSeconds || 0) > 0 || (d.questionsAnswered || 0) > 0).length
  );
  const avgDailySeconds = Math.round(totalTimeSeconds / activeDaysCount);
  const totalLogins = Math.max(telemetry?.totalLoginsCount || 0, sessionLogs.length, 1);
  const avgSessionSeconds = Math.round(totalTimeSeconds / totalLogins);

  const modulesSorted = Object.entries(moduleMap)
    .filter(([, secs]) => secs > 0)
    .sort((a, b) => b[1] - a[1]);
  const totalModuleSecs = modulesSorted.reduce((acc, [, s]) => acc + s, 0) || 1;

  // Velocidade global AOCP
  let timingTotalSecs = 0;
  let timingTotalQ = 0;
  for (const t of Object.values(timingMap)) {
    timingTotalSecs += t.totalSeconds || 0;
    timingTotalQ += t.answeredCount || 0;
  }
  const avgSecondsPerQuestionOverall = timingTotalQ > 0 ? Math.round(timingTotalSecs / timingTotalQ) : null;

  // Simulados de Domingo
  const sundayBestPct = sundaySimulados.reduce((best, s) => Math.max(best, s.percentage || 0), 0);
  const sundayAvgPct =
    sundaySimulados.length > 0
      ? Math.round(sundaySimulados.reduce((sum, s) => sum + (s.percentage || 0), 0) / sundaySimulados.length)
      : 0;
  const sundayTrendDelta =
    sundaySimulados.length >= 2
      ? Math.round((sundaySimulados[0].percentage || 0) - (sundaySimulados[1].percentage || 0))
      : null;

  // Caderno de Erros & Ouro
  const allMistakesList = Object.values(mistakesMap);
  const mistakesTotal = allMistakesList.length;
  const mistakesMastered = allMistakesList.filter((m) => m.isResolved || m.srsStage === 'mastered').length;
  const mistakesPending = Math.max(0, mistakesTotal - mistakesMastered);

  const bookmarksList = Object.values(bookmarksMap);
  const bookmarksCount = bookmarksList.length;
  const notesCount = bookmarksList.filter((b) => Boolean(b.note && b.note.trim())).length;

  // TAF IA Coach
  const tafCheckinsCount = tafData.history.length;
  let tafReadinessPct: number | null = null;
  let tafTestsPassed: number | null = null;
  if (tafData.history.length > 0) {
    const lastTaf = tafData.history[tafData.history.length - 1];
    const calc = computeReadinessAndPasses(lastTaf, tafData.profile.gender);
    tafReadinessPct = calc.readinessScore;
    tafTestsPassed = calc.testsPassed;
  }

  const bankTotalCount = allQuestions.length;
  const uniqueAnsweredCount = answeredSet.size;
  const bankCoveragePct = bankTotalCount > 0 ? Math.min(100, Math.round((uniqueAnsweredCount / bankTotalCount) * 100)) : 0;

  return {
    trend,
    totalTimeSeconds,
    timeTodaySeconds,
    avgDailySeconds,
    avgSessionSeconds,
    activeDaysCount,
    totalLogins,
    totalAnswered,
    totalCorrect,
    totalWrong,
    overallAccuracy,
    uniqueAnsweredCount,
    bankTotalCount,
    bankCoveragePct,
    avgSecondsPerQuestionOverall,
    streakDays: stats.streakDays || 1,
    xp: stats.xp || 0,
    level: stats.level || 1,
    subjectsByMastery,
    topMasteredSubjects,
    weakestSubjects,
    strongestSubject,
    weakestSubject,
    masteredQuestions,
    strugglingQuestions,
    totalMasteredCount: masteredQuestions.length,
    sundaySimulados,
    sundayBestPct,
    sundayAvgPct,
    sundayTrendDelta,
    mistakesTotal,
    mistakesMastered,
    mistakesPending,
    bookmarksCount,
    notesCount,
    tafCheckinsCount,
    tafReadinessPct,
    tafTestsPassed,
    last14Days,
    modulesSorted,
    totalModuleSecs,
    sessionLogs,
    activityFeed
  };
}
