/**
 * GERADOR AUTOMÁTICO DE SIMULADO INÉDITO TODO DOMINGO • BASE 35 (PMPE 2026 / AOCP)
 *
 * Como funciona:
 * 1. Todo domingo às 00:00 (horário local), libera automaticamente uma NOVA edição oficial
 *    com 60 questões balanceadas nos 3 Blocos do Edital PMPE (20Q Bloco I, 20Q Bloco II, 20Q Bloco III).
 * 2. Usa gerador pseudoaleatório determinístico (mulberry32) semeado pela data do domingo:
 *    todos os alunos do pelotão recebem exatamente o MESMO simulado inédito naquele domingo!
 * 3. Mantém histórico das questões usadas nos domingos anteriores para evitar repetição
 *    de um domingo para o outro, além de salvar o boletim de cada edição concluída.
 */

import type { QuizQuestion } from '../types/game';
import { normalizeUserName, recordStudentSundaySummary } from './authManager';

const USED_IDS_KEY = 'base35_sunday_simulado_used_ids_v1';
const HISTORY_KEY_PREFIX = 'base35_sunday_simulado_history_';
const DRAFT_KEY_PREFIX = 'base35_sunday_simulado_draft_';
const CLOUD_BUCKET_ID = 'NdxEHuePZcZiBQmK9oR99o';
const CLOUD_API_BASE = `https://kvdb.io/${CLOUD_BUCKET_ID}`;
const EPOCH_SUNDAY_MS = new Date(2026, 0, 4, 0, 0, 0, 0).getTime(); // 04/01/2026 (1º domingo de 2026)

export interface SundayEditionInfo {
  editionId: string;         // Ex: "domingo_2026-12-20"
  editionNumber: number;     // Ex: 51
  sundayDateStr: string;     // Ex: "20/12/2026"
  nextSundayDateStr: string; // Ex: "27/12/2026"
  isSundayToday: boolean;
  msUntilNextSunday: number;
  countdownLabel: string;
}

export interface SundaySimuladoAttempt {
  editionId: string;
  editionNumber: number;
  sundayDateStr: string;
  extraRound: number;
  correctCount: number;
  totalCount: number;
  percentage: number;
  bloco1Correct: number;
  bloco2Correct: number;
  bloco3Correct: number;
  passedAllRules: boolean;
  finishedAt: string;
  timeSpentSeconds?: number;
  examMode?: 'oficial' | 'interativo';
  subjectBreakdown?: Record<string, { correct: number; total: number }>;
}

