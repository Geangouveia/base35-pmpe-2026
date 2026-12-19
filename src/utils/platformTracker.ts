/**
 * RASTREADOR DE TELEMETRIA EM TEMPO REAL, TEMPO ACUMULADO NA CONTA & HISTÓRICO DE SESSÕES — BASE 35
 *
 * Responsabilidades:
 * 1. Guardar PERMANENTEMENTE o tempo acumulado na conta do aluno (nunca zera ao sair/entrar!),
 *    além do tempo de hoje, histórico dia a dia (últimos 60 dias) e tempo por módulo.
 * 2. Registrar TODAS as entradas e saídas (horário exato, duração, questões e módulos visitados)
 *    e linha do tempo de atividades feitas na plataforma.
 * 3. Sincronizar de forma segura com a nuvem KVdb (`live_telemetry_{userKey}`), sempre hidratando
 *    antes de gravar para JAMAIS sobrescrever ou zerar o tempo acumulado da conta.
 */

import { normalizeUserName, updateStudentTelemetry } from './authManager';
import { cloudGetJson, cloudPutJson, isSupabaseActive, supabaseTableSelect } from './cloudStorage';

const CLOUD_BUCKET_ID = 'NdxEHuePZcZiBQmK9oR99o';
const CLOUD_API_BASE = `https://kvdb.io/${CLOUD_BUCKET_ID}`;
const LOCAL_TELEMETRY_PREFIX = 'base35_live_telemetry_';
const ONLINE_THRESHOLD_MS = 75_000; // Considera ONLINE se teve heartbeat nos últimos 75s

export interface SubjectAccuracyStat {
  answered: number;
  correct: number;
  wrong: number;
  accuracy: number;
}

export interface PlatformSessionLog {
  id: string;
  startedAt: string;
  endedAt?: string;
  durationSeconds: number;
  questionsAnswered: number;
  correctAnswers: number;
  activitiesVisited: string[];
  status: 'active' | 'closed';
}

export interface DailyStudyRecord {
  date: string; // YYYY-MM-DD
  timeSeconds: number;
  questionsAnswered: number;
  correctAnswers: number;
  sessionsCount: number;
  firstEntryIso?: string;
  lastExitIso?: string;
}

export interface PlatformActivityEvent {
  id: string;
  timestampIso: string;
  type: 'login' | 'logout' | 'module_open' | 'quiz_finish' | 'simulado_finish' | 'milestone';
  label: string;
  detail?: string;
}

export interface LiveStudentTelemetry {
  userKey: string;
  name: string;
  todayDate: string; // Data LOCAL YYYY-MM-DD
  lastHeartbeatIso: string;
  currentActivity: string;
  firstAccessIso?: string;
  totalLoginsCount?: number;
  activeSessionId?: string;
  // Tempo na plataforma (em segundos reais ativos — totalTimeSeconds NUNCA zera!)
  timeTodaySeconds: number;
  totalTimeSeconds: number;
  // Estatísticas de questões (Hoje)
  questionsToday: number;
  correctToday: number;
  wrongToday: number;
  accuracyToday: number;
  // Estatísticas de questões (Acumulado Geral)
  questionsTotal: number;
  correctTotal: number;
  wrongTotal: number;
  overallAccuracy: number;
  // Desempenho detalhado por matéria (8 disciplinas do edital)
  subjectStats: Record<string, SubjectAccuracyStat>;
  // Histórico persistente de sessões (entradas/saídas), dias, tempo por módulo e linha do tempo
  sessionLogs?: PlatformSessionLog[];
  dailyHistory?: Record<string, DailyStudyRecord>;
  moduleTimeSeconds?: Record<string, number>;
  activityFeed?: PlatformActivityEvent[];
  // Localização aproximada opcional
  locationCity?: string;
}

export interface LiveStudentTelemetryWithPresence extends LiveStudentTelemetry {
  isOnline: boolean;
  lastSeenLabel: string;
}

/**
 * Retorna a data local do dispositivo no formato YYYY-MM-DD (evita virada antecipada às 21h BRT do UTC)
 */
export function getLocalTodayDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Formata segundos em leitura humana compacta (ex: "42s", "14m", "2h 18m")
 */
export function formatStudyDuration(totalSeconds?: number): string {
  const secs = Math.max(0, Math.floor(totalSeconds || 0));
  if (secs === 0) return '0m';
  if (secs < 60) return `${secs}s`;

  const hours = Math.floor(secs / 3600);
  const minutes = Math.floor((secs % 3600) / 60);
  const remSecs = secs % 60;

  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, '0')}m`;
  }
  if (minutes < 10 && remSecs > 0) {
    return `${minutes}m ${String(remSecs).padStart(2, '0')}s`;
  }
  return `${minutes}m`;
}

/**
 * Verifica se o aluno está ativo/online neste momento
 */
export function isUserOnlineNow(lastHeartbeatIso?: string): boolean {
  if (!lastHeartbeatIso) return false;
  const ts = new Date(lastHeartbeatIso).getTime();
  if (Number.isNaN(ts)) return false;
  return Date.now() - ts <= ONLINE_THRESHOLD_MS;
}

/**
 * Retorna texto legível de última atividade (ex: "Online agora", "Há 4 min", "Há 2h")
 */
export function formatLastSeen(lastHeartbeatIso?: string): string {
  if (!lastHeartbeatIso) return 'Sem acesso recente';
  const ts = new Date(lastHeartbeatIso).getTime();
  if (Number.isNaN(ts)) return 'Sem acesso recente';

  const diffMs = Math.max(0, Date.now() - ts);
  if (diffMs <= ONLINE_THRESHOLD_MS) return 'Online agora';

  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 60) return `Há ${diffMin} min`;

  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Há ${diffHours}h`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Ontem';
  return `Há ${diffDays} dias`;
}

