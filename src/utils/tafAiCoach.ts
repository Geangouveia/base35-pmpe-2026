/**
 * IA COACH FÍSICO TAF PMPE (BASE 35 • INSTITUTO AOCP)
 * Armazena ficha biométrica (peso, altura, idade, nível, frequência) + histórico de check-ins
 * no Supabase (`base35_kv_store`) + localStorage, cria uma Média de Começo realista,
 * monta a Trilha de Evolução por Etapas e recalcula sempre o Próximo Passo conforme o aluno alimenta a plataforma.
 */

import { cloudGetJson, cloudPutJson } from './cloudStorage';
import { normalizeUserName } from './authManager';

export type TafGender = 'male' | 'female';
export type TafFitnessLevel = 'sedentario' | 'iniciante' | 'intermediario' | 'avancado';

export interface TafBiometricProfile {
  gender: TafGender;
  weightKg: number;
  heightCm: number;
  age: number;
  fitnessLevel: TafFitnessLevel;
  trainingDaysPerWeek: number;
  weeksUntilTaf: number;
  updatedAt: string;
}

export interface TafMetricsSnapshot {
  barras: number; // reps (masc) ou segundos isometria (fem)
  saltoM: number; // metros
  natacaoSec: number; // segundos para 50m
  abdominais: number; // reps em 60s
  corridaTotalSec: number; // segundos para 2.400m
}

export interface TafEvolutionEntry extends TafMetricsSnapshot {
  id: string;
  recordedAt: string;
  weightKg: number;
  readinessScore: number; // 0 a 100
  testsPassed: number; // 0 a 5
  note?: string;
}

export interface TafCoachAccountData {
  profile: TafBiometricProfile;
  history: TafEvolutionEntry[];
}

export interface TafCriteria {
  minHeightCm: number;
  barraMin: number;
  barraSafe: number;
  barraUnit: string;
  saltoMin: number;
  saltoSafe: number;
  natacaoMaxSec: number;
  natacaoSafeSec: number;
  abdominaisMin: number;
  abdominaisSafe: number;
  corridaMaxSec: number;
  corridaSafeSec: number;
}

export interface TafNextStepMilestone {
  stepNumber: number;
  label: string;
  targetDisplay: string;
  deltaLabel: string;
  isStart?: boolean;
  isCurrentNextStep: boolean;
  isCompleted: boolean;
  isEditalGoal: boolean;
}

export interface TafNextStepPlan {
  key: 'peso' | 'barra' | 'salto' | 'natacao' | 'abdominal' | 'corrida';
  title: string;
  startDisplay: string;
  currentDisplay: string;
  nextStepDisplay: string;
  editalDisplay: string;
  nextStepDeltaLabel: string;
  whyThisStep: string;
  exactWorkoutThisStep: string;
  achievedEdital: boolean;
  currentStepNumber: number;
  totalSteps: number;
  milestones: TafNextStepMilestone[];
}

export interface TafEvolutionFeedback {
  badge: string;
  tone: 'start' | 'up' | 'steady' | 'alert';
  title: string;
  message: string;
  nextCheckinSuggestion: string;
}

export function getTafCriteriaByGender(gender: TafGender): TafCriteria {
  if (gender === 'male') {
    return {
      minHeightCm: 165,
      barraMin: 5,
      barraSafe: 7,
      barraUnit: 'reps',
      saltoMin: 3.6,
      saltoSafe: 3.9,
      natacaoMaxSec: 60,
      natacaoSafeSec: 50,
      abdominaisMin: 40,
      abdominaisSafe: 46,
      corridaMaxSec: 11 * 60 + 30, // 690s
      corridaSafeSec: 10 * 60 + 45 // 645s
    };
  }
  return {
    minHeightCm: 160,
    barraMin: 25,
    barraSafe: 32,
    barraUnit: 'segundos',
    saltoMin: 2.8,
    saltoSafe: 3.05,
    natacaoMaxSec: 70,
    natacaoSafeSec: 58,
    abdominaisMin: 36,
    abdominaisSafe: 42,
    corridaMaxSec: 13 * 60 + 30, // 810s
    corridaSafeSec: 12 * 60 + 40 // 760s
  };
}

export function formatMmSs(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function formatPacePerKm(total2400Sec: number): string {
  if (!total2400Sec || total2400Sec <= 0) return '--:--/km';
  const secPerKm = Math.round(total2400Sec / 2.4);
  return `${formatMmSs(secPerKm)}/km`;
}

export function getDefaultTafProfile(gender: TafGender = 'male'): TafBiometricProfile {
  return {
    gender,
    weightKg: gender === 'male' ? 82 : 64,
    heightCm: gender === 'male' ? 175 : 164,
    age: 25,
    fitnessLevel: 'iniciante',
    trainingDaysPerWeek: 4,
    weeksUntilTaf: 12,
    updatedAt: new Date().toISOString()
  };
}

export function getDefaultStartingMetrics(gender: TafGender = 'male'): TafMetricsSnapshot {
  if (gender === 'female') {
    return {
      barras: 12,
      saltoM: 2.35,
      natacaoSec: 82,
      abdominais: 24,
      corridaTotalSec: 15 * 60 + 30 // 15:30
    };
  }
  return {
    barras: 2,
    saltoM: 3.1,
    natacaoSec: 74,
    abdominais: 28,
    corridaTotalSec: 13 * 60 + 45 // 13:45
  };
}

function getLocalKey(userName: string): string {
  return `base35_taf_coach_v1_${normalizeUserName(userName || 'recruta')}`;
}

function getCloudKey(userName: string): string {
  return `taf_coach_${normalizeUserName(userName || 'recruta')}`;
}

export function getLocalTafCoachData(userName: string, defaultGender: TafGender = 'male'): TafCoachAccountData {
  try {
    const raw = localStorage.getItem(getLocalKey(userName));
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<TafCoachAccountData>;
      return {
        profile: { ...getDefaultTafProfile(defaultGender), ...(parsed.profile || {}) },
        history: Array.isArray(parsed.history) ? parsed.history : []
      };
    }
  } catch {
    // fallback
  }
  return {
    profile: getDefaultTafProfile(defaultGender),
    history: []
  };
}

export async function fetchTafCoachDataFromCloud(
  userName: string,
  defaultGender: TafGender = 'male'
): Promise<TafCoachAccountData> {
  const local = getLocalTafCoachData(userName, defaultGender);
  try {
    const cloud = await cloudGetJson<TafCoachAccountData>(getCloudKey(userName));
    if (cloud && typeof cloud === 'object' && cloud.profile) {
      const merged: TafCoachAccountData = {
        profile: { ...getDefaultTafProfile(defaultGender), ...cloud.profile },
        history: Array.isArray(cloud.history) && cloud.history.length >= local.history.length ? cloud.history : local.history
      };
      try {
        localStorage.setItem(getLocalKey(userName), JSON.stringify(merged));
      } catch {}
      return merged;
    }
  } catch {
    // fallback local
  }
  return local;
}

