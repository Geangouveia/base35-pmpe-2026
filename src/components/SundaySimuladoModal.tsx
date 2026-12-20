import React, { useState, useEffect, useMemo, useRef } from 'react';
import { setActiveQuestionContext, clearActiveQuestionContext } from '../utils/studyProFeatures';
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  ArrowRight,
  ArrowLeft,
  X,
  Share2,
  Copy,
  Sparkles,
  ShieldCheck,
  Send,
  Volume2,
  VolumeX,
  Printer,
  Eye,
  CheckSquare,
  HelpCircle,
  TrendingUp,
  LayoutGrid,
  BookOpen,
  Check,
  ChevronRight,
  ChevronLeft,
  Compass,
  Target,
  Calendar,
  RefreshCw,
  History,
  Flag,
  Zap,
  RotateCcw,
  MessageCircle,
  Save
} from 'lucide-react';
import type { QuizQuestion } from '../types/game';
import { sound } from '../utils/sound';
import { haptics } from '../utils/haptics';
import { speakQuestion, stopSpeaking } from '../utils/speechNarrator';
import { speakIronicMotivation } from '../utils/ironicVoice';
import { getLocalBase35UpdateConfig } from '../utils/authManager';
import { recordPlatformActivityEvent } from '../utils/platformTracker';
import {
  getCurrentSundayEditionInfo,
  generateSundaySimuladoQuestions,
  markEditionQuestionsUsed,
  getSundaySimuladoHistory,
  syncSundaySimuladoHistoryFromCloud,
  saveSundaySimuladoAttempt,
  loadSundayExamDraft,
  saveSundayExamDraft,
  clearSundayExamDraft,
  type SundaySimuladoAttempt
} from '../utils/sundaySimuladoManager';
import confetti from 'canvas-confetti';

interface SundaySimuladoModalProps {
  allQuestions: QuizQuestion[];
  userName: string;
  onClose: () => void;
  onQuestionAnswered?: (isCorrect: boolean, xpGained: number, questionId?: string, categoryId?: string) => void;
  onOpenStoryCard?: (score: number, total: number, editionNumber: number) => void;
}

// 8 Disciplinas Oficiais distribuídas nos 3 Blocos do Edital AOCP PMPE (60 questões = 20 por bloco)
const SIMULADO_DISCIPLINES = [
  { id: 'portugues', name: 'Língua Portuguesa', shortName: 'Português', range: [0, 9], bloco: 'Bloco I' },
  { id: 'historia_pe', name: 'História de Pernambuco', shortName: 'História PE', range: [10, 19], bloco: 'Bloco I' },
  { id: 'raciocinio', name: 'Raciocínio Lógico (RLM)', shortName: 'RLM', range: [20, 29], bloco: 'Bloco II' },
  { id: 'informatica', name: 'Noções de Informática', shortName: 'Informática', range: [30, 39], bloco: 'Bloco II' },
  { id: 'constitucional', name: 'Direito Constitucional', shortName: 'Constitucional', range: [40, 44], bloco: 'Bloco III' },
  { id: 'humanos_leis', name: 'Direitos Humanos', shortName: 'Dir. Humanos', range: [45, 49], bloco: 'Bloco III' },
  { id: 'legislacao_extravagante', name: 'Legislação Extravagante', shortName: 'Leg. Extrav.', range: [50, 54], bloco: 'Bloco III' },
  { id: 'legislacao_pmpe', name: 'Legislação da PMPE', shortName: 'Leg. PMPE', range: [55, 59], bloco: 'Bloco III' }
];

// Limpeza tática do enunciado: remove marcadores internos [Simulado PMPE AOCP - Questão 119] que poluem a tela
function cleanQuestionText(text: string): string {
  if (!text) return '';
  return text
    .replace(/^\[(?:Simulado|AOCP|PMPE|Questão|Q\d+)[^\]]*\]\s*/gi, '')
    .replace(/^\[.*?\]\s*/, '')
    .trim();
}