export interface SundayExamDraft {
  editionId: string;
  extraRound: number;
  answers: Record<number, number>;
  currentIdx: number;
  secondsRemaining: number;
  flaggedIndices: number[];
  examMode: 'oficial' | 'interativo';
  savedAt: string;
}

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  const rand = mulberry32(hashSeed(seedStr));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatDateBr(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function formatDateIso(d: Date): string {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${yyyy}-${mm}-${dd}`;
}

export function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h ${mins}min`;
  return `${hours}h ${mins}min`;
}

export function getCurrentSundayEditionInfo(now: Date = new Date()): SundayEditionInfo {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  const dayOfWeek = startOfToday.getDay(); // 0 = Domingo

  // Domingo da semana atual (se hoje for domingo, é hoje mesmo!)
  const activeSunday = new Date(startOfToday);
  activeSunday.setDate(startOfToday.getDate() - dayOfWeek);

  // Próximo domingo às 00:00
  const nextSunday = new Date(activeSunday);
  nextSunday.setDate(activeSunday.getDate() + 7);

  const diffWeeks = Math.floor((activeSunday.getTime() - EPOCH_SUNDAY_MS) / (7 * 86400 * 1000));
  const editionNumber = Math.max(1, diffWeeks + 1);
  const msUntilNextSunday = Math.max(0, nextSunday.getTime() - now.getTime());

  return {
    editionId: `domingo_${formatDateIso(activeSunday)}`,
    editionNumber,
    sundayDateStr: formatDateBr(activeSunday),
    nextSundayDateStr: formatDateBr(nextSunday),
    isSundayToday: dayOfWeek === 0,
    msUntilNextSunday,
    countdownLabel: formatCountdown(msUntilNextSunday)
  };
}

function loadUsedQuestionIds(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(USED_IDS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return {};
}

function saveUsedQuestionIds(map: Record<string, string[]>): void {
  try {
    // Mantém histórico dos últimos 20 domingos (1.200 questões) para garantir rotação sem repetição
    const keys = Object.keys(map).sort().slice(-20);
    const trimmed: Record<string, string[]> = {};
    for (const k of keys) trimmed[k] = map[k];
    localStorage.setItem(USED_IDS_KEY, JSON.stringify(trimmed));
  } catch {
    // fallback
  }
}

export function markEditionQuestionsUsed(editionKey: string, questionIds: string[]): void {
  const map = loadUsedQuestionIds();
  map[editionKey] = questionIds;
  saveUsedQuestionIds(map);
}

/**
 * Gera exatamente 60 questões inéditas e balanceadas nos 3 Blocos Oficiais do Edital PMPE:
 * - Bloco I  (20Q): 10 Língua Portuguesa + 10 História de Pernambuco
 * - Bloco II (20Q): 10 Raciocínio Lógico + 10 Noções de Informática
 * - Bloco III(20Q): 5 Constitucional + 5 Direitos Humanos + 5 Legislação Extravagante + 5 Legislação PMPE
 */
export function generateSundaySimuladoQuestions(
  allQuestions: QuizQuestion[],
  editionId: string,
  extraRound: number = 0
): QuizQuestion[] {
  const usedMap = loadUsedQuestionIds();
  const currentKey = extraRound > 0 ? `${editionId}_extra_${extraRound}` : editionId;

  // Exclui questões de OUTRAS edições recentes para nunca repetir entre domingos consecutivos
  const excludeIds = new Set<string>();
  for (const [k, ids] of Object.entries(usedMap)) {
    if (k !== currentKey && Array.isArray(ids)) {
      ids.forEach((id) => excludeIds.add(id));
    }
  }

  const pickCategory = (catId: string, count: number): QuizQuestion[] => {
    const allInCat = allQuestions.filter((q) => q.categoryId === catId);
    const freshInCat = allInCat.filter((q) => !excludeIds.has(q.id));
    const seed = `${currentKey}::${catId}`;

    const shuffledFresh = deterministicShuffle(freshInCat, seed);
    if (shuffledFresh.length >= count) {
      return shuffledFresh.slice(0, count);
    }

    // Se esgotou o estoque inédito daquela matéria, completa com o restante embaralhado
    const pickedIds = new Set(shuffledFresh.map((q) => q.id));
    const remainder = deterministicShuffle(
      allInCat.filter((q) => !pickedIds.has(q.id)),
      `${seed}::fallback`
    );
    return [...shuffledFresh, ...remainder].slice(0, count);
  };

  // Ordem oficial dos 3 Blocos (60 questões)
  const bloco1Port = pickCategory('portugues', 10);
  const bloco1Hist = pickCategory('historia_pe', 10);
  const bloco2Rlm = pickCategory('raciocinio', 10);
  const bloco2Info = pickCategory('informatica', 10);
  const bloco3Const = pickCategory('constitucional', 5);
  const bloco3Dh = pickCategory('humanos_leis', 5);
  const bloco3Ext = pickCategory('legislacao_extravagante', 5);
  const bloco3Pmpe = pickCategory('legislacao_pmpe', 5);

  const full = [
    ...bloco1Port,
    ...bloco1Hist,
    ...bloco2Rlm,
    ...bloco2Info,
    ...bloco3Const,
    ...bloco3Dh,
    ...bloco3Ext,
    ...bloco3Pmpe
  ];

  // Garante sempre 60 questões mesmo em bancos menores
  if (full.length < 60) {
    const selectedIds = new Set(full.map((q) => q.id));
    const extras = deterministicShuffle(
      allQuestions.filter((q) => !selectedIds.has(q.id)),
      `${currentKey}::fill`
    );
    full.push(...extras.slice(0, 60 - full.length));
  }

  return full.slice(0, 60);
}

function getHistoryStorageKey(userName: string): string {
  const safe = (userName || 'recruta').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  return `${HISTORY_KEY_PREFIX}${safe}`;
}

function getDraftStorageKey(userName: string, editionKey: string): string {
  const safe = (userName || 'recruta').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  return `${DRAFT_KEY_PREFIX}${safe}_${editionKey}`;
}

export function loadSundayExamDraft(userName: string, editionKey: string): SundayExamDraft | null {
  try {
    const raw = localStorage.getItem(getDraftStorageKey(userName, editionKey));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.answers) {
        return parsed as SundayExamDraft;
      }
    }
  } catch {
    // fallback
  }
  return null;
}