export async function saveTafCoachDataToCloud(
  userName: string,
  data: TafCoachAccountData
): Promise<TafCoachAccountData> {
  const cleaned: TafCoachAccountData = {
    profile: { ...data.profile, updatedAt: new Date().toISOString() },
    history: data.history.slice(-60)
  };
  try {
    localStorage.setItem(getLocalKey(userName), JSON.stringify(cleaned));
  } catch {}
  await cloudPutJson(getCloudKey(userName), cleaned);
  return cleaned;
}

export function computeReadinessAndPasses(
  metrics: TafMetricsSnapshot,
  gender: TafGender
): { readinessScore: number; testsPassed: number; perTestPct: Record<'barra' | 'salto' | 'natacao' | 'abdominal' | 'corrida', number> } {
  const c = getTafCriteriaByGender(gender);

  const pctHigherBetter = (val: number, min: number, safe: number) => {
    if (val <= 0) return 0;
    if (val < min) return Math.round((val / min) * 80);
    if (val >= safe) return 100;
    return Math.round(80 + ((val - min) / Math.max(0.01, safe - min)) * 20);
  };

  const pctLowerBetter = (val: number, maxAllowed: number, safe: number) => {
    if (val <= 0) return 0;
    if (val > maxAllowed) {
      const ratio = maxAllowed / val;
      return Math.max(10, Math.round(ratio * 80));
    }
    if (val <= safe) return 100;
    return Math.round(80 + ((maxAllowed - val) / Math.max(1, maxAllowed - safe)) * 20);
  };

  const barraPct = pctHigherBetter(metrics.barras, c.barraMin, c.barraSafe);
  const saltoPct = pctHigherBetter(metrics.saltoM, c.saltoMin, c.saltoSafe);
  const natacaoPct = pctLowerBetter(metrics.natacaoSec, c.natacaoMaxSec, c.natacaoSafeSec);
  const abdominalPct = pctHigherBetter(metrics.abdominais, c.abdominaisMin, c.abdominaisSafe);
  const corridaPct = pctLowerBetter(metrics.corridaTotalSec, c.corridaMaxSec, c.corridaSafeSec);

  const testsPassed = [
    metrics.barras >= c.barraMin,
    metrics.saltoM >= c.saltoMin,
    metrics.natacaoSec > 0 && metrics.natacaoSec <= c.natacaoMaxSec,
    metrics.abdominais >= c.abdominaisMin,
    metrics.corridaTotalSec > 0 && metrics.corridaTotalSec <= c.corridaMaxSec
  ].filter(Boolean).length;

  const readinessScore = Math.round((barraPct + saltoPct + natacaoPct + abdominalPct + corridaPct) / 5);

  return {
    readinessScore,
    testsPassed,
    perTestPct: {
      barra: barraPct,
      salto: saltoPct,
      natacao: natacaoPct,
      abdominal: abdominalPct,
      corrida: corridaPct
    }
  };
}

export interface TafTestDiagnostic {
  key: 'barra' | 'salto' | 'natacao' | 'abdominal' | 'corrida';
  title: string;
  currentDisplay: string;
  targetDisplay: string;
  safeTargetDisplay: string;
  percent: number;
  status: 'critico' | 'no_limite' | 'seguro';
  gapSummary: string;
  actionPlan: string;
}

export interface TafEvolutionSummary {
  totalCheckins: number;
  daysTracked: number;
  weightDeltaKg: number;
  barraDelta: number;
  saltoDeltaM: number;
  natacaoDeltaSec: number; // negativo = melhorou (mais rápido)
  abdominalDelta: number;
  corridaDeltaSec: number; // negativo = melhorou (mais rápido)
  readinessDelta: number;
  avgReadinessGainPerWeek: number;
  estimatedWeeksTo100: number | null;
}

export interface TafAiCoachReport {
  bmi: number;
  bmiLabel: string;
  bmiColor: string;
  idealWeightMinKg: number;
  idealWeightMaxKg: number;
  weightAdvice: string;
  heightCheckPassed: boolean;
  heightCheckLabel: string;
  readinessScore: number;
  testsPassed: number;
  priorityTest: TafTestDiagnostic;
  diagnostics: TafTestDiagnostic[];
  evolution: TafEvolutionSummary;
  evolutionFeedback: TafEvolutionFeedback;
  primaryNextStep: TafNextStepPlan;
  nextStepPlans: TafNextStepPlan[];
  weeklySplit: Array<{ day: string; focus: string; details: string }>;
  coachHeadline: string;
}

/**
 * Constrói uma trilha progressiva de etapas (Média de Começo -> Passo 1 -> Passo 2 -> ... -> Meta Edital)
 * para métricas onde MENOR é melhor (Corrida 2.400m, Natação 50m, Redução de Peso).
 */
function buildLowerIsBetterLadder(params: {
  startVal: number;
  currentVal: number;
  goalVal: number;
  safeVal: number;
  stepSize: number;
  maxSteps?: number;
  formatVal: (v: number) => string;
  formatDelta: (delta: number) => string;
}): {
  milestones: TafNextStepMilestone[];
  nextStepVal: number;
  currentStepNumber: number;
  totalSteps: number;
} {
  const { startVal, currentVal, goalVal, safeVal, stepSize, maxSteps = 7, formatVal, formatDelta } = params;
  const anchorStart = Math.max(startVal, currentVal);

  // Se já atingiu a meta do edital, trabalha a folga de segurança
  const effectiveTarget = currentVal <= goalVal ? safeVal : goalVal;
  const safeStep = Math.max(0.1, stepSize);

  const rawTargets: number[] = [];
  if (anchorStart > effectiveTarget) {
    const gap = anchorStart - effectiveTarget;
    const neededSteps = Math.min(maxSteps, Math.max(1, Math.ceil(gap / safeStep)));
    const adjustedStep = gap / neededSteps;
    for (let i = 1; i <= neededSteps; i++) {
      const val = i === neededSteps ? effectiveTarget : Number((anchorStart - adjustedStep * i).toFixed(2));
      rawTargets.push(val);
    }
  } else {
    rawTargets.push(effectiveTarget);
  }

  let nextStepVal = rawTargets[rawTargets.length - 1];
  let currentStepNumber = rawTargets.length;
  let foundNext = false;

  const milestones: TafNextStepMilestone[] = [
    {
      stepNumber: 0,
      label: 'Média de Começo',
      targetDisplay: formatVal(anchorStart),
      deltaLabel: 'Ponto inicial',
      isStart: true,
      isCurrentNextStep: false,
      isCompleted: true,
      isEditalGoal: false
    }
  ];

  rawTargets.forEach((tVal, idx) => {
    const prev = idx === 0 ? anchorStart : rawTargets[idx - 1];
    const completed = currentVal <= tVal;
    const isNext = !completed && !foundNext;
    if (isNext) {
      foundNext = true;
      nextStepVal = tVal;
      currentStepNumber = idx + 1;
    }
    const isLast = idx === rawTargets.length - 1;
    milestones.push({
      stepNumber: idx + 1,
      label: isLast ? (effectiveTarget === safeVal ? 'Folga Segura' : 'Meta Edital') : `Passo ${idx + 1}`,
      targetDisplay: formatVal(tVal),
      deltaLabel: formatDelta(prev - tVal),
      isCurrentNextStep: isNext,
      isCompleted: completed,
      isEditalGoal: isLast
    });
  });

  if (!foundNext) {
    nextStepVal = effectiveTarget;
    currentStepNumber = rawTargets.length;
  }

  return {
    milestones,
    nextStepVal,
    currentStepNumber,
    totalSteps: rawTargets.length
  };
}