export const SundaySimuladoModal: React.FC<SundaySimuladoModalProps> = ({
  allQuestions,
  userName,
  onClose,
  onQuestionAnswered,
  onOpenStoryCard
}) => {
  const [paperSequenceInput, setPaperSequenceInput] = useState<string>('');
  const [paperApplyFeedback, setPaperApplyFeedback] = useState<string>('');
  // Controle automático da Edição Dominical (novo simulado inédito gerado todo domingo às 00:00!)
  const [editionInfo, setEditionInfo] = useState(() => getCurrentSundayEditionInfo());
  const [extraRound, setExtraRound] = useState<number>(0);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState<boolean>(false);
  const [pastAttempts, setPastAttempts] = useState<SundaySimuladoAttempt[]>(() =>
    getSundaySimuladoHistory(userName)
  );

  const activeEditionKey = extraRound > 0 ? `${editionInfo.editionId}_extra_${extraRound}` : editionInfo.editionId;

  // Carrega rascunho auto-salvo desta edição (se o aluno fechou o celular no meio da prova!)
  const initialDraft = useMemo(
    () => loadSundayExamDraft(userName, activeEditionKey),
    [userName, activeEditionKey]
  );

  // Sincroniza histórico dominical da nuvem ao abrir o modal
  useEffect(() => {
    syncSundaySimuladoHistoryFromCloud(userName)
      .then((merged) => setPastAttempts(merged))
      .catch(() => {});
  }, [userName]);

  // Atualiza contagem regressiva pro próximo domingo a cada 30s
  useEffect(() => {
    const t = setInterval(() => {
      setEditionInfo(getCurrentSundayEditionInfo());
    }, 30000);
    return () => clearInterval(t);
  }, []);

  // Gera automaticamente 60 questões inéditas da Edição deste Domingo (sem repetir domingos anteriores)
  const examQuestions = useMemo(() => {
    return generateSundaySimuladoQuestions(allQuestions, editionInfo.editionId, extraRound);
  }, [allQuestions, editionInfo.editionId, extraRound]);

  const [currentIdx, setCurrentIdx] = useState<number>(() => initialDraft?.currentIdx || 0);
  const [answers, setAnswers] = useState<Record<number, number>>(() => initialDraft?.answers || {});
  const [flaggedIndices, setFlaggedIndices] = useState<number[]>(() => initialDraft?.flaggedIndices || []);
  const [examMode, setExamMode] = useState<'oficial' | 'interativo'>(() => initialDraft?.examMode || 'oficial');
  const [isFinished, setIsFinished] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() =>
    typeof initialDraft?.secondsRemaining === 'number' && initialDraft.secondsRemaining > 0
      ? initialDraft.secondsRemaining
      : 4 * 60 * 60
  );
  const [restoredFromDraft, setRestoredFromDraft] = useState<boolean>(() =>
    Boolean(initialDraft && Object.keys(initialDraft.answers || {}).length > 0)
  );
  const [isCopied, setIsCopied] = useState(false);
  const [isNarrating, setIsNarrating] = useState(false);
  const [activeTab, setActiveTab] = useState<'caderno' | 'cartao'>('caderno');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'blank' | 'correct'>('all');
  const [reviewSubjectFilter, setReviewSubjectFilter] = useState<string>('all');

  // Estúdio Interativo de Retreino Exclusivo dos Erros deste Simulado
  const [isRetrainMode, setIsRetrainMode] = useState<boolean>(false);
  const [retrainPointer, setRetrainPointer] = useState<number>(0);
  const [retrainAnswers, setRetrainAnswers] = useState<Record<number, number>>({});

  // Auto-salvamento contínuo do progresso (nunca perde as marcações se sair ou fechar o navegador)
  const secondsRef = useRef(secondsRemaining);
  useEffect(() => {
    secondsRef.current = secondsRemaining;
  }, [secondsRemaining]);

  useEffect(() => {
    if (isFinished) return;
    const hasProgress = Object.keys(answers).length > 0 || flaggedIndices.length > 0 || currentIdx > 0;
    if (!hasProgress) return;
    saveSundayExamDraft(userName, activeEditionKey, {
      editionId: editionInfo.editionId,
      extraRound,
      answers,
      currentIdx,
      secondsRemaining: secondsRef.current,
      flaggedIndices,
      examMode,
      savedAt: new Date().toISOString()
    });
  }, [answers, currentIdx, flaggedIndices, examMode, isFinished, userName, activeEditionKey, editionInfo.editionId, extraRound]);

  // Salva o cronômetro no rascunho a cada 10 segundos
  useEffect(() => {
    if (isFinished) return;
    const draftTimer = setInterval(() => {
      if (Object.keys(answers).length > 0) {
        saveSundayExamDraft(userName, activeEditionKey, {
          editionId: editionInfo.editionId,
          extraRound,
          answers,
          currentIdx,
          secondsRemaining: secondsRef.current,
          flaggedIndices,
          examMode,
          savedAt: new Date().toISOString()
        });
      }
    }, 10000);
    return () => clearInterval(draftTimer);
  }, [isFinished, answers, currentIdx, flaggedIndices, examMode, userName, activeEditionKey, editionInfo.editionId, extraRound]);

  const handleRestartCurrentEdition = () => {
    const ok = window.confirm('Deseja zerar suas marcações e reiniciar este Simulado de Domingo do zero?');
    if (!ok) return;
    sound.playClick();
    clearSundayExamDraft(userName, activeEditionKey);
    setAnswers({});
    setFlaggedIndices([]);
    setCurrentIdx(0);
    setIsFinished(false);
    setIsRetrainMode(false);
    setRetrainAnswers({});
    setRetrainPointer(0);
    setSecondsRemaining(4 * 60 * 60);
    setRestoredFromDraft(false);
    setActiveTab('caderno');
  };

  const handleGenerateExtraSundayEdition = () => {
    sound.playLevelUp();
    haptics.tap();
    // Marca as 60 atuais como vistas antes de sortear uma edição extra 100% inédita
    clearSundayExamDraft(userName, activeEditionKey);
    markEditionQuestionsUsed(activeEditionKey, examQuestions.map((q) => q.id));
    setExtraRound((prev) => prev + 1);
    setAnswers({});
    setFlaggedIndices([]);
    setCurrentIdx(0);
    setIsFinished(false);
    setIsRetrainMode(false);
    setRetrainAnswers({});
    setRetrainPointer(0);
    setSecondsRemaining(4 * 60 * 60);
    setRestoredFromDraft(false);
    setActiveTab('caderno');
    setShowHistoryDrawer(false);
  };

  const questionTrackRef = useRef<HTMLDivElement>(null);

  // Auto-scroll da régua de questões para manter a questão atual sempre visível e centralizada
  useEffect(() => {
    if (questionTrackRef.current) {
      const activeBtn = questionTrackRef.current.children[currentIdx] as HTMLElement;
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  }, [currentIdx]);

  // Timer regressivo cravado em 4 horas (sem pausar, conforme regras reais de concurso)
  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished]);

  // Cancela áudio ao desmontar ou trocar de questão
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (isNarrating) {
      stopSpeaking();
      setIsNarrating(false);
    }
  }, [currentIdx]);

  const currentQ = examQuestions[currentIdx];

  useEffect(() => {
    if (!currentQ?.id) return;
    setActiveQuestionContext({
      questionId: currentQ.id,
      categoryId: currentQ.categoryId || 'simulado_domingo',
      questionText: currentQ.question,
      sourceMode: `Simulado de Domingo ${activeEditionKey || ''} (Q${currentIdx + 1})`.trim()
    });
    return () => {
      clearActiveQuestionContext(currentQ.id);
    };
  }, [currentQ, currentIdx, activeEditionKey]);

  // Identifica a disciplina atual
  const currentDiscipline = useMemo(() => {
    return SIMULADO_DISCIPLINES.find((d) => currentIdx >= d.range[0] && currentIdx <= d.range[1]) || SIMULADO_DISCIPLINES[0];
  }, [currentIdx]);

  const handleSelectOption = (optIdx: number) => {
    if (isFinished) return;
    // No Modo Treino Interativo, trava a resposta após responder para feedback instantâneo real
    if (examMode === 'interativo' && typeof answers[currentIdx] === 'number') return;

    haptics.tap();
    setAnswers((prev) => ({ ...prev, [currentIdx]: optIdx }));

    if (examMode === 'interativo' && currentQ) {
      if (optIdx === currentQ.correctIndex) {
        sound.playSuccess();
      } else {
        sound.playError();
        speakIronicMotivation({
          userName,
          consecutiveErrors: 1,
          subjectName: currentQ.materiaNome
        });
      }
    } else {
      sound.playClick();
    }
  };

  const handleToggleFlag = (idx: number) => {
    sound.playClick();
    haptics.tap();
    setFlaggedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx].sort((a, b) => a - b)
    );
  };

  const handleJumpToNextFlagged = () => {
    if (flaggedIndices.length === 0) return;
    sound.playClick();
    const next = flaggedIndices.find((idx) => idx > currentIdx) ?? flaggedIndices[0];
    setCurrentIdx(next);
  };

  const handleToggleAudio = () => {
    if (!currentQ) return;
    if (isNarrating) {
      stopSpeaking();
      setIsNarrating(false);
    } else {
      setIsNarrating(true);
      const textToRead = cleanQuestionText(currentQ.question);
      speakQuestion(textToRead, currentQ.options, {
        onStart: () => setIsNarrating(true),
        onEnd: () => setIsNarrating(false),
        onError: () => setIsNarrating(false)
      });
    }
  };

  const handleFinishExam = () => {
    stopSpeaking();
    setIsNarrating(false);
    sound.playMilitaryAchievement();
    haptics.levelUp();
    setIsFinished(true);

    confetti({
      particleCount: 130,
      spread: 85,
      origin: { y: 0.4 },
      colors: ['#c9a26b', '#10b981', '#3b82f6', '#c9a26b', '#dc2626']
    });

    // Registra respostas para telemetria em tempo real, estatísticas por matéria e caderno de erros
    let totalCorrectInSimulado = 0;
    let bloco1Correct = 0;
    let bloco2Correct = 0;
    let bloco3Correct = 0;
    examQuestions.forEach((q, idx) => {
      const chosen = answers[idx];
      const isCorrect = chosen === q.correctIndex;
      if (isCorrect) {
        totalCorrectInSimulado++;
        if (idx < 20) bloco1Correct++;
        else if (idx < 40) bloco2Correct++;
        else bloco3Correct++;
      }
      onQuestionAnswered?.(isCorrect, isCorrect ? 30 : 0, q.id, q.categoryId);
    });

    // Marca estas 60 questões como já aplicadas neste domingo e limpa rascunho em andamento
    clearSundayExamDraft(userName, activeEditionKey);
    markEditionQuestionsUsed(activeEditionKey, examQuestions.map((q) => q.id));

    // Agrupa estatísticas por matéria para salvar no histórico na nuvem
    const subjBreakdown: Record<string, { correct: number; total: number }> = {};
    examQuestions.forEach((q, idx) => {
      const subj = q.materiaNome || 'Geral';
      if (!subjBreakdown[subj]) subjBreakdown[subj] = { correct: 0, total: 0 };
      subjBreakdown[subj].total++;
      if (answers[idx] === q.correctIndex) subjBreakdown[subj].correct++;
    });

    // Salva o boletim desta edição no histórico dominical (local + nuvem + Painel do Comandante)
    const passedAllRules =
      totalCorrectInSimulado >= 30 && bloco1Correct >= 6 && bloco2Correct >= 6 && bloco3Correct >= 6;
    const updatedHist = saveSundaySimuladoAttempt(userName, {
      editionId: editionInfo.editionId,
      editionNumber: editionInfo.editionNumber,
      sundayDateStr: editionInfo.sundayDateStr,
      extraRound,
      correctCount: totalCorrectInSimulado,
      totalCount: examQuestions.length,
      percentage: Math.round((totalCorrectInSimulado / Math.max(1, examQuestions.length)) * 100),
      bloco1Correct,
      bloco2Correct,
      bloco3Correct,
      passedAllRules,
      timeSpentSeconds: Math.max(1, 4 * 3600 - secondsRemaining),
      examMode,
      subjectBreakdown: subjBreakdown,
      finishedAt: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    });
    setPastAttempts(updatedHist);

    recordPlatformActivityEvent(
      userName,
      'simulado_finish',
      `Entregou Simulado de Domingo #${editionInfo.editionNumber}${extraRound > 0 ? ` (Extra ${extraRound})` : ''}`,
      `${totalCorrectInSimulado}/${examQuestions.length} acertos (${Math.round((totalCorrectInSimulado / Math.max(1, examQuestions.length)) * 100)}%) • B1:${bloco1Correct} B2:${bloco2Correct} B3:${bloco3Correct}`
    );

    if (totalCorrectInSimulado < 30) {
      speakIronicMotivation({
        userName,
        consecutiveErrors: 2
      });
    }
  };

  // Pular direto para a próxima questão não respondida
  const handleJumpToNextUnanswered = () => {
    sound.playClick();
    haptics.tap();
    for (let i = currentIdx + 1; i < examQuestions.length; i++) {
      if (typeof answers[i] !== 'number') {
        setCurrentIdx(i);
        return;
      }
    }
    for (let i = 0; i < currentIdx; i++) {
      if (typeof answers[i] !== 'number') {
        setCurrentIdx(i);
        return;
      }
    }
  };

  // Cálculo do Resultado Oficial, Blocos, Pontos Fracos e Nota de Corte Estimada
  const results = useMemo(() => {
    let correctCount = 0;
    let blankCount = 0;
    let bloco1Correct = 0;
    let bloco2Correct = 0;
    let bloco3Correct = 0;
    const missedIndices: number[] = [];
    const subjectStats: Record<string, { total: number; correct: number }> = {};

    examQuestions.forEach((q, idx) => {
      const chosen = answers[idx];
      const isBlank = typeof chosen !== 'number';
      if (isBlank) blankCount++;
      const isCorrect = chosen === q.correctIndex;
      if (isCorrect) {
        correctCount++;
        if (idx < 20) bloco1Correct++;
        else if (idx < 40) bloco2Correct++;
        else bloco3Correct++;
      } else {
        missedIndices.push(idx);
      }

      const subj = q.materiaNome || 'Geral';
      if (!subjectStats[subj]) subjectStats[subj] = { total: 0, correct: 0 };
      subjectStats[subj].total++;
      if (isCorrect) subjectStats[subj].correct++;
    });

    const totalAnswered = Object.keys(answers).length;
    const scorePercentage = Math.round((correctCount / Math.max(1, examQuestions.length)) * 100);
    // Regra Oficial PMPE / AOCP: Mínimo 30 pontos no geral E mínimo 30% (6/20) em cada bloco (sem zerar matéria)
    const hasZeroedAny = Object.values(subjectStats).some((s) => s.total > 0 && s.correct === 0);
    const failedBlockMin = bloco1Correct < 6 || bloco2Correct < 6 || bloco3Correct < 6;
    const isApprovedMinimo = correctCount >= 30 && !hasZeroedAny && !failedBlockMin;

    // Descobre automaticamente o Ponto Forte e o Ponto Crítico (Pior Matéria) da semana
    const rankedSubjects = Object.entries(subjectStats)
      .map(([name, data]) => ({
        name,
        correct: data.correct,
        total: data.total,
        pct: Math.round((data.correct / Math.max(1, data.total)) * 100)
      }))
      .sort((a, b) => a.pct - b.pct);
    const weakestSubject = rankedSubjects[0] || null;
    const strongestSubject = rankedSubjects[rankedSubjects.length - 1] || null;

    // Projeção Estatística de Nota de Corte baseada nos concursos anteriores da PMPE (2024 / 2018)
    let cutoffTier: {
      status: string;
      color: string;
      bg: string;
      text: string;
      projection: string;
    };

    if (hasZeroedAny || failedBlockMin) {
      cutoffTier = {
        status: hasZeroedAny ? 'ELIMINADO POR MATÉRIA ZERADA' : 'ELIMINADO NO MÍNIMO DE 30% POR BLOCO',
        color: '#f87171',
        bg: 'rgba(239, 68, 68, 0.2)',
        text: hasZeroedAny
          ? 'O edital da PMPE elimina candidatos com pontuação zero em qualquer disciplina.'
          : 'O edital exige mínimo de 30% (6 de 20 questões) em CADA um dos 3 Blocos da prova.',
        projection: weakestSubject
          ? `Risco Crítico • Priorize imediatamente ${weakestSubject.name} (${weakestSubject.correct}/${weakestSubject.total}).`
          : 'Risco Crítico • Reforçar urgentemente o bloco abaixo de 6 acertos.'
      };
    } else if (correctCount >= 46) {
      cutoffTier = {
        status: '🏆 DENTRO DAS VAGAS DIRETAS (EXCELÊNCIA)',
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.2)',
        text: 'Pontuação de elite (≥76%). Histórico de convocação direta nas primeiras turmas do CFSD.',
        projection: 'Ampla Concorrência • Vaga Direta com altíssima probabilidade!'
      };
    } else if (correctCount >= 41) {
      cutoffTier = {
        status: '🎯 ZONA SEGURA DE CONVOCAÇÃO PRO TAF',
        color: '#c9a26b',
        bg: 'rgba(201, 162, 107, 0.2)',
        text: 'Nota compatível com o corte histórico da ampla concorrência PMPE 2024 (cerca de 42-44 pontos).',
        projection: 'Classificado para correção de redação e convocação pro TAF!'
      };
    } else if (correctCount >= 35) {
      cutoffTier = {
        status: '⚠️ ZONA DE RISCO / LISTA DE ESPERA',
        color: '#c9a26b',
        bg: 'rgba(201, 162, 107, 0.2)',
        text: 'Atingiu os critérios mínimos do edital, porém abaixo da nota de corte média para ampla concorrência.',
        projection: 'Pode alcançar vaga em cotas ou cadastro de reserva caso a prova venha muito difícil.'
      };
    } else {
      cutoffTier = {
        status: '❌ ABAIXO DO PONTO DE CORTE',
        color: '#ef4444',
        bg: 'rgba(239, 68, 68, 0.2)',
        text: 'Pontuação insuficiente para concorrer às vagas reais da PMPE. Intensifique os simulados diários!',
        projection: 'Necessário elevar pelo menos +12 acertos para alcançar a nota de corte.'
      };
    }

    return {
      correctCount,
      blankCount,
      wrongOnlyCount: Math.max(0, examQuestions.length - correctCount - blankCount),
      bloco1Correct,
      bloco2Correct,
      bloco3Correct,
      missedIndices,
      weakestSubject,
      strongestSubject,
      totalQuestions: examQuestions.length,
      totalAnswered,
      scorePercentage,
      subjectStats,
      isApprovedMinimo,
      hasZeroedAny,
      failedBlockMin,
      cutoffTier
    };
  }, [examQuestions, answers]);

  const formatTimer = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
  };

  const generateReportText = () => {
    const dateStr = new Date().toLocaleDateString('pt-BR');
    let text = `📋 *[BOLETIM OFICIAL DO SIMULADO DE DOMINGO - PMPE 2026]*\n`;
    text += `👤 *Aluno:* ${userName}\n`;
    text += `📅 *Data:* ${dateStr}\n`;
    text += `🎯 *Pontuação Final:* ${results.correctCount}/${results.totalQuestions} acertos (${results.scorePercentage}%)\n`;
    text += `🛡️ *Projeção de Corte:* ${results.cutoffTier.status}\n`;
    text += `⏱️ *Tempo Restante:* ${formatTimer(secondsRemaining)}\n\n`;
    text += `📊 *Desempenho por Disciplina:*\n`;

    for (const [subj, data] of Object.entries(results.subjectStats)) {
      text += `• ${subj}: ${data.correct}/${data.total} acertos\n`;
    }

    text += `\n*Apresentação ao Comandante Gean para a Reunião Dominical do Pelotão.*`;
    return text;
  };

  const handleCopyReport = () => {
    sound.playClick();
    haptics.tap();
    navigator.clipboard.writeText(generateReportText());
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  // Gerador de Prova Impressa A4 para treino no papel com caneta preta
  const handlePrintPaperExam = () => {
    sound.playLevelUp();
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Por favor, autorize pop-ups para imprimir o simulado!');
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <title>Simulado Oficial PMPE 2026 - 60 Questões AOCP</title>
        <style>
          @page { size: A4; margin: 12mm; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #111; line-height: 1.4; font-size: 10pt; margin: 0; }
          .header { border: 2px solid #000; padding: 10px; margin-bottom: 15px; text-align: center; background: #f8fafc; }
          .header h1 { margin: 0; font-size: 13pt; text-transform: uppercase; font-weight: 900; }
          .header h2 { margin: 3px 0 0; font-size: 10pt; color: #15803d; }
          .instructions { border: 1px dashed #666; padding: 8px 12px; margin-bottom: 15px; font-size: 8.5pt; background: #fffbeb; }
          .columns { column-count: 2; column-gap: 20px; }
          .q-item { break-inside: avoid; margin-bottom: 14px; padding-bottom: 8px; border-bottom: 1px dotted #ccc; }
          .q-num { font-weight: 900; color: #000; }
          .q-text { margin: 4px 0 6px; text-align: justify; }
          .opt { margin: 2px 0 2px 14px; }
          .answer-card { page-break-before: always; text-align: center; margin-top: 20px; }
          .grid-bubbles { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; max-width: 650px; margin: 20px auto; }
          .bubble-row { border: 1px solid #999; padding: 4px; border-radius: 4px; font-size: 8pt; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>POLÍCIA MILITAR DE PERNAMBUCO • EDITAL 2026</h1>
          <h2>CADERNO FECHADO DE QUESTÕES — PADRÃO INSTITUTO AOCP (60 QUESTÕES)</h2>
          <div style="margin-top: 6px; font-size: 8.5pt;">Candidato: ____________________________________ | Data: ____/____/2026 | Duração: 4h00</div>
        </div>
        <div class="instructions">
          <strong>INSTRUÇÕES OPERACIONAIS:</strong> Treine com caneta esferográfica de tinta preta em tubo transparente. Não é permitido consulta. Controle rigidamente o tempo de 4 horas.
        </div>
        <div class="columns">
          ${examQuestions
            .map(
              (q, idx) => `
            <div class="q-item">
              <span class="q-num">QUESTÃO ${idx + 1} (${q.materiaNome || 'Geral'})</span>
              <div class="q-text">${cleanQuestionText(q.question)}</div>
              ${q.options
                .map(
                  (opt, oIdx) => `
                <div class="opt">
                  <strong>(${String.fromCharCode(65 + oIdx)})</strong> ${opt}
                </div>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
        </div>
        <div class="answer-card">
          <h2>CARTÃO-RESPOSTA OFICIAL • FOLHA ÓPTICA PMPE</h2>
          <p style="font-size: 9pt;">Preencha completamente a bolha correspondente à opção escolhida:</p>
          <div class="grid-bubbles">
            ${examQuestions
              .map(
                (_, idx) => `
              <div class="bubble-row">
                <strong>Q${idx + 1}:</strong> [A] [B] [C] [D] [E]
              </div>
            `
              )
              .join('')}
          </div>
          <div style="margin-top: 30px; border-top: 1px solid #000; display: inline-block; padding: 4px 60px; font-size: 9pt;">
            Assinatura do Candidato
          </div>
        </div>
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / 60) * 100);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(4, 5, 8, 0.96)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.75rem',
        animation: 'fadeIn 0.2s ease'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1120px',
          height: '95vh',
          maxHeight: '95vh',
          background: 'linear-gradient(180deg, #0e1118 0%, #07080b 100%)',
          border: '1.5px solid rgba(201, 162, 107, 0.45)',
          borderRadius: '18px',
          boxShadow: '0 24px 65px rgba(0, 0, 0, 0.9), 0 0 40px rgba(201, 162, 107, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* ================================================================= */}
        {/* CABEÇALHO UNIFICADO E COMPACTO (1 ÚNICA BARRA LIMPA E ORGANIZADA) */}
        {/* ================================================================= */}
        <div
          style={{
            padding: '0.75rem 1.25rem',
            background: 'linear-gradient(90deg, rgba(20, 24, 34, 0.98) 0%, rgba(12, 14, 20, 0.98) 100%)',
            borderBottom: '1px solid rgba(201, 162, 107, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap'
          }}
        >
          {/* IDENTIFICAÇÃO DO SIMULADO */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #c9a26b, #7c5c34)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 14px rgba(201, 162, 107, 0.35)',
                color: '#07080a',
                flexShrink: 0
              }}
            >
              <ShieldCheck size={22} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}>
                  SIMULADO DE DOMINGO #{editionInfo.editionNumber}{extraRound > 0 ? ` (EXTRA ${extraRound})` : ''}
                </h2>
                <span
                  style={{
                    background: editionInfo.isSundayToday ? 'rgba(220, 38, 38, 0.25)' : 'rgba(201, 162, 107, 0.15)',
                    border: editionInfo.isSundayToday ? '1px solid #ef4444' : '1px solid rgba(201, 162, 107, 0.4)',
                    color: editionInfo.isSundayToday ? '#fca5a5' : '#e2c396',
                    padding: '0.1rem 0.48rem',
                    borderRadius: '4px',
                    fontSize: '0.66rem',
                    fontWeight: 900
                  }}
                >
                  {editionInfo.isSundayToday
                    ? `🔴 NOVO LIBERADO HOJE (${editionInfo.sundayDateStr})`
                    : `📅 EDIÇÃO ${editionInfo.sundayDateStr} • 60Q AOCP`}
                </span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#a1a1aa', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.15rem' }}>
                <span>3 Blocos (20/20/20) • Próximo simulado inédito automático em <strong style={{ color: '#e2c396' }}>{editionInfo.countdownLabel}</strong> (Dom {editionInfo.nextSundayDateStr})</span>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setShowHistoryDrawer((prev) => !prev);
                  }}
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(201, 162, 107, 0.35)',
                    color: '#e2c396',
                    borderRadius: '6px',
                    padding: '0.12rem 0.45rem',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <History size={11} />
                  <span>Edições ({pastAttempts.length})</span>
                </button>
                <button
                  type="button"
                  onClick={handleGenerateExtraSundayEdition}
                  title="Gerar agora uma nova prova inédita de 60 questões sem repetir questões deste simulado"
                  style={{
                    background: 'rgba(201, 162, 107, 0.16)',
                    border: '1px solid rgba(201, 162, 107, 0.45)',
                    color: '#ffffff',
                    borderRadius: '6px',
                    padding: '0.12rem 0.48rem',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <RefreshCw size={11} color="#e2c396" />
                  <span>Gerar 60Q Novas</span>
                </button>
                {!isFinished && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setExamMode((prev) => (prev === 'oficial' ? 'interativo' : 'oficial'));
                    }}
                    title={
                      examMode === 'interativo'
                        ? 'Modo Interativo ATIVO: corrige e explica cada questão na hora! Clique para voltar ao Modo Prova Oficial.'
                        : 'Modo Prova Oficial ATIVO: gabarito só no final (igual domingo). Clique para ativar Correção Instantânea.'
                    }
                    style={{
                      background: examMode === 'interativo' ? 'rgba(34, 197, 94, 0.22)' : 'rgba(255, 255, 255, 0.06)',
                      border: examMode === 'interativo' ? '1px solid #22c55e' : '1px solid rgba(255, 255, 255, 0.16)',
                      color: examMode === 'interativo' ? '#86efac' : '#cbd5e1',
                      borderRadius: '6px',
                      padding: '0.12rem 0.5rem',
                      fontSize: '0.68rem',
                      fontWeight: 900,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <Zap size={11} />
                    <span>{examMode === 'interativo' ? 'Correção na Hora: ON' : 'Modo Prova Oficial'}</span>
                  </button>
                )}
                {!isFinished && answeredCount > 0 && (
                  <>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.22rem',
                        fontSize: '0.66rem',
                        color: '#86efac',
                        fontWeight: 800
                      }}
                      title="Suas marcações ficam salvas automaticamente se você fechar ou sair"
                    >
                      <Save size={10} />
                      <span>{restoredFromDraft ? 'Retomado' : 'Auto-salvo'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleRestartCurrentEdition}
                      title="Zerar marcações e recomeçar esta edição do zero"
                      style={{
                        background: 'rgba(239, 68, 68, 0.12)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#fca5a5',
                        borderRadius: '6px',
                        padding: '0.12rem 0.42rem',
                        fontSize: '0.66rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.22rem'
                      }}
                    >
                      <RotateCcw size={10} />
                      <span>Reiniciar</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* CENTRO: CRONÔMETRO DIGITAL REAL */}
          {!isFinished && (
            <div
              style={{
                background: secondsRemaining < 1800 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(0, 0, 0, 0.6)',
                border: secondsRemaining < 1800 ? '1.5px solid #ef4444' : '1px solid rgba(201, 162, 107, 0.4)',
                color: secondsRemaining < 1800 ? '#fca5a5' : '#e2c396',
                padding: '0.35rem 0.85rem',
                borderRadius: '8px',
                fontWeight: 900,
                fontSize: '0.95rem',
                fontFamily: 'monospace',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                boxShadow: secondsRemaining < 1800 ? '0 0 12px rgba(239, 68, 68, 0.3)' : 'none'
              }}
              title="Tempo restante de prova (4 horas oficiais)"
            >
              <Clock size={16} />
              <span>{formatTimer(secondsRemaining)}</span>
            </div>
          )}

          {/* AÇÕES DA BARRA: TABS, IMPRESSÃO, ENTREGA E FECHAR */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
            {/* SELETOR DE VISTA: CADERNO VS CARTÃO ÓPTICO */}
            {!isFinished && (
              <div
                style={{
                  background: 'rgba(0, 0, 0, 0.5)',
                  padding: '3px',
                  borderRadius: '8px',
                  display: 'flex',
                  border: '1px solid #27272a'
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    haptics.tap();
                    setActiveTab('caderno');
                  }}
                  style={{
                    background: activeTab === 'caderno' ? '#c9a26b' : 'transparent',
                    color: activeTab === 'caderno' ? '#07080a' : '#cbd5e1',
                    border: 'none',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '6px',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <BookOpen size={13} />
                  <span>Caderno</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    haptics.tap();
                    setActiveTab('cartao');
                  }}
                  style={{
                    background: activeTab === 'cartao' ? '#c9a26b' : 'transparent',
                    color: activeTab === 'cartao' ? '#07080a' : '#cbd5e1',
                    border: 'none',
                    padding: '0.3rem 0.65rem',
                    borderRadius: '6px',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  <LayoutGrid size={13} />
                  <span>Cartão ({answeredCount}/60)</span>
                </button>
              </div>
            )}

            {/* BOTÃO IMPRIMIR SIMULADO EM PAPEL + LANÇAR GABARITO DIGITAL */}
            <button
              type="button"
              onClick={handlePrintPaperExam}
              title="Gerar Prova A4 com Folha de Respostas para Imprimir"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#e2e8f0',
                padding: '0.4rem 0.65rem',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer'
              }}
            >
              <Printer size={14} />
              <span className="hidden-mobile">Imprimir PDF</span>
            </button>
            {!isFinished && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setActiveTab('cartao');
                }}
                title="Fez a prova impressa no papel? Abra a Folha de Gabarito Digital para lançar suas letras A–E e corrigir na hora!"
                style={{
                  background: activeTab === 'cartao' ? 'rgba(201,162,107,0.28)' : 'rgba(201,162,107,0.12)',
                  border: '1px solid rgba(201,162,107,0.5)',
                  color: '#e2c396',
                  padding: '0.4rem 0.65rem',
                  borderRadius: '8px',
                  fontWeight: 800,
                  fontSize: '0.73rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  cursor: 'pointer'
                }}
              >
                <CheckSquare size={14} />
                <span className="hidden-mobile">Fiz no Papel</span>
              </button>
            )}

            {/* BOTÃO ENTREGAR CARTÃO-RESPOSTA */}
            {!isFinished && (
              <button
                type="button"
                onClick={() => {
                  if (answeredCount < 60) {
                    const confirmFinish = window.confirm(
                      `Atenção candidato: Você respondeu ${answeredCount} de 60 questões.\nRestam ${60 - answeredCount} em branco.\n\nDeseja realmente entregar e ver seu resultado e gabarito oficial agora?`
                    );
                    if (!confirmFinish) return;
                  }
                  handleFinishExam();
                }}
                style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '0.45rem 0.95rem',
                  borderRadius: '8px',
                  fontWeight: 900,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  boxShadow: '0 2px 10px rgba(16, 185, 129, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <CheckCircle2 size={15} />
                <span>Entregar Prova</span>
              </button>
            )}

            {/* BOTÃO FECHAR */}
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              title="Sair do Simulado"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* PAINEL EXPANSÍVEL: CALENDÁRIO AUTOMÁTICO DE DOMINGO & HISTÓRICO DE EDIÇÕES */}
        {showHistoryDrawer && (
          <div
            style={{
              padding: '0.85rem 1.25rem',
              background: 'linear-gradient(135deg, rgba(16, 18, 24, 0.99), rgba(9, 10, 14, 0.99))',
              borderBottom: '1px solid rgba(201, 162, 107, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={16} color="#e2c396" />
                <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#ffffff' }}>
                  GERADOR AUTOMÁTICO DOMINICAL • Edição Atual #{editionInfo.editionNumber} ({editionInfo.sundayDateStr})
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.72rem', color: '#e2c396', fontWeight: 800 }}>
                  Próximo simulado inédito automático: Domingo {editionInfo.nextSundayDateStr} (em {editionInfo.countdownLabel})
                </span>
                <button
                  type="button"
                  onClick={() => setShowHistoryDrawer(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#9ca3af',
                    cursor: 'pointer',
                    padding: '2px'
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            <div style={{ fontSize: '0.74rem', color: '#a1a1aa' }}>
              Todo domingo às 00:00 o sistema monta automaticamente <strong>60 questões inéditas</strong> (Bloco I: 10 Port + 10 Hist PE • Bloco II: 10 RLM + 10 Info • Bloco III: 5 Const + 5 DH + 5 Extrav + 5 PMPE) sem repetir as provas dos domingos anteriores.
            </div>

            {pastAttempts.length === 0 ? (
              <div style={{ fontSize: '0.76rem', color: '#9ca3af', padding: '0.45rem 0.7rem', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px dashed rgba(201,162,107,0.25)' }}>
                Você ainda não concluiu nenhum Simulado Oficial de Domingo. Entregue esta prova para salvar seu primeiro boletim dominical!
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.5rem', maxHeight: '160px', overflowY: 'auto' }}>
                {pastAttempts.map((att, i) => (
                  <div
                    key={`${att.editionId}_${att.extraRound}_${i}`}
                    style={{
                      padding: '0.55rem 0.75rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: att.passedAllRules ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.2rem'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#ffffff' }}>
                        Edição #{att.editionNumber}{att.extraRound > 0 ? ` • Extra ${att.extraRound}` : ''}
                      </span>
                      <span style={{ fontSize: '0.74rem', fontWeight: 900, color: att.passedAllRules ? '#4ade80' : '#f87171' }}>
                        {att.correctCount}/{att.totalCount} ({att.percentage}%)
                      </span>
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#cbd5e1' }}>
                      B1: {att.bloco1Correct}/20 • B2: {att.bloco2Correct}/20 • B3: {att.bloco3Correct}/20
                    </div>
                    <div style={{ fontSize: '0.66rem', color: '#9ca3af' }}>
                      Dom {att.sundayDateStr} • Concluído em {att.finishedAt}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* CORPO DO SIMULADO: CADERNO, CARTÃO ÓPTICO OU RESULTADO FINAL      */}
        {/* ================================================================= */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}
        >
          {isFinished && isRetrainMode ? (
            /* ============================================================= */
            /* ESTÚDIO INTERATIVO: RETREINO FOCADO SÓ NOS ERROS DO DOMINGO   */
            /* ============================================================= */
            (() => {
              const missedIdxList = results.missedIndices;
              const activeMissedQuestionIdx = missedIdxList[retrainPointer];
              const retrainQ = typeof activeMissedQuestionIdx === 'number' ? examQuestions[activeMissedQuestionIdx] : undefined;
              const retrainChosen = typeof activeMissedQuestionIdx === 'number' ? retrainAnswers[activeMissedQuestionIdx] : undefined;
              const hasAnsweredRetrain = typeof retrainChosen === 'number';
              const masteredCount = missedIdxList.filter((qIdx) => retrainAnswers[qIdx] === examQuestions[qIdx]?.correctIndex).length;

              return (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      padding: '0.9rem 1.15rem',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.16), rgba(16, 18, 24, 0.98))',
                      border: '1.5px solid rgba(239, 68, 68, 0.5)'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#fca5a5', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                        🎯 MODO RETREINO DOS ERROS DO DOMINGO #{editionInfo.editionNumber}
                      </div>
                      <div style={{ fontSize: '1.02rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>
                        Questão {retrainPointer + 1} de {missedIdxList.length} • Dominadas agora: {masteredCount}/{missedIdxList.length}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setIsRetrainMode(false);
                      }}
                      style={{
                        padding: '0.5rem 0.95rem',
                        borderRadius: '9px',
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                    >
                      ← Voltar ao Boletim Completo
                    </button>
                  </div>

                  {retrainQ && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#e2c396' }}>
                        Originalmente Questão {activeMissedQuestionIdx + 1} • {retrainQ.materiaNome || 'PMPE AOCP'}
                        {typeof answers[activeMissedQuestionIdx] === 'number'
                          ? ` • Na prova você marcou (${String.fromCharCode(65 + answers[activeMissedQuestionIdx])})`
                          : ' • Na prova ficou em branco'}
                      </div>

                      {retrainQ.textoApoio && (
                        <div style={{ background: 'rgba(201, 162, 107, 0.06)', border: '1px solid rgba(201, 162, 107, 0.35)', borderRadius: '12px', padding: '0.85rem 1rem', fontSize: '0.86rem', color: '#f4f4f5', whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                          <strong style={{ color: '#e2c396', display: 'block', marginBottom: '0.25rem' }}>📖 {retrainQ.tituloTexto || 'Texto Base'}:</strong>
                          {retrainQ.textoApoio}
                        </div>
                      )}

                      <div style={{ background: 'rgba(16, 18, 24, 0.96)', border: '1.5px solid rgba(201, 162, 107, 0.35)', borderRadius: '14px', padding: '1.1rem 1.25rem', fontSize: '0.98rem', color: '#ffffff', lineHeight: 1.6 }}>
                        {cleanQuestionText(retrainQ.question)}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                        {retrainQ.options.map((opt, optIdx) => {
                          const letter = String.fromCharCode(65 + optIdx);
                          const isCorrectOpt = optIdx === retrainQ.correctIndex;
                          const isChosenOpt = retrainChosen === optIdx;

                          let bg = 'rgba(255, 255, 255, 0.03)';
                          let border = '1px solid rgba(255, 255, 255, 0.1)';
                          let color = '#cbd5e1';

                          if (hasAnsweredRetrain) {
                            if (isCorrectOpt) {
                              bg = 'rgba(16, 185, 129, 0.2)';
                              border = '1.5px solid #10b981';
                              color = '#86efac';
                            } else if (isChosenOpt) {
                              bg = 'rgba(239, 68, 68, 0.2)';
                              border = '1.5px solid #ef4444';
                              color = '#fca5a5';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={hasAnsweredRetrain}
                              onClick={() => {
                                haptics.tap();
                                setRetrainAnswers((prev) => ({ ...prev, [activeMissedQuestionIdx]: optIdx }));
                                if (optIdx === retrainQ.correctIndex) {
                                  sound.playSuccess();
                                } else {
                                  sound.playError();
                                  speakIronicMotivation({ userName, consecutiveErrors: 1, subjectName: retrainQ.materiaNome });
                                }
                              }}
                              style={{
                                background: bg,
                                border,
                                color,
                                borderRadius: '10px',
                                padding: '0.78rem 1rem',
                                textAlign: 'left',
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                cursor: hasAnsweredRetrain ? 'default' : 'pointer'
                              }}
                            >
                              <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: hasAnsweredRetrain && isCorrectOpt ? '#10b981' : hasAnsweredRetrain && isChosenOpt ? '#ef4444' : 'rgba(255,255,255,0.08)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, flexShrink: 0 }}>
                                {letter}
                              </div>
                              <span>{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {hasAnsweredRetrain && (
                        <div
                          style={{
                            background: retrainChosen === retrainQ.correctIndex ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.14)',
                            border: retrainChosen === retrainQ.correctIndex ? '1px solid #10b981' : '1px solid #ef4444',
                            borderRadius: '12px',
                            padding: '0.9rem 1.1rem',
                            fontSize: '0.86rem',
                            color: '#f8fafc',
                            lineHeight: 1.55
                          }}
                        >
                          <div style={{ fontWeight: 900, marginBottom: '0.35rem', color: retrainChosen === retrainQ.correctIndex ? '#4ade80' : '#f87171' }}>
                            {retrainChosen === retrainQ.correctIndex
                              ? '✅ ERRO CORRIGIDO! Agora você dominou esta questão.'
                              : `❌ Atenção! O gabarito oficial é a letra (${String.fromCharCode(65 + retrainQ.correctIndex)}).`}
                          </div>
                          {retrainQ.explanation && (
                            <div>
                              <strong style={{ color: '#e2c396' }}>Comentário AOCP: </strong>
                              {retrainQ.explanation}
                            </div>
                          )}
                        </div>
                      )}

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginTop: '0.4rem' }}>
                        <button
                          type="button"
                          disabled={retrainPointer === 0}
                          onClick={() => {
                            sound.playClick();
                            setRetrainPointer((p) => Math.max(0, p - 1));
                          }}
                          style={{
                            padding: '0.55rem 1rem',
                            borderRadius: '9px',
                            background: 'rgba(255,255,255,0.06)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            color: '#ffffff',
                            fontWeight: 800,
                            cursor: retrainPointer === 0 ? 'not-allowed' : 'pointer',
                            opacity: retrainPointer === 0 ? 0.35 : 1
                          }}
                        >
                          ← Anterior
                        </button>

                        {retrainPointer < missedIdxList.length - 1 ? (
                          <button
                            type="button"
                            onClick={() => {
                              sound.playClick();
                              setRetrainPointer((p) => Math.min(missedIdxList.length - 1, p + 1));
                            }}
                            style={{
                              padding: '0.6rem 1.25rem',
                              borderRadius: '9px',
                              background: 'linear-gradient(135deg, #c9a26b, #8a6539)',
                              border: 'none',
                              color: '#07080a',
                              fontWeight: 900,
                              cursor: 'pointer'
                            }}
                          >
                            Próximo Erro →
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              sound.playLevelUp();
                              confetti({ particleCount: 90, spread: 80, origin: { y: 0.5 } });
                              setIsRetrainMode(false);
                            }}
                            style={{
                              padding: '0.6rem 1.25rem',
                              borderRadius: '9px',
                              background: 'linear-gradient(135deg, #22c55e, #15803d)',
                              border: 'none',
                              color: '#ffffff',
                              fontWeight: 900,
                              cursor: 'pointer'
                            }}
                          >
                            🏆 Concluir Retreino ({masteredCount}/{missedIdxList.length} Dominadas)
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          ) : isFinished ? (
            /* ============================================================= */
            /* TELA DE RESULTADO & BOLETIM OFICIAL COM GABARITO COMENTADO   */
            /* ============================================================= */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* PLACAR E NOTA DE CORTE ESTIMADA */}
              <div
                style={{
                  textAlign: 'center',
                  padding: '1.8rem 1.5rem',
                  borderRadius: '16px',
                  background: results.isApprovedMinimo
                    ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(10, 14, 20, 0.98) 100%)'
                    : 'linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(10, 14, 20, 0.98) 100%)',
                  border: results.isApprovedMinimo ? '2px solid rgba(16, 185, 129, 0.6)' : '2px solid rgba(239, 68, 68, 0.6)',
                  boxShadow: results.isApprovedMinimo ? '0 0 35px rgba(16, 185, 129, 0.25)' : '0 0 35px rgba(239, 68, 68, 0.25)'
                }}
              >
                <div style={{ fontSize: '2.8rem', marginBottom: '0.4rem' }}>
                  {results.isApprovedMinimo ? '🎖️' : '⚠️'}
                </div>

                <div
                  style={{
                    display: 'inline-block',
                    background: results.cutoffTier.bg,
                    border: `1px solid ${results.cutoffTier.color}`,
                    color: results.cutoffTier.color,
                    padding: '0.35rem 1.15rem',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    marginBottom: '0.65rem'
                  }}
                >
                  {results.cutoffTier.status}
                </div>

                <h1 style={{ margin: 0, fontSize: '2.4rem', fontWeight: 900, color: '#ffffff' }}>
                  {results.correctCount}{' '}
                  <span style={{ fontSize: '1.15rem', color: '#94a3b8' }}>/ {results.totalQuestions} acertos</span>
                </h1>

                <div style={{ fontSize: '0.98rem', color: '#cbd5e1', marginTop: '0.3rem' }}>
                  Aproveitamento: <strong style={{ color: '#c9a26b' }}>{results.scorePercentage}%</strong> • Tempo:{' '}
                  <strong style={{ color: '#67e8f9' }}>{formatTimer(4 * 3600 - secondsRemaining)}</strong>
                </div>

                {/* PARECER PROJETIVO DE NOTA DE CORTE */}
                <div
                  style={{
                    marginTop: '0.9rem',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(201, 162, 107, 0.2)',
                    borderRadius: '12px',
                    padding: '0.85rem 1.15rem',
                    maxWidth: '680px',
                    margin: '0.9rem auto 0',
                    fontSize: '0.86rem',
                    color: '#e2e8f0',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ fontWeight: 800, color: results.cutoffTier.color, marginBottom: '0.2rem' }}>
                    📈 Parecer Estatístico da Banca AOCP:
                  </div>
                  <div>{results.cutoffTier.text}</div>
                  <div style={{ marginTop: '0.35rem', fontSize: '0.8rem', color: '#94a3b8' }}>
                    <strong style={{ color: '#c9a26b' }}>Veredito Operacional: </strong>
                    {results.cutoffTier.projection}
                  </div>
                </div>
              </div>

              {/* DESEMPENHO OFICIAL NOS 3 BLOCOS DO EDITAL (REGRA DOS 30% = MÍNIMO 6/20) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '0.75rem'
                }}
              >
                {[
                  { label: 'Bloco I • Port + Hist PE', score: results.bloco1Correct, total: 20 },
                  { label: 'Bloco II • RLM + Informática', score: results.bloco2Correct, total: 20 },
                  { label: 'Bloco III • Direitos + Leis', score: results.bloco3Correct, total: 20 }
                ].map((blk) => {
                  const pct = Math.round((blk.score / blk.total) * 100);
                  const passedMin = blk.score >= 6;
                  return (
                    <div
                      key={blk.label}
                      style={{
                        background: 'rgba(16, 18, 24, 0.94)',
                        border: passedMin ? '1px solid rgba(34, 197, 94, 0.4)' : '1.5px solid rgba(239, 68, 68, 0.65)',
                        borderRadius: '13px',
                        padding: '0.9rem 1rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#e5e7eb' }}>{blk.label}</span>
                        <span style={{ fontSize: '0.68rem', fontWeight: 900, padding: '0.1rem 0.45rem', borderRadius: '5px', background: passedMin ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.22)', color: passedMin ? '#4ade80' : '#fca5a5' }}>
                          {passedMin ? '✓ MÍNIMO OK' : '✗ ABAIXO DE 6/20'}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                        <span style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>
                          {blk.score}<span style={{ fontSize: '0.85rem', color: '#9ca3af' }}>/{blk.total}</span>
                        </span>
                        <span style={{ fontSize: '0.85rem', fontWeight: 900, color: passedMin ? '#e2c396' : '#f87171' }}>
                          {pct}%
                        </span>
                      </div>
                      <div style={{ height: '7px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: pct >= 70 ? '#10b981' : passedMin ? '#c9a26b' : '#ef4444', borderRadius: '999px' }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* GRÁFICO DE EVOLUÇÃO DOMINGO A DOMINGO + PLANO DE RETREINO DOS ERROS */}
              {(() => {
                const previousAttempt = pastAttempts.length >= 2 ? pastAttempts[1] : null;
                const delta = previousAttempt ? results.correctCount - previousAttempt.correctCount : null;
                const chartItems = [...pastAttempts].slice(0, 8).reverse();

                return (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                      gap: '0.85rem'
                    }}
                  >
                    {/* Evolução Semanal */}
                    <div
                      style={{
                        background: 'rgba(16, 18, 24, 0.94)',
                        border: '1px solid rgba(201, 162, 107, 0.35)',
                        borderRadius: '14px',
                        padding: '1rem 1.15rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.7rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <TrendingUp size={17} color="#e2c396" />
                          <span style={{ fontSize: '0.9rem', fontWeight: 900, color: '#ffffff' }}>
                            Sua Evolução Domingo a Domingo
                          </span>
                        </div>
                        {delta !== null && (
                          <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 900,
                            padding: '0.16rem 0.55rem',
                            borderRadius: '999px',
                            background: delta >= 0 ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                            color: delta >= 0 ? '#4ade80' : '#fca5a5'
                          }}>
                            {delta > 0 ? `📈 +${delta} acertos vs. anterior` : delta === 0 ? '⚖️ Igual à anterior' : `📉 ${delta} acertos vs. anterior`}
                          </span>
                        )}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: '105px', paddingTop: '0.6rem' }}>
                        {chartItems.map((item, idx) => {
                          const hPct = Math.max(12, Math.round((item.correctCount / Math.max(1, item.totalCount)) * 100));
                          const isLatest = idx === chartItems.length - 1;
                          return (
                            <div
                              key={`${item.editionId}_${item.extraRound}_${idx}`}
                              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', height: '100%', justifyContent: 'flex-end' }}
                              title={`Edição #${item.editionNumber} (${item.sundayDateStr}): ${item.correctCount}/${item.totalCount} (${item.percentage}%)`}
                            >
                              <span style={{ fontSize: '0.68rem', fontWeight: 900, color: isLatest ? '#e2c396' : '#cbd5e1' }}>
                                {item.correctCount}
                              </span>
                              <div
                                style={{
                                  width: '100%',
                                  maxWidth: '38px',
                                  height: `${hPct}%`,
                                  borderRadius: '7px 7px 3px 3px',
                                  background: item.passedAllRules
                                    ? isLatest
                                      ? 'linear-gradient(180deg, #4ade80, #15803d)'
                                      : 'rgba(34, 197, 94, 0.55)'
                                    : isLatest
                                      ? 'linear-gradient(180deg, #f87171, #b91c1c)'
                                      : 'rgba(239, 68, 68, 0.5)',
                                  border: isLatest ? '1.5px solid #ffffff' : 'none'
                                }}
                              />
                              <span style={{ fontSize: '0.64rem', color: '#9ca3af', fontWeight: 700 }}>
                                #{item.editionNumber}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Diagnóstico Automático + Botão Retreinar Só os Erros */}
                    <div
                      style={{
                        background: 'linear-gradient(145deg, rgba(24, 21, 17, 0.96), rgba(12, 13, 18, 0.98))',
                        border: '1px solid rgba(201, 162, 107, 0.4)',
                        borderRadius: '14px',
                        padding: '1rem 1.15rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.75rem'
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#ffffff' }}>
                          🧭 Diagnóstico & Plano de Ataque Pós-Prova
                        </div>
                        {results.strongestSubject && (
                          <div style={{ fontSize: '0.78rem', color: '#86efac' }}>
                            🏆 <strong>Ponto Forte:</strong> {results.strongestSubject.name} ({results.strongestSubject.correct}/{results.strongestSubject.total} • {results.strongestSubject.pct}%)
                          </div>
                        )}
                        {results.weakestSubject && (
                          <div style={{ fontSize: '0.78rem', color: '#fca5a5' }}>
                            🚨 <strong>Ponto Crítico da Semana:</strong> {results.weakestSubject.name} ({results.weakestSubject.correct}/{results.weakestSubject.total} • {results.weakestSubject.pct}%)
                          </div>
                        )}
                      </div>

                      {results.missedIndices.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            sound.playLevelUp();
                            setRetrainAnswers({});
                            setRetrainPointer(0);
                            setIsRetrainMode(true);
                          }}
                          style={{
                            width: '100%',
                            padding: '0.78rem 1rem',
                            borderRadius: '11px',
                            background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
                            border: '1px solid #f87171',
                            color: '#ffffff',
                            fontWeight: 900,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.45rem',
                            boxShadow: '0 6px 20px rgba(220, 38, 38, 0.35)'
                          }}
                        >
                          <Target size={16} />
                          <span>Retreinar Agora Só o que Errei ({results.missedIndices.length} questões)</span>
                        </button>
                      ) : (
                        <div style={{ padding: '0.65rem', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.16)', color: '#86efac', fontWeight: 900, fontSize: '0.82rem', textAlign: 'center' }}>
                          🏆 GABARITOU AS 60 QUESTÕES! Zero erros para retreinar!
                        </div>
                      )}

                      {onOpenStoryCard && (
                        <button
                          type="button"
                          onClick={() => {
                            sound.playClick();
                            onOpenStoryCard(results.correctCount, 60, editionInfo.editionNumber);
                          }}
                          style={{
                            width: '100%',
                            padding: '0.7rem 1rem',
                            borderRadius: '11px',
                            background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                            border: 'none',
                            color: '#090a0d',
                            fontWeight: 900,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.45rem'
                          }}
                        >
                          <Share2 size={15} />
                          <span>📸 Gerar Card Stories BASE 35 ({results.correctCount}/60)</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* DETALHAMENTO POR MATÉRIA DO EDITAL */}
              <div
                style={{
                  background: 'rgba(16, 18, 24, 0.9)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '14px',
                  padding: '1.15rem'
                }}
              >
                <h3 style={{ margin: '0 0 0.85rem', fontSize: '1rem', color: '#ffffff', fontWeight: 900 }}>
                  Boletim por Disciplina do Edital AOCP
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.65rem' }}>
                  {Object.entries(results.subjectStats).map(([subj, data]) => {
                    const pct = Math.round((data.correct / Math.max(1, data.total)) * 100);
                    const isZero = data.correct === 0;

                    return (
                      <div
                        key={subj}
                        style={{
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: isZero ? '1px solid #ef4444' : '1px solid rgba(255, 255, 255, 0.08)',
                          borderRadius: '10px',
                          padding: '0.75rem 0.95rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.45rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <div>
                            <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#ffffff' }}>{subj}</div>
                            <div style={{ fontSize: '0.74rem', color: isZero ? '#f87171' : '#94a3b8' }}>
                              {data.correct} de {data.total} acertos ({pct}%)
                            </div>
                          </div>

                          <div
                            style={{
                              fontSize: '1.05rem',
                              fontWeight: 900,
                              color: pct >= 70 ? '#10b981' : pct >= 50 ? '#c9a26b' : '#ef4444'
                            }}
                          >
                            {data.correct}/{data.total}
                          </div>
                        </div>
                        <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: pct >= 70 ? '#10b981' : pct >= 50 ? '#c9a26b' : '#ef4444', borderRadius: '999px' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* REVISÃO COMPLETA QUESTÃO POR QUESTÃO */}
              <div
                style={{
                  background: 'rgba(12, 14, 20, 0.95)',
                  border: '1px solid rgba(201, 162, 107, 0.3)',
                  borderRadius: '14px',
                  padding: '1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Eye size={18} color="#c9a26b" />
                    <h3 style={{ margin: 0, fontSize: '1rem', color: '#ffffff', fontWeight: 900 }}>
                      Gabarito Oficial Comentado (Revisão das 60 Questões)
                    </h3>
                  </div>

                  {/* Filtro de Revisão por Status + Matéria */}
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    <button
                      type="button"
                      onClick={() => setReviewFilter('all')}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        background: reviewFilter === 'all' ? '#c9a26b' : 'rgba(255,255,255,0.06)',
                        color: reviewFilter === 'all' ? '#07080a' : '#cbd5e1',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Todas (60)
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewFilter('wrong')}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        background: reviewFilter === 'wrong' ? '#ef4444' : 'rgba(255,255,255,0.06)',
                        color: reviewFilter === 'wrong' ? '#ffffff' : '#fca5a5',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Erros ({results.wrongOnlyCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewFilter('blank')}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        background: reviewFilter === 'blank' ? '#eab308' : 'rgba(255,255,255,0.06)',
                        color: reviewFilter === 'blank' ? '#07080a' : '#fde047',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Em Branco ({results.blankCount})
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewFilter('correct')}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        background: reviewFilter === 'correct' ? '#10b981' : 'rgba(255,255,255,0.06)',
                        color: reviewFilter === 'correct' ? '#07080a' : '#86efac',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Acertos ({results.correctCount})
                    </button>
                    <select
                      value={reviewSubjectFilter}
                      onChange={(e) => setReviewSubjectFilter(e.target.value)}
                      style={{
                        padding: '0.24rem 0.5rem',
                        borderRadius: '6px',
                        background: '#0d0f14',
                        border: '1px solid rgba(201, 162, 107, 0.35)',
                        color: '#e2c396',
                        fontSize: '0.73rem',
                        fontWeight: 800,
                        outline: 'none'
                      }}
                    >
                      <option value="all">Todas as Matérias</option>
                      {Object.keys(results.subjectStats).map((subj) => (
                        <option key={subj} value={subj}>{subj}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {examQuestions.map((q, idx) => {
                    const chosen = answers[idx];
                    const isCorrect = chosen === q.correctIndex;
                    const isSkipped = typeof chosen !== 'number';

                    if (reviewFilter === 'wrong' && (isCorrect || isSkipped)) return null;
                    if (reviewFilter === 'blank' && !isSkipped) return null;
                    if (reviewFilter === 'correct' && !isCorrect) return null;
                    if (reviewSubjectFilter !== 'all' && (q.materiaNome || 'Geral') !== reviewSubjectFilter) return null;

                    return (
                      <div
                        key={q.id || idx}
                        style={{
                          background: 'rgba(255, 255, 255, 0.02)',
                          border: isCorrect
                            ? '1px solid rgba(16, 185, 129, 0.35)'
                            : '1px solid rgba(239, 68, 68, 0.45)',
                          borderRadius: '10px',
                          padding: '0.9rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#c9a26b' }}>
                            Questão {idx + 1} • {q.materiaNome}
                          </span>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 900,
                              padding: '0.15rem 0.5rem',
                              borderRadius: '5px',
                              background: isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                              color: isCorrect ? '#4ade80' : '#f87171'
                            }}
                          >
                            {isCorrect ? '✓ ACERTOU' : isSkipped ? '⚪ NÃO MARCADA' : '✗ ERROU'}
                          </span>
                        </div>

                        {q.textoApoio && (
                          <div style={{ background: 'rgba(201, 162, 107, 0.05)', border: '1px solid rgba(201, 162, 107, 0.3)', borderRadius: '8px', padding: '0.65rem 0.85rem', fontSize: '0.84rem', color: '#f4f4f5', whiteSpace: 'pre-line', lineHeight: 1.6, textAlign: 'justify' }}>
                            <strong style={{ color: '#e2c396', display: 'block', marginBottom: '0.25rem' }}>📖 {q.tituloTexto || 'Texto Base'}:</strong>
                            {q.textoApoio}
                          </div>
                        )}

                        <div style={{ fontSize: '0.92rem', color: '#ffffff', lineHeight: 1.5 }}>
                          {cleanQuestionText(q.question)}
                        </div>

                        {/* Alternativas */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                          {q.options.map((opt, oIdx) => {
                            const isThisCorrect = oIdx === q.correctIndex;
                            const isThisChosen = oIdx === chosen;
                            const letter = String.fromCharCode(65 + oIdx);

                            let optBorder = 'rgba(255, 255, 255, 0.08)';
                            let optBg = 'transparent';
                            let optColor = '#cbd5e1';

                            if (isThisCorrect) {
                              optBorder = '#10b981';
                              optBg = 'rgba(16, 185, 129, 0.15)';
                              optColor = '#86efac';
                            } else if (isThisChosen && !isThisCorrect) {
                              optBorder = '#ef4444';
                              optBg = 'rgba(239, 68, 68, 0.15)';
                              optColor = '#fca5a5';
                            }

                            return (
                              <div
                                key={oIdx}
                                style={{
                                  border: `1px solid ${optBorder}`,
                                  background: optBg,
                                  color: optColor,
                                  borderRadius: '8px',
                                  padding: '0.45rem 0.75rem',
                                  fontSize: '0.83rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem'
                                }}
                              >
                                <strong>({letter})</strong>
                                <span>{opt}</span>
                                {isThisCorrect && <span style={{ marginLeft: 'auto', fontWeight: 900, fontSize: '0.72rem' }}>[GABARITO OFICIAL]</span>}
                                {isThisChosen && !isThisCorrect && <span style={{ marginLeft: 'auto', fontWeight: 900, fontSize: '0.72rem' }}>[SUA RESPOSTA]</span>}
                              </div>
                            );
                          })}
                        </div>

                        {/* Explicação da Banca */}
                        {q.explanation && (
                          <div
                            style={{
                              background: 'rgba(201, 162, 107, 0.08)',
                              borderLeft: '3px solid #c9a26b',
                              padding: '0.6rem 0.8rem',
                              borderRadius: '0 8px 8px 0',
                              fontSize: '0.8rem',
                              color: '#fef3c7',
                              lineHeight: 1.5
                            }}
                          >
                            <strong style={{ color: '#c9a26b' }}>Comentário da Banca AOCP: </strong>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* BOTÕES DE COMPARTILHAMENTO DO BOLETIM */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <a
                  href={`https://wa.me/${(getLocalBase35UpdateConfig().whatsappNumber || '5581987960927').replace(/\D/g, '')}?text=${encodeURIComponent(generateReportText())}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  style={{
                    padding: '0.75rem 1.35rem',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #22c55e, #15803d)',
                    border: '1px solid #4ade80',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.86rem',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <MessageCircle size={16} />
                  <span>Enviar Boletim no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyReport}
                  style={{
                    padding: '0.75rem 1.4rem',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Copy size={16} />
                  <span>{isCopied ? 'Boletim Copiado!' : 'Copiar Boletim Completo'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleGenerateExtraSundayEdition}
                  style={{
                    padding: '0.75rem 1.35rem',
                    borderRadius: '10px',
                    background: 'rgba(201, 162, 107, 0.16)',
                    border: '1px solid rgba(201, 162, 107, 0.45)',
                    color: '#e2c396',
                    fontWeight: 900,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <RefreshCw size={15} />
                  <span>Gerar Novo Simulado 60Q</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    onClose();
                  }}
                  style={{
                    padding: '0.75rem 1.4rem',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #c9a26b, #7c5c34)',
                    color: '#07080a',
                    fontWeight: 900,
                    fontSize: '0.88rem',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Concluir e Voltar
                </button>
              </div>
            </div>
          ) : activeTab === 'cartao' ? (
            /* ============================================================= */
            /* CARTÃO-RESPOSTA VIRTUAL (FOLHA ÓPTICA COM 6 BLOCOS LIMPOS)   */
            /* ============================================================= */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div
                style={{
                  background: 'rgba(201, 162, 107, 0.08)',
                  border: '1px solid rgba(201, 162, 107, 0.25)',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, color: '#e2c396', fontSize: '0.9rem' }}>
                    Folha Óptica Virtual Oficial (Espelho da Prova da PMPE)
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>
                    Clique diretamente nas bolinhas para marcar a alternativa ou clique no número da questão para lê-la.
                  </div>
                </div>

                <div style={{ fontSize: '0.85rem', fontWeight: 900, color: '#10b981' }}>
                  {answeredCount} de 60 preenchidas ({progressPct}%)
                </div>
              </div>

              {/* IMPORTADOR RÁPIDO PARA QUEM FEZ O SIMULADO IMPRESSO NO PAPEL (FEATURE #9) */}
              <div
                style={{
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(15, 18, 26, 0.96) 100%)',
                  border: '1px solid rgba(16, 185, 129, 0.38)',
                  borderRadius: '12px',
                  padding: '0.85rem 1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#86efac', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Printer size={15} /> Fez o Simulado Impresso no Papel? Lance seu Gabarito Rápido (A–E)
                  </div>
                  <button
                    type="button"
                    onClick={handlePrintPaperExam}
                    style={{
                      padding: '0.28rem 0.65rem',
                      borderRadius: '7px',
                      background: 'rgba(255,255,255,0.07)',
                      border: '1px solid rgba(255,255,255,0.16)',
                      color: '#e2e8f0',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    🖨️ Imprimir Prova A4
                  </button>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    value={paperSequenceInput}
                    onChange={(e) => setPaperSequenceInput(e.target.value.toUpperCase().replace(/[^A-E\s,-]/g, ''))}
                    placeholder="Digite ou cole a sequência de letras da Q1 até Q60 (Ex: ABCDEBCDAE...)"
                    style={{
                      flex: 1,
                      minWidth: '240px',
                      padding: '0.55rem 0.75rem',
                      borderRadius: '9px',
                      background: 'rgba(0,0,0,0.55)',
                      border: '1px solid rgba(16, 185, 129, 0.45)',
                      color: '#ffffff',
                      fontFamily: 'monospace',
                      fontSize: '0.84rem',
                      letterSpacing: '0.08em',
                      outline: 'none'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const letters = paperSequenceInput.replace(/[^A-E]/g, '');
                      if (!letters.length) return;
                      sound.playSuccess();
                      const nextAns: Record<number, number> = { ...answers };
                      const limit = Math.min(60, letters.length);
                      for (let i = 0; i < limit; i++) {
                        nextAns[i] = letters.charCodeAt(i) - 65;
                      }
                      setAnswers(nextAns);
                      setPaperApplyFeedback(`✅ ${limit} respostas lançadas na folha óptica! Conferiu? Clique em "Corrigir Folha Agora".`);
                    }}
                    style={{
                      padding: '0.55rem 0.9rem',
                      borderRadius: '9px',
                      background: 'rgba(201,162,107,0.22)',
                      border: '1px solid rgba(201,162,107,0.5)',
                      color: '#fde68a',
                      fontWeight: 900,
                      fontSize: '0.76rem',
                      cursor: 'pointer'
                    }}
                  >
                    Preencher Bolinhas
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (answeredCount < 60) {
                        const ok = window.confirm(`Você marcou ${answeredCount}/60 bolinhas na folha óptica. Corrigir e gerar boletim oficial agora?`);
                        if (!ok) return;
                      }
                      handleFinishExam();
                    }}
                    style={{
                      padding: '0.55rem 1rem',
                      borderRadius: '9px',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      border: 'none',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.78rem',
                      cursor: 'pointer'
                    }}
                  >
                    Corrigir Folha Agora →
                  </button>
                </div>
                {paperApplyFeedback && (
                  <div style={{ fontSize: '0.74rem', color: '#86efac', fontWeight: 700 }}>{paperApplyFeedback}</div>
                )}
              </div>

              {/* GRADE DE BOLINHAS AGRUPADAS POR DISCIPLINA */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '0.85rem'
                }}
              >
                {SIMULADO_DISCIPLINES.map((disc) => {
                  const [startIdx, endIdx] = disc.range;
                  const discQuestions = examQuestions.slice(startIdx, endIdx + 1);
                  const discAnswered = discQuestions.filter((_, i) => typeof answers[startIdx + i] === 'number').length;

                  return (
                    <div
                      key={disc.id}
                      style={{
                        background: 'rgba(16, 18, 24, 0.95)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '12px',
                        padding: '0.75rem 0.95rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.4rem' }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#c9a26b' }}>
                          {disc.name}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: discAnswered === discQuestions.length ? '#10b981' : '#a1a1aa', fontWeight: 700 }}>
                          {discAnswered}/{discQuestions.length} preenchidas
                        </span>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {discQuestions.map((q, localIdx) => {
                          const globalIdx = startIdx + localIdx;
                          const isCurrent = currentIdx === globalIdx;
                          const chosenOpt = answers[globalIdx];

                          return (
                            <div
                              key={globalIdx}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                background: isCurrent ? 'rgba(201, 162, 107, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                                border: isCurrent ? '1px solid #c9a26b' : '1px solid rgba(255, 255, 255, 0.05)',
                                borderRadius: '8px',
                                padding: '0.35rem 0.65rem'
                              }}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  sound.playClick();
                                  haptics.tap();
                                  setCurrentIdx(globalIdx);
                                  setActiveTab('caderno');
                                }}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: isCurrent ? '#e2c396' : '#e2e8f0',
                                  fontSize: '0.78rem',
                                  fontWeight: 800,
                                  cursor: 'pointer',
                                  textAlign: 'left'
                                }}
                              >
                                Questão {globalIdx + 1 < 10 ? `0${globalIdx + 1}` : globalIdx + 1}
                              </button>

                              {/* 5 BOLINHAS ÓPTICAS (A, B, C, D, E) */}
                              <div style={{ display: 'flex', gap: '0.35rem' }}>
                                {[0, 1, 2, 3, 4].map((optIdx) => {
                                  const letter = String.fromCharCode(65 + optIdx);
                                  const isMarked = chosenOpt === optIdx;

                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      onClick={() => {
                                        sound.playClick();
                                        haptics.tap();
                                        setAnswers((prev) => ({ ...prev, [globalIdx]: optIdx }));
                                      }}
                                      style={{
                                        width: '26px',
                                        height: '26px',
                                        borderRadius: '50%',
                                        background: isMarked ? '#10b981' : 'rgba(255, 255, 255, 0.06)',
                                        border: isMarked ? '2px solid #ffffff' : '1px solid rgba(255, 255, 255, 0.2)',
                                        color: isMarked ? '#ffffff' : '#cbd5e1',
                                        fontWeight: 900,
                                        fontSize: '0.72rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        transition: 'all 0.15s'
                                      }}
                                      title={`Marcar opção (${letter}) para Questão ${globalIdx + 1}`}
                                    >
                                      {letter}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    haptics.tap();
                    setActiveTab('caderno');
                  }}
                  style={{
                    padding: '0.55rem 1.4rem',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #c9a26b, #7c5c34)',
                    color: '#07080a',
                    fontWeight: 900,
                    fontSize: '0.84rem',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Voltar ao Caderno de Questões
                </button>
              </div>
            </div>
          ) : (
            /* ============================================================= */
            /* CADERNO DE QUESTÕES (RESOLUÇÃO LIMPA, CLARA E ORGANIZADA)     */
            /* ============================================================= */
            <>
              {/* 1. SELETOR RÁPIDO DE DISCIPLINAS (ATALHOS 1 A 6) */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.45rem',
                  overflowX: 'auto',
                  paddingBottom: '0.2rem',
                  scrollbarWidth: 'none',
                  flexShrink: 0,
                  minHeight: '38px'
                }}
              >
                {SIMULADO_DISCIPLINES.map((disc) => {
                  const isActive = currentIdx >= disc.range[0] && currentIdx <= disc.range[1];
                  const [startIdx, endIdx] = disc.range;
                  const discTotal = endIdx - startIdx + 1;
                  const answeredInDisc = examQuestions
                    .slice(startIdx, endIdx + 1)
                    .filter((_, i) => typeof answers[startIdx + i] === 'number').length;

                  return (
                    <button
                      key={disc.id}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        haptics.tap();
                        setCurrentIdx(disc.range[0]);
                      }}
                      style={{
                        padding: '0.35rem 0.65rem',
                        borderRadius: '8px',
                        background: isActive ? 'rgba(201, 162, 107, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                        border: isActive ? '1.5px solid #c9a26b' : '1px solid rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#e2c396' : '#a1a1aa',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        flexShrink: 0,
                        transition: 'all 0.15s'
                      }}
                    >
                      <span>{disc.shortName}</span>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          padding: '0.05rem 0.35rem',
                          borderRadius: '4px',
                          background: answeredInDisc === discTotal ? '#10b981' : 'rgba(0,0,0,0.4)',
                          color: answeredInDisc === discTotal ? '#ffffff' : '#e2c396',
                          fontWeight: 900
                        }}
                      >
                        {answeredInDisc}/{discTotal}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 2. RÉGUA HORIZONTAL DE 60 QUESTÕES (NÃO ENCOLHE, NÃO CORTA) */}
              <div
                style={{
                  background: 'rgba(12, 14, 20, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '0.45rem',
                  display: 'flex',
                  alignItems: 'center',
                  flexShrink: 0,
                  minHeight: '48px'
                }}
              >
                <div
                  ref={questionTrackRef}
                  style={{
                    display: 'flex',
                    gap: '0.4rem',
                    overflowX: 'auto',
                    padding: '0.2rem',
                    width: '100%',
                    scrollbarWidth: 'thin',
                    alignItems: 'center'
                  }}
                >
                  {examQuestions.map((qItem, idx) => {
                    const isCurrent = currentIdx === idx;
                    const isAnswered = typeof answers[idx] === 'number';
                    const isFlagged = flaggedIndices.includes(idx);
                    const isInteractiveCorrect = examMode === 'interativo' && isAnswered && answers[idx] === qItem.correctIndex;
                    const isInteractiveWrong = examMode === 'interativo' && isAnswered && answers[idx] !== qItem.correctIndex;

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          haptics.tap();
                          setCurrentIdx(idx);
                        }}
                        style={{
                          width: '32px',
                          height: '32px',
                          minWidth: '32px',
                          borderRadius: '8px',
                          background: isCurrent
                            ? '#c9a26b'
                            : isInteractiveWrong
                              ? '#dc2626'
                              : isInteractiveCorrect || isAnswered
                                ? '#10b981'
                                : isFlagged
                                  ? 'rgba(234, 179, 8, 0.25)'
                                  : 'rgba(255, 255, 255, 0.05)',
                          border: isCurrent
                            ? '2px solid #ffffff'
                            : isFlagged
                              ? '1.5px solid #facc15'
                              : isInteractiveWrong
                                ? '1px solid #ef4444'
                                : isAnswered
                                  ? '1px solid #10b981'
                                  : '1px solid rgba(255, 255, 255, 0.12)',
                          color: isCurrent ? '#07080a' : isAnswered ? '#ffffff' : isFlagged ? '#fde047' : '#cbd5e1',
                          fontWeight: 900,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          position: 'relative',
                          boxShadow: isCurrent ? '0 0 12px rgba(201, 162, 107, 0.5)' : 'none',
                          transition: 'all 0.15s'
                        }}
                        title={`Questão ${idx + 1} (${isFlagged ? 'Marcada p/ revisão • ' : ''}${isAnswered ? 'Respondida' : 'Em branco'})`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. CARD DA QUESTÃO ATUAL E ALTERNATIVAS */}
              {currentQ && (
                <>
                  {/* BARRA DE STATUS DA QUESTÃO */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      padding: '0.55rem 0.95rem',
                      borderRadius: '10px',
                      fontSize: '0.8rem',
                      color: '#a1a1aa',
                      flexWrap: 'wrap',
                      gap: '0.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: '#ffffff', fontWeight: 900 }}>
                        Questão {currentIdx + 1} de 60
                      </span>
                      <span>•</span>
                      <span style={{ color: '#c9a26b', fontWeight: 800 }}>
                        {currentDiscipline.name}
                      </span>
                      <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', fontWeight: 800 }}>
                        {currentDiscipline.bloco}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                      {/* BOTÃO MARCAR PARA REVISÃO */}
                      <button
                        type="button"
                        onClick={() => handleToggleFlag(currentIdx)}
                        style={{
                          background: flaggedIndices.includes(currentIdx) ? 'rgba(234, 179, 8, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                          border: flaggedIndices.includes(currentIdx) ? '1px solid #facc15' : '1px solid rgba(255, 255, 255, 0.14)',
                          color: flaggedIndices.includes(currentIdx) ? '#fde047' : '#cbd5e1',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          cursor: 'pointer'
                        }}
                        title="Marcar esta questão para revisar antes de entregar a prova"
                      >
                        <Flag size={13} />
                        <span>{flaggedIndices.includes(currentIdx) ? 'Marcada p/ Revisão' : 'Revisar Depois'}</span>
                      </button>

                      {/* BOTÃO DO NARRADOR DE VOZ */}
                      <button
                        type="button"
                        onClick={handleToggleAudio}
                        style={{
                          background: isNarrating ? 'rgba(239, 68, 68, 0.25)' : 'rgba(201, 162, 107, 0.15)',
                          border: isNarrating ? '1px solid #ef4444' : '1px solid rgba(201, 162, 107, 0.4)',
                          color: isNarrating ? '#fca5a5' : '#c9a26b',
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          cursor: 'pointer'
                        }}
                      >
                        {isNarrating ? <VolumeX size={14} /> : <Volume2 size={14} />}
                        <span>{isNarrating ? 'Parar Áudio' : 'Ouvir Enunciado'}</span>
                      </button>

                      <span style={{ fontSize: '0.76rem', color: answeredCount === 60 ? '#10b981' : '#94a3b8', fontWeight: 700 }}>
                        {answeredCount}/60 Respondidas ({progressPct}%)
                      </span>
                    </div>
                  </div>

                  {/* TEXTO DE APOIO / TEXTO MOTIVADOR (LEITURA DA PROVA) */}
                  {currentQ.textoApoio && (
                    <div
                      style={{
                        background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.08) 0%, rgba(16, 18, 24, 0.98) 100%)',
                        border: '1.5px solid rgba(201, 162, 107, 0.45)',
                        borderRadius: '14px',
                        padding: '1.15rem 1.35rem',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6), 0 0 15px rgba(201, 162, 107, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', borderBottom: '1px solid rgba(201, 162, 107, 0.25)', paddingBottom: '0.55rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                          <BookOpen size={18} color="#c9a26b" />
                          <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#e2c396', letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                            {currentQ.tituloTexto || 'Texto Base para Interpretação e Análise Linguística'}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.55rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.2)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.4)', fontWeight: 900 }}>
                          📖 LEITURA OBRIGATÓRIA
                        </span>
                      </div>

                      <div
                        style={{
                          fontSize: '0.94rem',
                          lineHeight: 1.75,
                          color: '#f4f4f5',
                          whiteSpace: 'pre-line',
                          fontFamily: 'inherit',
                          textAlign: 'justify',
                          padding: '0.35rem 0.2rem'
                        }}
                      >
                        {currentQ.textoApoio}
                      </div>
                    </div>
                  )}

                  {/* ENUNCIADO LIMPO (SEM PREFIXOS CONFUSOS) */}
                  <div
                    style={{
                      background: 'rgba(16, 18, 24, 0.95)',
                      border: '1.5px solid rgba(201, 162, 107, 0.3)',
                      borderRadius: '14px',
                      padding: '1.15rem 1.35rem',
                      fontSize: '1rem',
                      lineHeight: 1.65,
                      color: '#ffffff',
                      fontWeight: 500,
                      boxShadow: '0 4px 18px rgba(0, 0, 0, 0.5)'
                    }}
                  >
                    {cleanQuestionText(currentQ.question)}
                  </div>

                  {/* OPÇÕES DE RESPOSTA (A, B, C, D, E) */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {currentQ.options.map((opt, optIdx) => {
                      const letter = String.fromCharCode(65 + optIdx);
                      const isChosen = answers[currentIdx] === optIdx;
                      const showInstantFeedback = examMode === 'interativo' && typeof answers[currentIdx] === 'number';
                      const isCorrectOpt = optIdx === currentQ.correctIndex;

                      let btnBg = isChosen ? 'rgba(201, 162, 107, 0.15)' : 'rgba(255, 255, 255, 0.03)';
                      let btnBorder = isChosen ? '1.5px solid #c9a26b' : '1px solid rgba(255, 255, 255, 0.08)';
                      let btnColor = isChosen ? '#ffffff' : '#cbd5e1';
                      let badgeBg = isChosen ? '#c9a26b' : 'rgba(255, 255, 255, 0.08)';
                      let badgeColor = isChosen ? '#07080a' : '#ffffff';

                      if (showInstantFeedback) {
                        if (isCorrectOpt) {
                          btnBg = 'rgba(16, 185, 129, 0.18)';
                          btnBorder = '1.5px solid #10b981';
                          btnColor = '#86efac';
                          badgeBg = '#10b981';
                          badgeColor = '#07080a';
                        } else if (isChosen) {
                          btnBg = 'rgba(239, 68, 68, 0.18)';
                          btnBorder = '1.5px solid #ef4444';
                          btnColor = '#fca5a5';
                          badgeBg = '#ef4444';
                          badgeColor = '#ffffff';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(optIdx)}
                          style={{
                            background: btnBg,
                            border: btnBorder,
                            color: btnColor,
                            borderRadius: '10px',
                            padding: '0.8rem 1rem',
                            textAlign: 'left',
                            fontSize: '0.92rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            cursor: showInstantFeedback ? 'default' : 'pointer',
                            transition: 'all 0.15s ease',
                            boxShadow: isChosen ? '0 0 12px rgba(201, 162, 107, 0.2)' : 'none'
                          }}
                        >
                          <div
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              background: badgeBg,
                              color: badgeColor,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 900,
                              fontSize: '0.85rem',
                              flexShrink: 0
                            }}
                          >
                            {letter}
                          </div>
                          <span style={{ lineHeight: 1.45, flex: 1 }}>{opt}</span>
                          {showInstantFeedback && isCorrectOpt && (
                            <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#4ade80' }}>✓ GABARITO</span>
                          )}
                          {showInstantFeedback && isChosen && !isCorrectOpt && (
                            <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#f87171' }}>✗ SUA RESPOSTA</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* CORREÇÃO INSTANTÂNEA NO MODO TREINO INTERATIVO */}
                  {examMode === 'interativo' && typeof answers[currentIdx] === 'number' && (
                    <div
                      style={{
                        background: answers[currentIdx] === currentQ.correctIndex ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.14)',
                        border: answers[currentIdx] === currentQ.correctIndex ? '1px solid rgba(16, 185, 129, 0.5)' : '1px solid rgba(239, 68, 68, 0.5)',
                        borderRadius: '12px',
                        padding: '0.85rem 1.05rem',
                        fontSize: '0.84rem',
                        color: '#f8fafc',
                        lineHeight: 1.55
                      }}
                    >
                      <div style={{ fontWeight: 900, marginBottom: '0.3rem', color: answers[currentIdx] === currentQ.correctIndex ? '#4ade80' : '#fca5a5' }}>
                        {answers[currentIdx] === currentQ.correctIndex
                          ? '✅ ACERTOU NA MOSCA! Pontuação garantida.'
                          : `❌ ERROU! Gabarito Oficial: Letra (${String.fromCharCode(65 + currentQ.correctIndex)})`}
                      </div>
                      {currentQ.explanation && (
                        <div>
                          <strong style={{ color: '#e2c396' }}>Explicação da Banca AOCP: </strong>
                          {currentQ.explanation}
                        </div>
                      )}
                    </div>
                  )}

                  {/* RODAPÉ DE NAVEGAÇÃO: ANTERIOR, PULAR NÃO RESPONDIDA E PRÓXIMA */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <button
                      type="button"
                      disabled={currentIdx === 0}
                      onClick={() => {
                        sound.playClick();
                        haptics.tap();
                        setCurrentIdx((prev) => Math.max(0, prev - 1));
                      }}
                      style={{
                        padding: '0.55rem 1.15rem',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        cursor: currentIdx === 0 ? 'not-allowed' : 'pointer',
                        opacity: currentIdx === 0 ? 0.35 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem'
                      }}
                    >
                      <ArrowLeft size={15} />
                      <span>Anterior</span>
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {/* BOTÃO TÁTICO: PULAR PARA PRÓXIMA NÃO RESPONDIDA */}
                      {answeredCount < 60 && (
                        <button
                          type="button"
                          onClick={handleJumpToNextUnanswered}
                          style={{
                            padding: '0.45rem 0.9rem',
                            borderRadius: '8px',
                            background: 'rgba(201, 162, 107, 0.12)',
                            border: '1px solid rgba(201, 162, 107, 0.3)',
                            color: '#e2c396',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                          title="Ir direto para a próxima questão que ainda não foi respondida"
                        >
                          <Target size={14} />
                          <span>Próxima em Branco</span>
                        </button>
                      )}

                      {flaggedIndices.length > 0 && (
                        <button
                          type="button"
                          onClick={handleJumpToNextFlagged}
                          style={{
                            padding: '0.45rem 0.85rem',
                            borderRadius: '8px',
                            background: 'rgba(234, 179, 8, 0.16)',
                            border: '1px solid rgba(234, 179, 8, 0.45)',
                            color: '#fde047',
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                          title="Ir para a próxima questão marcada para revisão"
                        >
                          <Flag size={13} />
                          <span>Revisar ({flaggedIndices.length})</span>
                        </button>
                      )}
                    </div>

                    {currentIdx < examQuestions.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          haptics.tap();
                          setCurrentIdx((prev) => Math.min(examQuestions.length - 1, prev + 1));
                        }}
                        style={{
                          padding: '0.55rem 1.25rem',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, #c9a26b, #7c5c34)',
                          border: 'none',
                          color: '#07080a',
                          fontWeight: 900,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          boxShadow: '0 2px 10px rgba(201, 162, 107, 0.3)'
                        }}
                      >
                        <span>Próxima</span>
                        <ArrowRight size={15} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          handleFinishExam();
                        }}
                        style={{
                          padding: '0.55rem 1.25rem',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, #10b981, #059669)',
                          border: 'none',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          boxShadow: '0 2px 12px rgba(16, 185, 129, 0.4)'
                        }}
                      >
                        <span>Finalizar Simulado</span>
                        <CheckCircle2 size={15} />
                      </button>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
