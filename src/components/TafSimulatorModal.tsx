import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Activity,
  Timer,
  CheckCircle2,
  AlertTriangle,
  Award,
  Play,
  Pause,
  RotateCcw,
  X,
  Printer,
  Calendar,
  Sparkles,
  TrendingUp,
  Brain,
  Scale,
  Ruler,
  Target,
  Plus,
  Minus,
  Save,
  Trash2,
  Cloud,
  ChevronRight,
  Flame,
  Dumbbell,
  Lock,
  Compass,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/sound';
import {
  type TafGender,
  type TafFitnessLevel,
  type TafBiometricProfile,
  type TafEvolutionEntry,
  type TafMetricsSnapshot,
  type TafNextStepPlan,
  getTafCriteriaByGender,
  formatMmSs,
  formatPacePerKm,
  getDefaultTafProfile,
  getDefaultStartingMetrics,
  getLocalTafCoachData,
  fetchTafCoachDataFromCloud,
  saveTafCoachDataToCloud,
  computeReadinessAndPasses,
  generateTafAiCoachReport
} from '../utils/tafAiCoach';

interface TafSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName?: string;
  isPaidAccess?: boolean;
  onRequestUpgrade?: () => void;
}

type ActiveTab = 'ia_coach' | 'calculadora' | 'cronometro' | 'treinamento';