/**
 * Constrói uma trilha progressiva de etapas (Média de Começo -> Passo 1 -> Passo 2 -> ... -> Meta Edital)
 * para métricas onde MAIOR é melhor (Barra Fixa, Abdominal Remador, Salto em Distância).
 */
function buildHigherIsBetterLadder(params: {
  startVal: number;
  currentVal: number;
  goalVal: number;
  safeVal: number;
  stepSize: number;
  maxSteps?: number;
  roundInt?: boolean;
  formatVal: (v: number) => string;
  formatDelta: (delta: number) => string;
}): {
  milestones: TafNextStepMilestone[];
  nextStepVal: number;
  currentStepNumber: number;
  totalSteps: number;
} {
  const { startVal, currentVal, goalVal, safeVal, stepSize, maxSteps = 6, roundInt = false, formatVal, formatDelta } = params;
  const anchorStart = Math.min(startVal, currentVal);
  const effectiveTarget = currentVal >= goalVal ? safeVal : goalVal;
  const safeStep = Math.max(0.05, stepSize);

  const rawTargets: number[] = [];
  if (anchorStart < effectiveTarget) {
    const gap = effectiveTarget - anchorStart;
    const neededSteps = Math.min(maxSteps, Math.max(1, Math.ceil(gap / safeStep)));
    const adjustedStep = gap / neededSteps;
    for (let i = 1; i <= neededSteps; i++) {
      let val = i === neededSteps ? effectiveTarget : anchorStart + adjustedStep * i;
      val = roundInt ? Math.round(val) : Number(val.toFixed(2));
      if (rawTargets.length === 0 || val > rawTargets[rawTargets.length - 1]) {
        rawTargets.push(val);
      }
    }
    if (rawTargets[rawTargets.length - 1] !== effectiveTarget) {
      rawTargets[rawTargets.length - 1] = effectiveTarget;
    }
  } else {
    rawTargets.push(effectiveTarget);
  }

  let nextStepVal = rawTargets[rawTargets.length - 1];
  let currentStepNumber = rawTargets.length;
  let foundNext = false;

  const milestones: TafNextStepMilestone[] = [
    {
      stepNumber: 0,
      label: 'Média de Começo',
      targetDisplay: formatVal(anchorStart),
      deltaLabel: 'Ponto inicial',
      isStart: true,
      isCurrentNextStep: false,
      isCompleted: true,
      isEditalGoal: false
    }
  ];

  rawTargets.forEach((tVal, idx) => {
    const prev = idx === 0 ? anchorStart : rawTargets[idx - 1];
    const completed = currentVal >= tVal;
    const isNext = !completed && !foundNext;
    if (isNext) {
      foundNext = true;
      nextStepVal = tVal;
      currentStepNumber = idx + 1;
    }
    const isLast = idx === rawTargets.length - 1;
    milestones.push({
      stepNumber: idx + 1,
      label: isLast ? (effectiveTarget === safeVal ? 'Folga Segura' : 'Meta Edital') : `Passo ${idx + 1}`,
      targetDisplay: formatVal(tVal),
      deltaLabel: formatDelta(tVal - prev),
      isCurrentNextStep: isNext,
      isCompleted: completed,
      isEditalGoal: isLast
    });
  });

  if (!foundNext) {
    nextStepVal = effectiveTarget;
    currentStepNumber = rawTargets.length;
  }

  return {
    milestones,
    nextStepVal,
    currentStepNumber,
    totalSteps: rawTargets.length
  };
}

