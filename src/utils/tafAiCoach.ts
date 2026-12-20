/**
 * IA COACH FÍSICO TAF PMPE (BASE 35 • INSTITUTO AOCP)
 * Armazena ficha biométrica (peso, altura, idade, nível, frequência) + histórico de check-ins
 * no Supabase (`base35_kv_store`) + localStorage, calcula média real de evolução semanal
 * e gera diagnóstico personalizado do que falta e o que o aluno deve treinar.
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
    weightKg: gender === 'male' ? 78 : 62,
    heightCm: gender === 'male' ? 175 : 164,
    age: 23,
    fitnessLevel: 'iniciante',
    trainingDaysPerWeek: 4,
    weeksUntilTaf: 10,
    updatedAt: new Date().toISOString()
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
  weeklySplit: Array<{ day: string; focus: string; details: string }>;
  coachHeadline: string;
}

export function generateTafAiCoachReport(
  profile: TafBiometricProfile,
  currentMetrics: TafMetricsSnapshot,
  history: TafEvolutionEntry[]
): TafAiCoachReport {
  const c = getTafCriteriaByGender(profile.gender);
  const heightM = Math.max(1.2, (profile.heightCm || 170) / 100);
  const weightKg = Math.max(35, profile.weightKg || 70);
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
    weightAdvice = `Seu IMC (${bmi}) está ${kgToLose} kg acima da zona de máxima performance (${idealWeightMinKg}–${idealWeightMaxKg} kg). Reduzir cerca de ${kgToLose} kg de forma gradual (~0,5 kg/semana) pode liberar +1 a +2 barras extras e baixar 25s–45s na corrida de 2.400m!`;
  } else if (bmi >= 28) {
    bmiLabel = 'Peso Elevado (Alto Risco na Barra e 2.400m)';
    bmiColor = '#f87171';
    const kgToLose = Math.max(3, Math.round(weightKg - idealWeightMaxKg));
    weightAdvice = `Atenção: com IMC ${bmi} (${weightKg} kg), cada quilo extra pesa muito na Barra Fixa e sobrecarrega joelhos/canelas nos 2.400m. Meta tática recomendada: déficit calórico moderado (-400 kcal/dia) com proteína alta para reduzir ~${kgToLose} kg progressivamente (faixa alvo: ${idealWeightMinKg}–${idealWeightMaxKg} kg) e incluir treinos de baixo impacto (natação/bike) junto à corrida.`;
  }

  const heightCheckPassed = profile.heightCm >= c.minHeightCm;
  const heightCheckLabel = heightCheckPassed
    ? `✓ Altura (${(profile.heightCm / 100).toFixed(2)}m) dentro do mínimo do edital PMPE (${(c.minHeightCm / 100).toFixed(2)}m).`
    : `⚠️ Atenção: sua altura informada (${(profile.heightCm / 100).toFixed(2)}m) está abaixo do mínimo do edital PMPE (${(c.minHeightCm / 100).toFixed(2)}m para ${profile.gender === 'male' ? 'Masculino' : 'Feminino'}). Confira sua medição descalço(a)!`;

  const { readinessScore, testsPassed, perTestPct } = computeReadinessAndPasses(currentMetrics, profile.gender);

  const isMale = profile.gender === 'male';
  const highImpactWeight = bmi >= 26;

  // Diagnóstico individual dos 5 testes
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
            ? `Faltam ${diffMin} ${c.barraUnit} para o mínimo do edital (${c.barraMin}) e ${diffSafe} ${c.barraUnit} para a zona segura (${c.barraSafe}).`
            : diffSafe > 0
              ? `Você bate o mínimo (${c.barraMin}), mas está sem folga! Ganhe mais ${diffSafe} ${c.barraUnit} para não correr risco com fiscal rigoroso.`
              : `Excelente folga! Acima da margem de segurança (${c.barraSafe} ${c.barraUnit}).`,
        actionPlan: isMale
          ? diffMin > 0
            ? `Faça 4x/semana: 5 séries de barras negativas lentas (desça em 5s), 4 séries de puxada pronada com elástico/graviton até a falha e 3x20s pendurado para força de pegada.${highImpactWeight ? ' Reduzir peso corporal vai acelerar direto esse ganho.' : ''}`
            : `Método Greasing the Groove: faça 4 séries submáximas ao longo do dia (ex: ${Math.max(3, cur - 1)} reps estritas sem balançar pernas, queixo acima da barra e extensão total dos cotovelos).`
          : diffMin > 0
            ? `Treine 4x/semana: 5 séries de isometria com queixo acima da barra segurando o máximo possível (meta: somar 90s totais no treino) + remada australiana 4x12 para fortalecer bíceps e dorsais.`
            : `Faça 3x/semana 3 séries de sustentação visando bater ${c.barraSafe}s limpos, mantendo cotovelos fechados e respiração controlada.`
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
            ? `Faltam ${diffMin.toFixed(2)} m para o mínimo (${c.saltoMin.toFixed(2)} m) e ${diffSafe.toFixed(2)} m para margem segura.`
            : diffSafe > 0
              ? `Apto no limite! Busque ganhar +${diffSafe.toFixed(2)} m para evitar queima de linha na tábua de impulsão.`
              : `Marca segura! Mantenha técnica de corrida de aproximação e aterrissagem sem cair para trás.`,
        actionPlan:
          diffMin > 0
            ? `Inclua 2x/semana pliometria explosiva: 4x6 saltos horizontais parados, 4x8 agachamentos com salto e treino de marcação de passadas (10–12 passadas) para acertar a tábua sem queimar.`
            : `Faça 1x/semana 6 saltos técnicos medidos com trena focando em projetar os braços para frente e flexionar os joelhos na queda na areia.`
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
            ? `Você está ${diffMin}s acima do limite máximo (${c.natacaoMaxSec}s). Precisa baixar ${diffMin}s para passar e ${diffSafe}s para nadar com folga.`
            : diffSafe > 0
              ? `Tempo dentro do limite, mas apertado (${c.natacaoMaxSec - cur}s de folga). Busque baixar ${diffSafe}s.`
              : `Excelente! Você tem ${c.natacaoMaxSec - cur}s de folga abaixo do teto do edital.`,
        actionPlan:
          diffMin > 0
            ? `Vá à piscina 2–3x/semana: faça 8 tiros de 25m em ritmo forte (descanso 45s) + 4 tiros de 50m cronometrados. Trabalhe saída do bloco/borda com deslize submerso (ganha 3–4s grátis) e respiração lateral a cada 3 braçadas.`
            : `Mantenha 1–2 sessões semanais simulando 50m em piscina de 25m (com virada firme tocando a parede e impulsionando forte com as pernas).`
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
            ? `Faltam ${diffMin} repetições para bater o mínimo (${c.abdominaisMin}) e ${diffSafe} para a zona segura (${c.abdominaisSafe}).`
            : diffSafe > 0
              ? `Apto, mas qualquer repetição invalidada pelo fiscal coloca em risco! Mire ${c.abdominaisSafe} reps limpas.`
              : `Ótima margem de segurança! Continue validando a técnica oficial (braços estendidos atrás + cotovelos passando a linha dos joelhos).`,
        actionPlan:
          diffMin > 0
            ? `Treine 4x/semana em formato EMOM: 6 séries de 20 segundos em ritmo acelerado (meta: 15–16 reps por bloco, descanso 20s) + 1 teste cronometrado de 60s aos sábados.`
            : `Faça 2–3x/semana 3 séries de 45s mantendo cadência constante (cerca de 1 remador a cada 1,3s) sem perder a amplitude exigida pela banca AOCP.`
      };
    })(),
    (() => {
      const cur = currentMetrics.corridaTotalSec;
      const diffMin = cur - c.corridaMaxSec;
      const diffSafe = cur - c.corridaSafeSec;
      const curPace = formatPacePerKm(cur);
      const targetPace = formatPacePerKm(c.corridaMaxSec);
      const safePace = formatPacePerKm(c.corridaSafeSec);
      const status: TafTestDiagnostic['status'] =
        cur <= 0 || cur > c.corridaMaxSec ? 'critico' : cur > c.corridaSafeSec ? 'no_limite' : 'seguro';
      return {
        key: 'corrida',
        title: '5. Corrida de 2.400 Metros',
        currentDisplay: `${formatMmSs(cur)} (${curPace})`,
        targetDisplay: `Máx. ${formatMmSs(c.corridaMaxSec)} (${targetPace})`,
        safeTargetDisplay: `Folga: ${formatMmSs(c.corridaSafeSec)} (${safePace})`,
        percent: perTestPct.corrida,
        status,
        gapSummary:
          diffMin > 0
            ? `Está ${formatMmSs(diffMin)} acima do teto (${formatMmSs(c.corridaMaxSec)}). Seu ritmo atual é ${curPace} e precisa atingir no mínimo ${targetPace}.`
            : diffSafe > 0
              ? `Dentro do tempo, mas com margem curta (${formatMmSs(c.corridaMaxSec - cur)}). Baixe ${formatMmSs(diffSafe)} para correr tranquilo no calor de PE.`
              : `Excelente condicionamento aeróbico! ${formatMmSs(c.corridaMaxSec - cur)} abaixo do tempo máximo.`,
        actionPlan:
          diffMin > 0
            ? `Treine 3x/semana: Dia A = Tiros 6x400m no ritmo alvo (${targetPace}, ou ~${Math.round(c.corridaMaxSec / 6)}s cada volta de 400m) com 90s trote; Dia B = Rodagem contínua leve de 25–30 min para base aeróbica; Dia C = Fartlek ou Simulado 2.400m medido.${highImpactWeight ? ' Atenção ao tênis com amortecimento e fortalecimento de panturrilha/canela.' : ''}`
            : `Mantenha 2–3 treinos semanais: 1 treino intervalado (4x600m em ${safePace}), 1 rodagem leve de 30 min e 1 simulado oficial de 2.400m a cada 14 dias.`
      };
    })()
  ];

  // Prioridade #1: menor percentual de prontidão (pior prova)
  const priorityTest = [...diagnostics].sort((a, b) => a.percent - b.percent)[0];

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

  // Monta distribuição semanal adaptada aos dias disponíveis do aluno
  const days = Math.min(6, Math.max(3, profile.trainingDaysPerWeek || 4));
  const fullSplit = [
    {
      day: 'Dia 1 (Seg)',
      focus: 'Força Barra + Corrida Intervalada',
      details: `${isMale ? '5 séries Barra/Negativas' : '5 séries Isometria Barra'} + 6x400m tiros no pace ${formatPacePerKm(c.corridaMaxSec)} + 4x30 Remadores.`
    },
    {
      day: 'Dia 2 (Ter)',
      focus: 'Natação 50m + Pliometria Salto',
      details: `8x25m velocidade na piscina + 4x6 saltos horizontais explosivos + core/prancha 3x45s.`
    },
    {
      day: 'Dia 3 (Qua)',
      focus: 'Base Aeróbica + Cadência Abdominal',
      details: `Rodagem contínua 25–30 min ritmo conversável + 6x20s Abdominal Remador acelerado.`
    },
    {
      day: 'Dia 4 (Qui)',
      focus: 'Foco no Ponto Fraco + Força',
      details: `Sessão extra dedicada a "${priorityTest.title}" + fortalecimento dorsal/pegada e mobilidade.`
    },
    {
      day: 'Dia 5 (Sex)',
      focus: 'Natação Técnica + Salto Medido',
      details: `4x50m cronometrados (meta ≤ ${c.natacaoSafeSec}s) + 6 saltos com marcação de passada.`
    },
    {
      day: 'Dia 6 (Sáb)',
      focus: 'Simulado Real TAF + Check-in na IA',
      details: `Teste os 5 índices cronometrados e registre os resultados aqui na IA para recalcular sua média semanal!`
    }
  ];
  const weeklySplit =
    days === 3
      ? [fullSplit[0], fullSplit[1], fullSplit[5]]
      : days === 4
        ? [fullSplit[0], fullSplit[1], fullSplit[3], fullSplit[5]]
        : days === 5
          ? [fullSplit[0], fullSplit[1], fullSplit[2], fullSplit[3], fullSplit[5]]
          : fullSplit;

  const coachHeadline =
    testsPassed === 5 && readinessScore >= 90
      ? `Excelente nível operacional (${readinessScore}% de prontidão)! Todos os 5 índices batidos com folga — mantenha constância e alimente a IA semanalmente.`
      : testsPassed === 5
        ? `Você já bate os 5 mínimos (${readinessScore}% de prontidão), mas ainda está próximo do corte em "${priorityTest.title}". Ganhe margem de segurança!`
        : `Atenção: você passa em ${testsPassed}/5 provas (${readinessScore}% de prontidão). Prioridade máxima agora: atacar "${priorityTest.title}" seguindo o plano abaixo!`;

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
    weeklySplit,
    coachHeadline
  };
}