export const TafSimulatorModal: React.FC<TafSimulatorModalProps> = ({
  isOpen,
  onClose,
  userName = 'Soldado',
  isPaidAccess = false,
  onRequestUpgrade
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('ia_coach');
  const [gender, setGender] = useState<TafGender>('male');
  const [selectedLadderKey, setSelectedLadderKey] = useState<TafNextStepPlan['key'] | 'all'>('all');

  // Biometria do aluno (alimenta a IA Coach Física)
  const [profile, setProfile] = useState<TafBiometricProfile>(() => getDefaultTafProfile('male'));
  const [history, setHistory] = useState<TafEvolutionEntry[]>([]);
  const [checkinNote, setCheckinNote] = useState<string>('');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [feedbackBanner, setFeedbackBanner] = useState<{ type: 'success' | 'info'; text: string } | null>(null);

  // Índices atuais das 5 provas oficiais PMPE / AOCP (inicia com marcas realistas de partida até o aluno preencher)
  const defaultStart = getDefaultStartingMetrics('male');
  const [barras, setBarras] = useState<number>(defaultStart.barras);
  const [salto, setSalto] = useState<number>(defaultStart.saltoM);
  const [natacaoSec, setNatacaoSec] = useState<number>(defaultStart.natacaoSec);
  const [abdominais, setAbdominais] = useState<number>(defaultStart.abdominais);
  const [corridaMin, setCorridaMin] = useState<number>(Math.floor(defaultStart.corridaTotalSec / 60));
  const [corridaSec, setCorridaSec] = useState<number>(defaultStart.corridaTotalSec % 60);

  // Cronômetro Tático
  const [stopwatchSeconds, setStopwatchSeconds] = useState(60);
  const [stopwatchTarget, setStopwatchTarget] = useState<'60s' | '25s' | '70s' | '11m30s' | '13m30s'>('60s');
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Carrega dados biométricos + histórico de evolução da conta na nuvem/local ao abrir (somente para pagantes)
  useEffect(() => {
    if (!isOpen || !isPaidAccess) return;
    let cancelled = false;

    const applyLoadedData = (data: { profile: TafBiometricProfile; history: TafEvolutionEntry[] }) => {
      if (cancelled) return;
      setProfile(data.profile);
      setGender(data.profile.gender);
      setHistory(data.history);

      if (data.history.length > 0) {
        const last = data.history[data.history.length - 1];
        setBarras(last.barras);
        setSalto(last.saltoM);
        setNatacaoSec(last.natacaoSec);
        setAbdominais(last.abdominais);
        setCorridaMin(Math.floor(last.corridaTotalSec / 60));
        setCorridaSec(last.corridaTotalSec % 60);
      } else {
        const starter = getDefaultStartingMetrics(data.profile.gender);
        setBarras(starter.barras);
        setSalto(starter.saltoM);
        setNatacaoSec(starter.natacaoSec);
        setAbdominais(starter.abdominais);
        setCorridaMin(Math.floor(starter.corridaTotalSec / 60));
        setCorridaSec(starter.corridaTotalSec % 60);
      }
    };

    const localData = getLocalTafCoachData(userName, 'male');
    Promise.resolve().then(() => {
      if (cancelled) return;
      applyLoadedData(localData);
      setIsSyncing(true);
      fetchTafCoachDataFromCloud(userName, localData.profile.gender)
        .then((cloudData) => {
          applyLoadedData(cloudData);
        })
        .finally(() => {
          if (!cancelled) setIsSyncing(false);
        });
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, isPaidAccess, userName]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    setFeedbackBanner({ type, text });
    setTimeout(() => {
      setFeedbackBanner((cur) => (cur?.text === text ? null : cur));
    }, 5200);
  };

  // Alterna sexo e ajusta referências quando não há histórico salvo
  const handleSelectGender = (newGender: TafGender) => {
    sound.playClick();
    setGender(newGender);
    setProfile((prev) => ({ ...prev, gender: newGender }));
    if (history.length === 0) {
      const starter = getDefaultStartingMetrics(newGender);
      setBarras(starter.barras);
      setSalto(starter.saltoM);
      setNatacaoSec(starter.natacaoSec);
      setAbdominais(starter.abdominais);
      setCorridaMin(Math.floor(starter.corridaTotalSec / 60));
      setCorridaSec(starter.corridaTotalSec % 60);
    }
  };

  const criteria = useMemo(() => getTafCriteriaByGender(gender), [gender]);

  const currentMetrics: TafMetricsSnapshot = useMemo(
    () => ({
      barras,
      saltoM: salto,
      natacaoSec,
      abdominais,
      corridaTotalSec: corridaMin * 60 + corridaSec
    }),
    [barras, salto, natacaoSec, abdominais, corridaMin, corridaSec]
  );

  const readinessInfo = useMemo(
    () => computeReadinessAndPasses(currentMetrics, gender),
    [currentMetrics, gender]
  );

  const aiReport = useMemo(
    () => generateTafAiCoachReport({ ...profile, gender }, currentMetrics, history),
    [profile, gender, currentMetrics, history]
  );

  const results = useMemo(() => {
    const totalCorridaSec = corridaMin * 60 + corridaSec;
    const isBarraApta = barras >= criteria.barraMin;
    const isSaltoApto = salto >= criteria.saltoMin;
    const isNatacaoApta = natacaoSec > 0 && natacaoSec <= criteria.natacaoMaxSec;
    const isAbdominalApto = abdominais >= criteria.abdominaisMin;
    const isCorridaApta = totalCorridaSec > 0 && totalCorridaSec <= criteria.corridaMaxSec;
    const isTotalApto = isBarraApta && isSaltoApto && isNatacaoApta && isAbdominalApto && isCorridaApta;

    return {
      isBarraApta,
      isSaltoApto,
      isNatacaoApta,
      isAbdominalApto,
      isCorridaApta,
      isTotalApto,
      totalCorridaSec
    };
  }, [barras, salto, natacaoSec, abdominais, corridaMin, corridaSec, criteria]);

  // Salvar somente perfil biométrico na nuvem
  const handleSaveBiometrics = async () => {
    sound.playClick();
    setIsSyncing(true);
    try {
      const updatedProfile: TafBiometricProfile = {
        ...profile,
        gender,
        updatedAt: new Date().toISOString()
      };
      const saved = await saveTafCoachDataToCloud(userName, {
        profile: updatedProfile,
        history
      });
      setProfile(saved.profile);
      showToast('Dados pessoais salvos! Sua Média de Começo e Próximo Passo foram recalibrados.', 'success');
    } finally {
      setIsSyncing(false);
    }
  };

  // Alimentar a IA com novo check-in de evolução
  const handleRegisterEvolutionCheckin = async () => {
    sound.playLevelUp();
    setIsSyncing(true);
    try {
      const entry: TafEvolutionEntry = {
        id: `taf_${Date.now()}`,
        recordedAt: new Date().toISOString(),
        weightKg: profile.weightKg,
        barras: currentMetrics.barras,
        saltoM: Number(currentMetrics.saltoM.toFixed(2)),
        natacaoSec: currentMetrics.natacaoSec,
        abdominais: currentMetrics.abdominais,
        corridaTotalSec: currentMetrics.corridaTotalSec,
        readinessScore: readinessInfo.readinessScore,
        testsPassed: readinessInfo.testsPassed,
        note: checkinNote.trim() || undefined
      };

      const nextHistory = [...history, entry];
      const nextProfile: TafBiometricProfile = {
        ...profile,
        gender,
        updatedAt: new Date().toISOString()
      };

      const saved = await saveTafCoachDataToCloud(userName, {
        profile: nextProfile,
        history: nextHistory
      });

      setProfile(saved.profile);
      setHistory(saved.history);
      setCheckinNote('');

      if (saved.history.length === 1) {
        showToast(
          `Média de Começo travada (${entry.weightKg}kg • ${formatMmSs(entry.corridaTotalSec)} nos 2.400m)! Confira seu Próximo Passo #1 logo abaixo.`,
          'success'
        );
      } else if (entry.testsPassed === 5) {
        confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
        showToast(
          `Evolução #${saved.history.length} registrada (${entry.readinessScore}% • 5/5 APTO)! Parabéns, continue elevando sua folga!`,
          'success'
        );
      } else {
        showToast(
          `Evolução #${saved.history.length} alimentada na IA! A plataforma recalculou sua média e liberou o Próximo Passo atualizado.`,
          'success'
        );
      }
    } finally {
      setIsSyncing(false);
    }
  };

  const handleDeleteEntry = async (entryId: string) => {
    sound.playClick();
    const nextHistory = history.filter((item) => item.id !== entryId);
    setHistory(nextHistory);
    setIsSyncing(true);
    try {
      await saveTafCoachDataToCloud(userName, {
        profile: { ...profile, gender },
        history: nextHistory
      });
      showToast('Registro removido e trilha de evolução recalculada.', 'info');
    } finally {
      setIsSyncing(false);
    }
  };

  // Cronômetro Tático Handlers
  const setTimerMode = (target: '60s' | '25s' | '70s' | '11m30s' | '13m30s') => {
    sound.playClick();
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setStopwatchTarget(target);
    if (target === '60s') setStopwatchSeconds(60);
    else if (target === '25s') setStopwatchSeconds(25);
    else if (target === '70s') setStopwatchSeconds(70);
    else if (target === '11m30s') setStopwatchSeconds(11 * 60 + 30);
    else setStopwatchSeconds(13 * 60 + 30);
  };

  const handleToggleTimer = () => {
    if (isTimerRunning) {
      setIsTimerRunning(false);
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      sound.playGunshot38();
      setIsTimerRunning(true);
      timerRef.current = setInterval(() => {
        setStopwatchSeconds((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            setIsTimerRunning(false);
            sound.playLevelUp();
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
              const u = new SpeechSynthesisUtterance('Atenção candidato, tempo encerrado no cronômetro do TAF!');
              u.lang = 'pt-BR';
              window.speechSynthesis.speak(u);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const handleResetTimer = () => {
    sound.playClick();
    setIsTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (stopwatchTarget === '60s') setStopwatchSeconds(60);
    else if (stopwatchTarget === '25s') setStopwatchSeconds(25);
    else if (stopwatchTarget === '70s') setStopwatchSeconds(70);
    else if (stopwatchTarget === '11m30s') setStopwatchSeconds(11 * 60 + 30);
    else setStopwatchSeconds(13 * 60 + 30);
  };

  // Impressão da Ficha Oficial + Próximo Passo da IA
  const handlePrintTafPlan = () => {
    sound.playLevelUp();
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Ficha Oficial TAF & IA Coach BASE 35 - PMPE 2026</title>
        <style>
          @page { size: A4; margin: 14mm; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #111; line-height: 1.45; font-size: 10.5pt; }
          .header { border: 2px solid #111; padding: 12px; text-align: center; margin-bottom: 14px; background: #f8fafc; }
          .header h1 { margin: 0; font-size: 13.5pt; font-weight: 900; }
          .bio { display: flex; justify-content: space-between; border: 1px solid #cbd5e1; padding: 8px 12px; background: #fffbeb; margin-bottom: 14px; font-size: 9.5pt; }
          .table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          .table th, .table td { border: 1px solid #444; padding: 7px 10px; text-align: left; }
          .table th { background: #e2e8f0; font-weight: 800; }
          .verdict { margin-top: 16px; padding: 12px; border: 2px solid ${results.isTotalApto ? '#16a34a' : '#dc2626'}; background: ${results.isTotalApto ? '#f0fdf4' : '#fef2f2'}; font-weight: 900; font-size: 11pt; text-align: center; }
          .plan-box { margin-top: 16px; border-left: 4px solid #b45309; padding-left: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>BASE 35 • POLÍCIA MILITAR DE PERNAMBUCO (EDITAL SOLDADO / AOCP)</h1>
          <div>TRILHA DE EVOLUÇÃO PROGRESSIVA TAF &amp; IA COACH FÍSICO</div>
          <div style="font-size: 9pt; margin-top: 4px;">Candidato: <strong>${userName}</strong> | Idade: <strong>${profile.age} anos</strong> | Sexo: <strong>${gender === 'male' ? 'Masculino' : 'Feminino'}</strong> | Data: <strong>${new Date().toLocaleDateString('pt-BR')}</strong></div>
        </div>

        <div class="bio">
          <div><strong>Peso:</strong> ${profile.weightKg} kg</div>
          <div><strong>Altura:</strong> ${(profile.heightCm / 100).toFixed(2)} m</div>
          <div><strong>IMC:</strong> ${aiReport.bmi} (${aiReport.bmiLabel})</div>
          <div><strong>Prontidão IA:</strong> ${aiReport.readinessScore}% (${aiReport.testsPassed}/5)</div>
        </div>

        <table class="table">
          <thead>
            <tr>
              <th>Prova / Meta</th>
              <th>Média de Começo</th>
              <th>Hoje</th>
              <th>Próximo Passo IA</th>
              <th>Meta Edital</th>
            </tr>
          </thead>
          <tbody>
            ${aiReport.nextStepPlans
              .map(
                (p) => `
              <tr>
                <td><strong>${p.title}</strong></td>
                <td>${p.startDisplay}</td>
                <td>${p.currentDisplay}</td>
                <td><strong>${p.nextStepDisplay}</strong></td>
                <td>${p.editalDisplay}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <div class="verdict">
          PRÓXIMO PASSO PRIORITÁRIO: ${aiReport.primaryNextStep.title} → ${aiReport.primaryNextStep.nextStepDeltaLabel}
        </div>

        <div class="plan-box">
          <h3>Treino Exato para Cumprir Esta Etapa:</h3>
          <p>${aiReport.primaryNextStep.exactWorkoutThisStep}</p>
          <p><strong>Orientação Corporal:</strong> ${aiReport.weightAdvice}</p>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => printWindow.print(), 350);
  };

  if (!isOpen) return null;

  // BLOQUEIO DEFINITIVO DE SEGURANÇA: Quem NÃO é pagante jamais acessa o conteúdo do TAF
  if (!isPaidAccess) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100060,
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
          <h3 style={{ margin: 0, fontSize: '1.18rem', fontWeight: 900, color: '#ffffff' }}>
            Central TAF &amp; IA Coach — Exclusivo Pagantes
          </h3>
          <p style={{ margin: 0, fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.5 }}>
            A Central TAF com IA Coach Físico (peso, altura, idade, média de começo e trilha automática de próximo passo) está liberada <strong>somente para alunos pagantes da BASE 35</strong>.
          </p>
          <div style={{ display: 'flex', gap: '0.65rem', width: '100%', marginTop: '0.4rem' }}>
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

  const statusMeta = (status: 'critico' | 'no_limite' | 'seguro') => {
    if (status === 'seguro') {
      return {
        label: '✓ SEGURO',
        color: '#4ade80',
        bg: 'rgba(34, 197, 94, 0.14)',
        border: 'rgba(34, 197, 94, 0.4)'
      };
    }
    if (status === 'no_limite') {
      return {
        label: '⚠ NO LIMITE',
        color: '#fbbf24',
        bg: 'rgba(245, 158, 11, 0.15)',
        border: 'rgba(245, 158, 11, 0.42)'
      };
    }
    return {
      label: '✗ INAPTO',
      color: '#f87171',
      bg: 'rgba(239, 68, 68, 0.15)',
      border: 'rgba(239, 68, 68, 0.45)'
    };
  };

  const feedbackToneStyle = (() => {
    const tone = aiReport.evolutionFeedback.tone;
    if (tone === 'up') {
      return {
        bg: 'linear-gradient(135deg, rgba(34, 197, 94, 0.16), rgba(10, 15, 22, 0.96))',
        border: 'rgba(34, 197, 94, 0.45)',
        badgeBg: 'rgba(34, 197, 94, 0.22)',
        accent: '#4ade80'
      };
    }
    if (tone === 'steady') {
      return {
        bg: 'linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(10, 15, 22, 0.96))',
        border: 'rgba(245, 158, 11, 0.45)',
        badgeBg: 'rgba(245, 158, 11, 0.22)',
        accent: '#fbbf24'
      };
    }
    if (tone === 'alert') {
      return {
        bg: 'linear-gradient(135deg, rgba(239, 68, 68, 0.14), rgba(10, 15, 22, 0.96))',
        border: 'rgba(239, 68, 68, 0.45)',
        badgeBg: 'rgba(239, 68, 68, 0.22)',
        accent: '#f87171'
      };
    }
    return {
      bg: 'linear-gradient(135deg, rgba(201, 162, 107, 0.16), rgba(10, 15, 22, 0.96))',
      border: 'rgba(201, 162, 107, 0.45)',
      badgeBg: 'rgba(201, 162, 107, 0.22)',
      accent: '#e2c396'
    };
  })();

  const visibleNextStepPlans =
    selectedLadderKey === 'all'
      ? aiReport.nextStepPlans
      : aiReport.nextStepPlans.filter((p) => p.key === selectedLadderKey);

  const recentChartEntries = history.slice(-10);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100060,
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
          maxWidth: '1280px',
          height: '96vh',
          background: 'linear-gradient(180deg, #0e1016 0%, #07080c 100%)',
          border: '1px solid rgba(201, 162, 107, 0.4)',
          borderRadius: '18px',
          boxShadow: '0 24px 70px rgba(0, 0, 0, 0.85), 0 0 36px rgba(201, 162, 107, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* ================= BARRA SUPERIOR COMPACTA (BASE 35) ================= */}
        <div
          style={{
            padding: '0.72rem 1.15rem',
            background: 'linear-gradient(90deg, rgba(201, 162, 107, 0.12) 0%, rgba(16, 18, 25, 0.96) 55%, rgba(34, 197, 94, 0.08) 100%)',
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
                boxShadow: '0 0 18px rgba(201, 162, 107, 0.35)',
                flexShrink: 0
              }}
            >
              <Activity size={21} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}>
                  CENTRAL TAF &amp; IA COACH FÍSICO
                </h2>
                <span
                  style={{
                    fontSize: '0.66rem',
                    fontWeight: 900,
                    padding: '0.14rem 0.5rem',
                    borderRadius: '999px',
                    background: 'rgba(34, 197, 94, 0.16)',
                    border: '1px solid rgba(34, 197, 94, 0.45)',
                    color: '#86efac'
                  }}
                >
                  EXCLUSIVO PAGANTES • PMPE
                </span>
              </div>
              <div style={{ fontSize: '0.73rem', color: '#94a3b8' }}>
                Candidato: <strong style={{ color: '#e2e8f0' }}>{userName}</strong> • Média de começo, trilha progressiva e próximo passo automático por IA
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(0, 0, 0, 0.45)',
                borderRadius: '10px',
                padding: '3px',
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
            >
              <button
                onClick={() => handleSelectGender('male')}
                style={{
                  padding: '0.32rem 0.7rem',
                  borderRadius: '7px',
                  border: 'none',
                  background: gender === 'male' ? 'linear-gradient(135deg, #c9a26b, #a17c47)' : 'transparent',
                  color: gender === 'male' ? '#090a0e' : '#94a3b8',
                  fontWeight: 900,
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                ♂ Masculino
              </button>
              <button
                onClick={() => handleSelectGender('female')}
                style={{
                  padding: '0.32rem 0.7rem',
                  borderRadius: '7px',
                  border: 'none',
                  background: gender === 'female' ? 'linear-gradient(135deg, #ec4899, #be185d)' : 'transparent',
                  color: gender === 'female' ? '#ffffff' : '#94a3b8',
                  fontWeight: 900,
                  fontSize: '0.75rem',
                  cursor: 'pointer'
                }}
              >
                ♀ Feminino
              </button>
            </div>

            <div
              style={{
                padding: '0.34rem 0.7rem',
                borderRadius: '9px',
                background: results.isTotalApto ? 'rgba(34, 197, 94, 0.14)' : 'rgba(245, 158, 11, 0.14)',
                border: results.isTotalApto ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid rgba(245, 158, 11, 0.4)',
                color: results.isTotalApto ? '#4ade80' : '#fbbf24',
                fontSize: '0.76rem',
                fontWeight: 900
              }}
            >
              {readinessInfo.readinessScore}% • {readinessInfo.testsPassed}/5
            </div>

            <button
              onClick={handlePrintTafPlan}
              title="Imprimir Ficha Oficial + Próximo Passo da IA"
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '9px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                color: '#e2e8f0',
                fontSize: '0.76rem',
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
              aria-label="Fechar simulador TAF"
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

        {/* ================= BARRA DE ABAS COMPACTA ================= */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.45rem',
            padding: '0.52rem 1.15rem',
            background: 'rgba(7, 9, 14, 0.9)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {(
              [
                { id: 'ia_coach', label: 'IA Coach & Próximo Passo', icon: <Brain size={15} />, badge: 'IA' },
                { id: 'calculadora', label: 'Simulador 5 Provas', icon: <Target size={15} /> },
                { id: 'cronometro', label: 'Cronômetro Tático', icon: <Timer size={15} /> },
                { id: 'treinamento', label: 'Planilha 8 Semanas', icon: <Calendar size={15} /> }
              ] as Array<{ id: ActiveTab; label: string; icon: React.ReactNode; badge?: string }>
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
                    background: active
                      ? tab.id === 'ia_coach'
                        ? 'linear-gradient(135deg, #22c55e, #15803d)'
                        : 'linear-gradient(135deg, #c9a26b, #9c7640)'
                      : 'rgba(255, 255, 255, 0.04)',
                    color: active ? (tab.id === 'ia_coach' ? '#ffffff' : '#090a0e') : '#cbd5e1',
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
                        fontSize: '0.62rem',
                        padding: '0.06rem 0.35rem',
                        borderRadius: '6px',
                        background: active ? 'rgba(0, 0, 0, 0.25)' : 'rgba(34, 197, 94, 0.22)',
                        color: active ? '#ffffff' : '#4ade80'
                      }}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.72rem', color: '#94a3b8' }}>
            <Cloud size={13} color={isSyncing ? '#fbbf24' : '#4ade80'} />
            <span>
              {isSyncing
                ? 'Sincronizando com sua conta...'
                : history.length > 0
                  ? `${history.length} check-in(s) salvo(s) na nuvem`
                  : 'Informe seus dados reais para gerar sua média de começo'}
            </span>
          </div>
        </div>

        {/* ================= CONTEÚDO ROLÁVEL AMPLO ================= */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.1rem 1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem'
          }}
        >
          {/* Toast de Feedback */}
          {feedbackBanner && (
            <div
              style={{
                padding: '0.78rem 1rem',
                borderRadius: '12px',
                background:
                  feedbackBanner.type === 'success' ? 'rgba(34, 197, 94, 0.14)' : 'rgba(56, 189, 248, 0.14)',
                border:
                  feedbackBanner.type === 'success'
                    ? '1px solid rgba(34, 197, 94, 0.45)'
                    : '1px solid rgba(56, 189, 248, 0.45)',
                color: feedbackBanner.type === 'success' ? '#86efac' : '#7dd3fc',
                fontSize: '0.84rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <CheckCircle2 size={17} />
              <span>{feedbackBanner.text}</span>
            </div>
          )}

          {/* ================================================================= */}
          {/* ABA 1: IA COACH — MÉDIA DE COMEÇO + PRÓXIMO PASSO CONTÍNUO        */}
          {/* ================================================================= */}
          {activeTab === 'ia_coach' && (
            <>
              {/* BANNER PRINCIPAL: STATUS DA EVOLUÇÃO & PRÓXIMO PASSO DA IA */}
              <div
                style={{
                  borderRadius: '16px',
                  padding: '1.1rem 1.25rem',
                  background: feedbackToneStyle.bg,
                  border: `1.5px solid ${feedbackToneStyle.border}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 900,
                        padding: '0.18rem 0.6rem',
                        borderRadius: '999px',
                        background: feedbackToneStyle.badgeBg,
                        color: feedbackToneStyle.accent,
                        letterSpacing: '0.05em'
                      }}
                    >
                      🤖 {aiReport.evolutionFeedback.badge}
                    </span>
                    <span style={{ fontSize: '0.76rem', color: '#cbd5e1', fontWeight: 800 }}>
                      {profile.age} anos • {profile.weightKg} kg • {(profile.heightCm / 100).toFixed(2)}m (IMC {aiReport.bmi}) • Prontidão {aiReport.readinessScore}%
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 900,
                      color: '#fbbf24',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                  >
                    <Flame size={14} />
                    <span>Prioridade #1: {aiReport.primaryNextStep.title}</span>
                  </span>
                </div>

                <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.35 }}>
                  {aiReport.evolutionFeedback.title}
                </div>

                <div style={{ fontSize: '0.84rem', color: '#e2e8f0', lineHeight: 1.5 }}>
                  {aiReport.evolutionFeedback.message}
                </div>

                {/* Strip visual do Próximo Passo Imediato */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
                    gap: '0.65rem',
                    marginTop: '0.15rem'
                  }}
                >
                  <div style={{ padding: '0.65rem 0.8rem', borderRadius: '11px', background: 'rgba(0,0,0,0.38)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>MÉDIA DE COMEÇO</div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#cbd5e1', marginTop: '0.15rem' }}>
                      {aiReport.primaryNextStep.startDisplay}
                    </div>
                  </div>
                  <div style={{ padding: '0.65rem 0.8rem', borderRadius: '11px', background: 'rgba(0,0,0,0.38)', border: '1px solid rgba(255,255,255,0.12)' }}>
                    <div style={{ fontSize: '0.66rem', color: '#94a3b8', fontWeight: 800 }}>SUA MARCA HOJE</div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>
                      {aiReport.primaryNextStep.currentDisplay}
                    </div>
                  </div>
                  <div style={{ padding: '0.65rem 0.8rem', borderRadius: '11px', background: 'rgba(34, 197, 94, 0.14)', border: '1.5px solid rgba(34, 197, 94, 0.5)' }}>
                    <div style={{ fontSize: '0.66rem', color: '#86efac', fontWeight: 900 }}>
                      🎯 PRÓXIMO PASSO DA IA (PASSO {aiReport.primaryNextStep.currentStepNumber}/{aiReport.primaryNextStep.totalSteps})
                    </div>
                    <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#4ade80', marginTop: '0.15rem' }}>
                      {aiReport.primaryNextStep.nextStepDisplay}
                    </div>
                  </div>
                  <div style={{ padding: '0.65rem 0.8rem', borderRadius: '11px', background: 'rgba(201, 162, 107, 0.1)', border: '1px solid rgba(201, 162, 107, 0.35)' }}>
                    <div style={{ fontSize: '0.66rem', color: '#e2c396', fontWeight: 800 }}>META FINAL DO EDITAL</div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#e2c396', marginTop: '0.15rem' }}>
                      {aiReport.primaryNextStep.editalDisplay}
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                  💡 {aiReport.evolutionFeedback.nextCheckinSuggestion}
                </div>
              </div>

              {/* GRID PRINCIPAL: DADOS PESSOAIS + ALIMENTAR IA */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
                  gap: '1rem'
                }}
              >
                {/* CARD 1: DADOS PESSOAIS & BIOMETRIA */}
                <div
                  style={{
                    background: 'rgba(255, 255, 255, 0.028)',
                    border: '1px solid rgba(201, 162, 107, 0.28)',
                    borderRadius: '16px',
                    padding: '1.15rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.82rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Scale size={18} color="#e2c396" />
                      <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
                        1. Seus Dados Pessoais (Idade, Peso, Altura)
                      </h3>
                    </div>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '0.16rem 0.5rem',
                        borderRadius: '999px',
                        background: 'rgba(201, 162, 107, 0.14)',
                        color: '#e2c396'
                      }}
                    >
                      Alvo: {aiReport.idealWeightMinKg}–{aiReport.idealWeightMaxKg} kg
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '0.65rem' }}>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8' }}>Idade (anos)</span>
                      <input
                        type="number"
                        min={16}
                        max={60}
                        value={profile.age}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, age: Math.max(16, parseInt(e.target.value, 10) || 18) }))
                        }
                        style={{
                          padding: '0.52rem',
                          borderRadius: '9px',
                          background: '#07090f',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.96rem',
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8' }}>Peso (kg)</span>
                      <input
                        type="number"
                        step="0.5"
                        min={35}
                        max={190}
                        value={profile.weightKg}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, weightKg: Math.max(35, parseFloat(e.target.value) || 0) }))
                        }
                        style={{
                          padding: '0.52rem',
                          borderRadius: '9px',
                          background: '#07090f',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.96rem',
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8' }}>Altura (cm)</span>
                      <input
                        type="number"
                        min={130}
                        max={220}
                        value={profile.heightCm}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, heightCm: Math.max(130, parseInt(e.target.value, 10) || 130) }))
                        }
                        style={{
                          padding: '0.52rem',
                          borderRadius: '9px',
                          background: '#07090f',
                          border: '1px solid rgba(201, 162, 107, 0.35)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.96rem',
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8' }}>Nível Físico</span>
                      <select
                        value={profile.fitnessLevel}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, fitnessLevel: e.target.value as TafFitnessLevel }))
                        }
                        style={{
                          padding: '0.52rem 0.35rem',
                          borderRadius: '9px',
                          background: '#07090f',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          color: '#e2e8f0',
                          fontWeight: 800,
                          fontSize: '0.78rem'
                        }}
                      >
                        <option value="sedentario">Sedentário</option>
                        <option value="iniciante">Iniciante</option>
                        <option value="intermediario">Intermediário</option>
                        <option value="avancado">Avançado</option>
                      </select>
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8' }}>Dias/Semana</span>
                      <select
                        value={profile.trainingDaysPerWeek}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, trainingDaysPerWeek: parseInt(e.target.value, 10) || 4 }))
                        }
                        style={{
                          padding: '0.52rem 0.35rem',
                          borderRadius: '9px',
                          background: '#07090f',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          color: '#e2e8f0',
                          fontWeight: 800,
                          fontSize: '0.78rem'
                        }}
                      >
                        <option value={3}>3 dias/sem</option>
                        <option value={4}>4 dias/sem</option>
                        <option value={5}>5 dias/sem</option>
                        <option value={6}>6 dias/sem</option>
                      </select>
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#94a3b8' }}>Semanas p/ TAF</span>
                      <input
                        type="number"
                        min={2}
                        max={52}
                        value={profile.weeksUntilTaf}
                        onChange={(e) =>
                          setProfile((p) => ({ ...p, weeksUntilTaf: Math.max(2, parseInt(e.target.value, 10) || 8) }))
                        }
                        style={{
                          padding: '0.52rem',
                          borderRadius: '9px',
                          background: '#07090f',
                          border: '1px solid rgba(255, 255, 255, 0.16)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.92rem',
                          textAlign: 'center'
                        }}
                      />
                    </label>
                  </div>

                  <div
                    style={{
                      padding: '0.64rem 0.85rem',
                      borderRadius: '10px',
                      background: aiReport.heightCheckPassed ? 'rgba(34, 197, 94, 0.09)' : 'rgba(239, 68, 68, 0.12)',
                      border: aiReport.heightCheckPassed
                        ? '1px solid rgba(34, 197, 94, 0.3)'
                        : '1px solid rgba(239, 68, 68, 0.4)',
                      fontSize: '0.77rem',
                      color: aiReport.heightCheckPassed ? '#86efac' : '#fca5a5',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.45rem'
                    }}
                  >
                    <Ruler size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{aiReport.heightCheckLabel}</span>
                  </div>

                  <div
                    style={{
                      padding: '0.7rem 0.85rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                      fontSize: '0.79rem',
                      color: '#cbd5e1',
                      lineHeight: 1.48
                    }}
                  >
                    <strong style={{ color: aiReport.bmiColor }}>IMC {aiReport.bmi} ({aiReport.bmiLabel}):</strong>{' '}
                    {aiReport.weightAdvice}
                  </div>

                  <button
                    onClick={handleSaveBiometrics}
                    disabled={isSyncing}
                    style={{
                      marginTop: 'auto',
                      padding: '0.62rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(201, 162, 107, 0.16)',
                      border: '1px solid rgba(201, 162, 107, 0.45)',
                      color: '#e2c396',
                      fontWeight: 900,
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <Save size={15} />
                    <span>Salvar Dados Pessoais</span>
                  </button>
                </div>

                {/* CARD 2: O QUE VOCÊ FAZ HOJE -> ALIMENTAR A IA */}
                <div
                  style={{
                    background: 'linear-gradient(180deg, rgba(34, 197, 94, 0.06) 0%, rgba(15, 18, 25, 0.92) 100%)',
                    border: '1px solid rgba(34, 197, 94, 0.35)',
                    borderRadius: '16px',
                    padding: '1.15rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.78rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Sparkles size={18} color="#4ade80" />
                      <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
                        2. Alimente a IA com Suas Marcas de Hoje
                      </h3>
                    </div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#86efac' }}>
                      {history.length === 0 ? 'Define média de começo' : `Check-in #${history.length + 1}`}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    Digite quanto você faz <strong>hoje</strong> (ex: 2.400m em 15:00, 1 barra...). A cada novo treino que você alimentar, a IA mede sua evolução e atualiza seu próximo passo:
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: '0.55rem' }}>
                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1' }}>
                        Barra ({criteria.barraUnit})
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={120}
                        value={barras}
                        onChange={(e) => setBarras(Math.max(0, parseInt(e.target.value, 10) || 0))}
                        style={{
                          padding: '0.48rem',
                          borderRadius: '8px',
                          background: '#07090f',
                          border: results.isBarraApta ? '1px solid #22c55e' : '1px solid rgba(239,68,68,0.6)',
                          color: '#ffffff',
                          fontWeight: 900,
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1' }}>Salto (metros)</span>
                      <input
                        type="number"
                        step="0.05"
                        min={0}
                        max={7}
                        value={salto}
                        onChange={(e) => setSalto(Math.max(0, parseFloat(e.target.value) || 0))}
                        style={{
                          padding: '0.48rem',
                          borderRadius: '8px',
                          background: '#07090f',
                          border: results.isSaltoApto ? '1px solid #22c55e' : '1px solid rgba(239,68,68,0.6)',
                          color: '#ffffff',
                          fontWeight: 900,
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1' }}>Natação 50m (seg)</span>
                      <input
                        type="number"
                        min={15}
                        max={240}
                        value={natacaoSec}
                        onChange={(e) => setNatacaoSec(Math.max(0, parseInt(e.target.value, 10) || 0))}
                        style={{
                          padding: '0.48rem',
                          borderRadius: '8px',
                          background: '#07090f',
                          border: results.isNatacaoApta ? '1px solid #22c55e' : '1px solid rgba(239,68,68,0.6)',
                          color: '#ffffff',
                          fontWeight: 900,
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1' }}>Remador (60s)</span>
                      <input
                        type="number"
                        min={0}
                        max={120}
                        value={abdominais}
                        onChange={(e) => setAbdominais(Math.max(0, parseInt(e.target.value, 10) || 0))}
                        style={{
                          padding: '0.48rem',
                          borderRadius: '8px',
                          background: '#07090f',
                          border: results.isAbdominalApto ? '1px solid #22c55e' : '1px solid rgba(239,68,68,0.6)',
                          color: '#ffffff',
                          fontWeight: 900,
                          textAlign: 'center'
                        }}
                      />
                    </label>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.22rem', gridColumn: 'span 2' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1' }}>
                        Corrida 2.400m (min : seg) — Pace: <strong style={{ color: '#e2c396' }}>{formatPacePerKm(results.totalCorridaSec)}</strong>
                      </span>
                      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                        <input
                          type="number"
                          min={5}
                          max={35}
                          value={corridaMin}
                          onChange={(e) => setCorridaMin(Math.max(0, parseInt(e.target.value, 10) || 0))}
                          style={{
                            flex: 1,
                            padding: '0.48rem',
                            borderRadius: '8px',
                            background: '#07090f',
                            border: results.isCorridaApta ? '1px solid #22c55e' : '1px solid rgba(239,68,68,0.6)',
                            color: '#ffffff',
                            fontWeight: 900,
                            textAlign: 'center'
                          }}
                        />
                        <span style={{ color: '#94a3b8', fontWeight: 900 }}>:</span>
                        <input
                          type="number"
                          min={0}
                          max={59}
                          value={corridaSec}
                          onChange={(e) => setCorridaSec(Math.min(59, Math.max(0, parseInt(e.target.value, 10) || 0)))}
                          style={{
                            flex: 1,
                            padding: '0.48rem',
                            borderRadius: '8px',
                            background: '#07090f',
                            border: results.isCorridaApta ? '1px solid #22c55e' : '1px solid rgba(239,68,68,0.6)',
                            color: '#ffffff',
                            fontWeight: 900,
                            textAlign: 'center'
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Observação opcional (ex: Corri na pista de manhã, melhorei a respiração)"
                    value={checkinNote}
                    onChange={(e) => setCheckinNote(e.target.value)}
                    style={{
                      padding: '0.56rem 0.75rem',
                      borderRadius: '9px',
                      background: '#07090f',
                      border: '1px solid rgba(255, 255, 255, 0.14)',
                      color: '#e2e8f0',
                      fontSize: '0.8rem'
                    }}
                  />

                  <button
                    onClick={handleRegisterEvolutionCheckin}
                    disabled={isSyncing}
                    style={{
                      marginTop: 'auto',
                      padding: '0.78rem 1.1rem',
                      borderRadius: '11px',
                      background: 'linear-gradient(135deg, #22c55e, #15803d)',
                      border: 'none',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 8px 24px rgba(34, 197, 94, 0.28)'
                    }}
                  >
                    <TrendingUp size={17} />
                    <span>
                      {history.length === 0
                        ? 'Salvar Média de Começo & Ativar IA'
                        : 'Alimentar IA & Atualizar Próximo Passo'}
                    </span>
                  </button>
                </div>
              </div>

              {/* =============================================================== */}
              {/* SEÇÃO 3: TRILHA PROGRESSIVA DA IA — DEGRAU A DEGRAU             */}
              {/* =============================================================== */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.025)',
                  border: '1px solid rgba(201, 162, 107, 0.32)',
                  borderRadius: '16px',
                  padding: '1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Compass size={19} color="#4ade80" />
                    <div>
                      <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 900, color: '#ffffff' }}>
                        3. Sua Escada de Evolução &amp; Próximo Passo (Média de Começo → Edital)
                      </h3>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                        A IA divide seu objetivo em etapas alcançáveis para sua idade ({profile.age} anos) e peso ({profile.weightKg} kg). Cumpra o degrau em destaque, alimente o sistema e o próximo passo libera automaticamente!
                      </div>
                    </div>
                  </div>

                  {/* Filtro rápido por prova */}
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => setSelectedLadderKey('all')}
                      style={{
                        padding: '0.28rem 0.62rem',
                        borderRadius: '8px',
                        border: 'none',
                        background: selectedLadderKey === 'all' ? '#c9a26b' : 'rgba(255,255,255,0.06)',
                        color: selectedLadderKey === 'all' ? '#090a0e' : '#cbd5e1',
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        cursor: 'pointer'
                      }}
                    >
                      Todas ({aiReport.nextStepPlans.length})
                    </button>
                    {aiReport.nextStepPlans.map((plan) => (
                      <button
                        key={plan.key}
                        onClick={() => setSelectedLadderKey(plan.key)}
                        style={{
                          padding: '0.28rem 0.62rem',
                          borderRadius: '8px',
                          border: 'none',
                          background: selectedLadderKey === plan.key ? '#22c55e' : 'rgba(255,255,255,0.06)',
                          color: selectedLadderKey === plan.key ? '#06120a' : '#cbd5e1',
                          fontSize: '0.72rem',
                          fontWeight: 900,
                          cursor: 'pointer'
                        }}
                      >
                        {plan.key === 'peso'
                          ? 'Peso'
                          : plan.key === 'corrida'
                            ? 'Corrida 2.400m'
                            : plan.key === 'barra'
                              ? 'Barra'
                              : plan.key === 'abdominal'
                                ? 'Abdominal'
                                : plan.key === 'salto'
                                  ? 'Salto'
                                  : 'Natação'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cards de Escada Progressiva */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {visibleNextStepPlans.map((plan) => (
                    <div
                      key={plan.key}
                      style={{
                        padding: '1rem',
                        borderRadius: '14px',
                        background: 'rgba(7, 9, 15, 0.78)',
                        border:
                          plan.key === aiReport.primaryNextStep.key
                            ? '1.5px solid rgba(34, 197, 94, 0.5)'
                            : '1px solid rgba(255, 255, 255, 0.09)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.7rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>
                            {plan.title}
                          </span>
                          {plan.key === aiReport.primaryNextStep.key && (
                            <span
                              style={{
                                fontSize: '0.66rem',
                                fontWeight: 900,
                                padding: '0.14rem 0.5rem',
                                borderRadius: '999px',
                                background: 'rgba(245, 158, 11, 0.2)',
                                color: '#fbbf24'
                              }}
                            >
                              🔥 PRIORIDADE #1
                            </span>
                          )}
                        </div>
                        <span
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 900,
                            padding: '0.2rem 0.65rem',
                            borderRadius: '999px',
                            background: plan.achievedEdital ? 'rgba(34, 197, 94, 0.16)' : 'rgba(56, 189, 248, 0.14)',
                            color: plan.achievedEdital ? '#4ade80' : '#7dd3fc'
                          }}
                        >
                          Próximo Passo: {plan.nextStepDeltaLabel}
                        </span>
                      </div>

                      {/* Linha horizontal dos degraus (Média de Começo -> Passo 1 -> Passo 2 -> ... -> Edital) */}
                      <div style={{ display: 'flex', alignItems: 'stretch', gap: '0.45rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
                        {plan.milestones.map((m, idx) => (
                          <React.Fragment key={`${plan.key}_${m.stepNumber}`}>
                            <div
                              style={{
                                minWidth: '122px',
                                flex: 1,
                                padding: '0.55rem 0.65rem',
                                borderRadius: '10px',
                                background: m.isCurrentNextStep
                                  ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(21, 128, 61, 0.16))'
                                  : m.isCompleted
                                    ? 'rgba(34, 197, 94, 0.08)'
                                    : m.isEditalGoal
                                      ? 'rgba(201, 162, 107, 0.1)'
                                      : 'rgba(255, 255, 255, 0.03)',
                                border: m.isCurrentNextStep
                                  ? '1.5px solid #22c55e'
                                  : m.isCompleted
                                    ? '1px solid rgba(34, 197, 94, 0.32)'
                                    : m.isEditalGoal
                                      ? '1px solid rgba(201, 162, 107, 0.42)'
                                      : '1px solid rgba(255, 255, 255, 0.08)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.16rem'
                              }}
                            >
                              <div
                                style={{
                                  fontSize: '0.64rem',
                                  fontWeight: 900,
                                  textTransform: 'uppercase',
                                  color: m.isCurrentNextStep
                                    ? '#4ade80'
                                    : m.isStart
                                      ? '#94a3b8'
                                      : m.isCompleted
                                        ? '#86efac'
                                        : m.isEditalGoal
                                          ? '#e2c396'
                                          : '#94a3b8'
                                }}
                              >
                                {m.isCurrentNextStep
                                  ? `🎯 ${m.label} (AGORA)`
                                  : m.isStart
                                    ? '📍 Começo'
                                    : m.isCompleted
                                      ? `✓ ${m.label}`
                                      : m.label}
                              </div>
                              <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#ffffff' }}>
                                {m.targetDisplay}
                              </div>
                              <div style={{ fontSize: '0.68rem', color: m.isCurrentNextStep ? '#bbf7d0' : '#94a3b8', fontWeight: 700 }}>
                                {m.deltaLabel}
                              </div>
                            </div>
                            {idx < plan.milestones.length - 1 && (
                              <div style={{ display: 'flex', alignItems: 'center', color: '#475569', flexShrink: 0 }}>
                                <ArrowRight size={14} />
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <div style={{ fontSize: '0.79rem', color: '#cbd5e1', lineHeight: 1.48 }}>
                        <strong style={{ color: '#e2c396' }}>Por que este passo agora:</strong> {plan.whyThisStep}
                      </div>

                      <div
                        style={{
                          padding: '0.62rem 0.78rem',
                          borderRadius: '9px',
                          background: 'rgba(34, 197, 94, 0.07)',
                          borderLeft: '3px solid #22c55e',
                          fontSize: '0.79rem',
                          color: '#e2e8f0',
                          lineHeight: 1.48
                        }}
                      >
                        <strong style={{ color: '#4ade80' }}>Como bater este próximo passo:</strong> {plan.exactWorkoutThisStep}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* =============================================================== */}
              {/* SEÇÃO 4: MÉDIA DE EVOLUÇÃO & HISTÓRICO ALIMENTADO               */}
              {/* =============================================================== */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.025)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  padding: '1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={18} color="#38bdf8" />
                    <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                      4. Curva Real de Evolução &amp; Histórico Alimentado
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                    {history.length === 0
                      ? 'Nenhum check-in salvo ainda'
                      : `${history.length} check-in(s) • ${aiReport.evolution.daysTracked || 1} dia(s) acompanhado(s)`}
                  </span>
                </div>

                {history.length === 0 ? (
                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: '12px',
                      background: 'rgba(56, 189, 248, 0.07)',
                      border: '1px dashed rgba(56, 189, 248, 0.35)',
                      color: '#bae6fd',
                      fontSize: '0.83rem',
                      lineHeight: 1.5
                    }}
                  >
                    Clique em <strong>“Salvar Média de Começo &amp; Ativar IA”</strong> no card 2 para gravar seu marco zero na nuvem. A cada treino que você alimentar, este gráfico mostra sua curva real de crescimento e calcula automaticamente quantas semanas faltam para 100%.
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.7rem' }}>
                      <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>MÉDIA SEMANAL</div>
                        <div
                          style={{
                            fontSize: '1.22rem',
                            fontWeight: 900,
                            color:
                              history.length < 2
                                ? '#cbd5e1'
                                : aiReport.evolution.avgReadinessGainPerWeek > 0
                                  ? '#4ade80'
                                  : aiReport.evolution.avgReadinessGainPerWeek < 0
                                    ? '#f87171'
                                    : '#fbbf24'
                          }}
                        >
                          {history.length < 2
                            ? 'Aguardando 2º'
                            : `${aiReport.evolution.avgReadinessGainPerWeek >= 0 ? '+' : ''}${aiReport.evolution.avgReadinessGainPerWeek}% / sem`}
                        </div>
                      </div>

                      <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>EVOLUÇÃO TOTAL</div>
                        <div style={{ fontSize: '1.22rem', fontWeight: 900, color: '#e2c396' }}>
                          {history.length < 2
                            ? `Começo: ${history[0].readinessScore}%`
                            : `${aiReport.evolution.readinessDelta >= 0 ? '+' : ''}${aiReport.evolution.readinessDelta}% prontidão`}
                        </div>
                      </div>

                      <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>PREVISÃO P/ 100%</div>
                        <div style={{ fontSize: '1.14rem', fontWeight: 900, color: '#38bdf8' }}>
                          {history.length < 2
                            ? 'Registre 2+ dias'
                            : aiReport.evolution.estimatedWeeksTo100 === 0
                              ? '🏆 100% Batido!'
                              : aiReport.evolution.estimatedWeeksTo100 !== null
                                ? `~${aiReport.evolution.estimatedWeeksTo100} semana(s)`
                                : 'Ajuste estímulo'}
                        </div>
                      </div>

                      <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>VARIAÇÃO DE PESO</div>
                        <div style={{ fontSize: '1.22rem', fontWeight: 900, color: '#ffffff' }}>
                          {history.length < 2
                            ? `${history[0].weightKg} kg`
                            : `${aiReport.evolution.weightDeltaKg > 0 ? '+' : ''}${aiReport.evolution.weightDeltaKg} kg`}
                        </div>
                      </div>
                    </div>

                    {history.length >= 2 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {[
                          {
                            label: 'Barra',
                            val: `${aiReport.evolution.barraDelta >= 0 ? '+' : ''}${aiReport.evolution.barraDelta} ${criteria.barraUnit}`,
                            good: aiReport.evolution.barraDelta > 0,
                            bad: aiReport.evolution.barraDelta < 0
                          },
                          {
                            label: 'Salto',
                            val: `${aiReport.evolution.saltoDeltaM >= 0 ? '+' : ''}${aiReport.evolution.saltoDeltaM.toFixed(2)}m`,
                            good: aiReport.evolution.saltoDeltaM > 0,
                            bad: aiReport.evolution.saltoDeltaM < 0
                          },
                          {
                            label: 'Natação 50m',
                            val: `${aiReport.evolution.natacaoDeltaSec > 0 ? '+' : ''}${aiReport.evolution.natacaoDeltaSec}s`,
                            good: aiReport.evolution.natacaoDeltaSec < 0,
                            bad: aiReport.evolution.natacaoDeltaSec > 0
                          },
                          {
                            label: 'Abdominal',
                            val: `${aiReport.evolution.abdominalDelta >= 0 ? '+' : ''}${aiReport.evolution.abdominalDelta} reps`,
                            good: aiReport.evolution.abdominalDelta > 0,
                            bad: aiReport.evolution.abdominalDelta < 0
                          },
                          {
                            label: 'Corrida 2.400m',
                            val: `${aiReport.evolution.corridaDeltaSec > 0 ? '+' : '-'}${formatMmSs(Math.abs(aiReport.evolution.corridaDeltaSec))}`,
                            good: aiReport.evolution.corridaDeltaSec < 0,
                            bad: aiReport.evolution.corridaDeltaSec > 0
                          }
                        ].map((d) => (
                          <span
                            key={d.label}
                            style={{
                              fontSize: '0.75rem',
                              fontWeight: 800,
                              padding: '0.28rem 0.65rem',
                              borderRadius: '999px',
                              background: d.good
                                ? 'rgba(34, 197, 94, 0.14)'
                                : d.bad
                                  ? 'rgba(239, 68, 68, 0.14)'
                                  : 'rgba(255, 255, 255, 0.06)',
                              border: d.good
                                ? '1px solid rgba(34, 197, 94, 0.35)'
                                : d.bad
                                  ? '1px solid rgba(239, 68, 68, 0.35)'
                                  : '1px solid rgba(255, 255, 255, 0.12)',
                              color: d.good ? '#4ade80' : d.bad ? '#f87171' : '#cbd5e1'
                            }}
                          >
                            {d.label}: {d.val}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Gráfico Visual */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: '0.6rem',
                        height: '124px',
                        padding: '0.75rem 0.85rem 0.5rem',
                        borderRadius: '12px',
                        background: 'rgba(0, 0, 0, 0.35)',
                        border: '1px solid rgba(255, 255, 255, 0.07)',
                        overflowX: 'auto'
                      }}
                    >
                      {recentChartEntries.map((item, idx) => {
                        const barH = Math.max(18, Math.round((item.readinessScore / 100) * 74));
                        const dt = new Date(item.recordedAt);
                        const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`;
                        return (
                          <div
                            key={item.id}
                            style={{
                              minWidth: '58px',
                              flex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '0.25rem'
                            }}
                          >
                            <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#ffffff' }}>
                              {item.readinessScore}%
                            </span>
                            <div
                              style={{
                                width: '100%',
                                maxWidth: '42px',
                                height: `${barH}px`,
                                borderRadius: '8px 8px 4px 4px',
                                background:
                                  item.testsPassed === 5
                                    ? 'linear-gradient(180deg, #4ade80, #16a34a)'
                                    : idx === recentChartEntries.length - 1
                                      ? 'linear-gradient(180deg, #e2c396, #a67c46)'
                                      : 'linear-gradient(180deg, #38bdf8, #0284c7)',
                                transition: 'height 0.3s ease'
                              }}
                            />
                            <span style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: 700 }}>
                              {dateStr}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Log dos últimos check-ins */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '185px', overflowY: 'auto' }}>
                      {[...history]
                        .reverse()
                        .slice(0, 8)
                        .map((item, revIdx) => {
                          const dt = new Date(item.recordedAt);
                          const isBaseline = revIdx === history.length - 1;
                          return (
                            <div
                              key={item.id}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                padding: '0.52rem 0.75rem',
                                borderRadius: '9px',
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid rgba(255, 255, 255, 0.07)',
                                fontSize: '0.75rem',
                                color: '#cbd5e1'
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                                <strong style={{ color: '#e2c396' }}>
                                  {dt.toLocaleDateString('pt-BR')} {isBaseline ? '(Começo)' : ''}
                                </strong>
                                <span>{item.weightKg}kg</span>
                                <span>• Barra: <strong>{item.barras}</strong></span>
                                <span>• Salto: <strong>{item.saltoM.toFixed(2)}m</strong></span>
                                <span>• Nat: <strong>{item.natacaoSec}s</strong></span>
                                <span>• Abd: <strong>{item.abdominais}</strong></span>
                                <span>• 2.4km: <strong>{formatMmSs(item.corridaTotalSec)}</strong></span>
                                {item.note && (
                                  <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>“{item.note}”</span>
                                )}
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span
                                  style={{
                                    padding: '0.12rem 0.45rem',
                                    borderRadius: '6px',
                                    fontWeight: 900,
                                    background:
                                      item.testsPassed === 5 ? 'rgba(34,197,94,0.16)' : 'rgba(245,158,11,0.16)',
                                    color: item.testsPassed === 5 ? '#4ade80' : '#fbbf24'
                                  }}
                                >
                                  {item.readinessScore}% ({item.testsPassed}/5)
                                </span>
                                <button
                                  onClick={() => handleDeleteEntry(item.id)}
                                  title="Remover este registro"
                                  style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: '#64748b',
                                    cursor: 'pointer',
                                    padding: '0.15rem'
                                  }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </>
                )}
              </div>

              {/* SEÇÃO 5: SEMANA TÁTICA ADAPTADA AO PASSO ATUAL */}
              <div
                style={{
                  background: 'rgba(201, 162, 107, 0.05)',
                  border: '1px solid rgba(201, 162, 107, 0.25)',
                  borderRadius: '16px',
                  padding: '1.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Dumbbell size={18} color="#e2c396" />
                    <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
                      5. Sua Semana Tática Personalizada ({profile.trainingDaysPerWeek} Dias/Semana)
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.73rem', color: '#e2c396', fontWeight: 800 }}>
                    Calibrada p/ Passo {aiReport.primaryNextStep.currentStepNumber} • {profile.age} anos • {profile.weightKg} kg
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(225px, 1fr))', gap: '0.7rem' }}>
                  {aiReport.weeklySplit.map((w) => (
                    <div
                      key={w.day}
                      style={{
                        padding: '0.82rem',
                        borderRadius: '11px',
                        background: 'rgba(7, 9, 15, 0.78)',
                        border: '1px solid rgba(255, 255, 255, 0.09)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.3rem'
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                        {w.day}
                      </div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 900, color: '#ffffff' }}>{w.focus}</div>
                      <div style={{ fontSize: '0.76rem', color: '#cbd5e1', lineHeight: 1.44 }}>{w.details}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SEÇÃO 6: RAIO-X INDIVIDUAL DAS 5 PROVAS */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Target size={18} color="#e2c396" />
                  <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>
                    6. Raio-X Individual das 5 Provas Oficiais
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))', gap: '0.8rem' }}>
                  {aiReport.diagnostics.map((d) => {
                    const meta = statusMeta(d.status);
                    return (
                      <div
                        key={d.key}
                        style={{
                          background: 'rgba(255, 255, 255, 0.025)',
                          border: `1px solid ${meta.border}`,
                          borderRadius: '14px',
                          padding: '0.95rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.55rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                          <span style={{ fontSize: '0.87rem', fontWeight: 900, color: '#ffffff' }}>{d.title}</span>
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontWeight: 900,
                              padding: '0.15rem 0.5rem',
                              borderRadius: '999px',
                              background: meta.bg,
                              color: meta.color,
                              flexShrink: 0
                            }}
                          >
                            {meta.label} • {d.percent}%
                          </span>
                        </div>

                        <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255, 255, 255, 0.08)', overflow: 'hidden' }}>
                          <div style={{ width: `${Math.min(100, Math.max(4, d.percent))}%`, height: '100%', background: meta.color }} />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.35rem', fontSize: '0.74rem', color: '#94a3b8' }}>
                          <span>Hoje: <strong style={{ color: '#ffffff' }}>{d.currentDisplay}</strong></span>
                          <span>Edital: <strong style={{ color: '#e2c396' }}>{d.targetDisplay}</strong></span>
                        </div>

                        <div style={{ fontSize: '0.78rem', color: '#e2e8f0', lineHeight: 1.44 }}>
                          {d.gapSummary}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* ================================================================= */}
          {/* ABA 2: SIMULADOR INTERATIVO DAS 5 PROVAS                          */}
          {/* ================================================================= */}
          {activeTab === 'calculadora' && (
            <>
              <div
                style={{
                  borderRadius: '14px',
                  padding: '1rem 1.2rem',
                  background: results.isTotalApto
                    ? 'linear-gradient(135deg, rgba(22, 163, 74, 0.18), rgba(10, 14, 20, 0.95))'
                    : 'linear-gradient(135deg, rgba(239, 68, 68, 0.18), rgba(10, 14, 20, 0.95))',
                  border: results.isTotalApto
                    ? '1px solid rgba(34, 197, 94, 0.45)'
                    : '1px solid rgba(239, 68, 68, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  {results.isTotalApto ? (
                    <Award size={32} color="#4ade80" />
                  ) : (
                    <AlertTriangle size={32} color="#f87171" />
                  )}
                  <div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 900, color: results.isTotalApto ? '#4ade80' : '#fca5a5' }}>
                      {results.isTotalApto
                        ? 'APTO NOS 5 ÍNDICES OFICIAIS DO EDITAL PMPE!'
                        : `INAPTO TEMPORARIAMENTE (${readinessInfo.testsPassed}/5 PROVAS BATIDAS)`}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                      Prontidão geral: <strong>{readinessInfo.readinessScore}%</strong> • Modalidade:{' '}
                      <strong>{gender === 'male' ? 'Masculino' : 'Feminino'}</strong>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sound.playClick();
                    setActiveTab('ia_coach');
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
                  <Brain size={16} />
                  <span>Ver Próximo Passo na IA</span>
                  <ChevronRight size={15} />
                </button>
              </div>

              {/* 1º DIA */}
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.65rem' }}>
                  📅 1º Dia de Testes Oficiais (Barra Fixa, Salto em Distância e Natação 50m)
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.9rem' }}>
                  {/* 1. Barra */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: results.isBarraApta ? '1.5px solid rgba(34, 197, 94, 0.65)' : '1.5px solid rgba(239, 68, 68, 0.55)',
                      borderRadius: '14px',
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.7rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>
                        1. {gender === 'male' ? 'Barra Fixa Dinâmica (Pronada)' : 'Isometria na Barra Fixa'}
                      </span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, padding: '0.18rem 0.5rem', borderRadius: '6px', background: results.isBarraApta ? 'rgba(34, 197, 94, 0.18)' : 'rgba(239, 68, 68, 0.18)', color: results.isBarraApta ? '#4ade80' : '#f87171' }}>
                        {results.isBarraApta ? '✓ APTO' : '✗ INAPTO'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                      Edital: mínimo <strong style={{ color: '#e2e8f0' }}>{criteria.barraMin} {criteria.barraUnit}</strong> • Folga: <strong style={{ color: '#4ade80' }}>{criteria.barraSafe} {criteria.barraUnit}</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => setBarras((v) => Math.max(0, v - 1))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={16} /></button>
                      <input type="number" min={0} max={120} value={barras} onChange={(e) => setBarras(Math.max(0, parseInt(e.target.value, 10) || 0))} style={{ width: '86px', padding: '0.45rem', borderRadius: '9px', background: '#07090f', border: '1px solid rgba(201, 162, 107, 0.42)', color: '#e2c396', fontSize: '1.25rem', fontWeight: 900, textAlign: 'center' }} />
                      <button onClick={() => setBarras((v) => Math.min(120, v + 1))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={16} /></button>
                      <span style={{ fontSize: '0.86rem', color: '#cbd5e1', fontWeight: 800 }}>{criteria.barraUnit}</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${readinessInfo.perTestPct.barra}%`, height: '100%', background: results.isBarraApta ? '#22c55e' : '#ef4444' }} />
                    </div>
                  </div>

                  {/* 2. Salto */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: results.isSaltoApto ? '1.5px solid rgba(34, 197, 94, 0.65)' : '1.5px solid rgba(239, 68, 68, 0.55)',
                      borderRadius: '14px',
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.7rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>2. Salto em Distância</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, padding: '0.18rem 0.5rem', borderRadius: '6px', background: results.isSaltoApto ? 'rgba(34, 197, 94, 0.18)' : 'rgba(239, 68, 68, 0.18)', color: results.isSaltoApto ? '#4ade80' : '#f87171' }}>
                        {results.isSaltoApto ? '✓ APTO' : '✗ INAPTO'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                      Edital: mínimo <strong style={{ color: '#e2e8f0' }}>{criteria.saltoMin.toFixed(2)} m</strong> • Folga: <strong style={{ color: '#4ade80' }}>{criteria.saltoSafe.toFixed(2)} m</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => setSalto((v) => Math.max(0, Number((v - 0.1).toFixed(2))))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={16} /></button>
                      <input type="number" step="0.05" min={0} max={7} value={salto} onChange={(e) => setSalto(Math.max(0, parseFloat(e.target.value) || 0))} style={{ width: '86px', padding: '0.45rem', borderRadius: '9px', background: '#07090f', border: '1px solid rgba(201, 162, 107, 0.42)', color: '#e2c396', fontSize: '1.25rem', fontWeight: 900, textAlign: 'center' }} />
                      <button onClick={() => setSalto((v) => Math.min(7, Number((v + 0.1).toFixed(2))))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={16} /></button>
                      <span style={{ fontSize: '0.86rem', color: '#cbd5e1', fontWeight: 800 }}>metros</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${readinessInfo.perTestPct.salto}%`, height: '100%', background: results.isSaltoApto ? '#22c55e' : '#ef4444' }} />
                    </div>
                  </div>

                  {/* 3. Natação */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: results.isNatacaoApta ? '1.5px solid rgba(34, 197, 94, 0.65)' : '1.5px solid rgba(239, 68, 68, 0.55)',
                      borderRadius: '14px',
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.7rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>3. Natação (50 metros)</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, padding: '0.18rem 0.5rem', borderRadius: '6px', background: results.isNatacaoApta ? 'rgba(34, 197, 94, 0.18)' : 'rgba(239, 68, 68, 0.18)', color: results.isNatacaoApta ? '#4ade80' : '#f87171' }}>
                        {results.isNatacaoApta ? '✓ APTO' : '✗ INAPTO'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                      Edital: máximo <strong style={{ color: '#e2e8f0' }}>{criteria.natacaoMaxSec}s</strong> • Folga: <strong style={{ color: '#4ade80' }}>≤ {criteria.natacaoSafeSec}s</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => setNatacaoSec((v) => Math.max(15, v - 1))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={16} /></button>
                      <input type="number" min={15} max={240} value={natacaoSec} onChange={(e) => setNatacaoSec(Math.max(0, parseInt(e.target.value, 10) || 0))} style={{ width: '86px', padding: '0.45rem', borderRadius: '9px', background: '#07090f', border: '1px solid rgba(201, 162, 107, 0.42)', color: '#e2c396', fontSize: '1.25rem', fontWeight: 900, textAlign: 'center' }} />
                      <button onClick={() => setNatacaoSec((v) => Math.min(240, v + 1))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={16} /></button>
                      <span style={{ fontSize: '0.86rem', color: '#cbd5e1', fontWeight: 800 }}>segundos</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${readinessInfo.perTestPct.natacao}%`, height: '100%', background: results.isNatacaoApta ? '#22c55e' : '#ef4444' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2º DIA */}
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.65rem' }}>
                  📅 2º Dia de Testes Oficiais (Abdominal Remador e Corrida 2.400m)
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '0.9rem' }}>
                  {/* 4. Abdominal */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: results.isAbdominalApto ? '1.5px solid rgba(34, 197, 94, 0.65)' : '1.5px solid rgba(239, 68, 68, 0.55)',
                      borderRadius: '14px',
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.7rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>4. Abdominal Remador (1 min)</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, padding: '0.18rem 0.5rem', borderRadius: '6px', background: results.isAbdominalApto ? 'rgba(34, 197, 94, 0.18)' : 'rgba(239, 68, 68, 0.18)', color: results.isAbdominalApto ? '#4ade80' : '#f87171' }}>
                        {results.isAbdominalApto ? '✓ APTO' : '✗ INAPTO'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                      Edital: mínimo <strong style={{ color: '#e2e8f0' }}>{criteria.abdominaisMin} reps</strong> em 60s • Folga: <strong style={{ color: '#4ade80' }}>{criteria.abdominaisSafe} reps</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => setAbdominais((v) => Math.max(0, v - 1))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={16} /></button>
                      <input type="number" min={0} max={120} value={abdominais} onChange={(e) => setAbdominais(Math.max(0, parseInt(e.target.value, 10) || 0))} style={{ width: '86px', padding: '0.45rem', borderRadius: '9px', background: '#07090f', border: '1px solid rgba(201, 162, 107, 0.42)', color: '#e2c396', fontSize: '1.25rem', fontWeight: 900, textAlign: 'center' }} />
                      <button onClick={() => setAbdominais((v) => Math.min(120, v + 1))} style={{ width: '38px', height: '38px', borderRadius: '9px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#ffffff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={16} /></button>
                      <span style={{ fontSize: '0.86rem', color: '#cbd5e1', fontWeight: 800 }}>reps em 60s</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${readinessInfo.perTestPct.abdominal}%`, height: '100%', background: results.isAbdominalApto ? '#22c55e' : '#ef4444' }} />
                    </div>
                  </div>

                  {/* 5. Corrida */}
                  <div
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: results.isCorridaApta ? '1.5px solid rgba(34, 197, 94, 0.65)' : '1.5px solid rgba(239, 68, 68, 0.55)',
                      borderRadius: '14px',
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.7rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.94rem', fontWeight: 900, color: '#ffffff' }}>5. Corrida de 2.400 metros</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 900, padding: '0.18rem 0.5rem', borderRadius: '6px', background: results.isCorridaApta ? 'rgba(34, 197, 94, 0.18)' : 'rgba(239, 68, 68, 0.18)', color: results.isCorridaApta ? '#4ade80' : '#f87171' }}>
                        {results.isCorridaApta ? '✓ APTO' : '✗ INAPTO'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                      Edital: máximo <strong style={{ color: '#e2e8f0' }}>{formatMmSs(criteria.corridaMaxSec)}</strong> • Seu pace:{' '}
                      <strong style={{ color: '#e2c396' }}>{formatPacePerKm(results.totalCorridaSec)}</strong>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <input type="number" min={5} max={35} value={corridaMin} onChange={(e) => setCorridaMin(Math.max(0, parseInt(e.target.value, 10) || 0))} style={{ width: '74px', padding: '0.45rem', borderRadius: '9px', background: '#07090f', border: '1px solid rgba(201, 162, 107, 0.42)', color: '#e2c396', fontSize: '1.25rem', fontWeight: 900, textAlign: 'center' }} />
                      <span style={{ fontSize: '0.86rem', color: '#cbd5e1', fontWeight: 800 }}>min</span>
                      <input type="number" min={0} max={59} value={corridaSec} onChange={(e) => setCorridaSec(Math.min(59, Math.max(0, parseInt(e.target.value, 10) || 0)))} style={{ width: '74px', padding: '0.45rem', borderRadius: '9px', background: '#07090f', border: '1px solid rgba(201, 162, 107, 0.42)', color: '#e2c396', fontSize: '1.25rem', fontWeight: 900, textAlign: 'center' }} />
                      <span style={{ fontSize: '0.86rem', color: '#cbd5e1', fontWeight: 800 }}>seg</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                      <div style={{ width: `${readinessInfo.perTestPct.corrida}%`, height: '100%', background: results.isCorridaApta ? '#22c55e' : '#ef4444' }} />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================================================================= */}
          {/* ABA 3: CRONÔMETRO TÁTICO                                          */}
          {/* ================================================================= */}
          {activeTab === 'cronometro' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 0.5rem', gap: '1.4rem' }}>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {(
                  [
                    { id: '60s', label: '⏱️ 60s (Remador / Natação Masc)', color: '#c9a26b', darkText: true },
                    { id: '25s', label: '⏱️ 25s (Isometria Barra Fem)', color: '#ec4899', darkText: false },
                    { id: '70s', label: '🏊 70s (Natação 50m Fem)', color: '#38bdf8', darkText: true },
                    { id: '11m30s', label: '🏃‍♂️ 11m30s (Corrida 2.400m Masc)', color: '#22c55e', darkText: true },
                    { id: '13m30s', label: '🏃‍♀️ 13m30s (Corrida 2.400m Fem)', color: '#a855f7', darkText: false }
                  ] as const
                ).map((preset) => {
                  const selected = stopwatchTarget === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => setTimerMode(preset.id)}
                      style={{
                        padding: '0.55rem 1rem',
                        borderRadius: '10px',
                        background: selected ? preset.color : 'rgba(255,255,255,0.05)',
                        color: selected ? (preset.darkText ? '#090a0e' : '#ffffff') : '#cbd5e1',
                        border: selected ? 'none' : '1px solid rgba(255,255,255,0.1)',
                        fontWeight: 900,
                        fontSize: '0.82rem',
                        cursor: 'pointer'
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  width: '100%',
                  maxWidth: '380px',
                  padding: '2rem 1.5rem',
                  borderRadius: '24px',
                  background: 'linear-gradient(180deg, #070a12 0%, #030408 100%)',
                  border: isTimerRunning ? '3px solid #22c55e' : '3px solid rgba(201, 162, 107, 0.5)',
                  boxShadow: isTimerRunning ? '0 0 38px rgba(34, 197, 94, 0.35)' : '0 0 28px rgba(201, 162, 107, 0.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <div style={{ fontSize: '0.76rem', fontWeight: 900, color: isTimerRunning ? '#4ade80' : '#e2c396', letterSpacing: '0.1em' }}>
                  {isTimerRunning ? '🚨 CRONÔMETRO EM EXECUÇÃO' : 'PRONTO PARA LARGADA'}
                </div>
                <div style={{ fontSize: '4.8rem', fontWeight: 900, color: '#ffffff', fontFamily: 'monospace', letterSpacing: '0.05em', lineHeight: 1.05 }}>
                  {formatMmSs(stopwatchSeconds)}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                  {stopwatchTarget === '60s'
                    ? 'Meta: 40 reps (masc) / 36 reps (fem)'
                    : stopwatchTarget === '25s'
                      ? 'Meta: 25s de isometria na barra fixa feminina'
                      : stopwatchTarget === '70s'
                        ? 'Meta: 50m natação feminina'
                        : stopwatchTarget === '11m30s'
                          ? 'Meta: 2.400m masculino (pace 4:47/km)'
                          : 'Meta: 2.400m feminino (pace 5:37/km)'}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button
                  onClick={handleToggleTimer}
                  style={{
                    padding: '0.85rem 2.2rem',
                    borderRadius: '14px',
                    background: isTimerRunning ? '#ef4444' : 'linear-gradient(135deg, #16a34a, #15803d)',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 900,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {isTimerRunning ? <Pause size={20} /> : <Play size={20} />}
                  <span>{isTimerRunning ? 'Pausar' : 'Iniciar Contagem'}</span>
                </button>
                <button
                  onClick={handleResetTimer}
                  style={{
                    padding: '0.85rem 1.4rem',
                    borderRadius: '14px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#e2e8f0',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    fontWeight: 900,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <RotateCcw size={18} />
                  <span>Reiniciar</span>
                </button>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ABA 4: PLANILHA 8 SEMANAS                                         */}
          {/* ================================================================= */}
          {activeTab === 'treinamento' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  background: 'rgba(201, 162, 107, 0.08)',
                  border: '1px solid rgba(201, 162, 107, 0.28)',
                  fontSize: '0.84rem',
                  color: '#e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem'
                }}
              >
                <span>
                  Ciclo macro de 8 semanas para os 5 índices da PMPE/AOCP. Prefere sua escada personalizada passo a passo para {profile.age} anos e {profile.weightKg} kg?
                </span>
                <button
                  onClick={() => {
                    sound.playClick();
                    setActiveTab('ia_coach');
                  }}
                  style={{
                    padding: '0.45rem 0.9rem',
                    borderRadius: '9px',
                    background: '#22c55e',
                    border: 'none',
                    color: '#06120a',
                    fontWeight: 900,
                    fontSize: '0.78rem',
                    cursor: 'pointer'
                  }}
                >
                  Abrir Próximo Passo IA →
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.95rem' }}>
                {[
                  {
                    fase: 'Semanas 1 & 2 • Construção da Base',
                    corrida: 'Trote leve 20–25 min (3x/sem) intercalando 2 min correndo e 1 min caminhando.',
                    barra: 'Isometria na barra 4x10s + elástico/graviton para fortalecer dorsais e pegada pronada.',
                    saltoNatacao: 'Educativos de respiração lateral na piscina (6x25m) + saltos parados 4x6.',
                    abdominal: '4 séries de 25 abdominais remadores controlados + prancha 3x30s.'
                  },
                  {
                    fase: 'Semanas 3 & 4 • Resistência & Volume',
                    corrida: 'Tiros de 400m em pista (6 repetições com 1 min de descanso) no pace alvo.',
                    barra: 'Barras negativas lentas (subir com impulso e descer em 5s estritos) + puxadas pronadas.',
                    saltoNatacao: '8x25m velocidade na piscina + 6 saltos com corrida curta marcando a tábua.',
                    abdominal: 'EMOM 6x20s em ritmo de prova buscando 15+ repetições por bloco.'
                  },
                  {
                    fase: 'Semanas 5 & 6 • Simulação nos Padrões PMPE',
                    corrida: 'Simulado real de 2.400m aos sábados cronometrado (sub-11m30s masc / sub-13m30s fem).',
                    barra: 'Séries estritas completas com queixo acima da barra e extensão total dos braços.',
                    saltoNatacao: '4x50m cronometrados (com virada firme) + saltos medidos com trena.',
                    abdominal: 'Testes cronometrados de 60s cravando 40+ reps (masc) / 36+ reps (fem).'
                  },
                  {
                    fase: 'Semanas 7 & 8 • Polimento & Dia D',
                    corrida: 'Tiros curtos de 200m, soltura leve, sono regulado e hidratação reforçada.',
                    barra: 'Execução técnica rigorosa nos padrões da banca Instituto AOCP sem balançar pernas.',
                    saltoNatacao: 'Simulado do 1º Dia completo (Barra + Salto + Natação 50m) com intervalo real.',
                    abdominal: 'Simulado do 2º Dia completo (Remador 60s + Corrida 2.400m) e descanso 48h antes.'
                  }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(201, 162, 107, 0.28)',
                      borderRadius: '14px',
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem'
                    }}
                  >
                    <div style={{ fontSize: '0.94rem', fontWeight: 900, color: '#e2c396' }}>{item.fase}</div>
                    <div style={{ fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.45 }}><strong style={{ color: '#38bdf8' }}>🏃 Corrida:</strong> {item.corrida}</div>
                    <div style={{ fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.45 }}><strong style={{ color: '#4ade80' }}>💪 Barra:</strong> {item.barra}</div>
                    <div style={{ fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.45 }}><strong style={{ color: '#fbbf24' }}>🏊 Salto &amp; Natação:</strong> {item.saltoNatacao}</div>
                    <div style={{ fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.45 }}><strong style={{ color: '#f472b6' }}>🔥 Abdominal:</strong> {item.abdominal}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Aviso de Edital discreto */}
          <div
            style={{
              marginTop: '0.35rem',
              padding: '0.75rem 1rem',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              fontSize: '0.76rem',
              color: '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.6rem'
            }}
          >
            <span>
              Edital PMPE / Instituto AOCP: o TAF é <strong style={{ color: '#f87171' }}>ELIMINATÓRIO</strong> em 2 dias consecutivos. Masc: <strong>5 barras, 3,60m salto, 60s natação, 40 remadores, 11m30s corrida</strong> | Fem: <strong>25s barra, 2,80m salto, 70s natação, 36 remadores, 13m30s corrida</strong>.
            </span>
            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                padding: '0.45rem 0.95rem',
                borderRadius: '8px',
                background: 'rgba(201, 162, 107, 0.16)',
                border: '1px solid rgba(201, 162, 107, 0.4)',
                color: '#e2c396',
                fontWeight: 900,
                fontSize: '0.76rem',
                cursor: 'pointer'
              }}
            >
              Voltar aos Estudos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