function getLocalTelemetryKey(userName: string): string {
  return `${LOCAL_TELEMETRY_PREFIX}${normalizeUserName(userName)}`;
}

function getCloudTelemetryKey(userKey: string): string {
  return `live_telemetry_${encodeURIComponent(userKey)}`;
}

function trimDailyHistory(map: Record<string, DailyStudyRecord>): Record<string, DailyStudyRecord> {
  const keys = Object.keys(map).sort().slice(-60);
  const out: Record<string, DailyStudyRecord> = {};
  for (const k of keys) out[k] = map[k];
  return out;
}

function ensureDailyBucket(record: LiveStudentTelemetry, dateStr: string): DailyStudyRecord {
  if (!record.dailyHistory) record.dailyHistory = {};
  if (!record.dailyHistory[dateStr]) {
    record.dailyHistory[dateStr] = {
      date: dateStr,
      timeSeconds: 0,
      questionsAnswered: 0,
      correctAnswers: 0,
      sessionsCount: 0
    };
  }
  return record.dailyHistory[dateStr];
}

function ensureTodayRollover(record: LiveStudentTelemetry): LiveStudentTelemetry {
  const today = getLocalTodayDate();
  const dailyHistory: Record<string, DailyStudyRecord> = { ...(record.dailyHistory || {}) };

  // Antes de virar o dia, garante que o tempo/questões do dia anterior fiquem guardados no dailyHistory!
  if (record.todayDate && record.todayDate !== today) {
    const prevDate = record.todayDate;
    const prevBucket = dailyHistory[prevDate] || {
      date: prevDate,
      timeSeconds: 0,
      questionsAnswered: 0,
      correctAnswers: 0,
      sessionsCount: 1
    };
    dailyHistory[prevDate] = {
      ...prevBucket,
      timeSeconds: Math.max(prevBucket.timeSeconds || 0, record.timeTodaySeconds || 0),
      questionsAnswered: Math.max(prevBucket.questionsAnswered || 0, record.questionsToday || 0),
      correctAnswers: Math.max(prevBucket.correctAnswers || 0, record.correctToday || 0),
      lastExitIso: prevBucket.lastExitIso || record.lastHeartbeatIso
    };

    const todayBucket = dailyHistory[today];
    const nextTimeToday = todayBucket?.timeSeconds || 0;
    const nextQToday = todayBucket?.questionsAnswered || 0;
    const nextCToday = todayBucket?.correctAnswers || 0;
    const totalFromDays = Object.values(dailyHistory).reduce((acc, d) => acc + (d.timeSeconds || 0), 0);

    return {
      ...record,
      todayDate: today,
      timeTodaySeconds: nextTimeToday,
      totalTimeSeconds: Math.max(record.totalTimeSeconds || 0, totalFromDays, nextTimeToday),
      questionsToday: nextQToday,
      correctToday: nextCToday,
      wrongToday: Math.max(0, nextQToday - nextCToday),
      accuracyToday: nextQToday > 0 ? Math.round((nextCToday / nextQToday) * 100) : 0,
      dailyHistory: trimDailyHistory(dailyHistory),
      sessionLogs: record.sessionLogs || [],
      moduleTimeSeconds: record.moduleTimeSeconds || {},
      activityFeed: record.activityFeed || []
    };
  }

  // Mesmo dia: garante consistência entre dailyHistory[today] e contadores
  const todayBucket = dailyHistory[today];
  if (todayBucket) {
    const syncedTimeToday = Math.max(record.timeTodaySeconds || 0, todayBucket.timeSeconds || 0);
    dailyHistory[today] = {
      ...todayBucket,
      timeSeconds: syncedTimeToday,
      questionsAnswered: Math.max(record.questionsToday || 0, todayBucket.questionsAnswered || 0),
      correctAnswers: Math.max(record.correctToday || 0, todayBucket.correctAnswers || 0)
    };
    const totalFromDays = Object.values(dailyHistory).reduce((acc, d) => acc + (d.timeSeconds || 0), 0);
    return {
      ...record,
      timeTodaySeconds: syncedTimeToday,
      totalTimeSeconds: Math.max(record.totalTimeSeconds || 0, totalFromDays, syncedTimeToday),
      dailyHistory: trimDailyHistory(dailyHistory),
      sessionLogs: record.sessionLogs || [],
      moduleTimeSeconds: record.moduleTimeSeconds || {},
      activityFeed: record.activityFeed || []
    };
  }

  return {
    ...record,
    totalTimeSeconds: Math.max(record.totalTimeSeconds || 0, record.timeTodaySeconds || 0),
    dailyHistory,
    sessionLogs: record.sessionLogs || [],
    moduleTimeSeconds: record.moduleTimeSeconds || {},
    activityFeed: record.activityFeed || []
  };
}

