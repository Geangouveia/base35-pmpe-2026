/**
 * MISSÕES DIÁRIAS DO SARGENTO BASE 35 (FEATURE #11)
 * Gera automaticamente 3 ordens diárias determinísticas por aluno e data,
 * rastreia progresso em tempo real (questões, matéria foco, minutos de estudo, SRS/Lei Seca)
 * e entrega bônus de XP + reconhecimento seco ao fechar o dia 3/3!
 */

import type { CategoryId } from '../types/game';
import { getLocalTodayDate } from './platformTracker';

export type DailyMissionType =
  | 'answer_any'
  | 'correct_subject'
  | 'study_minutes'
  | 'review_or_traps';

export interface DailyMissionItem {
  id: string;
  type: DailyMissionType;
  title: string;
  subtitle: string;
  target: number;
  progress: number;
  xpReward: number;
  categoryId?: CategoryId;
  completed: boolean;
  claimed: boolean;
}

export interface DailyMissionsState {
  date: string;
  missions: DailyMissionItem[];
  allCompletedBonusClaimed: boolean;
}

const FOCUS_SUBJECTS: Array<{ id: CategoryId; name: string }> = [
  { id: 'constitucional', name: 'Direito Constitucional' },
  { id: 'portugues', name: 'Língua Portuguesa' },
  { id: 'raciocinio', name: 'Raciocínio Lógico (RLM)' },
  { id: 'legislacao_pmpe', name: 'Estatuto / Leg. PMPE' },
  { id: 'legislacao_extravagante', name: 'Legislação Extravagante' },
  { id: 'historia_pe', name: 'História de Pernambuco' },
  { id: 'informatica', name: 'Informática' },
  { id: 'humanos_leis', name: 'Direitos Humanos' }
];

function getStorageKey(userName: string): string {
  const safe = (userName || 'guest').trim().toLowerCase().replace(/\s+/g, '_');
  return `base35_daily_missions_v1_${safe}`;
}

function deterministicSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildFreshDayMissions(userName: string, date: string): DailyMissionsState {
  const seed = deterministicSeed(`${userName.toLowerCase()}__${date}`);
  const focusSubject = FOCUS_SUBJECTS[seed % FOCUS_SUBJECTS.length];
  const anyTarget = [12, 15, 20][seed % 3];
  const subjectTarget = [6, 8, 10][(seed >> 2) % 3];
  const useTimeMission = (seed % 2) === 0;

  const thirdMission: DailyMissionItem = useTimeMission
    ? {
        id: `${date}_time`,
        type: 'study_minutes',
        title: 'Vigília de Quartel (15 min)',
        subtitle: 'Permaneça ativo estudando na plataforma por pelo menos 15 minutos hoje',
        target: 15,
        progress: 0,
        xpReward: 90,
        completed: false,
        claimed: false
      }
    : {
        id: `${date}_srs`,
        type: 'review_or_traps',
        title: 'Desarmar 5 Erros ou Pegadinhas',
        subtitle: 'Resolva 5 itens no Caderno de Erros (SRS) ou no Bate-Pronto de Lei Seca',
        target: 5,
        progress: 0,
        xpReward: 100,
        completed: false,
        claimed: false
      };

  return {
    date,
    missions: [
      {
        id: `${date}_any`,
        type: 'answer_any',
        title: `Disparar ${anyTarget} Questões Hoje`,
        subtitle: 'Resolva questões em qualquer modo tático (Simulado, Sobrevivência ou Duelo)',
        target: anyTarget,
        progress: 0,
        xpReward: 80,
        completed: false,
        claimed: false
      },
      {
        id: `${date}_subj`,
        type: 'correct_subject',
        title: `Acertar ${subjectTarget} de ${focusSubject.name}`,
        subtitle: `Ordem tática do dia: foque acertos reais em ${focusSubject.name}`,
        target: subjectTarget,
        progress: 0,
        xpReward: 110,
        categoryId: focusSubject.id,
        completed: false,
        claimed: false
      },
      thirdMission
    ],
    allCompletedBonusClaimed: false
  };
}

export function getDailyMissions(userName: string | null | undefined, studyMinutesToday = 0): DailyMissionsState {
  const today = getLocalTodayDate();
  if (!userName) return buildFreshDayMissions('guest', today);

  let state: DailyMissionsState | null = null;
  try {
    const raw = localStorage.getItem(getStorageKey(userName));
    if (raw) {
      const parsed = JSON.parse(raw) as DailyMissionsState;
      if (parsed && parsed.date === today && Array.isArray(parsed.missions) && parsed.missions.length === 3) {
        state = parsed;
      }
    }
  } catch {
    // fallback
  }

  if (!state) {
    state = buildFreshDayMissions(userName, today);
  }

  // Sincroniza minutos estudados hoje automaticamente na missão de tempo
  let changed = false;
  for (const m of state.missions) {
    if (m.type === 'study_minutes' && studyMinutesToday > m.progress) {
      m.progress = Math.min(m.target, studyMinutesToday);
      if (m.progress >= m.target && !m.completed) {
        m.completed = true;
      }
      changed = true;
    }
  }

  if (changed) {
    saveDailyMissions(userName, state);
  }
  return state;
}

function saveDailyMissions(userName: string, state: DailyMissionsState): void {
  try {
    localStorage.setItem(getStorageKey(userName), JSON.stringify(state));
  } catch {
    // fallback
  }
}

/**
 * Atualiza progresso das Missões Diárias após uma questão, revisão SRS ou pegadinha Lei Seca.
 * Retorna XP recém-ganho se alguma missão (ou combo 3/3) acabou de ser cumprida!
 */
export function recordDailyMissionProgress(
  userName: string | null | undefined,
  event: {
    kind: 'question' | 'review_or_trap' | 'study_minutes';
    isCorrect?: boolean;
    categoryId?: string;
    minutesToday?: number;
  }
): {
  state: DailyMissionsState;
  newlyCompleted: DailyMissionItem[];
  allThreeJustCompleted: boolean;
  xpAwarded: number;
} {
  const state = getDailyMissions(userName, event.minutesToday || 0);
  if (!userName) {
    return { state, newlyCompleted: [], allThreeJustCompleted: false, xpAwarded: 0 };
  }

  const newlyCompleted: DailyMissionItem[] = [];
  let xpAwarded = 0;

  for (const m of state.missions) {
    const wasCompleted = m.completed;
    if (event.kind === 'question') {
      if (m.type === 'answer_any') {
        m.progress = Math.min(m.target, m.progress + 1);
      } else if (m.type === 'correct_subject' && event.isCorrect && event.categoryId === m.categoryId) {
        m.progress = Math.min(m.target, m.progress + 1);
      }
    } else if (event.kind === 'review_or_trap' && m.type === 'review_or_traps') {
      m.progress = Math.min(m.target, m.progress + 1);
    } else if (event.kind === 'study_minutes' && m.type === 'study_minutes' && typeof event.minutesToday === 'number') {
      m.progress = Math.min(m.target, Math.max(m.progress, event.minutesToday));
    }

    if (!wasCompleted && m.progress >= m.target) {
      m.completed = true;
      m.claimed = true;
      xpAwarded += m.xpReward;
      newlyCompleted.push(m);
    }
  }

  let allThreeJustCompleted = false;
  if (!state.allCompletedBonusClaimed && state.missions.every((m) => m.completed)) {
    state.allCompletedBonusClaimed = true;
    allThreeJustCompleted = true;
    xpAwarded += 250;
  }

  saveDailyMissions(userName, state);
  return { state, newlyCompleted, allThreeJustCompleted, xpAwarded };
}