export function saveSundayExamDraft(userName: string, editionKey: string, draft: SundayExamDraft): void {
  try {
    localStorage.setItem(getDraftStorageKey(userName, editionKey), JSON.stringify(draft));
  } catch {
    // fallback
  }
}

export function clearSundayExamDraft(userName: string, editionKey: string): void {
  try {
    localStorage.removeItem(getDraftStorageKey(userName, editionKey));
  } catch {
    // fallback
  }
}

export function getSundaySimuladoHistory(userName: string): SundaySimuladoAttempt[] {
  try {
    const raw = localStorage.getItem(getHistoryStorageKey(userName));
    if (raw) return JSON.parse(raw);
  } catch {
    // fallback
  }
  return [];
}

export function getAttemptForSundayEdition(userName: string, editionId: string): SundaySimuladoAttempt | null {
  const history = getSundaySimuladoHistory(userName);
  const matching = history.filter((h) => h.editionId === editionId && h.extraRound === 0);
  if (matching.length === 0) return null;
  return matching[0];
}

function mergeAttempts(local: SundaySimuladoAttempt[], remote: SundaySimuladoAttempt[]): SundaySimuladoAttempt[] {
  const map = new Map<string, SundaySimuladoAttempt>();
  for (const item of [...remote, ...local]) {
    if (!item || !item.editionId) continue;
    const dedupeKey = `${item.editionId}::${item.extraRound}::${item.finishedAt}`;
    map.set(dedupeKey, item);
  }
  return Array.from(map.values()).slice(0, 40);
}

export async function syncSundaySimuladoHistoryFromCloud(userName: string): Promise<SundaySimuladoAttempt[]> {
  const local = getSundaySimuladoHistory(userName);
  if (!userName) return local;
  const cloudKey = `sunday_hist_${encodeURIComponent(normalizeUserName(userName))}`;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${CLOUD_API_BASE}/${cloudKey}?_t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const remote = await res.json();
      if (Array.isArray(remote)) {
        const merged = mergeAttempts(local, remote);
        try {
          localStorage.setItem(getHistoryStorageKey(userName), JSON.stringify(merged));
        } catch {}
        return merged;
      }
    }
  } catch {
    // fallback local
  }
  return local;
}

export function saveSundaySimuladoAttempt(userName: string, attempt: SundaySimuladoAttempt): SundaySimuladoAttempt[] {
  const existing = getSundaySimuladoHistory(userName);
  const updated = [attempt, ...existing].slice(0, 40);
  try {
    localStorage.setItem(getHistoryStorageKey(userName), JSON.stringify(updated));
  } catch {
    // fallback
  }

  // Sincroniza na nuvem KVdb e atualiza resumo no Painel do Comandante em segundo plano
  if (userName) {
    const cloudKey = `sunday_hist_${encodeURIComponent(normalizeUserName(userName))}`;
    fetch(`${CLOUD_API_BASE}/${cloudKey}?ttl=31536000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).catch(() => {});

    recordStudentSundaySummary(userName, {
      editionNumber: attempt.editionNumber,
      score: attempt.correctCount,
      total: attempt.totalCount,
      sundayDateStr: attempt.sundayDateStr,
      totalCompleted: updated.length
    }).catch(() => {});
  }

  return updated;
}