/**
 * Lê ou inicializa o registro local de telemetria ao vivo do aluno
 */
export function getLocalLiveTelemetry(userName: string): LiveStudentTelemetry {
  const cleanName = (userName || 'Guerreiro').trim();
  const userKey = normalizeUserName(cleanName);
  const today = getLocalTodayDate();

  try {
    const raw = localStorage.getItem(getLocalTelemetryKey(cleanName));
    if (raw) {
      const parsed: LiveStudentTelemetry = JSON.parse(raw);
      return ensureTodayRollover({
        ...parsed,
        userKey,
        name: cleanName,
        subjectStats: parsed.subjectStats || {},
        sessionLogs: parsed.sessionLogs || [],
        dailyHistory: parsed.dailyHistory || {},
        moduleTimeSeconds: parsed.moduleTimeSeconds || {},
        activityFeed: parsed.activityFeed || []
      });
    }
  } catch {
    // fallback
  }

  const nowIso = new Date().toISOString();
  return {
    userKey,
    name: cleanName,
    todayDate: today,
    lastHeartbeatIso: nowIso,
    firstAccessIso: nowIso,
    totalLoginsCount: 0,
    currentActivity: 'Menu Principal',
    timeTodaySeconds: 0,
    totalTimeSeconds: 0,
    questionsToday: 0,
    correctToday: 0,
    wrongToday: 0,
    accuracyToday: 0,
    questionsTotal: 0,
    correctTotal: 0,
    wrongTotal: 0,
    overallAccuracy: 0,
    subjectStats: {},
    sessionLogs: [],
    dailyHistory: {},
    moduleTimeSeconds: {},
    activityFeed: []
  };
}

export function saveLocalLiveTelemetry(record: LiveStudentTelemetry): void {
  try {
    localStorage.setItem(getLocalTelemetryKey(record.name), JSON.stringify(record));
  } catch {
    // fallback
  }
}

let cloudDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let pendingCloudTelemetry: LiveStudentTelemetry | null = null;

/**
 * Envia a telemetria atômica do aluno para a nuvem KVdb (`live_telemetry_{key}`)
 */
