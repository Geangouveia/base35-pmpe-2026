/**
 * HISTÓRICO INTELIGENTE DE QUESTÕES & MONTADOR DE BATERIA RELÂMPAGO (FEATURE #10)
 * - Rastreia por aluno quais questões já foram respondidas, acertadas e erradas.
 * - Alimenta os filtros: "Só Inéditas", "Só que Errei" e "Bateria Relâmpago (10Q Pontos Fracos)".
 */

import type { CategoryId, QuizQuestion } from '../types/game';
import { getLocalLiveTelemetry } from './platformTracker';

export interface QuestionMasteryCounter {
  hits: number;
  misses: number;
  streak: number;
  lastAnsweredAt: string;
}

export interface QuestionHistoryMap {
  answeredIds: string[];
  correctIds: string[];
  wrongIds: string[];
  perQuestion?: Record<string, QuestionMasteryCounter>;
}

function getHistoryStorageKey(userName: string): string {
  const safe = (userName || 'guest').trim().toLowerCase().replace(/\s+/g, '_');
  return `base35_q_history_v1_${safe}`;
}

export function getUserQuestionHistory(userName: string | null | undefined): QuestionHistoryMap {
  if (!userName) return { answeredIds: [], correctIds: [], wrongIds: [] };
  try {
    const raw = localStorage.getItem(getHistoryStorageKey(userName));
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        answeredIds: Array.isArray(parsed.answeredIds) ? parsed.answeredIds : [],
        correctIds: Array.isArray(parsed.correctIds) ? parsed.correctIds : [],
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        perQuestion: parsed.perQuestion && typeof parsed.perQuestion === 'object' ? parsed.perQuestion : {}
      };
    }
  } catch {
    // fallback
  }
  return { answeredIds: [], correctIds: [], wrongIds: [], perQuestion: {} };
}

export function recordQuestionHistoryAnswer(
  userName: string | null | undefined,
  questionId: string | undefined,
  isCorrect: boolean
): QuestionHistoryMap {
  if (!userName || !questionId) return getUserQuestionHistory(userName);
  const current = getUserQuestionHistory(userName);

  const answeredSet = new Set(current.answeredIds);
  const correctSet = new Set(current.correctIds);
  const wrongSet = new Set(current.wrongIds);
  const perQuestion: Record<string, QuestionMasteryCounter> = { ...(current.perQuestion || {}) };
  const prevQ = perQuestion[questionId] || { hits: 0, misses: 0, streak: 0, lastAnsweredAt: '' };
  const nowIso = new Date().toISOString();

  answeredSet.add(questionId);
  if (isCorrect) {
    correctSet.add(questionId);
    wrongSet.delete(questionId);
    perQuestion[questionId] = {
      hits: prevQ.hits + 1,
      misses: prevQ.misses,
      streak: prevQ.streak + 1,
      lastAnsweredAt: nowIso
    };
  } else {
    wrongSet.add(questionId);
    perQuestion[questionId] = {
      hits: prevQ.hits,
      misses: prevQ.misses + 1,
      streak: 0,
      lastAnsweredAt: nowIso
    };
  }

  const next: QuestionHistoryMap = {
    answeredIds: Array.from(answeredSet),
    correctIds: Array.from(correctSet),
    wrongIds: Array.from(wrongSet),
    perQuestion
  };

  try {
    localStorage.setItem(getHistoryStorageKey(userName), JSON.stringify(next));
  } catch {
    // fallback
  }
  return next;
}

export interface WeakSubjectSummary {
  categoryId: CategoryId;
  label: string;
  accuracy: number;
  answered: number;
}

const SUBJECT_LABELS: Record<string, string> = {
  portugues: 'Língua Portuguesa',
  historia_pe: 'História de Pernambuco',
  raciocinio: 'Raciocínio Lógico (RLM)',
  informatica: 'Informática',
  constitucional: 'Direito Constitucional',
  humanos_leis: 'Direitos Humanos',
  legislacao_extravagante: 'Legislação Extravagante',
  legislacao_pmpe: 'Estatuto / Leg. PMPE'
};

/**
 * Identifica as 3 matérias com menor taxa de acerto do aluno para montar a Bateria Relâmpago (10Q)
 */
export function getWeakestSubjectsForUser(userName: string | null | undefined): WeakSubjectSummary[] {
  const defaultOrder: CategoryId[] = ['raciocinio', 'constitucional', 'portugues'];
  if (!userName) {
    return defaultOrder.map((id) => ({
      categoryId: id,
      label: SUBJECT_LABELS[id] || id,
      accuracy: 0,
      answered: 0
    }));
  }

  const tel = getLocalLiveTelemetry(userName);
  const statsEntries = Object.entries(tel.subjectStats || {})
    .filter(([, s]) => s && s.answered > 0)
    .map(([catId, s]) => ({
      categoryId: catId as CategoryId,
      label: SUBJECT_LABELS[catId] || catId,
      accuracy: Math.round((s.correct / Math.max(1, s.answered)) * 100),
      answered: s.answered
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.answered - a.answered);

  if (statsEntries.length >= 3) {
    return statsEntries.slice(0, 3);
  }

  const pickedIds = new Set(statsEntries.map((s) => s.categoryId));
  const fallbackPool: CategoryId[] = [
    'raciocinio',
    'constitucional',
    'portugues',
    'legislacao_extravagante',
    'legislacao_pmpe',
    'historia_pe',
    'informatica',
    'humanos_leis'
  ];

  for (const cat of fallbackPool) {
    if (statsEntries.length >= 3) break;
    if (!pickedIds.has(cat)) {
      statsEntries.push({
        categoryId: cat,
        label: SUBJECT_LABELS[cat] || cat,
        accuracy: 0,
        answered: 0
      });
      pickedIds.add(cat);
    }
  }

  return statsEntries.slice(0, 3);
}

/**
 * Monta uma bateria cirúrgica de 10 questões focadas nos 3 pontos fracos do aluno
 * (priorizando questões ainda inéditas ou erradas anteriormente!)
 */
export function buildWeakPointsBlitz(
  userName: string | null | undefined,
  pool: QuizQuestion[],
  size = 10
): { questions: QuizQuestion[]; weakSubjects: WeakSubjectSummary[] } {
  const weakSubjects = getWeakestSubjectsForUser(userName);
  const weakIds = new Set(weakSubjects.map((w) => w.categoryId));
  const history = getUserQuestionHistory(userName);
  const wrongSet = new Set(history.wrongIds);
  const answeredSet = new Set(history.answeredIds);

  const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);

  const weakPool = pool.filter((q) => weakIds.has(q.categoryId));
  const wrongWeak = shuffle(weakPool.filter((q) => wrongSet.has(q.id)));
  const unseenWeak = shuffle(weakPool.filter((q) => !answeredSet.has(q.id)));
  const otherWeak = shuffle(weakPool.filter((q) => answeredSet.has(q.id) && !wrongSet.has(q.id)));
  const restPool = shuffle(pool.filter((q) => !weakIds.has(q.categoryId)));

  const ordered = [...wrongWeak, ...unseenWeak, ...otherWeak, ...restPool];
  const uniquePicked: QuizQuestion[] = [];
  const seen = new Set<string>();

  for (const q of ordered) {
    if (uniquePicked.length >= size) break;
    if (!seen.has(q.id)) {
      seen.add(q.id);
      uniquePicked.push(q);
    }
  }

  return { questions: uniquePicked, weakSubjects };
}