export function generateTafAiCoachReport(
  profile: TafBiometricProfile,
  currentMetrics: TafMetricsSnapshot,
  history: TafEvolutionEntry[]
): TafAiCoachReport {
  const c = getTafCriteriaByGender(profile.gender);
  const heightM = Math.max(1.2, (profile.heightCm || 170) / 100);
  const weightKg = Math.max(35, profile.weightKg || 70);
  const age = Math.max(16, profile.age || 25);
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  // Faixa de peso ideal para alta força relativa (Barra Fixa + Corrida 2.400m)
  const idealMinBmi = profile.gender === 'male' ? 20.5 : 19.5;
  const idealMaxBmi = profile.gender === 'male' ? 24.8 : 23.8;
  const idealWeightMinKg = Math.round(idealMinBmi * heightM * heightM);
  const idealWeightMaxKg = Math.round(idealMaxBmi * heightM * heightM);

  let bmiLabel = 'Peso Ideal para o TAF';
  let bmiColor = '#4ade80';
  let weightAdvice = `Seu IMC (${bmi}) está na faixa ótima de força relativa (${idealWeightMinKg}–${idealWeightMaxKg} kg). Foque em proteína adequada (~1,8g/kg), hidratação (35ml/kg) e progressão de carga nos treinos.`;

  if (bmi < 18.5) {
    bmiLabel = 'Abaixo do Peso (Falta Massa Muscular)';
    bmiColor = '#38bdf8';
    weightAdvice = `Seu IMC (${bmi}) está abaixo da faixa ideal (${idealWeightMinKg}–${idealWeightMaxKg} kg). Aumente levemente calorias limpas e proteína (1,8–2,0g/kg) para ganhar força de tração na Barra Fixa e impulsão no Salto.`;
  } else if (bmi >= 25 && bmi < 28) {
    bmiLabel = 'Sobrepeso Leve (Impacta Barra & Corrida)';
    bmiColor = '#fbbf24';
    const kgToLose = Math.max(1, Math.round(weightKg - idealWeightMaxKg));
    weightAdvice = `Com ${age} anos e ${weightKg} kg (IMC ${bmi}), você está ~${kgToLose} kg acima da zona de máxima performance (${idealWeightMinKg}–${idealWeightMaxKg} kg). Reduzir 0,5–0,7 kg/semana já destrava +1 a +2 barras e baixa 25s–45s nos 2.400m.`;
  } else if (bmi >= 28) {
    bmiLabel = 'Peso Elevado (Alto Impacto em Barra e 2.400m)';
    bmiColor = '#f87171';
    const kgToLose = Math.max(3, Math.round(weightKg - idealWeightMaxKg));
    weightAdvice = `Com ${age} anos e ${weightKg} kg (IMC ${bmi}), cada quilo extra sobrecarrega joelhos/canelas na corrida e puxa contra na Barra Fixa. A IA definiu uma redução segura de 0,7–1,0 kg por etapa (faixa alvo final: ${idealWeightMinKg}–${idealWeightMaxKg} kg, -${kgToLose} kg progressivos) combinando déficit moderado, proteína alta e corrida progressiva sem impacto excessivo.`;
  }

  const heightCheckPassed = profile.heightCm >= c.minHeightCm;
  const heightCheckLabel = heightCheckPassed
    ? `✓ Altura (${(profile.heightCm / 100).toFixed(2)}m) dentro do mínimo do edital PMPE (${(c.minHeightCm / 100).toFixed(2)}m).`
    : `⚠️ Atenção: altura informada (${(profile.heightCm / 100).toFixed(2)}m) abaixo do mínimo do edital PMPE (${(c.minHeightCm / 100).toFixed(2)}m para ${profile.gender === 'male' ? 'Masculino' : 'Feminino'}). Confira a medição descalço(a)!`;

  const { readinessScore, testsPassed, perTestPct } = computeReadinessAndPasses(currentMetrics, profile.gender);
  const isMale = profile.gender === 'male';
  const highImpactWeight = bmi >= 27.5;
  const matureJoints = age >= 33;

  // Ponto de partida (ancorado no 1º registro salvo, ou no dado atual se ainda não salvou)
  const firstEntry = history.length > 0 ? history[0] : null;
  const startWeight = firstEntry ? firstEntry.weightKg : weightKg;
  const startMetrics: TafMetricsSnapshot = firstEntry
    ? {
        barras: firstEntry.barras,
        saltoM: firstEntry.saltoM,
        natacaoSec: firstEntry.natacaoSec,
        abdominais: firstEntry.abdominais,
        corridaTotalSec: firstEntry.corridaTotalSec
      }
    : currentMetrics;

  // =========================================================================
  // TRILHAS PROGRESSIVAS: MÉDIA DE COMEÇO -> PRÓXIMO PASSO -> META DO EDITAL
  // =========================================================================

  // 1. CORRIDA 2.400m (passo inteligente adaptado por peso, idade e nível)
  const corridaStepSec = highImpactWeight || profile.fitnessLevel === 'sedentario' ? 35 : matureJoints ? 25 : 30;
  const corridaLadder = buildLowerIsBetterLadder({
    startVal: startMetrics.corridaTotalSec,
    currentVal: currentMetrics.corridaTotalSec,
    goalVal: c.corridaMaxSec,
    safeVal: c.corridaSafeSec,
    stepSize: corridaStepSec,
    maxSteps: 6,
    formatVal: (s) => formatMmSs(Math.round(s)),
    formatDelta: (d) => `-${formatMmSs(Math.round(Math.abs(d)))}`
  });
  const nextCorridaSec = Math.round(corridaLadder.nextStepVal);
  const corridaDropNow = Math.max(0, currentMetrics.corridaTotalSec - nextCorridaSec);
  const corridaNextPace = formatPacePerKm(nextCorridaSec);
  const corridaNowPace = formatPacePerKm(currentMetrics.corridaTotalSec);
  const corridaPassed = currentMetrics.corridaTotalSec > 0 && currentMetrics.corridaTotalSec <= c.corridaMaxSec;

  const corridaNextPlan: TafNextStepPlan = {
    key: 'corrida',
    title: 'Corrida de 2.400 Metros',
    startDisplay: `${formatMmSs(startMetrics.corridaTotalSec)} (${formatPacePerKm(startMetrics.corridaTotalSec)})`,
    currentDisplay: `${formatMmSs(currentMetrics.corridaTotalSec)} (${corridaNowPace})`,
    nextStepDisplay: `${formatMmSs(nextCorridaSec)} (${corridaNextPace})`,
    editalDisplay: `${formatMmSs(c.corridaMaxSec)} (${formatPacePerKm(c.corridaMaxSec)})`,
    nextStepDeltaLabel:
      corridaDropNow > 0
        ? `Baixar ${formatMmSs(corridaDropNow)} (de ${formatMmSs(currentMetrics.corridaTotalSec)} para ${formatMmSs(nextCorridaSec)})`
        : `Manter abaixo de ${formatMmSs(c.corridaSafeSec)} com folga`,
    whyThisStep: highImpactWeight
      ? `Com ${age} anos e ${weightKg} kg (IMC ${bmi}), não tente pular direto de ${formatMmSs(currentMetrics.corridaTotalSec)} para ${formatMmSs(c.corridaMaxSec)} — isso gera canelite e lesão no joelho! A IA dividiu sua evolução em ${corridaLadder.totalSteps} degraus seguros; seu foco agora é o Passo ${corridaLadder.currentStepNumber}: cravar ${formatMmSs(nextCorridaSec)} (${corridaNextPace}).`
      : `Para sair de ${formatMmSs(currentMetrics.corridaTotalSec)} (${corridaNowPace}) rumo a ${formatMmSs(c.corridaMaxSec)}, a IA definiu ${corridaLadder.totalSteps} etapas progressivas. Cumprindo o Passo ${corridaLadder.currentStepNumber} (${formatMmSs(nextCorridaSec)}), você destrava a próxima faixa de ritmo.`,
    exactWorkoutThisStep:
      currentMetrics.corridaTotalSec > c.corridaMaxSec + 120
        ? highImpactWeight
          ? `Treino do Passo ${corridaLadder.currentStepNumber} (proteção articular p/ ${weightKg} kg): 3x/sem — Dia A: 28 min alternando 4 min trote no pace ${corridaNextPace} + 2 min caminhada ativa; Dia B: 25 min bike/natação ou trote contínuo leve (zona aeróbica) + fortalecimento de panturrilha/canela; Dia C: Teste medido de 2.400m buscando baixar para ${formatMmSs(nextCorridaSec)}.`
          : `Treino do Passo ${corridaLadder.currentStepNumber}: 3x/sem — Dia A: 6x400m rodando cada volta em ${Math.round(nextCorridaSec / 6)}s (descanso 90s); Dia B: Rodagem contínua 25 min ritmo confortável; Dia C: Simulado 2.400m mirando ${formatMmSs(nextCorridaSec)}.`
        : currentMetrics.corridaTotalSec > c.corridaMaxSec
          ? `Treino do Passo ${corridaLadder.currentStepNumber} (ritmo de prova): 3x/sem — Dia A: 6x400m em ${Math.round(nextCorridaSec / 6)}s por volta (descanso 75s); Dia B: Tempo run 20 min contínuo em ${corridaNextPace}; Dia C: Teste 2.400m mirando ${formatMmSs(nextCorridaSec)}.`
          : `Manutenção & Folga: 2–3x/sem — 1 sessão 4x600m no pace ${formatPacePerKm(c.corridaSafeSec)}, 1 rodagem leve de 30 min e 1 teste de 2.400m a cada 14 dias.`,
    achievedEdital: corridaPassed,
    currentStepNumber: corridaLadder.currentStepNumber,
    totalSteps: corridaLadder.totalSteps,
    milestones: corridaLadder.milestones
  };

  // 2. BARRA FIXA
  const barraLadder = buildHigherIsBetterLadder({
    startVal: startMetrics.barras,
    currentVal: currentMetrics.barras,
    goalVal: c.barraMin,
    safeVal: c.barraSafe,
    stepSize: isMale ? 1 : 4,
    maxSteps: 6,
    roundInt: true,
    formatVal: (v) => `${Math.round(v)} ${c.barraUnit}`,
    formatDelta: (d) => `+${Math.round(d)} ${c.barraUnit}`
  });
  const nextBarraVal = Math.round(barraLadder.nextStepVal);
  const barraGainNow = Math.max(0, nextBarraVal - currentMetrics.barras);
  const barraPassed = currentMetrics.barras >= c.barraMin;

  const barraNextPlan: TafNextStepPlan = {
    key: 'barra',
    title: isMale ? 'Barra Fixa Dinâmica (Pronada)' : 'Isometria na Barra Fixa',
    startDisplay: `${startMetrics.barras} ${c.barraUnit}`,
    currentDisplay: `${currentMetrics.barras} ${c.barraUnit}`,
    nextStepDisplay: `${nextBarraVal} ${c.barraUnit}`,
    editalDisplay: `${c.barraMin} ${c.barraUnit}`,
    nextStepDeltaLabel:
      barraGainNow > 0
        ? `Subir +${barraGainNow} ${c.barraUnit} (de ${currentMetrics.barras} para ${nextBarraVal} ${c.barraUnit})`
        : `Manter acima de ${c.barraSafe} ${c.barraUnit} sem balanço`,
    whyThisStep: isMale
      ? `Na Barra Fixa, ganhar 1 repetição estrita por etapa consolida força real de dorsais e antebraço.${highImpactWeight ? ` Como você está com ${weightKg} kg, cada quilo perdido reduz direto a carga que seus braços precisam levantar!` : ''}`
      : `Na isometria feminina, evoluir blocos de +4s por etapa fortalece bíceps e pegada sem inflamar os tendões do cotovelo.`,
    exactWorkoutThisStep: isMale
      ? currentMetrics.barras < 2
        ? `Treino do Passo ${barraLadder.currentStepNumber}: 4x/sem — 5 séries de 3 barras negativas bem lentas (suba com banco/impulso e segure a descida por 5 segundos) + 4x10 puxadas pronadas no pulley/elástico + 3x25s pendurado na barra.`
        : `Treino do Passo ${barraLadder.currentStepNumber}: 4x/sem — 5 séries submáximas de ${Math.max(1, currentMetrics.barras - 1)} repetições estritas + 2 séries finais com negativas lentas até completar ${nextBarraVal} reps limpas.`
      : `Treino do Passo ${barraLadder.currentStepNumber}: 4x/sem — 5 séries de sustentação com queixo acima da barra tentando bater ${nextBarraVal}s (meta: somar 90s totais no treino) + remada australiana 4x12.`,
    achievedEdital: barraPassed,
    currentStepNumber: barraLadder.currentStepNumber,
    totalSteps: barraLadder.totalSteps,
    milestones: barraLadder.milestones
  };

  // 3. ABDOMINAL REMADOR
  const abdLadder = buildHigherIsBetterLadder({
    startVal: startMetrics.abdominais,
    currentVal: currentMetrics.abdominais,
    goalVal: c.abdominaisMin,
    safeVal: c.abdominaisSafe,
    stepSize: 4,
    maxSteps: 6,
    roundInt: true,
    formatVal: (v) => `${Math.round(v)} reps`,
    formatDelta: (d) => `+${Math.round(d)} reps`
  });
  const nextAbdVal = Math.round(abdLadder.nextStepVal);
  const abdGainNow = Math.max(0, nextAbdVal - currentMetrics.abdominais);
  const abdPassed = currentMetrics.abdominais >= c.abdominaisMin;

  const abdominalNextPlan: TafNextStepPlan = {
    key: 'abdominal',
    title: 'Abdominal Remador (1 Minuto)',
    startDisplay: `${startMetrics.abdominais} reps`,
    currentDisplay: `${currentMetrics.abdominais} reps`,
    nextStepDisplay: `${nextAbdVal} reps`,
    editalDisplay: `${c.abdominaisMin} reps`,
    nextStepDeltaLabel:
      abdGainNow > 0
        ? `Subir +${abdGainNow} reps em 60s (de ${currentMetrics.abdominais} para ${nextAbdVal})`
        : `Manter acima de ${c.abdominaisSafe} reps limpas`,
    whyThisStep: `Subir +4 repetições por etapa aumenta seu giro muscular sem perder a amplitude que o fiscal da AOCP exige.`,
    exactWorkoutThisStep: `Treino do Passo ${abdLadder.currentStepNumber}: 4x/sem — 6 blocos de 20s acelerados buscando ${Math.max(10, Math.ceil(nextAbdVal / 2.6))} reps por bloco (20s descanso) + 1 teste oficial de 60s no sábado visando ${nextAbdVal} reps.`,
    achievedEdital: abdPassed,
    currentStepNumber: abdLadder.currentStepNumber,
    totalSteps: abdLadder.totalSteps,
    milestones: abdLadder.milestones
  };

  // 4. SALTO EM DISTÂNCIA
  const saltoLadder = buildHigherIsBetterLadder({
    startVal: startMetrics.saltoM,
    currentVal: currentMetrics.saltoM,
    goalVal: c.saltoMin,
    safeVal: c.saltoSafe,
    stepSize: 0.15,
    maxSteps: 5,
    roundInt: false,
    formatVal: (v) => `${v.toFixed(2)} m`,
    formatDelta: (d) => `+${d.toFixed(2)} m`
  });
  const nextSaltoVal = Number(saltoLadder.nextStepVal.toFixed(2));
  const saltoGainNow = Number(Math.max(0, nextSaltoVal - currentMetrics.saltoM).toFixed(2));
  const saltoPassed = currentMetrics.saltoM >= c.saltoMin;

  const saltoNextPlan: TafNextStepPlan = {
    key: 'salto',
    title: 'Salto em Distância (Com Impulso)',
    startDisplay: `${startMetrics.saltoM.toFixed(2)} m`,
    currentDisplay: `${currentMetrics.saltoM.toFixed(2)} m`,
    nextStepDisplay: `${nextSaltoVal.toFixed(2)} m`,
    editalDisplay: `${c.saltoMin.toFixed(2)} m`,
    nextStepDeltaLabel:
      saltoGainNow > 0
        ? `Ganhar +${saltoGainNow.toFixed(2)} m (de ${currentMetrics.saltoM.toFixed(2)}m para ${nextSaltoVal.toFixed(2)}m)`
        : `Manter acima de ${c.saltoSafe.toFixed(2)} m sem queimar linha`,
    whyThisStep: `A evolução no salto vem de potência explosiva + acerto das passadas até a tábua de impulsão.`,
    exactWorkoutThisStep: `Treino do Passo ${saltoLadder.currentStepNumber}: 2x/sem — 4x6 saltos horizontais parados + 4x8 agachamentos com impulso + 6 saltos com corrida de 10–12 passadas buscando cravar ${nextSaltoVal.toFixed(2)}m.`,
    achievedEdital: saltoPassed,
    currentStepNumber: saltoLadder.currentStepNumber,
    totalSteps: saltoLadder.totalSteps,
    milestones: saltoLadder.milestones
  };

  // 5. NATAÇÃO 50m
  const natacaoLadder = buildLowerIsBetterLadder({
    startVal: startMetrics.natacaoSec,
    currentVal: currentMetrics.natacaoSec,
    goalVal: c.natacaoMaxSec,
    safeVal: c.natacaoSafeSec,
    stepSize: 5,
    maxSteps: 6,
    formatVal: (s) => `${Math.round(s)}s`,
    formatDelta: (d) => `-${Math.round(Math.abs(d))}s`
  });
  const nextNatacaoSec = Math.round(natacaoLadder.nextStepVal);
  const natDropNow = Math.max(0, currentMetrics.natacaoSec - nextNatacaoSec);
  const natacaoPassed = currentMetrics.natacaoSec > 0 && currentMetrics.natacaoSec <= c.natacaoMaxSec;

  const natacaoNextPlan: TafNextStepPlan = {
    key: 'natacao',
    title: 'Natação 50 Metros (Livre)',
    startDisplay: `${startMetrics.natacaoSec}s`,
    currentDisplay: `${currentMetrics.natacaoSec}s`,
    nextStepDisplay: `${nextNatacaoSec}s`,
    editalDisplay: `≤ ${c.natacaoMaxSec}s`,
    nextStepDeltaLabel:
      natDropNow > 0
        ? `Baixar -${natDropNow}s (de ${currentMetrics.natacaoSec}s para ${nextNatacaoSec}s)`
        : `Manter abaixo de ${c.natacaoSafeSec}s com virada limpa`,
    whyThisStep: `Ajustando deslize na saída e respiração lateral a cada 3 braçadas, você corta 4s–6s logo nas primeiras sessões.`,
    exactWorkoutThisStep: `Treino do Passo ${natacaoLadder.currentStepNumber}: 2–3x/sem — 8 tiros de 25m fortes (descanso 45s) + 4 tiros de 50m cronometrados visando bater ${nextNatacaoSec}s.`,
    achievedEdital: natacaoPassed,
    currentStepNumber: natacaoLadder.currentStepNumber,
    totalSteps: natacaoLadder.totalSteps,
    milestones: natacaoLadder.milestones
  };

  // 6. PESO CORPORAL (incluído na trilha se estiver acima do peso ideal)
  const nextStepPlans: TafNextStepPlan[] = [
    corridaNextPlan,
    barraNextPlan,
    abdominalNextPlan,
    saltoNextPlan,
    natacaoNextPlan
  ];

  if (weightKg > idealWeightMaxKg + 1.5) {
    const weeklyLossStep = bmi >= 30 ? 0.9 : 0.6;
    const shortTermGoalWeight = Math.max(
      idealWeightMaxKg,
      Number((weightKg - weeklyLossStep * Math.min(6, Math.max(4, profile.weeksUntilTaf))).toFixed(1))
    );
    const weightLadder = buildLowerIsBetterLadder({
      startVal: startWeight,
      currentVal: weightKg,
      goalVal: shortTermGoalWeight,
      safeVal: idealWeightMaxKg,
      stepSize: weeklyLossStep,
      maxSteps: 6,
      formatVal: (w) => `${w.toFixed(1)} kg`,
      formatDelta: (d) => `-${Math.abs(d).toFixed(1)} kg`
    });
    const nextWeightTarget = Number(weightLadder.nextStepVal.toFixed(1));
    const kgDropNow = Number(Math.max(0, weightKg - nextWeightTarget).toFixed(1));

    const weightPlan: TafNextStepPlan = {
      key: 'peso',
      title: 'Peso Corporal Tático (Força Relativa)',
      startDisplay: `${startWeight.toFixed(1)} kg`,
      currentDisplay: `${weightKg.toFixed(1)} kg (IMC ${bmi})`,
      nextStepDisplay: `${nextWeightTarget.toFixed(1)} kg`,
      editalDisplay: `${idealWeightMinKg}–${idealWeightMaxKg} kg`,
      nextStepDeltaLabel: `Reduzir -${kgDropNow.toFixed(1)} kg (de ${weightKg.toFixed(1)} kg para ${nextWeightTarget.toFixed(1)} kg)`,
      whyThisStep: `Cada -1 kg reduzido tira sobrecarga dos joelhos nos 2.400m (~3s a 4s mais rápido) e deixa a Barra Fixa muito mais leve!`,
      exactWorkoutThisStep: `Meta do Passo ${weightLadder.currentStepNumber}: déficit calórico moderado (-400 kcal/dia), proteína alta (~${Math.round(idealWeightMaxKg * 1.8)}g/dia), água (${(weightKg * 0.035).toFixed(1)}L/dia) e 0 bebidas açucaradas até bater ${nextWeightTarget.toFixed(1)} kg.`,
      achievedEdital: weightKg <= idealWeightMaxKg,
      currentStepNumber: weightLadder.currentStepNumber,
      totalSteps: weightLadder.totalSteps,
      milestones: weightLadder.milestones
    };
    nextStepPlans.unshift(weightPlan);
  }

  // Diagnóstico individual dos 5 testes (mantido completo)
  const diagnostics: TafTestDiagnostic[] = [
    (() => {
      const cur = currentMetrics.barras;
      const diffMin = c.barraMin - cur;
      const diffSafe = c.barraSafe - cur;
      const status: TafTestDiagnostic['status'] =
        cur < c.barraMin ? 'critico' : cur < c.barraSafe ? 'no_limite' : 'seguro';
      return {
        key: 'barra',
        title: isMale ? '1. Barra Fixa Dinâmica (Pronada)' : '1. Isometria na Barra Fixa',
        currentDisplay: `${cur} ${c.barraUnit}`,
        targetDisplay: `Mín. ${c.barraMin} ${c.barraUnit}`,
        safeTargetDisplay: `Folga: ${c.barraSafe} ${c.barraUnit}`,
        percent: perTestPct.barra,
        status,
        gapSummary:
          diffMin > 0
            ? `Faltam ${diffMin} ${c.barraUnit} para o edital (${c.barraMin}). Próximo degrau da IA: chegar em ${nextBarraVal} ${c.barraUnit}.`
            : diffSafe > 0
              ? `Você bate o mínimo (${c.barraMin}), mas sem folga! Suba para ${c.barraSafe} ${c.barraUnit}.`
              : `Excelente folga! Acima da margem segura (${c.barraSafe} ${c.barraUnit}).`,
        actionPlan: barraNextPlan.exactWorkoutThisStep
      };
    })(),
    (() => {
      const cur = currentMetrics.saltoM;
      const diffMin = Number((c.saltoMin - cur).toFixed(2));
      const diffSafe = Number((c.saltoSafe - cur).toFixed(2));
      const status: TafTestDiagnostic['status'] =
        cur < c.saltoMin ? 'critico' : cur < c.saltoSafe ? 'no_limite' : 'seguro';
      return {
        key: 'salto',
        title: '2. Salto em Distância (Com Impulso)',
        currentDisplay: `${cur.toFixed(2)} m`,
        targetDisplay: `Mín. ${c.saltoMin.toFixed(2)} m`,
        safeTargetDisplay: `Folga: ${c.saltoSafe.toFixed(2)} m`,
        percent: perTestPct.salto,
        status,
        gapSummary:
          diffMin > 0
            ? `Faltam ${diffMin.toFixed(2)} m para o mínimo (${c.saltoMin.toFixed(2)} m). Próximo degrau da IA: ${nextSaltoVal.toFixed(2)} m.`
            : diffSafe > 0
              ? `Apto no limite! Busque ganhar +${diffSafe.toFixed(2)} m para evitar queima de linha.`
              : `Marca segura! Mantenha técnica de passada e aterrissagem.`,
        actionPlan: saltoNextPlan.exactWorkoutThisStep
      };
    })(),
    (() => {
      const cur = currentMetrics.natacaoSec;
      const diffMin = cur - c.natacaoMaxSec;
      const diffSafe = cur - c.natacaoSafeSec;
      const status: TafTestDiagnostic['status'] =
        cur <= 0 || cur > c.natacaoMaxSec ? 'critico' : cur > c.natacaoSafeSec ? 'no_limite' : 'seguro';
      return {
        key: 'natacao',
        title: '3. Natação 50 Metros (Estilo Livre)',
        currentDisplay: `${cur}s`,
        targetDisplay: `Máx. ${c.natacaoMaxSec}s`,
        safeTargetDisplay: `Folga: ≤ ${c.natacaoSafeSec}s`,
        percent: perTestPct.natacao,
        status,
        gapSummary:
          diffMin > 0
            ? `Está ${diffMin}s acima do limite (${c.natacaoMaxSec}s). Próximo degrau da IA: baixar para ${nextNatacaoSec}s.`
            : diffSafe > 0
              ? `Dentro do limite, mas apertado (${c.natacaoMaxSec - cur}s de folga). Busque ${c.natacaoSafeSec}s.`
              : `Excelente! ${c.natacaoMaxSec - cur}s abaixo do teto do edital.`,
        actionPlan: natacaoNextPlan.exactWorkoutThisStep
      };
    })(),
    (() => {
      const cur = currentMetrics.abdominais;
      const diffMin = c.abdominaisMin - cur;
      const diffSafe = c.abdominaisSafe - cur;
      const status: TafTestDiagnostic['status'] =
        cur < c.abdominaisMin ? 'critico' : cur < c.abdominaisSafe ? 'no_limite' : 'seguro';
      return {
        key: 'abdominal',
        title: '4. Abdominal Remador (1 Minuto)',
        currentDisplay: `${cur} reps`,
        targetDisplay: `Mín. ${c.abdominaisMin} reps`,
        safeTargetDisplay: `Folga: ${c.abdominaisSafe} reps`,
        percent: perTestPct.abdominal,
        status,
        gapSummary:
          diffMin > 0
            ? `Faltam ${diffMin} reps para o mínimo (${c.abdominaisMin}). Próximo degrau da IA: bater ${nextAbdVal} reps.`
            : diffSafe > 0
              ? `Apto, mas sem folga para repetições invalidadas! Mire ${c.abdominaisSafe} reps.`
              : `Ótima margem de segurança! Mantenha técnica estrita AOCP.`,
        actionPlan: abdominalNextPlan.exactWorkoutThisStep
      };
    })(),
    (() => {
      const cur = currentMetrics.corridaTotalSec;
      const diffMin = cur - c.corridaMaxSec;
      const diffSafe = cur - c.corridaSafeSec;
      const status: TafTestDiagnostic['status'] =
        cur <= 0 || cur > c.corridaMaxSec ? 'critico' : cur > c.corridaSafeSec ? 'no_limite' : 'seguro';
      return {
        key: 'corrida',
        title: '5. Corrida de 2.400 Metros',
        currentDisplay: `${formatMmSs(cur)} (${corridaNowPace})`,
        targetDisplay: `Máx. ${formatMmSs(c.corridaMaxSec)} (${formatPacePerKm(c.corridaMaxSec)})`,
        safeTargetDisplay: `Folga: ${formatMmSs(c.corridaSafeSec)} (${formatPacePerKm(c.corridaSafeSec)})`,
        percent: perTestPct.corrida,
        status,
        gapSummary:
          diffMin > 0
            ? `Está ${formatMmSs(diffMin)} acima do teto (${formatMmSs(c.corridaMaxSec)}). Próximo degrau seguro da IA: baixar para ${formatMmSs(nextCorridaSec)} (${corridaNextPace}).`
            : diffSafe > 0
              ? `Dentro do tempo, mas apertado (${formatMmSs(c.corridaMaxSec - cur)} de folga). Baixe para ${formatMmSs(c.corridaSafeSec)}.`
              : `Excelente condicionamento! ${formatMmSs(c.corridaMaxSec - cur)} abaixo do teto do edital.`,
        actionPlan: corridaNextPlan.exactWorkoutThisStep
      };
    })()
  ];

  // Prioridade #1: menor percentual de prontidão
  const priorityTest = [...diagnostics].sort((a, b) => a.percent - b.percent)[0];
  const primaryNextStep =
    nextStepPlans.find((p) => p.key === priorityTest.key) || corridaNextPlan;

  // Cálculo da Média de Evolução com base nos check-ins alimentados pelo aluno
  let evolution: TafEvolutionSummary = {
    totalCheckins: history.length,
    daysTracked: 0,
    weightDeltaKg: 0,
    barraDelta: 0,
    saltoDeltaM: 0,
    natacaoDeltaSec: 0,
    abdominalDelta: 0,
    corridaDeltaSec: 0,
    readinessDelta: 0,
    avgReadinessGainPerWeek: 0,
    estimatedWeeksTo100: null
  };

  if (history.length >= 2) {
    const first = history[0];
    const last = history[history.length - 1];
    const diffMs = Math.max(0, new Date(last.recordedAt).getTime() - new Date(first.recordedAt).getTime());
    const daysTracked = Math.max(1, Math.round(diffMs / 86400000));
    const weeksElapsed = Math.max(0.5, daysTracked / 7);

    const readinessDelta = last.readinessScore - first.readinessScore;
    const avgReadinessGainPerWeek = Number((readinessDelta / weeksElapsed).toFixed(1));
    const remaining = Math.max(0, 100 - last.readinessScore);
    const estimatedWeeksTo100 =
      remaining === 0
        ? 0
        : avgReadinessGainPerWeek > 0.5
          ? Math.max(1, Math.ceil(remaining / avgReadinessGainPerWeek))
          : null;

    evolution = {
      totalCheckins: history.length,
      daysTracked,
      weightDeltaKg: Number((last.weightKg - first.weightKg).toFixed(1)),
      barraDelta: last.barras - first.barras,
      saltoDeltaM: Number((last.saltoM - first.saltoM).toFixed(2)),
      natacaoDeltaSec: last.natacaoSec - first.natacaoSec,
      abdominalDelta: last.abdominais - first.abdominais,
      corridaDeltaSec: last.corridaTotalSec - first.corridaTotalSec,
      readinessDelta,
      avgReadinessGainPerWeek,
      estimatedWeeksTo100
    };
  }

  // Feedback Inteligente sobre Evolução & Próximo Passo
  let evolutionFeedback: TafEvolutionFeedback;
  if (history.length === 0) {
    evolutionFeedback = {
      badge: 'MÉDIA DE COMEÇO GERADA',
      tone: 'start',
      title: `Seu ponto de partida foi calculado (${age} anos • ${weightKg} kg • ${formatMmSs(currentMetrics.corridaTotalSec)} nos 2.400m)`,
      message: `A IA criou sua escada progressiva personalizada. Seu 1º alvo imediato em "${primaryNextStep.title}" é sair de ${primaryNextStep.currentDisplay} para ${primaryNextStep.nextStepDisplay}. Clique em "Salvar & Alimentar IA" abaixo para travar seu ponto de partida!`,
      nextCheckinSuggestion: 'Volte daqui a 5 a 7 dias, atualize seu peso e tempos novos e a IA destrava automaticamente o próximo degrau.'
    };
  } else if (history.length === 1) {
    evolutionFeedback = {
      badge: 'PONTO DE PARTIDA TRAVADO',
      tone: 'start',
      title: `Média de começo registrada! Agora cumpra o Passo ${primaryNextStep.currentStepNumber} da IA.`,
      message: `Foco principal esta semana: ${primaryNextStep.title} → ${primaryNextStep.nextStepDeltaLabel}.${weightKg > idealWeightMaxKg + 1.5 ? ` Em paralelo, busque reduzir ~${bmi >= 30 ? '0,8' : '0,5'} kg de peso.` : ''}`,
      nextCheckinSuggestion: 'Quando fizer seu próximo treino avaliado (em 5–7 dias), alimente a IA novamente para medir sua velocidade real de evolução!'
    };
  } else {
    const prev = history[history.length - 2];
    const last = history[history.length - 1];
    const stepDelta = last.readinessScore - prev.readinessScore;
    const runImprovedSec = prev.corridaTotalSec - last.corridaTotalSec;
    const weightLostKg = Number((prev.weightKg - last.weightKg).toFixed(1));

    if (stepDelta > 0 || runImprovedSec > 0 || weightLostKg > 0.2) {
      const highlights: string[] = [];
      if (stepDelta > 0) highlights.push(`+${stepDelta}% de prontidão`);
      if (runImprovedSec > 0) highlights.push(`-${formatMmSs(runImprovedSec)} nos 2.400m`);
      if (weightLostKg > 0.2) highlights.push(`-${weightLostKg} kg no peso`);
      evolutionFeedback = {
        badge: 'EVOLUÇÃO CONFIRMADA',
        tone: 'up',
        title: `Excelente progresso no último check-in (${highlights.join(' • ')})!`,
        message: `Desde a sua média de começo você acumulou ${evolution.readinessDelta >= 0 ? '+' : ''}${evolution.readinessDelta}% (ritmo de ${evolution.avgReadinessGainPerWeek >= 0 ? '+' : ''}${evolution.avgReadinessGainPerWeek}%/semana). A IA já recalculou seu próximo passo: ${primaryNextStep.title} → ${primaryNextStep.nextStepDisplay}!`,
        nextCheckinSuggestion: 'Continue alimentando a plataforma toda semana para recalibrar cada nova etapa até 100%.'
      };
    } else if (stepDelta === 0) {
      evolutionFeedback = {
        badge: 'PLATÔ DETECTADO',
        tone: 'steady',
        title: 'Suas marcas empataram com o último registro — hora de mudar o estímulo!',
        message: `Para destravar o Passo ${primaryNextStep.currentStepNumber} em "${primaryNextStep.title}" (${primaryNextStep.nextStepDisplay}), aplique exatamente o treino progressivo abaixo e verifique sono e hidratação.`,
        nextCheckinSuggestion: 'Siga o ajuste por 7 dias e registre o novo resultado para confirmar a quebra do platô.'
      };
    } else {
      evolutionFeedback = {
        badge: 'AJUSTE TÁTICO DA IA',
        tone: 'alert',
        title: `Queda pontual de ${stepDelta}% no último check-in — sem pânico, recalibramos sua rota!`,
        message: `Cansaço acumulado, calor ou pouco descanso podem causar oscilação. Foque apenas no Passo ${primaryNextStep.currentStepNumber} de "${primaryNextStep.title}" (${primaryNextStep.nextStepDisplay}) sem exagerar no volume esta semana.`,
        nextCheckinSuggestion: 'Recupere 48h antes do próximo teste e alimente a IA novamente para retomar a curva de subida.'
      };
    }
  }

  // Distribuição semanal adaptada aos dias disponíveis e ao Passo atual
  const days = Math.min(6, Math.max(3, profile.trainingDaysPerWeek || 4));
  const fullSplit = [
    {
      day: 'Dia 1 (Seg)',
      focus: `Barra (Passo ${barraNextPlan.currentStepNumber}) + Corrida (Passo ${corridaNextPlan.currentStepNumber})`,
      details: `${isMale ? `Meta Barra: ${nextBarraVal} reps` : `Meta Isometria: ${nextBarraVal}s`} + Corrida visando pace ${corridaNextPace} (alvo ${formatMmSs(nextCorridaSec)}).`
    },
    {
      day: 'Dia 2 (Ter)',
      focus: `Natação (${nextNatacaoSec}s) + Salto (${nextSaltoVal.toFixed(2)}m)`,
      details: `8x25m velocidade na piscina + 4x6 saltos horizontais + fortalecimento core/prancha 3x45s.`
    },
    {
      day: 'Dia 3 (Qua)',
      focus: `Base Aeróbica + Remador (${nextAbdVal} reps)`,
      details: `${highImpactWeight ? '25–30 min caminhada forte/trote leve ou bike (proteção articular)' : 'Rodagem contínua 25–30 min leve'} + 6x20s Abdominal Remador acelerado.`
    },
    {
      day: 'Dia 4 (Qui)',
      focus: `Foco no Próximo Passo: ${primaryNextStep.title}`,
      details: primaryNextStep.exactWorkoutThisStep
    },
    {
      day: 'Dia 5 (Sex)',
      focus: 'Técnica de Prova + Mobilidade',
      details: `4x50m piscina mirando ${nextNatacaoSec}s + 6 saltos medidos com marcação de passada + alongamento.`
    },
    {
      day: 'Dia 6 (Sáb)',
      focus: 'Teste Semanal + Alimentar a IA',
      details: `Meça seu peso + 5 provas e clique em "Salvar & Alimentar a IA" para liberar o próximo degrau da evolução!`
    }
  ];
  const weeklySplit =
    days === 3
      ? [fullSplit[0], fullSplit[3], fullSplit[5]]
      : days === 4
        ? [fullSplit[0], fullSplit[1], fullSplit[3], fullSplit[5]]
        : days === 5
          ? [fullSplit[0], fullSplit[1], fullSplit[2], fullSplit[3], fullSplit[5]]
          : fullSplit;

  const coachHeadline =
    testsPassed === 5 && readinessScore >= 90
      ? `Nível operacional excelente (${readinessScore}% • 5/5)! Mantenha constância e alimente a IA semanalmente para segurar a folga.`
      : testsPassed === 5
        ? `Você já bate os 5 mínimos (${readinessScore}%), mas ainda sem folga em "${priorityTest.title}". Próximo passo: ${primaryNextStep.nextStepDisplay}!`
        : `Você passa em ${testsPassed}/5 provas (${readinessScore}%). A IA traçou sua escada de evolução — Próximo Passo agora: ${primaryNextStep.title} → ${primaryNextStep.nextStepDisplay}!`;

  return {
    bmi,
    bmiLabel,
    bmiColor,
    idealWeightMinKg,
    idealWeightMaxKg,
    weightAdvice,
    heightCheckPassed,
    heightCheckLabel,
    readinessScore,
    testsPassed,
    priorityTest,
    diagnostics,
    evolution,
    evolutionFeedback,
    primaryNextStep,
    nextStepPlans,
    weeklySplit,
    coachHeadline
  };
}