export async function pushLiveTelemetryToCloud(
  record: LiveStudentTelemetry,
  keepalive = false
): Promise<boolean> {
  const cloudKey = getCloudTelemetryKey(record.userKey);
  if (isSupabaseActive()) {
    cloudPutJson(cloudKey, record).catch(() => {});
  }
  try {
    const res = await fetch(`${CLOUD_API_BASE}/${cloudKey}?ttl=31536000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      keepalive
    });
    return res.ok;
  } catch {
    return false;
  }
}

function scheduleLiveTelemetryCloudPush(record: LiveStudentTelemetry): void {
  pendingCloudTelemetry = record;
  if (cloudDebounceTimer) {
    clearTimeout(cloudDebounceTimer);
  }
  cloudDebounceTimer = setTimeout(() => {
    if (pendingCloudTelemetry) {
      const payload = pendingCloudTelemetry;
      pendingCloudTelemetry = null;
      pushLiveTelemetryToCloud(payload).catch(() => {});
    }
  }, 450);
}

function mergeSessionLogs(
  localLogs: PlatformSessionLog[] = [],
  remoteLogs: PlatformSessionLog[] = []
): PlatformSessionLog[] {
  const map = new Map<string, PlatformSessionLog>();
  for (const s of [...remoteLogs, ...localLogs]) {
    if (!s || !s.id) continue;
    const prev = map.get(s.id);
    if (!prev) {
      map.set(s.id, { ...s, activitiesVisited: Array.from(new Set(s.activitiesVisited || [])) });
    } else {
      map.set(s.id, {
        ...prev,
        ...s,
        durationSeconds: Math.max(prev.durationSeconds || 0, s.durationSeconds || 0),
        questionsAnswered: Math.max(prev.questionsAnswered || 0, s.questionsAnswered || 0),
        correctAnswers: Math.max(prev.correctAnswers || 0, s.correctAnswers || 0),
        activitiesVisited: Array.from(new Set([...(prev.activitiesVisited || []), ...(s.activitiesVisited || [])])),
        status: prev.status === 'closed' || s.status === 'closed' ? 'closed' : 'active',
        endedAt:
          (s.endedAt || '') > (prev.endedAt || '') ? s.endedAt : prev.endedAt
      });
    }
  }
  return Array.from(map.values())
    .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
    .slice(0, 60);
}

function mergeDailyHistory(
  localMap: Record<string, DailyStudyRecord> = {},
  remoteMap: Record<string, DailyStudyRecord> = {}
): Record<string, DailyStudyRecord> {
  const merged: Record<string, DailyStudyRecord> = {};
  const allDates = new Set([...Object.keys(remoteMap), ...Object.keys(localMap)]);
  for (const d of allDates) {
    const l = localMap[d];
    const r = remoteMap[d];
    if (!l && r) {
      merged[d] = r;
    } else if (l && !r) {
      merged[d] = l;
    } else if (l && r) {
      merged[d] = {
        date: d,
        timeSeconds: Math.max(l.timeSeconds || 0, r.timeSeconds || 0),
        questionsAnswered: Math.max(l.questionsAnswered || 0, r.questionsAnswered || 0),
        correctAnswers: Math.max(l.correctAnswers || 0, r.correctAnswers || 0),
        sessionsCount: Math.max(l.sessionsCount || 0, r.sessionsCount || 0),
        firstEntryIso:
          l.firstEntryIso && r.firstEntryIso
            ? (l.firstEntryIso < r.firstEntryIso ? l.firstEntryIso : r.firstEntryIso)
            : (l.firstEntryIso || r.firstEntryIso),
        lastExitIso:
          l.lastExitIso && r.lastExitIso
            ? (l.lastExitIso > r.lastExitIso ? l.lastExitIso : r.lastExitIso)
            : (l.lastExitIso || r.lastExitIso)
      };
    }
  }
  return trimDailyHistory(merged);
}

function mergeModuleTimes(
  localMod: Record<string, number> = {},
  remoteMod: Record<string, number> = {}
): Record<string, number> {
  const merged: Record<string, number> = { ...remoteMod };
  for (const [k, v] of Object.entries(localMod)) {
    merged[k] = Math.max(merged[k] || 0, v || 0);
  }
  return merged;
}

function mergeActivityFeed(
  localFeed: PlatformActivityEvent[] = [],
  remoteFeed: PlatformActivityEvent[] = []
): PlatformActivityEvent[] {
  const map = new Map<string, PlatformActivityEvent>();
  for (const ev of [...remoteFeed, ...localFeed]) {
    if (ev && ev.id) map.set(ev.id, ev);
  }
  return Array.from(map.values())
    .sort((a, b) => new Date(b.timestampIso).getTime() - new Date(a.timestampIso).getTime())
    .slice(0, 80);
}

/**
 * Hidrata os dados locais com o que estiver mais completo/recente na nuvem.
 * GARANTIA: Sempre preserva o maior tempo acumulado, histórico de dias e sessões de entrada/saída!
 */
export async function hydrateUserLiveTelemetry(userName: string): Promise<LiveStudentTelemetry> {
  const local = getLocalLiveTelemetry(userName);
  const cloudKey = getCloudTelemetryKey(local.userKey);

  try {
    let remoteRaw: LiveStudentTelemetry | null = null;
    if (isSupabaseActive()) {
      remoteRaw = await cloudGetJson<LiveStudentTelemetry>(cloudKey);
    }
    if (!remoteRaw) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(`${CLOUD_API_BASE}/${cloudKey}?_t=${Date.now()}`, {
        cache: 'no-store',
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) {
        remoteRaw = (await res.json()) as LiveStudentTelemetry;
      }
    }

    if (remoteRaw && remoteRaw.userKey) {
        const remote = ensureTodayRollover(remoteRaw);
        const mergedSubjects: Record<string, SubjectAccuracyStat> = { ...(remote.subjectStats || {}) };
        for (const [cat, localStat] of Object.entries(local.subjectStats || {})) {
          const rStat = mergedSubjects[cat];
          if (!rStat || localStat.answered > rStat.answered) {
            mergedSubjects[cat] = localStat;
          }
        }

        const mergedDaily = mergeDailyHistory(local.dailyHistory, remote.dailyHistory);
        const mergedSessions = mergeSessionLogs(local.sessionLogs, remote.sessionLogs);
        const mergedModules = mergeModuleTimes(local.moduleTimeSeconds, remote.moduleTimeSeconds);
        const mergedFeed = mergeActivityFeed(local.activityFeed, remote.activityFeed);

        const today = getLocalTodayDate();
        const todayDaily = mergedDaily[today];
        const sumDaysTime = Object.values(mergedDaily).reduce((acc, d) => acc + (d.timeSeconds || 0), 0);

        const timeTodaySeconds = Math.max(
          local.timeTodaySeconds || 0,
          remote.timeTodaySeconds || 0,
          todayDaily?.timeSeconds || 0
        );
        const totalTimeSeconds = Math.max(
          local.totalTimeSeconds || 0,
          remote.totalTimeSeconds || 0,
          sumDaysTime,
          timeTodaySeconds
        );

        const questionsTotal = Math.max(local.questionsTotal || 0, remote.questionsTotal || 0);
        const correctTotal = Math.max(local.correctTotal || 0, remote.correctTotal || 0);
        const wrongTotal = Math.max(0, questionsTotal - correctTotal);
        const questionsToday = Math.max(
          local.questionsToday || 0,
          remote.questionsToday || 0,
          todayDaily?.questionsAnswered || 0
        );
        const correctToday = Math.max(
          local.correctToday || 0,
          remote.correctToday || 0,
          todayDaily?.correctAnswers || 0
        );
        const wrongToday = Math.max(0, questionsToday - correctToday);

        const firstAccessIso =
          local.firstAccessIso && remote.firstAccessIso
            ? (local.firstAccessIso < remote.firstAccessIso ? local.firstAccessIso : remote.firstAccessIso)
            : (remote.firstAccessIso || local.firstAccessIso || new Date().toISOString());

        const merged: LiveStudentTelemetry = {
          ...remote,
          ...local,
          todayDate: today,
          firstAccessIso,
          totalLoginsCount: Math.max(local.totalLoginsCount || 0, remote.totalLoginsCount || 0, mergedSessions.length),
          timeTodaySeconds,
          totalTimeSeconds,
          questionsToday,
          correctToday,
          wrongToday,
          accuracyToday: questionsToday > 0 ? Math.round((correctToday / questionsToday) * 100) : 0,
          questionsTotal,
          correctTotal,
          wrongTotal,
          overallAccuracy: questionsTotal > 0 ? Math.round((correctTotal / questionsTotal) * 100) : 0,
          subjectStats: mergedSubjects,
          sessionLogs: mergedSessions,
          dailyHistory: mergedDaily,
          moduleTimeSeconds: mergedModules,
          activityFeed: mergedFeed,
          lastHeartbeatIso: new Date().toISOString()
        };

        saveLocalLiveTelemetry(merged);
        return merged;
      }
  } catch {
    // Mantém dados locais
  }

  return local;
}

/**
 * Abre oficialmente uma nova sessão de acesso (registra horário exato de ENTRADA na conta)
 * Deve ser chamado SOMENTE após hydrateUserLiveTelemetry para nunca sobrescrever a nuvem!
 */
export function startPlatformSession(
  userName: string,
  initialActivity: string = 'Menu Principal'
): LiveStudentTelemetry {
  const record = getLocalLiveTelemetry(userName);
  const nowIso = new Date().toISOString();
  const today = getLocalTodayDate();

  // Fecha eventuais sessões anteriores que ficaram pendentes (ex: aba fechada sem clicar em Sair)
  const logs = (record.sessionLogs || []).map((s) => {
    if (s.status === 'active') {
      return {
        ...s,
        status: 'closed' as const,
        endedAt: s.endedAt || record.lastHeartbeatIso || nowIso
      };
    }
    return s;
  });

  const newSessId = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const newSession: PlatformSessionLog = {
    id: newSessId,
    startedAt: nowIso,
    endedAt: nowIso,
    durationSeconds: 0,
    questionsAnswered: 0,
    correctAnswers: 0,
    activitiesVisited: [initialActivity || 'Menu Principal'],
    status: 'active'
  };

  record.activeSessionId = newSessId;
  record.sessionLogs = [newSession, ...logs].slice(0, 60);
  record.totalLoginsCount = Math.max((record.totalLoginsCount || 0) + 1, record.sessionLogs.length);
  if (!record.firstAccessIso) record.firstAccessIso = nowIso;
  record.currentActivity = initialActivity || 'Menu Principal';
  record.lastHeartbeatIso = nowIso;

  // Atualiza resumo diário
  const dayBucket = ensureDailyBucket(record, today);
  dayBucket.sessionsCount = (dayBucket.sessionsCount || 0) + 1;
  if (!dayBucket.firstEntryIso) dayBucket.firstEntryIso = nowIso;
  dayBucket.lastExitIso = nowIso;
  record.dailyHistory = trimDailyHistory(record.dailyHistory || {});

  // Registra evento de entrada na linha do tempo
  const ev: PlatformActivityEvent = {
    id: `ev_in_${Date.now().toString(36)}`,
    timestampIso: nowIso,
    type: 'login',
    label: 'Entrou na plataforma BASE 35',
    detail: `Acesso #${record.totalLoginsCount}`
  };
  record.activityFeed = [ev, ...(record.activityFeed || [])].slice(0, 80);

  saveLocalLiveTelemetry(record);
  pushLiveTelemetryToCloud(record).catch(() => {});
  return record;
}

/**
 * Encerra a sessão ativa registrando o horário exato de SAÍDA e duração da sessão
 */
export function endPlatformSession(
  userName: string,
  reasonLabel: string = 'Saiu da plataforma',
  keepalive = false
): LiveStudentTelemetry {
  const record = getLocalLiveTelemetry(userName);
  const nowIso = new Date().toISOString();
  const today = getLocalTodayDate();

  let closedDuration = 0;
  record.sessionLogs = (record.sessionLogs || []).map((s) => {
    if (s.id === record.activeSessionId || s.status === 'active') {
      closedDuration = Math.max(closedDuration, s.durationSeconds || 0);
      return {
        ...s,
        status: 'closed' as const,
        endedAt: nowIso
      };
    }
    return s;
  });

  const dayBucket = ensureDailyBucket(record, today);
  dayBucket.lastExitIso = nowIso;
  dayBucket.timeSeconds = Math.max(dayBucket.timeSeconds || 0, record.timeTodaySeconds || 0);
  record.dailyHistory = trimDailyHistory(record.dailyHistory || {});

  const ev: PlatformActivityEvent = {
    id: `ev_out_${Date.now().toString(36)}`,
    timestampIso: nowIso,
    type: 'logout',
    label: reasonLabel,
    detail: closedDuration > 0 ? `Duração da sessão: ${formatStudyDuration(closedDuration)}` : undefined
  };
  record.activityFeed = [ev, ...(record.activityFeed || [])].slice(0, 80);
  record.activeSessionId = undefined;
  record.lastHeartbeatIso = nowIso;

  saveLocalLiveTelemetry(record);
  pushLiveTelemetryToCloud(record, keepalive).catch(() => {});

  updateStudentTelemetry(userName, {
    questionsTodayCount: record.questionsToday,
    correctTodayCount: record.correctToday,
    questionsTotalCount: record.questionsTotal,
    correctTotalCount: record.correctTotal,
    wrongTotalCount: record.wrongTotal,
    overallAccuracy: record.overallAccuracy,
    timeTodaySeconds: record.timeTodaySeconds,
    totalTimeSeconds: record.totalTimeSeconds,
    currentActivity: 'Offline (Saiu)',
    lastHeartbeatIso: nowIso
  }).catch(() => {});

  return record;
}

/**
 * Registra qualquer ação relevante do aluno (abriu módulo, finalizou quiz, entregou simulado, etc.)
 */
export function recordPlatformActivityEvent(
  userName: string,
  type: PlatformActivityEvent['type'],
  label: string,
  detail?: string,
  moduleName?: string
): LiveStudentTelemetry {
  const record = getLocalLiveTelemetry(userName);
  const nowIso = new Date().toISOString();

  // Evita spam duplicado consecutivo do mesmo evento em menos de 5 segundos
  const latest = (record.activityFeed || [])[0];
  if (
    latest &&
    latest.type === type &&
    latest.label === label &&
    Date.now() - new Date(latest.timestampIso).getTime() < 5000
  ) {
    return record;
  }

  const ev: PlatformActivityEvent = {
    id: `ev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    timestampIso: nowIso,
    type,
    label,
    detail
  };

  record.activityFeed = [ev, ...(record.activityFeed || [])].slice(0, 80);

  if (moduleName) {
    record.currentActivity = moduleName;
    if (record.sessionLogs && record.sessionLogs.length > 0) {
      const activeIdx = record.sessionLogs.findIndex(
        (s) => s.id === record.activeSessionId || s.status === 'active'
      );
      if (activeIdx >= 0) {
        const s = record.sessionLogs[activeIdx];
        if (!s.activitiesVisited.includes(moduleName)) {
          s.activitiesVisited = [...s.activitiesVisited, moduleName];
        }
        s.endedAt = nowIso;
      }
    }
  }

  record.lastHeartbeatIso = nowIso;
  saveLocalLiveTelemetry(record);
  scheduleLiveTelemetryCloudPush(record);
  return record;
}

/**
 * Incrementa segundos ativos na plataforma para o aluno atual (guarda no total da conta, dia, módulo e sessão!)
 */
export function recordActivePlatformSeconds(
  userName: string,
  secondsToAdd: number,
  currentActivity: string,
  syncToCloud = false,
  keepalive = false
): LiveStudentTelemetry {
  const record = getLocalLiveTelemetry(userName);
  const delta = Math.max(0, Math.floor(secondsToAdd));
  const nowIso = new Date().toISOString();
  const today = getLocalTodayDate();
  const activity = currentActivity || record.currentActivity || 'Menu Principal';

  record.timeTodaySeconds = (record.timeTodaySeconds || 0) + delta;
  record.totalTimeSeconds = Math.max((record.totalTimeSeconds || 0) + delta, record.timeTodaySeconds);
  record.currentActivity = activity;
  record.lastHeartbeatIso = nowIso;

  // Atualiza histórico diário
  const dayBucket = ensureDailyBucket(record, today);
  dayBucket.timeSeconds = Math.max((dayBucket.timeSeconds || 0) + delta, record.timeTodaySeconds);
  if (!dayBucket.firstEntryIso) dayBucket.firstEntryIso = nowIso;
  dayBucket.lastExitIso = nowIso;
  record.dailyHistory = trimDailyHistory(record.dailyHistory || {});

  // Atualiza tempo por módulo/área
  if (!record.moduleTimeSeconds) record.moduleTimeSeconds = {};
  if (delta > 0) {
    record.moduleTimeSeconds[activity] = (record.moduleTimeSeconds[activity] || 0) + delta;
  }

  // Atualiza sessão ativa (duração, horário atualizado e módulos visitados)
  if (record.sessionLogs && record.sessionLogs.length > 0) {
    const activeIdx = record.sessionLogs.findIndex(
      (s) => s.id === record.activeSessionId || s.status === 'active'
    );
    if (activeIdx >= 0) {
      const sess = record.sessionLogs[activeIdx];
      sess.durationSeconds = (sess.durationSeconds || 0) + delta;
      sess.endedAt = nowIso;
      if (!sess.activitiesVisited.includes(activity)) {
        sess.activitiesVisited = [...sess.activitiesVisited, activity];
      }
    }
  }

  saveLocalLiveTelemetry(record);

  if (syncToCloud) {
    pushLiveTelemetryToCloud(record, keepalive).catch(() => {});
    updateStudentTelemetry(userName, {
      questionsTodayCount: record.questionsToday,
      correctTodayCount: record.correctToday,
      questionsTotalCount: record.questionsTotal,
      correctTotalCount: record.correctTotal,
      wrongTotalCount: record.wrongTotal,
      overallAccuracy: record.overallAccuracy,
      timeTodaySeconds: record.timeTodaySeconds,
      totalTimeSeconds: record.totalTimeSeconds,
      currentActivity: record.currentActivity,
      lastHeartbeatIso: record.lastHeartbeatIso
    }).catch(() => {});
  }

  return record;
}

/**
 * Registra em tempo real cada questão respondida (acertos, erros, taxa, matéria, dia e sessão ativa)
 */
export function recordLiveQuestionTelemetry(
  userName: string,
  isCorrect: boolean,
  categoryId?: string,
  currentActivity?: string
): LiveStudentTelemetry {
  const record = getLocalLiveTelemetry(userName);
  const nowIso = new Date().toISOString();
  const today = getLocalTodayDate();

  record.lastHeartbeatIso = nowIso;
  if (currentActivity) {
    record.currentActivity = currentActivity;
  }

  // Totais do dia
  record.questionsToday += 1;
  if (isCorrect) record.correctToday += 1;
  else record.wrongToday += 1;
  record.accuracyToday = Math.round((record.correctToday / Math.max(1, record.questionsToday)) * 100);

  // Totais gerais
  record.questionsTotal += 1;
  if (isCorrect) record.correctTotal += 1;
  else record.wrongTotal += 1;
  record.overallAccuracy = Math.round((record.correctTotal / Math.max(1, record.questionsTotal)) * 100);

  // Atualiza histórico diário
  const dayBucket = ensureDailyBucket(record, today);
  dayBucket.questionsAnswered = Math.max((dayBucket.questionsAnswered || 0) + 1, record.questionsToday);
  if (isCorrect) {
    dayBucket.correctAnswers = Math.max((dayBucket.correctAnswers || 0) + 1, record.correctToday);
  }
  dayBucket.lastExitIso = nowIso;
  record.dailyHistory = trimDailyHistory(record.dailyHistory || {});

  // Atualiza sessão ativa
  if (record.sessionLogs && record.sessionLogs.length > 0) {
    const activeIdx = record.sessionLogs.findIndex(
      (s) => s.id === record.activeSessionId || s.status === 'active'
    );
    if (activeIdx >= 0) {
      const sess = record.sessionLogs[activeIdx];
      sess.questionsAnswered = (sess.questionsAnswered || 0) + 1;
      if (isCorrect) sess.correctAnswers = (sess.correctAnswers || 0) + 1;
      sess.endedAt = nowIso;
    }
  }

  // Desempenho por matéria
  if (categoryId && categoryId !== 'all' && categoryId !== 'simulado_geral') {
    const existing = record.subjectStats[categoryId] || {
      answered: 0,
      correct: 0,
      wrong: 0,
      accuracy: 0
    };
    existing.answered += 1;
    if (isCorrect) existing.correct += 1;
    else existing.wrong += 1;
    existing.accuracy = Math.round((existing.correct / Math.max(1, existing.answered)) * 100);
    record.subjectStats[categoryId] = existing;
  }

  saveLocalLiveTelemetry(record);
  scheduleLiveTelemetryCloudPush(record);

  updateStudentTelemetry(userName, {
    questionsTodayCount: record.questionsToday,
    correctTodayCount: record.correctToday,
    questionsTotalCount: record.questionsTotal,
    correctTotalCount: record.correctTotal,
    wrongTotalCount: record.wrongTotal,
    overallAccuracy: record.overallAccuracy,
    timeTodaySeconds: record.timeTodaySeconds,
    totalTimeSeconds: record.totalTimeSeconds,
    currentActivity: record.currentActivity,
    lastHeartbeatIso: nowIso
  }).catch(() => {});

  return record;
}

/**
 * Busca a telemetria ao vivo de TODOS os alunos na nuvem KVdb (para atualização em tempo real)
 */
export async function fetchAllLiveTelemetry(): Promise<Record<string, LiveStudentTelemetryWithPresence>> {
  const result: Record<string, LiveStudentTelemetryWithPresence> = {};
  const t = Date.now();

  // 1. Coleta eventuais registros locais já armazenados neste aparelho
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(LOCAL_TELEMETRY_PREFIX)) {
        const raw = localStorage.getItem(k);
        if (raw) {
          const parsed = ensureTodayRollover(JSON.parse(raw) as LiveStudentTelemetry);
          if (parsed && parsed.userKey) {
            result[parsed.userKey] = {
              ...parsed,
              isOnline: isUserOnlineNow(parsed.lastHeartbeatIso),
              lastSeenLabel: formatLastSeen(parsed.lastHeartbeatIso)
            };
          }
        }
      }
    }
  } catch {
    // fallback
  }

  // 1.5 Busca TODAS as telemetrias `live_telemetry_*` em 1 única consulta no Supabase PostgreSQL
  if (isSupabaseActive()) {
    try {
      const sbRows = await supabaseTableSelect<{ key: string; value: LiveStudentTelemetry }>(
        'base35_kv_store',
        'select=key,value&key=like.live_telemetry_%25'
      );
      if (Array.isArray(sbRows)) {
        for (const row of sbRows) {
          const data = row?.value ? ensureTodayRollover(row.value) : null;
          if (data && data.userKey) {
            const existing = result[data.userKey];
            const cloudTs = new Date(data.lastHeartbeatIso || 0).getTime();
            const localTs = new Date(existing?.lastHeartbeatIso || 0).getTime();
            if (!existing || cloudTs >= localTs || data.questionsTotal > existing.questionsTotal || data.totalTimeSeconds > existing.totalTimeSeconds) {
              result[data.userKey] = {
                ...data,
                totalTimeSeconds: Math.max(data.totalTimeSeconds || 0, existing?.totalTimeSeconds || 0),
                questionsTotal: Math.max(data.questionsTotal || 0, existing?.questionsTotal || 0),
                correctTotal: Math.max(data.correctTotal || 0, existing?.correctTotal || 0),
                sessionLogs: mergeSessionLogs(existing?.sessionLogs, data.sessionLogs),
                dailyHistory: mergeDailyHistory(existing?.dailyHistory, data.dailyHistory),
                moduleTimeSeconds: mergeModuleTimes(existing?.moduleTimeSeconds, data.moduleTimeSeconds),
                activityFeed: mergeActivityFeed(existing?.activityFeed, data.activityFeed),
                isOnline: isUserOnlineNow(data.lastHeartbeatIso),
                lastSeenLabel: formatLastSeen(data.lastHeartbeatIso)
              };
            }
          }
        }
      }
    } catch {
      // fallback para KVdb
    }
  }

  // 2. Busca chaves atômicas `live_telemetry_*` na nuvem KVdb
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const listRes = await fetch(`${CLOUD_API_BASE}/?prefix=live_telemetry_&format=json&_t=${t}`, {
      cache: 'no-store',
      signal: controller.signal
    });
    clearTimeout(timer);

    if (listRes.ok) {
      const keys: string[] = await listRes.json();
      if (Array.isArray(keys)) {
        // Busca em lotes de 6 para manter fluidez no mobile
        for (let i = 0; i < keys.length; i += 6) {
          const batch = keys.slice(i, i + 6);
          await Promise.all(
            batch.map(async (key) => {
              try {
                const c = new AbortController();
                const to = setTimeout(() => c.abort(), 3200);
                const r = await fetch(`${CLOUD_API_BASE}/${encodeURIComponent(key)}?_t=${t}`, {
                  cache: 'no-store',
                  signal: c.signal
                });
                clearTimeout(to);
                if (r.ok) {
                  const data = ensureTodayRollover((await r.json()) as LiveStudentTelemetry);
                  if (data && data.userKey) {
                    const existing = result[data.userKey];
                    const cloudTs = new Date(data.lastHeartbeatIso || 0).getTime();
                    const localTs = new Date(existing?.lastHeartbeatIso || 0).getTime();

                    if (!existing || cloudTs >= localTs || data.questionsTotal > existing.questionsTotal || data.totalTimeSeconds > existing.totalTimeSeconds) {
                      result[data.userKey] = {
                        ...data,
                        totalTimeSeconds: Math.max(data.totalTimeSeconds || 0, existing?.totalTimeSeconds || 0),
                        questionsTotal: Math.max(data.questionsTotal || 0, existing?.questionsTotal || 0),
                        correctTotal: Math.max(data.correctTotal || 0, existing?.correctTotal || 0),
                        sessionLogs: mergeSessionLogs(existing?.sessionLogs, data.sessionLogs),
                        dailyHistory: mergeDailyHistory(existing?.dailyHistory, data.dailyHistory),
                        moduleTimeSeconds: mergeModuleTimes(existing?.moduleTimeSeconds, data.moduleTimeSeconds),
                        activityFeed: mergeActivityFeed(existing?.activityFeed, data.activityFeed),
                        isOnline: isUserOnlineNow(data.lastHeartbeatIso),
                        lastSeenLabel: formatLastSeen(data.lastHeartbeatIso)
                      };
                    }
                  }
                }
              } catch {
                // ignora falha pontual
              }
            })
          );
        }
      }
    }
  } catch {
    // mantém cache local em caso de rede offline
  }

  return result;
}
