import { useState, useEffect, useMemo, useCallback, useRef, lazy, Suspense } from 'react';
import type { GameMode, CategoryId, QuizQuestion, MatchPair, Flashcard, PlayerStats, Achievement } from './types/game';
import {
  CATEGORIES,
  INITIAL_QUESTIONS,
  INITIAL_MATCH_PAIRS,
  INITIAL_FLASHCARDS,
  BOSS_ENEMIES,
  INITIAL_ACHIEVEMENTS,
} from './data/studyData';
import { sound } from './utils/sound';
import { Header } from './components/Header';
import { CategorySelector } from './components/CategorySelector';
import { ModeSelector } from './components/ModeSelector';
import { LoginScreen } from './components/LoginScreen';
import { TacticalCommandDashboard } from './components/TacticalCommandDashboard';
import { IronicVoiceToast } from './components/IronicVoiceToast';
import { Base35UpgradeModal } from './components/Base35UpgradeModal';
import { TrialGateModal } from './components/TrialGateModal';
import { DailyMissionsPanel } from './components/DailyMissionsPanel';
import { InstallPwaBanner } from './components/InstallPwaBanner';
import { AchievementsModal } from './components/AchievementsModal';
import { DeckCreatorModal } from './components/DeckCreatorModal';
import { SummaryModal } from './components/SummaryModal';
import { DailyMotivationModal } from './components/DailyMotivationModal';
import { CommanderAccessModal } from './components/CommanderAccessModal';
import { OrderRequestsModal } from './components/OrderRequestsModal';

// Code Splitting 4G (React.lazy): módulos pesados baixam SOB DEMANDA no celular!
const QuizGame = lazy(() => import('./components/QuizGame').then((m) => ({ default: m.QuizGame })));
const SurvivalGame = lazy(() => import('./components/SurvivalGame').then((m) => ({ default: m.SurvivalGame })));
const MatchGame = lazy(() => import('./components/MatchGame').then((m) => ({ default: m.MatchGame })));
const BossBattleGame = lazy(() => import('./components/BossBattleGame').then((m) => ({ default: m.BossBattleGame })));
const FlashcardGame = lazy(() => import('./components/FlashcardGame').then((m) => ({ default: m.FlashcardGame })));
const TacticalMazeGame = lazy(() => import('./components/TacticalMazeGame').then((m) => ({ default: m.TacticalMazeGame })));
const WordSearchGame = lazy(() => import('./components/WordSearchGame').then((m) => ({ default: m.WordSearchGame })));
const StudentAnalyticsModal = lazy(() => import('./components/StudentAnalyticsModal').then((m) => ({ default: m.StudentAnalyticsModal })));
const CommanderDashboardView = lazy(() => import('./components/CommanderDashboardView').then((m) => ({ default: m.CommanderDashboardView })));
const StudyScheduleModal = lazy(() => import('./components/StudyScheduleModal').then((m) => ({ default: m.StudyScheduleModal })));
const QuestionPdfModal = lazy(() => import('./components/QuestionPdfModal').then((m) => ({ default: m.QuestionPdfModal })));
const MilitaryLawBookletView = lazy(() => import('./components/MilitaryLawBookletView').then((m) => ({ default: m.MilitaryLawBookletView })));
const SnesPoliceActionGame = lazy(() => import('./components/SnesPoliceActionGame').then((m) => ({ default: m.SnesPoliceActionGame })));
const PelotaoCompetitionView = lazy(() => import('./components/PelotaoCompetitionView').then((m) => ({ default: m.PelotaoCompetitionView })));
const MistakeNotebookModal = lazy(() => import('./components/MistakeNotebookModal').then((m) => ({ default: m.MistakeNotebookModal })));
const SundaySimuladoModal = lazy(() => import('./components/SundaySimuladoModal').then((m) => ({ default: m.SundaySimuladoModal })));
const PlatoonDuelModal = lazy(() => import('./components/PlatoonDuelModal').then((m) => ({ default: m.PlatoonDuelModal })));
const InvestorPitchView = lazy(() => import('./components/InvestorPitchView').then((m) => ({ default: m.InvestorPitchView })));
const LogicalReasoningGuideView = lazy(() => import('./components/LogicalReasoningGuideView').then((m) => ({ default: m.LogicalReasoningGuideView })));
const RedacaoPmpeModal = lazy(() => import('./components/RedacaoPmpeModal').then((m) => ({ default: m.RedacaoPmpeModal })));
const ProficiencyRadarModal = lazy(() => import('./components/ProficiencyRadarModal').then((m) => ({ default: m.ProficiencyRadarModal })));
const TafSimulatorModal = lazy(() => import('./components/TafSimulatorModal').then((m) => ({ default: m.TafSimulatorModal })));
const AocpPegadinhasModal = lazy(() => import('./components/AocpPegadinhasModal').then((m) => ({ default: m.AocpPegadinhasModal })));
const MilitaryCertificateModal = lazy(() => import('./components/MilitaryCertificateModal').then((m) => ({ default: m.MilitaryCertificateModal })));
const RetaFinalModal = lazy(() => import('./components/RetaFinalModal').then((m) => ({ default: m.RetaFinalModal })));
const TacticalPodcastModal = lazy(() => import('./components/TacticalPodcastModal').then((m) => ({ default: m.TacticalPodcastModal })));
const VoiceStudioModal = lazy(() => import('./components/VoiceStudioModal').then((m) => ({ default: m.VoiceStudioModal })));
const StudentStudyReportModal = lazy(() => import('./components/StudentStudyReportModal').then((m) => ({ default: m.StudentStudyReportModal })));
const StudentPerformanceHubModal = lazy(() => import('./components/StudentPerformanceHubModal').then((m) => ({ default: m.StudentPerformanceHubModal })));
import type { PerformanceHubTab } from './components/StudentPerformanceHubModal';
import { StudentEvolutionSpotlightCard } from './components/StudentEvolutionSpotlightCard';
const CutoffThermometerModal = lazy(() => import('./components/CutoffThermometerModal').then((m) => ({ default: m.CutoffThermometerModal })));
const StoryCardModal = lazy(() => import('./components/StoryCardModal').then((m) => ({ default: m.StoryCardModal })));
const ReferralModal = lazy(() => import('./components/ReferralModal').then((m) => ({ default: m.ReferralModal })));
const EditalVerticalizadoModal = lazy(() => import('./components/EditalVerticalizadoModal').then((m) => ({ default: m.EditalVerticalizadoModal })));
const StudyMaterialsModal = lazy(() => import('./components/StudyMaterialsModal').then((m) => ({ default: m.StudyMaterialsModal })));
const GoldenNotebookModal = lazy(() => import('./components/GoldenNotebookModal').then((m) => ({ default: m.GoldenNotebookModal })));
const PortaoProvaModal = lazy(() => import('./components/PortaoProvaModal').then((m) => ({ default: m.PortaoProvaModal })));
const CommanderQuestionReportsBox = lazy(() => import('./components/CommanderQuestionReportsBox').then((m) => ({ default: m.CommanderQuestionReportsBox })));
import { PixCheckoutModal } from './components/PixCheckoutModal';
import { RedeemKeyModal } from './components/RedeemKeyModal';
import { DailyUpgradePromoModal } from './components/DailyUpgradePromoModal';
import { MilitaryPomodoroWidget } from './components/MilitaryPomodoroWidget';
import { AssistiveErrorReporterBall } from './components/AssistiveErrorReporterBall';
import {
  applyQuestionOverrides,
  fetchQuestionOverridesFromCloud,
  getLocalQuestionOverrides,
  fetchAllQuestionReportsForCommander,
  QUESTION_OVERRIDES_EVENT,
  QUESTION_REPORTS_EVENT,
  type QuestionOverrideRecord
} from './utils/studyProFeatures';

const LazyLoadingFallback = () => (
  <div style={{
    position: 'fixed',
    inset: 0,
    zIndex: 99990,
    background: 'rgba(7, 8, 11, 0.86)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#e2c396',
    fontWeight: 900,
    fontSize: '0.95rem',
    letterSpacing: '0.06em'
  }}>
    ⚔️ CARREGANDO MÓDULO BASE 35...
  </div>
);
import { getDailyMotivationalQuote, type MotivationalQuote } from './utils/motivationalQuotes';
import { recordStudentLogin, recordQuizCompletion, recordLiveAnswerToStudentProfile } from './utils/studentAnalytics';
import {
  fetchRegistryFromCloud,
  normalizeUserName,
  isMasterUser,
  checkActiveSessionValidity,
  hasUserBase35UpdateLocal,
  checkUserBase35UpdateFromCloud,
  getLocalBase35UpdateConfig,
  getUserTrialStatusLocal,
  computeTrialStatus,
  type Base35UpdateConfig,
  type TrialStatusInfo
} from './utils/authManager';
import { updateAndCalculateStreak } from './utils/studentStreak';
import { recordLiveQuestionAnswer, isRondaNoturnaActive } from './utils/competitionManager';
import { recordMistake, getPendingMistakesCount, getDueTodayMistakesCount } from './utils/errorNotebookManager';
import {
  getLocalLiveTelemetry,
  hydrateUserLiveTelemetry,
  startPlatformSession,
  endPlatformSession,
  recordPlatformActivityEvent,
  recordActivePlatformSeconds,
  recordLiveQuestionTelemetry,
  type LiveStudentTelemetry
} from './utils/platformTracker';
import { isIronicVoiceEnabled, toggleIronicVoice, speakIronicMotivation, speakStreakPraise } from './utils/ironicVoice';
import {
  getUserQuestionHistory,
  recordQuestionHistoryAnswer,
  buildWeakPointsBlitz,
  getWeakestSubjectsForUser
} from './utils/questionHistoryManager';
import {
  getDailyMissions,
  recordDailyMissionProgress
} from './utils/dailyMissionsManager';
import {
  fetchCommanderOrderFromCloud,
  getLocalCommanderOrder,
  isCommanderOrderDismissed,
  dismissCommanderOrder,
  savePendingReferralCode,
  type CommanderOrderBanner
} from './utils/growthManager';
import {
  getCurrentSundayEditionInfo,
  getAttemptForSundayEdition,
  syncSundaySimuladoHistoryFromCloud
} from './utils/sundaySimuladoManager';
import { Swords, ArrowRight, ShieldCheck, Shield, Calendar, FileText, Smartphone, AlertTriangle, BookOpen, Bell, Trophy, Target, Award, Flame, Gamepad2, BrainCircuit, PenTool, Activity, Headphones, Lock, Sparkles, CheckCircle2, Gift, Gauge, Camera, Users, KeyRound, Megaphone, ExternalLink, X, Zap, CheckSquare, Video, Star, Clock, QrCode } from 'lucide-react';
import confetti from 'canvas-confetti';

export function App() {
  // Autenticação e Controle de Acesso
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    try {
      const local = localStorage.getItem('pmpe_auth_user');
      if (local) return JSON.parse(local).name;
      const session = sessionStorage.getItem('pmpe_auth_user');
      if (session) return JSON.parse(session).name;
    } catch {
      // fallback
    }
    return null;
  });

  // Gerador de chave exclusiva por usuário para isolamento absoluto de conquistas e dados
  const getUserStatsKey = useCallback((userName: string | null | undefined): string => {
    if (!userName || !userName.trim()) return 'pmpe_user_stats_guest';
    const safe = userName.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
    return `pmpe_user_stats_${safe}`;
  }, []);

  // Retorna estado 100% limpo e zerado para novos recrutas (0 conquistas, 0 XP, nível 1)
  const getCleanPlayerStats = useCallback((): PlayerStats => ({
    xp: 0,
    level: 1,
    streakDays: 1,
    totalAnswered: 0,
    correctAnswers: 0,
    bossesDefeated: 0,
    matchesCompleted: 0,
    flashcardsMastered: 0,
    achievements: INITIAL_ACHIEVEMENTS.map((ach) => ({
      ...ach,
      unlocked: false,
      unlockedAt: undefined,
    })),
  }), []);

  // Carrega os dados específicos e isolados do usuário
  const loadUserStats = useCallback((userName: string | null | undefined): PlayerStats => {
    if (!userName) return getCleanPlayerStats();
    const userKey = getUserStatsKey(userName);
    let saved = localStorage.getItem(userKey);

    // Migração suave exclusiva para a conta titular do Comandante Gean (preserva histórico)
    if (!saved && isMasterUser(userName)) {
      saved = localStorage.getItem('neuroquest_pmpe_stats');
    }

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const existingMap = new Map<string, Achievement>(
          (parsed.achievements || []).map((a: Achievement) => [a.id, a])
        );
        const mergedAchievements = INITIAL_ACHIEVEMENTS.map((initAch) => {
          const found = existingMap.get(initAch.id);
          return found
            ? { ...initAch, unlocked: !!found.unlocked, unlockedAt: found.unlockedAt }
            : { ...initAch, unlocked: false, unlockedAt: undefined };
        });
        const realStreak = userName ? updateAndCalculateStreak(userName) : 1;
        return {
          xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
          level: typeof parsed.level === 'number' ? parsed.level : 1,
          streakDays: typeof parsed.streakDays === 'number' ? Math.max(parsed.streakDays, realStreak) : realStreak,
          totalAnswered: typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
          correctAnswers: typeof parsed.correctAnswers === 'number' ? parsed.correctAnswers : 0,
          bossesDefeated: typeof parsed.bossesDefeated === 'number' ? parsed.bossesDefeated : 0,
          matchesCompleted: typeof parsed.matchesCompleted === 'number' ? parsed.matchesCompleted : 0,
          flashcardsMastered: typeof parsed.flashcardsMastered === 'number' ? parsed.flashcardsMastered : 0,
          achievements: mergedAchievements,
        };
      } catch {
        // Fallback
      }
    }

    // Novo usuário cadastrado: 100% zerado e sem conquistas prévias!
    return getCleanPlayerStats();
  }, [getUserStatsKey, getCleanPlayerStats]);

  // Estado do Jogador carregado EXCLUSIVAMENTE para o usuário logado
  const [stats, setStats] = useState<PlayerStats>(() => loadUserStats(currentUser));

  // Som mudo/desmudo e Voz Irônica Motivacional BASE 35
  const [isMuted, setIsMuted] = useState(() => sound.getIsMuted());
  const [isIronicVoiceOn, setIsIronicVoiceOn] = useState(() => isIronicVoiceEnabled());
  const [liveTelemetry, setLiveTelemetry] = useState<LiveStudentTelemetry | null>(() =>
    currentUser ? getLocalLiveTelemetry(currentUser) : null
  );
  const consecutiveErrorRef = useRef<number>(0);
  const consecutiveHitRef = useRef<number>(0);

  // Filtros Inteligentes (#10), Missões Diárias (#11), Ordens do Dia (#5), Desafios por Link (#13) e Novos Modais
  const [smartFilter, setSmartFilter] = useState<'all' | 'unseen' | 'wrong'>('all');
  const [historyTick, setHistoryTick] = useState<number>(0);
  const [blitzQuestionsOverride, setBlitzQuestionsOverride] = useState<QuizQuestion[] | null>(null);
  const [dailyMissionsTick, setDailyMissionsTick] = useState<number>(0);
  const [isCutoffModalOpen, setIsCutoffModalOpen] = useState<boolean>(false);
  const [isStoryCardModalOpen, setIsStoryCardModalOpen] = useState<boolean>(false);
  const [storyCardCustom, setStoryCardCustom] = useState<{
    headline?: string;
    value?: string;
    label?: string;
  } | null>(null);
  const [isReferralModalOpen, setIsReferralModalOpen] = useState<boolean>(false);
  const [isRedeemKeyModalOpen, setIsRedeemKeyModalOpen] = useState<boolean>(false);
  const [isEditalModalOpen, setIsEditalModalOpen] = useState<boolean>(false);
  const [isMaterialsModalOpen, setIsMaterialsModalOpen] = useState<boolean>(false);
  const [goldenNotebookTab, setGoldenNotebookTab] = useState<'bookmarks' | 'timing' | null>(null);
  const [isPortaoProvaOpen, setIsPortaoProvaOpen] = useState<boolean>(false);
  const [pixCheckoutPlan, setPixCheckoutPlan] = useState<'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip' | null>(null);
  const [commanderOrder, setCommanderOrder] = useState<CommanderOrderBanner>(() => getLocalCommanderOrder());
  const [orderDismissed, setOrderDismissed] = useState<boolean>(false);
  const [incomingChallengeCode, setIncomingChallengeCode] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get('ref');
    if (refParam) savePendingReferralCode(refParam);
    const desafio = params.get('desafio');
    return desafio ? desafio.trim().toUpperCase() : null;
  });

  // Busca Mural "Ordens do Dia" do Comandante na nuvem e auto-abre Desafio 1x1 se veio de link ?desafio=
  useEffect(() => {
    fetchCommanderOrderFromCloud()
      .then((o) => {
        setCommanderOrder(o);
        setOrderDismissed(isCommanderOrderDismissed(o.updatedAt));
      })
      .catch(() => {});
  }, [currentUser]);

  useEffect(() => {
    if (currentUser && incomingChallengeCode) {
      setIsPlatoonDuelOpen(true);
      try {
        const cleanUrl = `${window.location.origin}${window.location.pathname}`;
        window.history.replaceState({}, '', cleanUrl);
      } catch {}
    }
  }, [currentUser, incomingChallengeCode]);

  // Perguntas, Matches e Flashcards (incluindo Decks customizados do localStorage + Correções ao vivo do Comandante)
  const [rawQuestions, setRawQuestions] = useState<QuizQuestion[]>(() => {
    const saved = localStorage.getItem('neuroquest_pmpe_custom_q');
    return saved ? [...INITIAL_QUESTIONS, ...JSON.parse(saved)] : INITIAL_QUESTIONS;
  });
  const [questionOverrides, setQuestionOverrides] = useState<Record<string, QuestionOverrideRecord>>(() =>
    getLocalQuestionOverrides()
  );

  useEffect(() => {
    fetchQuestionOverridesFromCloud()
      .then((ov) => setQuestionOverrides(ov))
      .catch(() => {});

    const onOverridesUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<Record<string, QuestionOverrideRecord>>).detail;
      if (detail && typeof detail === 'object') {
        setQuestionOverrides(detail);
      } else {
        setQuestionOverrides(getLocalQuestionOverrides());
      }
    };
    window.addEventListener(QUESTION_OVERRIDES_EVENT, onOverridesUpdated);
    return () => window.removeEventListener(QUESTION_OVERRIDES_EVENT, onOverridesUpdated);
  }, []);

  const questions = useMemo(
    () => applyQuestionOverrides(rawQuestions, questionOverrides),
    [rawQuestions, questionOverrides]
  );
  const setQuestions = setRawQuestions;

  const [matchPairs, setMatchPairs] = useState<MatchPair[]>(() => {
    const saved = localStorage.getItem('neuroquest_pmpe_custom_m');
    return saved ? [...INITIAL_MATCH_PAIRS, ...JSON.parse(saved)] : INITIAL_MATCH_PAIRS;
  });

  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    const saved = localStorage.getItem('neuroquest_pmpe_custom_fc');
    return saved ? [...INITIAL_FLASHCARDS, ...JSON.parse(saved)] : INITIAL_FLASHCARDS;
  });

  // Navegação e Filtros PMPE
  const [activeMode, setActiveMode] = useState<GameMode | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all' | 'bloco_1' | 'bloco_2' | 'bloco_3'>('all');
  const [selectedSimulado, setSelectedSimulado] = useState<string>('all');
  const [gameSessionNonce, setGameSessionNonce] = useState(0);

  // Modais
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isDeckCreatorOpen, setIsDeckCreatorOpen] = useState(false);
  const [isMotivationModalOpen, setIsMotivationModalOpen] = useState(false);
  const [isAnalyticsModalOpen, setIsAnalyticsModalOpen] = useState(false);
  const [isCommanderScreenOpen, setIsCommanderScreenOpen] = useState(false);
  const [isCommanderReportsInboxOpen, setIsCommanderReportsInboxOpen] = useState(false);
  const [openQuestionReportsCount, setOpenQuestionReportsCount] = useState(0);
  const [pendingUsersCount, setPendingUsersCount] = useState(0);

  // Atualiza contador ao vivo da Caixa de Erros nas Questões exclusivamente para o Comandante Gean
  useEffect(() => {
    if (!currentUser || !isMasterUser(currentUser)) {
      setOpenQuestionReportsCount(0);
      return;
    }
    const syncOpenReports = () => {
      fetchAllQuestionReportsForCommander()
        .then((rows) => setOpenQuestionReportsCount(rows.filter((r) => r.status === 'open').length))
        .catch(() => {});
    };
    syncOpenReports();
    const interval = setInterval(syncOpenReports, 30000);
    window.addEventListener(QUESTION_REPORTS_EVENT, syncOpenReports);
    return () => {
      clearInterval(interval);
      window.removeEventListener(QUESTION_REPORTS_EVENT, syncOpenReports);
    };
  }, [currentUser]);
  const [dailyQuote, setDailyQuote] = useState<MotivationalQuote>(() => getDailyMotivationalQuote());
  const [summaryData, setSummaryData] = useState<{
    title: string;
    score: number;
    xpEarned: number;
    statsDetail: { label: string; value: string | number }[];
  } | null>(null);

  // Novos Recursos: Cronograma VIP, PDF de Questões, Anúncio e Canal de Pedidos
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isLawBookletOpen, setIsLawBookletOpen] = useState(false);
  const [isOrderRequestsOpen, setIsOrderRequestsOpen] = useState(false);
  const [isCompetitionModalOpen, setIsCompetitionModalOpen] = useState(false);
  const [isMistakeNotebookOpen, setIsMistakeNotebookOpen] = useState(false);
  const [isSundaySimuladoOpen, setIsSundaySimuladoOpen] = useState(false);
  const [isPlatoonDuelOpen, setIsPlatoonDuelOpen] = useState(false);
  const [isActionGameOpen, setIsActionGameOpen] = useState(false);
  const [isInvestorPitchOpen, setIsInvestorPitchOpen] = useState(false);
  const [isRlmGuideOpen, setIsRlmGuideOpen] = useState(false);
  const [isRedacaoOpen, setIsRedacaoOpen] = useState(false);
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  const [isTafOpen, setIsTafOpen] = useState(false);
  const [isVoiceStudioOpen, setIsVoiceStudioOpen] = useState(false);
  const [isPegadinhasOpen, setIsPegadinhasOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isRetaFinalOpen, setIsRetaFinalOpen] = useState(false);
  const [isPodcastOpen, setIsPodcastOpen] = useState(false);
  const [isStudyReportOpen, setIsStudyReportOpen] = useState(false);
  const [performanceHubTab, setPerformanceHubTab] = useState<PerformanceHubTab | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingMistakesCount, setPendingMistakesCount] = useState<number>(0);
  const [isRondaNoturna, setIsRondaNoturna] = useState<boolean>(() => isRondaNoturnaActive());
  const [sessionKickedReason, setSessionKickedReason] = useState<{ title: string; message: string } | null>(null);

  // Controle de Atualização Paga BASE 35 + Teste Grátis 2 Dias (48h)
  const [hasBase35Update, setHasBase35Update] = useState<boolean>(() => hasUserBase35UpdateLocal(currentUser));
  const [base35CloudChecked, setBase35CloudChecked] = useState<boolean>(false);
  const [isDailyUpgradePromoOpen, setIsDailyUpgradePromoOpen] = useState<boolean>(false);
  const [base35Config, setBase35Config] = useState<Base35UpdateConfig>(() => getLocalBase35UpdateConfig());
  const [upgradeModalFeature, setUpgradeModalFeature] = useState<string | null>(null);
  const [trialStatus, setTrialStatus] = useState<TrialStatusInfo>(() => getUserTrialStatusLocal(currentUser));
  const [userPhoneNumber, setUserPhoneNumber] = useState<string | undefined>(undefined);
  const [trialModalFeature, setTrialModalFeature] = useState<string | null>(null);
  const [sundayHistoryTick, setSundayHistoryTick] = useState<number>(0);

  const isActiveTrial = trialStatus.isTrial && !trialStatus.isExpired;
  const isPaidBase35User = Boolean(
    currentUser && (isMasterUser(currentUser) || (!trialStatus.isTrial && hasBase35Update))
  );

  // Garante fechamento imediato do TAF e da Central de Evolução caso a conta não seja pagante
  useEffect(() => {
    if (!isPaidBase35User) {
      if (isTafOpen) setIsTafOpen(false);
      if (performanceHubTab) setPerformanceHubTab(null);
    }
  }, [isTafOpen, performanceHubTab, isPaidBase35User]);

  // Monitora em tempo real na nuvem se o Comandante Gean liberou a Atualização BASE 35 ou efetivou a matrícula do Teste Grátis
  useEffect(() => {
    if (!currentUser) {
      setHasBase35Update(false);
      setBase35CloudChecked(false);
      setIsDailyUpgradePromoOpen(false);
      setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
      setUserPhoneNumber(undefined);
      return;
    }
    setHasBase35Update(hasUserBase35UpdateLocal(currentUser));
    setBase35CloudChecked(false);
    setTrialStatus(getUserTrialStatusLocal(currentUser));

    const syncBase35Access = async () => {
      try {
        const res = await checkUserBase35UpdateFromCloud(currentUser);
        setHasBase35Update(res.unlocked);
        setBase35Config(res.config);
        setTrialStatus(res.trial);
        if (res.phoneNumber) setUserPhoneNumber(res.phoneNumber);
      } catch {
        // mantém status local
      } finally {
        setBase35CloudChecked(true);
      }
    };

    syncBase35Access();
    syncSundaySimuladoHistoryFromCloud(currentUser)
      .then(() => setSundayHistoryTick((t) => t + 1))
      .catch(() => {});

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        syncBase35Access();
      }
    }, 15000);

    // Atualiza o cronômetro regressivo de 48h a cada 30s para expirar exatamente no horário certo
    const trialTick = setInterval(() => {
      setTrialStatus((prev) =>
        prev.isTrial ? computeTrialStatus({ isTrial: true, trialExpiresAt: prev.expiresAtIso }) : prev
      );
    }, 30000);

    const onFocus = () => syncBase35Access();
    window.addEventListener('focus', onFocus);

    return () => {
      clearInterval(interval);
      clearInterval(trialTick);
      window.removeEventListener('focus', onFocus);
    };
  }, [currentUser]);

  // Pop-up 1x por dia para alunos JÁ MATRICULADOS que ainda não fizeram o upgrade de R$ 10,00 para a Nova Atualização BASE 35
  useEffect(() => {
    if (
      !currentUser ||
      isMasterUser(currentUser) ||
      !base35CloudChecked ||
      hasBase35Update ||
      trialStatus.isTrial ||
      base35Config.lockMode === 'full'
    ) {
      return;
    }

    const now = new Date();
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const storageKey = `base35_daily_upgrade_promo_seen_${normalizeUserName(currentUser)}`;

    try {
      if (localStorage.getItem(storageKey) === todayKey) {
        return;
      }
    } catch {
      // ignora restrição de storage
    }

    const timer = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, todayKey);
      } catch {}
      setIsDailyUpgradePromoOpen(true);
    }, 1100);

    return () => clearTimeout(timer);
  }, [currentUser, base35CloudChecked, hasBase35Update, trialStatus.isTrial, base35Config.lockMode]);

  const requestBase35Upgrade = useCallback((featureLabel: string) => {
    sound.playError();
    setUpgradeModalFeature(featureLabel);
  }, []);

  const requestTrialUpgrade = useCallback((featureLabel: string) => {
    sound.playError();
    setTrialModalFeature(featureLabel);
  }, []);

  const guardTrial = useCallback(
    (featureLabel: string, action: () => void) => {
      if (isActiveTrial) {
        requestTrialUpgrade(featureLabel);
        return;
      }
      action();
    },
    [isActiveTrial, requestTrialUpgrade]
  );

  const guardBase35 = useCallback(
    (featureLabel: string, action: () => void) => {
      if (trialStatus.isTrial) {
        requestTrialUpgrade(featureLabel);
        return;
      }
      if (!hasBase35Update) {
        requestBase35Upgrade(featureLabel);
        return;
      }
      action();
    },
    [trialStatus.isTrial, hasBase35Update, requestTrialUpgrade, requestBase35Upgrade]
  );

  const handleOpenSundaySimuladoGuarded = useCallback(() => {
    if (isActiveTrial) {
      requestTrialUpgrade('Simulado Novo Automático Todo Domingo (60Q + Evolução)');
      return;
    }
    if (!hasBase35Update) {
      requestBase35Upgrade('Simulado Novo Automático Todo Domingo (60Q + Evolução)');
      return;
    }
    setIsSundaySimuladoOpen(true);
  }, [isActiveTrial, hasBase35Update, requestTrialUpgrade, requestBase35Upgrade]);

  const handleOpenVoiceStudioGuarded = useCallback(() => {
    if (isActiveTrial) {
      requestTrialUpgrade('Estúdio de Voz Real (Gravar / Enviar Áudios)');
      return;
    }
    if (!hasBase35Update) {
      requestBase35Upgrade('Voz Masculina de Quartel (45 Falas) + Estúdio de Voz Real');
      return;
    }
    setIsVoiceStudioOpen(true);
  }, [isActiveTrial, hasBase35Update, requestTrialUpgrade, requestBase35Upgrade]);

  // Monitora prontuário de erros e status da Ronda Noturna
  useEffect(() => {
    if (currentUser) {
      setPendingMistakesCount(getPendingMistakesCount(currentUser));
    }
    const updateRonda = () => {
      setIsRondaNoturna(isRondaNoturnaActive());
    };
    updateRonda();
    const interval = setInterval(updateRonda, 15000);
    return () => clearInterval(interval);
  }, [currentUser]);

  // Monitoramento em tempo real do Alarme de Estudos (100% Gratuito - Voz & Push)
  const [showStudyAlarmBanner, setShowStudyAlarmBanner] = useState(false);
  const [activeAlarmTime, setActiveAlarmTime] = useState<string>('');

  // Monitoramento em segundo plano do Alarme de Estudos (100% Grátis)
  useEffect(() => {
    if (!currentUser) return;

    const checkStudyTime = () => {
      const savedTime = localStorage.getItem(`pmpe_alert_time_${currentUser}`);
      if (!savedTime) return;

      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      const currentHHMM = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const todayStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
      const triggerKey = `pmpe_alert_fired_${currentUser}_${todayStr}_${currentHHMM}`;

      if (currentHHMM === savedTime && !sessionStorage.getItem(triggerKey)) {
        sessionStorage.setItem(triggerKey, 'true');
        setActiveAlarmTime(savedTime);
        setShowStudyAlarmBanner(true);
        sound.playLevelUp();

        // 1. Áudio Falado Sintetizado (Nativo e Grátis)
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(
            `Atenção soldado ${currentUser}! São ${savedTime} em ponto. Chegou o seu horário de estudar para o concurso da Polícia Militar de Pernambuco! Foco na farda!`
          );
          utterance.lang = 'pt-BR';
          utterance.rate = 1.05;
          utterance.pitch = 1.0;
          window.speechSynthesis.speak(utterance);
        }

        // 2. Notificação Push do Navegador (Se permitida)
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('🚨 [MISSÃO PMPE 2026] HORA DE ESTUDAR!', {
            body: `Soldado ${currentUser}, são ${savedTime}h! Hora da sua sessão tática de questões do Edital PMPE!`,
            icon: '/favicon.ico'
          });
        }
      }
    };

    checkStudyTime();
    const interval = setInterval(checkStudyTime, 15000);
    return () => clearInterval(interval);
  }, [currentUser]);



  // Monitorar solicitações pendentes de acesso para a conta Titular do Comandante Gean
  const checkPendingUsers = async () => {
    try {
      const reg = await fetchRegistryFromCloud();
      const count = Object.values(reg).filter((u) => u.status === 'pending').length;
      setPendingUsersCount(count);
    } catch {
      // fallback
    }
  };

  useEffect(() => {
    if (currentUser && isMasterUser(currentUser)) {
      checkPendingUsers();
      const interval = setInterval(checkPendingUsers, 12000);
      return () => clearInterval(interval);
    }
  }, [currentUser]);

  // Trava de Dispositivo Único & Sessão Ativa (Anti-Fraude e Anti-Compartilhamento)
  useEffect(() => {
    if (!currentUser || isMasterUser(currentUser)) return;

    const checkSession = async () => {
      const check = await checkActiveSessionValidity(currentUser);
      if (!check.valid) {
        sound.playError();
        handleLogout();
        setSessionKickedReason({
          title: '🚫 SESSÃO ENCERRADA: LIMITE DE 2 APARELHOS ATINGIDO',
          message: `Sua conta já atingiu o limite máximo de 2 aparelhos eletrônicos autorizados (${check.deviceName || 'Outros Aparelhos'}). Por segurança contra compartilhamento indevido, o acesso neste aparelho foi encerrado. Fale com o Comandante Gean caso precise liberar novos aparelhos.`
        });
      }
    };

    checkSession();
    const interval = setInterval(checkSession, 6000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        checkSession();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleVisibility);
    };
  }, [currentUser]);

  // Determina a atividade atual do aluno na plataforma (exibida ao vivo no painel do Comandante e no Relatório do Aluno)
  const currentActivityLabel = useMemo(() => {
    if (isCommanderScreenOpen) return 'Sala de Comando';
    if (isStudyReportOpen || performanceHubTab) return 'Central de Evolução & Estatísticas';
    if (isCompetitionModalOpen) return 'Competição Semanal';
    if (isLawBookletOpen) return 'Vade Mecum (Leis Secas)';
    if (isActionGameOpen) return 'Operação Rua 16-Bit';
    if (isSundaySimuladoOpen) return 'Simulado Oficial 60Q';
    if (isMistakeNotebookOpen) return 'Caderno de Erros (SRS)';
    if (isPlatoonDuelOpen) return 'Duelo 1 vs 1';
    if (isRedacaoOpen) return 'QG da Redação';
    if (isRlmGuideOpen) return 'Guia RLM';
    if (isTafOpen) return 'Simulador TAF';
    if (isPodcastOpen) return 'Podcast Tático';
    if (isRadarOpen) return 'Radar de Proficiência';
    if (isPegadinhasOpen) return 'Laboratório de Pegadinhas';
    if (isScheduleModalOpen) return 'Cronograma de Estudos';
    if (activeMode === 'survival') return 'Operação Sobrevivência';
    if (activeMode === 'quiz') return 'Simulado Livre de Questões';
    if (activeMode === 'wordsearch') return 'Caça-Palavras Tático';
    if (activeMode === 'maze') return 'Labirinto Tático';
    if (activeMode === 'match') return 'Conexão Tática';
    if (activeMode === 'battle') return 'Desafio da Banca (Boss)';
    if (activeMode === 'flashcards') return 'Cofre da Lei Seca';
    return 'Menu Principal';
  }, [
    activeMode, isCommanderScreenOpen, isStudyReportOpen, isCompetitionModalOpen, isLawBookletOpen,
    isActionGameOpen, isSundaySimuladoOpen, isMistakeNotebookOpen, isPlatoonDuelOpen,
    isRedacaoOpen, isRlmGuideOpen, isTafOpen, isPodcastOpen, isRadarOpen,
    isPegadinhasOpen, isScheduleModalOpen
  ]);

  const currentActivityRef = useRef(currentActivityLabel);
  const telemetryHydratedRef = useRef(false);
  const lastLoggedActivityRef = useRef<string>('');

  useEffect(() => {
    currentActivityRef.current = currentActivityLabel;
    // Registra na linha do tempo do aluno sempre que ele abrir um módulo novo
    if (
      currentUser &&
      telemetryHydratedRef.current &&
      currentActivityLabel !== 'Menu Principal' &&
      currentActivityLabel !== lastLoggedActivityRef.current
    ) {
      lastLoggedActivityRef.current = currentActivityLabel;
      const updated = recordPlatformActivityEvent(
        currentUser,
        'module_open',
        `Acessou ${currentActivityLabel}`,
        undefined,
        currentActivityLabel
      );
      setLiveTelemetry(updated);
    }
  }, [currentActivityLabel, currentUser]);

  // RASTREADOR DE TEMPO PERMANENTE NA CONTA + LOG DE ENTRADAS/SAÍDAS (SEM RACE CONDITION!)
  useEffect(() => {
    if (!currentUser) {
      telemetryHydratedRef.current = false;
      setLiveTelemetry(null);
      return;
    }

    let cancelled = false;
    let unsavedSeconds = 0;
    let secondsSinceCloudSync = 0;
    telemetryHydratedRef.current = false;
    lastLoggedActivityRef.current = '';

    recordStudentLogin(currentUser);
    setLiveTelemetry(getLocalLiveTelemetry(currentUser));

    // 1. PRIMEIRO hidrata da nuvem (para NUNCA zerar ou sobrescrever o tempo acumulado da conta!)
    //    SOMENTE DEPOIS abre a sessão de entrada e libera a sincronização periódica na nuvem.
    hydrateUserLiveTelemetry(currentUser)
      .then(() => {
        if (cancelled) return;
        const started = startPlatformSession(currentUser, currentActivityRef.current);
        telemetryHydratedRef.current = true;
        setLiveTelemetry(started);
      })
      .catch(() => {
        if (cancelled) return;
        const started = startPlatformSession(currentUser, currentActivityRef.current);
        telemetryHydratedRef.current = true;
        setLiveTelemetry(started);
      });

    const interval = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      unsavedSeconds += 1;
      secondsSinceCloudSync += 1;

      // Atualiza relógio na interface a cada segundo para feedback vivo
      setLiveTelemetry((prev) => {
        const base = prev || getLocalLiveTelemetry(currentUser);
        const nextToday = (base.timeTodaySeconds || 0) + 1;
        return {
          ...base,
          timeTodaySeconds: nextToday,
          totalTimeSeconds: Math.max((base.totalTimeSeconds || 0) + 1, nextToday),
          currentActivity: currentActivityRef.current,
          lastHeartbeatIso: new Date().toISOString()
        };
      });

      // Salva no localStorage a cada 5s e sincroniza na nuvem a cada 15s (APENAS após hidratar!)
      if (unsavedSeconds >= 5) {
        const canSyncCloud = telemetryHydratedRef.current && secondsSinceCloudSync >= 15;
        const updated = recordActivePlatformSeconds(
          currentUser,
          unsavedSeconds,
          currentActivityRef.current,
          canSyncCloud
        );
        unsavedSeconds = 0;
        if (canSyncCloud) secondsSinceCloudSync = 0;
        setLiveTelemetry(updated);
      }
    }, 1000);

    const flushProgress = (keepalive = false, closeSession = false) => {
      if (!telemetryHydratedRef.current) return;
      if (unsavedSeconds > 0 || keepalive) {
        const updated = recordActivePlatformSeconds(
          currentUser,
          unsavedSeconds,
          currentActivityRef.current,
          true,
          keepalive
        );
        unsavedSeconds = 0;
        secondsSinceCloudSync = 0;
        setLiveTelemetry(updated);
      }
      if (closeSession) {
        endPlatformSession(currentUser, 'Fechou a plataforma', keepalive);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushProgress(true, false);
      } else if (telemetryHydratedRef.current) {
        recordActivePlatformSeconds(currentUser, 0, currentActivityRef.current, true);
      }
    };

    const handlePageHide = () => flushProgress(true, true);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      cancelled = true;
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      flushProgress(false, false);
    };
  }, [currentUser]);

  // Persistir stats EXCLUSIVAMENTE na chave do usuário atual logado
  useEffect(() => {
    if (currentUser) {
      const userKey = getUserStatsKey(currentUser);
      localStorage.setItem(userKey, JSON.stringify(stats));
    }
  }, [stats, currentUser, getUserStatsKey]);

  // Atualizar e calcular Sequência Diária (Streak / Fogo Sagrado) Militar isolada por guerreiro
  useEffect(() => {
    if (!currentUser) return;
    try {
      const realStreak = updateAndCalculateStreak(currentUser);
      setStats((prev) => {
        if (prev.streakDays !== realStreak) {
          return { ...prev, streakDays: realStreak };
        }
        return prev;
      });
      if (realStreak >= 3) unlockAchievement('streak-3');
      if (realStreak >= 7) unlockAchievement('streak-7');
      if (realStreak >= 14) unlockAchievement('streak-14');
      if (realStreak >= 30) unlockAchievement('streak-30');
    } catch {
      // fallback
    }
  }, [currentUser]);

  // Função para adicionar XP e recalcular nível
  const addXp = useCallback((amount: number) => {
    setStats((prev) => {
      const newXp = prev.xp + amount;
      const newLevel = Math.floor(newXp / 100) + 1;
      const leveledUp = newLevel > prev.level;

      if (leveledUp) {
        sound.playLevelUp();
        confetti({
          particleCount: 120,
          spread: 90,
          origin: { y: 0.35 },
          colors: ['#c9a26b', '#e2c396', '#dc2626', '#ffffff', '#71717a']
        });
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
      };
    });
  }, []);

  // Elevação de nível, voz humana motivacional ao errar e registro em tempo real a cada resposta dada
  const handleQuestionAnswered = useCallback((
    isCorrect: boolean,
    xpGained: number,
    questionId?: string,
    explicitCategoryId?: string,
    isTimeout?: boolean
  ) => {
    const matchedQ = questionId ? questions.find((q) => q.id === questionId) : undefined;
    const resolvedCategoryId = explicitCategoryId || matchedQ?.categoryId;
    const resolvedBloco = matchedQ?.bloco;

    // Controle de erros consecutivos (Voz de Quartel) E acertos consecutivos (Reconhecimento Seco 5x/10x/15x!)
    if (isCorrect) {
      consecutiveErrorRef.current = 0;
      consecutiveHitRef.current += 1;
      const hits = consecutiveHitRef.current;
      if (
        !isSundaySimuladoOpen &&
        (hasBase35Update || isActiveTrial) &&
        (hits === 5 || hits === 10 || hits === 15 || (hits >= 20 && hits % 10 === 0))
      ) {
        speakStreakPraise({ consecutiveHits: hits, userName: currentUser || undefined });
      }
    } else {
      consecutiveHitRef.current = 0;
      consecutiveErrorRef.current += 1;
      // Só fala em modos interativos E se o aluno tiver Atualização BASE 35 OU estiver na degustação de 2 dias
      if (!isSundaySimuladoOpen && (hasBase35Update || isActiveTrial)) {
        speakIronicMotivation({
          userName: currentUser || undefined,
          consecutiveErrors: consecutiveErrorRef.current,
          subjectName: matchedQ?.materiaNome,
          isTimeout: Boolean(isTimeout)
        });
      }
    }

    // 1. TELEMETRIA EM TEMPO REAL + HISTÓRICO INTELIGENTE (#10) + MISSÕES DIÁRIAS (#11)
    if (currentUser) {
      recordQuestionHistoryAnswer(currentUser, questionId, isCorrect);
      setHistoryTick((t) => t + 1);

      const missionRes = recordDailyMissionProgress(currentUser, {
        kind: 'question',
        isCorrect,
        categoryId: resolvedCategoryId,
        minutesToday: Math.floor((liveTelemetry?.timeTodaySeconds || 0) / 60)
      });
      setDailyMissionsTick((t) => t + 1);
      if (missionRes.xpAwarded > 0) {
        addXp(missionRes.xpAwarded);
        if (missionRes.allThreeJustCompleted) {
          confetti({
            particleCount: 120,
            spread: 85,
            origin: { y: 0.4 },
            colors: ['#22c55e', '#c9a26b', '#e2c396', '#ffffff']
          });
          if (hasBase35Update || isActiveTrial) {
            speakStreakPraise({ consecutiveHits: 15, userName: currentUser });
          }
        }
      }

      recordLiveQuestionAnswer(currentUser, isCorrect);
      const updatedTel = recordLiveQuestionTelemetry(
        currentUser,
        isCorrect,
        resolvedCategoryId,
        currentActivityRef.current
      );
      setLiveTelemetry(updatedTel);

      recordLiveAnswerToStudentProfile(currentUser, isCorrect, xpGained, resolvedCategoryId, {
        timeTodaySeconds: updatedTel.timeTodaySeconds,
        totalTimeSeconds: updatedTel.totalTimeSeconds,
        currentActivity: currentActivityRef.current
      });

      // Registra automaticamente no Caderno de Erros se errar a questão
      if (!isCorrect && questionId) {
        recordMistake(currentUser, questionId);
        setPendingMistakesCount(getPendingMistakesCount(currentUser));
      }
    }

    setStats((prev) => {
      const newXp = prev.xp + xpGained;
      const newLevel = Math.floor(newXp / 100) + 1;
      const leveledUp = newLevel > prev.level;

      if (leveledUp) {
        sound.playLevelUp();
        confetti({
          particleCount: 130,
          spread: 90,
          origin: { y: 0.35 },
          colors: ['#c9a26b', '#e2c396', '#c5cad2', '#ffffff', '#946f40']
        });
      }

      const nextTotal = prev.totalAnswered + 1;
      const nextCorrect = prev.correctAnswers + (isCorrect ? 1 : 0);

      // Atualiza estatísticas por bloco
      const nextBloco1 = resolvedBloco === 'bloco_1'
        ? { answered: (prev.bloco1Stats?.answered || 0) + 1, correct: (prev.bloco1Stats?.correct || 0) + (isCorrect ? 1 : 0) }
        : prev.bloco1Stats;
      const nextBloco2 = resolvedBloco === 'bloco_2'
        ? { answered: (prev.bloco2Stats?.answered || 0) + 1, correct: (prev.bloco2Stats?.correct || 0) + (isCorrect ? 1 : 0) }
        : prev.bloco2Stats;
      const nextBloco3 = resolvedBloco === 'bloco_3'
        ? { answered: (prev.bloco3Stats?.answered || 0) + 1, correct: (prev.bloco3Stats?.correct || 0) + (isCorrect ? 1 : 0) }
        : prev.bloco3Stats;

      // Verificação automática de marcos militares (patentes por volume, XP e vigília)
      const toUnlock: string[] = ['recruit', 'first-win'];
      if (nextTotal >= 25) toUnlock.push('soldier-25');
      if (nextTotal >= 50) toUnlock.push('cabo-50');
      if (nextTotal >= 100) toUnlock.push('sargento-100');
      if (nextTotal >= 200) toUnlock.push('subtenente-200');
      if (nextTotal >= 350) toUnlock.push('aspirante-350');
      if (nextTotal >= 500) toUnlock.push('oficial-500');
      if (nextTotal >= 1000) toUnlock.push('coronel-1000');

      if (newXp >= 1000) toUnlock.push('xp-cadet-1000');
      if (newXp >= 5000) toUnlock.push('xp-capitao-5000');
      if (newXp >= 10000) toUnlock.push('xp-general-10000');

      const hour = new Date().getHours();
      if (hour < 8) toUnlock.push('early-bird');
      if (hour >= 21 || hour < 4) toUnlock.push('night-patrol');

      let hasNewUnlock = false;
      let updatedAch = prev.achievements;
      for (const achId of toUnlock) {
        const item = updatedAch.find((a) => a.id === achId);
        if (item && !item.unlocked) {
          hasNewUnlock = true;
          updatedAch = updatedAch.map((a) =>
            a.id === achId ? { ...a, unlocked: true, unlockedAt: new Date().toLocaleDateString('pt-BR') } : a
          );
        }
      }

      if (hasNewUnlock) {
        sound.playMilitaryAchievement();
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        totalAnswered: nextTotal,
        correctAnswers: nextCorrect,
        bloco1Stats: nextBloco1,
        bloco2Stats: nextBloco2,
        bloco3Stats: nextBloco3,
        achievements: updatedAch,
      };
    });
  }, [currentUser, questions, isSundaySimuladoOpen, hasBase35Update, isActiveTrial]);

  // Desbloquear Conquista
  const unlockAchievement = (id: string) => {
    setStats((prev) => {
      const ach = prev.achievements.find((a) => a.id === id);
      if (ach && !ach.unlocked) {
        sound.playMilitaryAchievement();
        const updated = prev.achievements.map((a) =>
          a.id === id ? { ...a, unlocked: true, unlockedAt: new Date().toLocaleDateString('pt-BR') } : a
        );
        return { ...prev, achievements: updated };
      }
      return prev;
    });
  };

  // Filtrar dados pela categoria/bloco E pelo simulado/semana selecionado E pela busca textual
  const filterByBlockOrCat = useCallback(<T extends { id?: string; categoryId: CategoryId; bloco?: string; simuladoOrigem?: string; topicoEdital?: string; materiaNome?: string }>(item: T) => {
    // 0. Filtro por Busca Textual Tática (Item 3)
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const anyItem = item as any;
      const inStem = anyItem.question ? anyItem.question.toLowerCase().includes(q) : false;
      const inFront = anyItem.front ? anyItem.front.toLowerCase().includes(q) : false;
      const inBack = anyItem.back ? anyItem.back.toLowerCase().includes(q) : false;
      const inLeft = anyItem.left ? anyItem.left.toLowerCase().includes(q) : false;
      const inRight = anyItem.right ? anyItem.right.toLowerCase().includes(q) : false;
      const inMateria = anyItem.materiaNome ? anyItem.materiaNome.toLowerCase().includes(q) : false;
      const inTopico = anyItem.topicoEdital ? anyItem.topicoEdital.toLowerCase().includes(q) : false;
      const inTag = anyItem.tag ? anyItem.tag.toLowerCase().includes(q) : false;
      const inOptions = Array.isArray(anyItem.options) ? anyItem.options.some((opt: string) => opt.toLowerCase().includes(q)) : false;

      if (!inStem && !inFront && !inBack && !inLeft && !inRight && !inMateria && !inTopico && !inTag && !inOptions) {
        return false;
      }
    }

    // 1. Filtro por Categoria ou Bloco Oficial PMPE
    let matchCat = true;
    if (selectedCategory === 'bloco_1') matchCat = item.bloco === 'bloco_1';
    else if (selectedCategory === 'bloco_2') matchCat = item.bloco === 'bloco_2';
    else if (selectedCategory === 'bloco_3') matchCat = item.bloco === 'bloco_3';
    else if (selectedCategory !== 'all') matchCat = item.categoryId === selectedCategory;

    // 2. Filtro por Origem do Simulado / Semana
    let matchSim = true;
    if (selectedSimulado === 'caderno_extra_200_base35') matchSim = item.simuladoOrigem === 'caderno_extra_200_base35' || (item.id ? item.id.startsWith('base35_extra200_') : false);
    else if (selectedSimulado === 'caderno_200_base35') matchSim = item.simuladoOrigem === 'caderno_200_base35' || (item.id ? item.id.startsWith('base35_200_') : false);
    else if (selectedSimulado === 'caderno_elite_dificil') matchSim = item.simuladoOrigem === 'caderno_elite_dificil' || (item.id ? item.id.startsWith('elite_') : false);
    else if (selectedSimulado === 'caderno_edital_aocp_300') matchSim = item.simuladoOrigem === 'caderno_edital_aocp_300';
    else if (selectedSimulado === 'caderno_600_ineditas_edital') matchSim = item.simuladoOrigem === 'Caderno Oficial Edital AOCP 100 Inéditas';
    else if (selectedSimulado === 'caderno_100_portugues_aocp') matchSim = item.categoryId === 'portugues' && (item.id ? item.id.startsWith('port_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_historia_pe_aocp') matchSim = item.categoryId === 'historia_pe' && (item.id ? item.id.startsWith('hist_pe_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_rlm_aocp') matchSim = item.categoryId === 'raciocinio' && (item.id ? item.id.startsWith('rlm_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_informatica_aocp') matchSim = item.categoryId === 'informatica' && (item.id ? item.id.startsWith('info_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_constitucional_aocp') matchSim = item.categoryId === 'constitucional' && (item.id ? item.id.startsWith('const_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_humanos_leis_aocp') matchSim = item.categoryId === 'humanos_leis' && (item.id ? item.id.startsWith('humanos_leis_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_leg_extravagante_aocp') matchSim = item.categoryId === 'legislacao_extravagante' && (item.id ? item.id.startsWith('leg_ext_inedita_100') : false);
    else if (selectedSimulado === 'caderno_100_legislacao_pmpe_aocp') matchSim = item.categoryId === 'legislacao_pmpe' && (item.id ? item.id.startsWith('leg_pmpe_inedita_100') : false);
    else if (selectedSimulado === 'caderno_direitos_humanos') matchSim = item.categoryId === 'humanos_leis' || (item.topicoEdital ? item.topicoEdital.includes('Direitos Humanos') || item.topicoEdital.includes('Pacto') : false);
    else if (selectedSimulado === 'caderno_leg_extravagante') matchSim = item.categoryId === 'legislacao_extravagante' || (item.simuladoOrigem ? item.simuladoOrigem.includes('Extravagante') : false);
    else if (selectedSimulado === 'caderno_rlm_probabilidade') matchSim = item.categoryId === 'raciocinio' || (item.simuladoOrigem ? item.simuladoOrigem.includes('Probabilidade') : false);
    else if (selectedSimulado === 'caderno_informatica') matchSim = item.categoryId === 'informatica';
    else if (selectedSimulado === 'caderno_historia_pe') matchSim = item.categoryId === 'historia_pe';
    else if (selectedSimulado === 'caderno_const_pmpe') matchSim = item.categoryId === 'constitucional';
    else if (selectedSimulado === 'caderno_portugues_aocp') matchSim = item.categoryId === 'portugues';
    else if (selectedSimulado === 'caderno_pmpe_estatuto') matchSim = item.categoryId === 'legislacao_pmpe' || (item.topicoEdital ? item.topicoEdital.includes('Estatuto') : false) || (item.materiaNome ? item.materiaNome.includes('PMPE') : false);
    else if (selectedSimulado === 'edital_200') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('Edital 200') : (item.id ? item.id.startsWith('ed200-') : true);
    else if (selectedSimulado === 'semana_1') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('1ª Semana') : true;
    else if (selectedSimulado === 'semana_2') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('2ª Semana') : true;
    else if (selectedSimulado === 'semana_3') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('3ª Semana') : true;
    else if (selectedSimulado === 'semana_4') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('4ª Semana') : true;
    else if (selectedSimulado === 'nuce_completo') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('Completo') : true;
    else if (selectedSimulado === 'aocp_elite') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('Elite') : true;
    else if (selectedSimulado === 'aocp_especial') matchSim = item.simuladoOrigem ? item.simuladoOrigem.includes('Especial') : true;
    else if (selectedSimulado === 'banco_bloco1') matchSim = item.simuladoOrigem === 'banco_bloco1' || item.bloco === 'bloco_1';
    else if (selectedSimulado === 'banco_bloco2') matchSim = item.simuladoOrigem === 'banco_bloco2' || item.bloco === 'bloco_2';
    else if (selectedSimulado === 'banco_bloco3') matchSim = item.simuladoOrigem === 'banco_bloco3' || item.bloco === 'bloco_3';
    else if (selectedSimulado === 'caderno_400_novas_edital') matchSim = (item.id ? item.id.includes('_50_edital_') : false);

    return matchCat && matchSim;
  }, [selectedCategory, selectedSimulado, searchQuery]);

  // Amostra curada de 40 questões (5 por matéria das 8 disciplinas) para o Teste Grátis de 2 Dias ("gostinho de quero mais")
  const trialSampleQuestions = useMemo(() => {
    const sample: QuizQuestion[] = [];
    for (const cat of CATEGORIES) {
      const catQs = questions.filter((q) => q.categoryId === cat.id).slice(0, 5);
      sample.push(...catQs);
    }
    return sample;
  }, [questions]);

  // Controle de acesso ao banco:
  // - Teste 2 Dias Grátis: apenas 40 questões de amostra (5 por matéria)
  // - Aluno antigo sem atualização BASE 35: acervo anterior (sem os +400 lotes novos)
  // - Aluno matriculado atualizado / Comandante: 100% do banco (2.926+ questões)
  const accessibleQuestions = useMemo(() => {
    if (isActiveTrial) return trialSampleQuestions;
    if (hasBase35Update) return questions;
    return questions.filter(
      (q) =>
        q.simuladoOrigem !== 'caderno_200_base35' &&
        q.simuladoOrigem !== 'caderno_extra_200_base35' &&
        !q.id.startsWith('base35_200_') &&
        !q.id.startsWith('base35_extra200_')
    );
  }, [questions, hasBase35Update, isActiveTrial, trialSampleQuestions]);

  const accessibleFlashcards = useMemo(() => {
    return isActiveTrial ? flashcards.slice(0, 15) : flashcards;
  }, [flashcards, isActiveTrial]);

  const questionHistory = useMemo(() => {
    void historyTick;
    return getUserQuestionHistory(currentUser);
  }, [currentUser, historyTick]);

  const baseFilteredQuestions = useMemo(
    () => accessibleQuestions.filter(filterByBlockOrCat),
    [accessibleQuestions, filterByBlockOrCat]
  );

  const unseenQuestionsCount = useMemo(() => {
    const seen = new Set(questionHistory.answeredIds);
    return baseFilteredQuestions.filter((q) => !seen.has(q.id)).length;
  }, [baseFilteredQuestions, questionHistory]);

  const wrongQuestionsCount = useMemo(() => {
    const wrong = new Set(questionHistory.wrongIds);
    return baseFilteredQuestions.filter((q) => wrong.has(q.id)).length;
  }, [baseFilteredQuestions, questionHistory]);

  const filteredQuestions = useMemo(() => {
    if (smartFilter === 'unseen') {
      const seen = new Set(questionHistory.answeredIds);
      return baseFilteredQuestions.filter((q) => !seen.has(q.id));
    }
    if (smartFilter === 'wrong') {
      const wrong = new Set(questionHistory.wrongIds);
      return baseFilteredQuestions.filter((q) => wrong.has(q.id));
    }
    return baseFilteredQuestions;
  }, [baseFilteredQuestions, smartFilter, questionHistory]);

  const weakSubjectsPreview = useMemo(() => {
    void historyTick;
    return getWeakestSubjectsForUser(currentUser)
      .map((w) => w.label)
      .join(', ');
  }, [currentUser, historyTick]);

  const dueTodaySrsCount = useMemo(() => {
    void historyTick;
    return currentUser ? getDueTodayMistakesCount(currentUser) : 0;
  }, [currentUser, historyTick, pendingMistakesCount]);

  const dailyMissionsState = useMemo(() => {
    void dailyMissionsTick;
    return getDailyMissions(currentUser, Math.floor((liveTelemetry?.timeTodaySeconds || 0) / 60));
  }, [currentUser, dailyMissionsTick, liveTelemetry?.timeTodaySeconds]);

  const handleStartWeakPointsBlitz = useCallback(() => {
    const { questions: blitzQs } = buildWeakPointsBlitz(currentUser, accessibleQuestions, 10);
    if (blitzQs.length === 0) return;
    setBlitzQuestionsOverride(blitzQs);
    setGameSessionNonce((prev) => prev + 1);
    setActiveMode('quiz');
  }, [currentUser, accessibleQuestions]);

  const filteredMatchPairs = useMemo(() => matchPairs.filter(filterByBlockOrCat), [matchPairs, filterByBlockOrCat]);
  const filteredFlashcards = useMemo(() => accessibleFlashcards.filter(filterByBlockOrCat), [accessibleFlashcards, filterByBlockOrCat]);

  const handleToggleMute = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
    if (!nextMuted) sound.playClick();
  };

  const handleToggleIronicVoice = () => {
    const nextEnabled = toggleIronicVoice();
    setIsIronicVoiceOn(nextEnabled);
    sound.playClick();
  };

  // Handlers para adicionar itens customizados
  const handleAddQuestion = (newQ: QuizQuestion) => {
    const updated = [...questions, newQ];
    setQuestions(updated);
    const customOnly = updated.filter((q) => q.categoryId === 'custom');
    localStorage.setItem('neuroquest_pmpe_custom_q', JSON.stringify(customOnly));
    unlockAchievement('creator-badge');
  };

  const handleAddMatchPair = (newM: MatchPair) => {
    const updated = [...matchPairs, newM];
    setMatchPairs(updated);
    const customOnly = updated.filter((m) => m.categoryId === 'custom');
    localStorage.setItem('neuroquest_pmpe_custom_m', JSON.stringify(customOnly));
    unlockAchievement('creator-badge');
  };

  const handleAddFlashcard = (newFc: Flashcard) => {
    const updated = [...flashcards, newFc];
    setFlashcards(updated);
    const customOnly = updated.filter((f) => f.categoryId === 'custom');
    localStorage.setItem('neuroquest_pmpe_custom_fc', JSON.stringify(customOnly));
    unlockAchievement('creator-badge');
  };

  // Fim do Simulado Quiz
  const handleQuizFinish = (result: {
    score: number;
    xpEarned: number;
    maxCombo: number;
    correctCount: number;
    totalCount: number;
    subjectBreakdown?: Record<string, { total: number; correct: number }>;
    timeSpentSeconds?: number;
    averageTimePerQuestion?: number;
  }) => {
    // Adiciona bônus de conclusão
    addXp(result.xpEarned);

    if (currentUser) {
      const simLabel = selectedSimulado === 'caderno_extra_200_base35'
        ? 'Super Caderno BASE 35 — Lote 2 (+200 Inéditas)'
        : selectedSimulado === 'caderno_200_base35'
          ? 'Super Caderno BASE 35 — Lote 1 (200 Inéditas)'
        : selectedSimulado === 'edital_200'
          ? 'Caderno Oficial Edital AOCP (100Q)'
          : selectedSimulado === 'aocp_elite'
            ? 'Caderno Elite AOCP'
            : selectedSimulado === 'aocp_especial'
              ? 'Simulado Especial AOCP'
              : selectedSimulado !== 'all'
                ? `Simulado ${selectedSimulado.replace(/_/g, ' ').toUpperCase()}`
                : 'Simulado Geral PMPE';

      recordQuizCompletion(currentUser, {
        simuladoName: simLabel,
        totalAnswered: result.totalCount,
        correctAnswers: result.correctCount,
        score: result.score,
        xpEarned: result.xpEarned,
        subjectBreakdown: result.subjectBreakdown || {},
        timeSpentSeconds: result.timeSpentSeconds,
        averageTimePerQuestion: result.averageTimePerQuestion,
      });

      const accPct = Math.round((result.correctCount / Math.max(1, result.totalCount)) * 100);
      const updatedFeed = recordPlatformActivityEvent(
        currentUser,
        'quiz_finish',
        `Concluiu ${simLabel}`,
        `${result.correctCount}/${result.totalCount} acertos (${accPct}%) • +${result.xpEarned} XP`
      );
      setLiveTelemetry(updatedFeed);
    }

    unlockAchievement('first-win');
    if (result.maxCombo >= 5) unlockAchievement('combo-5');
    if (result.maxCombo >= 10) unlockAchievement('combo-10');
    if (result.maxCombo >= 15) unlockAchievement('combo-15');
    if (result.maxCombo >= 20) unlockAchievement('combo-20');
    if (result.maxCombo >= 30) unlockAchievement('combo-30');
    if (result.correctCount >= 10) unlockAchievement('survival-veteran');
    if (result.correctCount >= 25) unlockAchievement('survival-25');
    if (result.correctCount >= 50) unlockAchievement('survival-50');

    if (result.totalCount >= 5 && result.correctCount === result.totalCount) {
      unlockAchievement('first-perfect');
    }

    if (result.subjectBreakdown) {
      if ((result.subjectBreakdown['historia_pe']?.correct || 0) > 0) unlockAchievement('pe-master');
      if ((result.subjectBreakdown['constitucional']?.correct || 0) > 0) unlockAchievement('cf-guardian');
      if ((result.subjectBreakdown['humanos_leis']?.correct || 0) > 0) {
        unlockAchievement('dh-patriot');
        unlockAchievement('dh-dimensoes-master');
        unlockAchievement('pacto-san-jose');
      }
      if ((result.subjectBreakdown['legislacao_extravagante']?.correct || 0) > 0) {
        unlockAchievement('planalto-specialist');
        unlockAchievement('penal-tactical');
      }
      if ((result.subjectBreakdown['raciocinio']?.correct || 0) > 0) {
        unlockAchievement('rlm-strategist');
        unlockAchievement('sniper-calculos');
        unlockAchievement('probabilidade-mestre');
      }
      if ((result.subjectBreakdown['informatica']?.correct || 0) > 0) {
        unlockAchievement('info-operator');
        unlockAchievement('cyber-pmpe');
      }
      if ((result.subjectBreakdown['portugues']?.correct || 0) > 0) unlockAchievement('portugues-mestre');
      if ((result.subjectBreakdown['legislacao_pmpe']?.correct || 0) > 0) unlockAchievement('estatuto-expert');
      if (result.maxCombo >= 10) unlockAchievement('promocao-oficialato');
    }

    const accuracy = Math.round((result.correctCount / Math.max(1, result.totalCount)) * 100);
    const passCutoff = accuracy >= 30;
    const wrongCount = Math.max(0, result.totalCount - result.correctCount);
    const timeDisplay = result.timeSpentSeconds
      ? `${Math.floor(result.timeSpentSeconds / 60)}m ${result.timeSpentSeconds % 60}s (méd. ${result.averageTimePerQuestion || 0}s/q)`
      : 'Ritmo Padrão';

    setSummaryData({
      title: accuracy >= 70 ? 'Aprovado com Excelência PMPE!' : passCutoff ? 'Acima do Ponto de Corte (30%)!' : 'Abaixo da Nota de Corte',
      score: result.score,
      xpEarned: result.xpEarned,
      statsDetail: [
        { label: 'Aproveitamento', value: `${accuracy}%` },
        { label: 'Corte do Edital (mín. 30%)', value: passCutoff ? '✅ Atingido' : '⚠️ Não atingido' },
        { label: 'Acertos da Rodada', value: `${result.correctCount} / ${result.totalCount} questões` },
        { label: 'Erros da Rodada', value: `${wrongCount} questões` },
        { label: 'Tempo & Ritmo de Prova', value: timeDisplay },
        { label: 'Maior Sequência de Acertos', value: `${result.maxCombo}x consecutivas` },
      ],
    });
  };

  // Fim do Modo Match
  const handleMatchFinish = (result: {
    score: number;
    xpEarned: number;
    timeTaken: number;
    mistakes: number;
    completedLevels?: number[];
  }) => {
    // XP já foi concedido gradualmente a cada nível superado via onAwardXp
    setStats((prev) => ({
      ...prev,
      matchesCompleted: prev.matchesCompleted + 1,
    }));

    unlockAchievement('first-win');
    if (result.mistakes === 0) {
      unlockAchievement('matrix-master');
    }
    if (result.completedLevels?.includes(1)) unlockAchievement('match-level-1');
    if (result.completedLevels?.includes(2)) unlockAchievement('match-level-2');
    if (result.completedLevels?.includes(3)) unlockAchievement('match-level-3');
    if (result.completedLevels?.includes(4)) unlockAchievement('match-level-4');
    if (result.completedLevels?.includes(5)) unlockAchievement('match-level-5');

    setSummaryData({
      title: 'Conexão Tática Estabelecida!',
      score: result.score,
      xpEarned: result.xpEarned,
      statsDetail: [
        { label: 'Tempo de Resposta', value: `${result.timeTaken} segundos` },
        { label: 'Falhas de Conexão', value: result.mistakes === 0 ? 'Nenhuma (Perfeito!)' : `${result.mistakes} falhas` },
      ],
    });
  };

  // Fim do Modo Boss Battle (Banca AOCP)
  const handleBossFinish = (result: {
    won: boolean;
    xpEarned: number;
    score: number;
    bossDefeatedName?: string;
  }) => {
    addXp(result.xpEarned);

    if (result.won) {
      setStats((prev) => ({
        ...prev,
        bossesDefeated: prev.bossesDefeated + 1,
      }));
      unlockAchievement('boss-slayer');
      if (result.bossDefeatedName?.includes('Corte') || result.bossDefeatedName?.includes('Fantasma')) {
        unlockAchievement('boss-phantom');
      }
      if (result.bossDefeatedName?.includes('CFSD') || result.bossDefeatedName?.includes('Instrutor')) {
        unlockAchievement('boss-cfsd');
      }
    }

    setSummaryData({
      title: result.won ? 'Banca AOCP Superada!' : 'A Banca te Derrubou desta vez...',
      score: result.score,
      xpEarned: result.xpEarned,
      statsDetail: [
        { label: 'Resultado da Operação', value: result.won ? 'Vitória & Rumo à Farda!' : 'Revisar conteúdo e tentar de novo' },
        { label: 'Oponente', value: result.bossDefeatedName || 'Banca Examinadora' },
      ],
    });
  };

  // Fim do Modo Flashcards
  const handleFlashcardFinish = (result: {
    cardsMastered: number;
    totalCards: number;
    xpEarned: number;
  }) => {
    addXp(result.xpEarned);
    setStats((prev) => ({
      ...prev,
      flashcardsMastered: prev.flashcardsMastered + result.cardsMastered,
    }));

    unlockAchievement('first-win');
    if (result.cardsMastered >= 4) {
      unlockAchievement('card-scholar');
    }
    if (stats.flashcardsMastered + result.cardsMastered >= 30) {
      unlockAchievement('card-vault-30');
    }
    if (stats.flashcardsMastered + result.cardsMastered >= 100) {
      unlockAchievement('card-vault-100');
    }

    setSummaryData({
      title: 'Lei Seca Revisada com Sucesso!',
      score: result.cardsMastered * 100,
      xpEarned: result.xpEarned,
      statsDetail: [
        { label: 'Artigos Dominados', value: `${result.cardsMastered} de ${result.totalCards} cards` },
        { label: 'Grau de Memorização', value: `${Math.round((result.cardsMastered / Math.max(1, result.totalCards)) * 100)}%` },
      ],
    });
  };

  // Handlers de Login e Logout
  const handleLoginSuccess = (name: string) => {
    recordStudentLogin(name);
    setCurrentUser(name);
    // Carrega EXCLUSIVAMENTE os dados e conquistas deste usuário
    const userStats = loadUserStats(name);
    setStats(userStats);
    setDailyQuote(getDailyMotivationalQuote());
    setIsMotivationModalOpen(true);
  };

  const handleLogout = () => {
    if (currentUser && telemetryHydratedRef.current) {
      endPlatformSession(currentUser, 'Saiu da conta (Logout)', true);
    }
    localStorage.removeItem('pmpe_auth_user');
    sessionStorage.removeItem('pmpe_auth_user');
    sessionStorage.removeItem('pmpe_promo_ad_shown');
    setCurrentUser(null);
    setActiveMode(null);
    // Reseta estado para 100% limpo ao desconectar
    setStats(getCleanPlayerStats());
  };

  // Se o guerreiro ainda não autenticou, exibe a tela de login tático
  if (!currentUser) {
    return (
      <>
        {sessionKickedReason && (
          <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'rgba(0, 0, 0, 0.94)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}>
            <div style={{
              maxWidth: '520px',
              width: '100%',
              background: 'linear-gradient(135deg, rgba(38, 14, 14, 0.98), rgba(18, 6, 6, 0.98))',
              border: '2px solid #ef4444',
              borderRadius: '24px',
              padding: '2.25rem 2rem',
              textAlign: 'center',
              boxShadow: '0 0 50px rgba(239, 68, 68, 0.4)'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(239, 68, 68, 0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
                border: '1.5px solid #ef4444'
              }}>
                <Smartphone size={32} color="#f87171" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff', margin: '0 0 0.75rem', textTransform: 'uppercase' }}>
                {sessionKickedReason.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#fca5a5', lineHeight: 1.55, margin: '0 0 1.5rem' }}>
                {sessionKickedReason.message}
              </p>
              <button
                onClick={() => setSessionKickedReason(null)}
                style={{
                  padding: '0.85rem 2rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(239, 68, 68, 0.4)'
                }}
              >
                Entendido • Fazer Novo Login
              </button>
            </div>
          </div>
        )}
        <LoginScreen onLoginSuccess={handleLoginSuccess} incomingChallengeCode={incomingChallengeCode} />
      </>
    );
  }

  const hasCustomDecks = questions.some((q) => q.categoryId === 'custom');

  // Se o aluno está no Teste Grátis de 2 Dias e as 48 horas EXPIRARAM -> tela cheia de conversão via WhatsApp!
  if (currentUser && !isMasterUser(currentUser) && trialStatus.isTrial && trialStatus.isExpired) {
    const trialAcc = stats.totalAnswered > 0 ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100) : 0;
    return (
      <>
        <TrialGateModal
          userName={currentUser}
          phoneNumber={userPhoneNumber}
          config={base35Config}
          trial={trialStatus}
          expired={true}
          statsSummary={{
            totalAnswered: stats.totalAnswered,
            correctAnswers: stats.correctAnswers,
            accuracy: trialAcc
          }}
          onLogout={handleLogout}
          onOpenRedeemKey={() => setIsRedeemKeyModalOpen(true)}
          onOpenPixCheckout={() => setPixCheckoutPlan('matricula_completa')}
          onConvertedToFull={(nextCfg, unlocked) => {
            setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
            setHasBase35Update(unlocked);
            setBase35Config(nextCfg);
          }}
        />
        {pixCheckoutPlan && (
          <Suspense fallback={<LazyLoadingFallback />}>
            <PixCheckoutModal
              userName={currentUser}
              initialPlan={pixCheckoutPlan}
              onClose={() => setPixCheckoutPlan(null)}
              onPaymentConfirmed={() => {
                setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
                setHasBase35Update(true);
                setTimeout(() => setPixCheckoutPlan(null), 1200);
              }}
            />
          </Suspense>
        )}
        {isRedeemKeyModalOpen && (
          <Suspense fallback={<LazyLoadingFallback />}>
            <RedeemKeyModal
              userName={currentUser}
              onClose={() => setIsRedeemKeyModalOpen(false)}
              onUnlocked={(plan) => {
                setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
                if (plan === 'matricula_completa' || plan === 'atualizacao_base35') setHasBase35Update(true);
                setTimeout(() => setIsRedeemKeyModalOpen(false), 1200);
              }}
            />
          </Suspense>
        )}
      </>
    );
  }

  // Se o Comandante ativou o "Bloqueio Total da Versão Nova" e o aluno antigo ainda não pagou a atualização BASE 35:
  if (currentUser && !isMasterUser(currentUser) && !trialStatus.isTrial && !hasBase35Update && base35Config.lockMode === 'full') {
    return (
      <>
        <Base35UpgradeModal
          userName={currentUser}
          config={base35Config}
          fullScreen={true}
          onLogout={handleLogout}
          onOpenRedeemKey={() => setIsRedeemKeyModalOpen(true)}
          onOpenPixCheckout={() => setPixCheckoutPlan('atualizacao_base35')}
          onUnlocked={(nextCfg) => {
            setHasBase35Update(true);
            setBase35Config(nextCfg);
          }}
        />
        {pixCheckoutPlan && (
          <Suspense fallback={<LazyLoadingFallback />}>
            <PixCheckoutModal
              userName={currentUser}
              initialPlan={pixCheckoutPlan}
              onClose={() => setPixCheckoutPlan(null)}
              onPaymentConfirmed={() => {
                setHasBase35Update(true);
                setTimeout(() => setPixCheckoutPlan(null), 1200);
              }}
            />
          </Suspense>
        )}
        {isRedeemKeyModalOpen && (
          <Suspense fallback={<LazyLoadingFallback />}>
            <RedeemKeyModal
              userName={currentUser}
              onClose={() => setIsRedeemKeyModalOpen(false)}
              onUnlocked={() => {
                setHasBase35Update(true);
                setTimeout(() => setIsRedeemKeyModalOpen(false), 1200);
              }}
            />
          </Suspense>
        )}
      </>
    );
  }

  // TELA DEDICADA E COMPLETA DE COMANDO GERAL DE ALUNOS (EXCLUSIVO COMANDANTE GEAN)
  if (isCommanderScreenOpen && currentUser && isMasterUser(currentUser)) {
    return (
      <Suspense fallback={<LazyLoadingFallback />}>
        <CommanderDashboardView
          onBackToApp={() => setIsCommanderScreenOpen(false)}
          onRefreshPendingCount={checkPendingUsers}
          onOpenInvestorPitch={() => {
            setIsCommanderScreenOpen(false);
            setIsInvestorPitchOpen(true);
          }}
        />
      </Suspense>
    );
  }

  // TELA DEDICADA E COMPLETA DE COMPETIÇÃO SEMANAL DO PELOTÃO (PÁGINA INTEIRA)
  if (isCompetitionModalOpen) {
    return (
      <Suspense fallback={<LazyLoadingFallback />}>
        <PelotaoCompetitionView
          onBackToApp={() => setIsCompetitionModalOpen(false)}
          currentUser={currentUser || ''}
        />
      </Suspense>
    );
  }

  // TELA DEDICADA E COMPLETA DO VADE MECUM & CADERNO DE LEIS SECAS (TELA CHEIA)
  if (isLawBookletOpen) {
    return (
      <Suspense fallback={<LazyLoadingFallback />}>
        <MilitaryLawBookletView
          onBackToApp={() => setIsLawBookletOpen(false)}
        />
      </Suspense>
    );
  }

  // TELA DEDICADA E COMPLETA DO JOGO DE AÇÃO POLICIAL 16-BIT (ESTILO THE SHADOW SNES)
  if (isActionGameOpen) {
    return (
      <Suspense fallback={<LazyLoadingFallback />}>
        <SnesPoliceActionGame
          onBackToApp={() => setIsActionGameOpen(false)}
        />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<LazyLoadingFallback />}>
    <div className="app-container">
      {/* Top HUD Header */}
      <Header
        stats={stats}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isIronicVoiceOn={isIronicVoiceOn}
        onToggleIronicVoice={handleToggleIronicVoice}
        timeTodaySeconds={liveTelemetry?.timeTodaySeconds || 0}
        totalTimeSeconds={Math.max(liveTelemetry?.totalTimeSeconds || 0, liveTelemetry?.timeTodaySeconds || 0)}
        onOpenStudyReport={() => {
          if (isPaidBase35User) setPerformanceHubTab('evolucao');
          else setIsStudyReportOpen(true);
        }}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
        onOpenDeckCreator={() => guardTrial('Estúdio de Criação de Questões', () => setIsDeckCreatorOpen(true))}
        onResetToHome={() => {
          setActiveMode(null);
          setSummaryData(null);
        }}
        userName={currentUser}
        onLogout={handleLogout}
        onOpenAnalytics={() => guardTrial('Estatísticas e Ranking do Pelotão', () => setIsAnalyticsModalOpen(true))}
        onOpenDuel={() => guardTrial('Duelo 1 vs 1 do Pelotão', () => setIsPlatoonDuelOpen(true))}
        onOpenMotivation={() => setIsMotivationModalOpen(true)}
        onOpenCommanderAccess={() => setIsCommanderScreenOpen(true)}
        pendingUsersCount={pendingUsersCount}
        onOpenQuestionReportsInbox={isMasterUser(currentUser) ? () => setIsCommanderReportsInboxOpen(true) : undefined}
        openQuestionReportsCount={openQuestionReportsCount}
        onOpenSchedule={() => guardTrial('Cronograma Inteligente de Estudos', () => setIsScheduleModalOpen(true))}
        onOpenPdfExport={() => guardTrial('Baixar Caderno em PDF p/ Imprimir', () => setIsPdfModalOpen(true))}
        onOpenLawBooklet={() => guardTrial('Caderno de Leis Secas (Vade Mecum)', () => setIsLawBookletOpen(true))}
        onOpenOrders={() => setIsOrderRequestsOpen(true)}
        onOpenMistakes={() => guardTrial('Caderno de Erros Inteligente', () => setIsMistakeNotebookOpen(true))}
        mistakesCount={pendingMistakesCount}
        onOpenSundaySimulado={handleOpenSundaySimuladoGuarded}
        onOpenActionGame={() => guardTrial('Operação Rua 16-Bit', () => setIsActionGameOpen(true))}
        onOpenInvestorPitch={isMasterUser(currentUser) ? () => setIsInvestorPitchOpen(true) : undefined}
        onOpenRlmGuide={() => setIsRlmGuideOpen(true)}
        onOpenRedacao={() => guardTrial('QG da Redação PMPE + Corretor por Foto', () => setIsRedacaoOpen(true))}
        onOpenRadar={() => guardTrial('Raio-X Radar de Proficiência', () => setIsRadarOpen(true))}
        onOpenFlashcards={() => setActiveMode('flashcards')}
        onOpenTaf={() => guardBase35('Central TAF & IA Coach Físico Personalizado', () => setIsTafOpen(true))}
        hasPaidTafAccess={isPaidBase35User}
        onOpenPegadinhas={() => guardTrial('Pegadinhas Mortais da AOCP', () => setIsPegadinhasOpen(true))}
        onOpenCertificate={() => guardTrial('Certificado Militar Oficial', () => setIsCertificateOpen(true))}
        onOpenRetaFinal={() => guardTrial('Operação Reta Final (15 Dias)', () => setIsRetaFinalOpen(true))}
        onOpenPodcast={() => guardTrial('Podcast Tático PMPE (8 Aulas Áudio)', () => setIsPodcastOpen(true))}
        onOpenVoiceStudio={handleOpenVoiceStudioGuarded}
        hasBase35Update={hasBase35Update || isActiveTrial}
        onRequestUpgrade={isActiveTrial ? requestTrialUpgrade : requestBase35Upgrade}
      />

      {/* Roteamento de Telas */}
      {activeMode === null && (
        <>
          {/* #3 GUIA INTELIGENTE DE INSTALAÇÃO APP BASE 35 (ANDROID 1-TOQUE + IPHONE SAFARI) */}
          <InstallPwaBanner />

          {/* #5 MURAL GLOBAL: ORDENS DO DIA DO COMANDANTE (SINCRONIZADO EM TEMPO REAL) */}
          {commanderOrder.enabled && commanderOrder.message.trim() && !orderDismissed && (() => {
            const pColor = commanderOrder.priority === 'urgente' ? '#ef4444' : commanderOrder.priority === 'alerta' ? '#f59e0b' : '#c9a26b';
            return (
              <div
                style={{
                  padding: '0.9rem 1.15rem',
                  borderRadius: '14px',
                  background: `linear-gradient(135deg, ${pColor}20 0%, rgba(12, 13, 18, 0.98) 100%)`,
                  border: `1.5px solid ${pColor}88`,
                  boxShadow: `0 8px 26px rgba(0, 0, 0, 0.55)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  marginBottom: '1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: `${pColor}28`,
                    border: `1px solid ${pColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Megaphone size={19} color={pColor} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.76rem', fontWeight: 900, color: pColor, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                      📢 {commanderOrder.title || 'ORDEM DO DIA • COMANDANTE GEAN'}
                    </div>
                    <div style={{ fontSize: '0.86rem', color: '#f8fafc', marginTop: '0.18rem', lineHeight: 1.45, fontWeight: 600 }}>
                      {commanderOrder.message}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {commanderOrder.linkUrl && (
                    <a
                      href={commanderOrder.linkUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => sound.playClick()}
                      style={{
                        padding: '0.48rem 0.9rem',
                        borderRadius: '9px',
                        background: pColor,
                        color: '#090a0d',
                        fontWeight: 900,
                        fontSize: '0.78rem',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <span>{commanderOrder.linkLabel || 'Acessar Agora'}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      dismissCommanderOrder(commanderOrder.updatedAt);
                      setOrderDismissed(true);
                    }}
                    title="Dispensar Ordem do Dia"
                    style={{
                      padding: '0.4rem',
                      borderRadius: '8px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.14)',
                      color: '#cbd5e1',
                      cursor: 'pointer'
                    }}
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            );
          })()}

          {/* #6 REVISÃO ESPAÇADA AUTOMÁTICA (SRS 24h -> 7d -> 30d): FILA DE HOJE */}
          {!isActiveTrial && dueTodaySrsCount > 0 && (
            <div
              onClick={() => {
                sound.playClick();
                setIsMistakeNotebookOpen(true);
              }}
              style={{
                cursor: 'pointer',
                padding: '0.82rem 1.15rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.18) 0%, rgba(14, 15, 22, 0.98) 100%)',
                border: '1.5px solid rgba(239, 68, 68, 0.55)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.65rem',
                marginBottom: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <Zap size={20} color="#fbbf24" />
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#ffffff' }}>
                    🧠 Revisão Espaçada de Hoje (24h → 7d → 30d): <span style={{ color: '#fca5a5' }}>{dueTodaySrsCount} {dueTodaySrsCount === 1 ? 'questão vencida' : 'questões vencidas'}</span>
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#d4d4d8' }}>
                    Revisar exatamente hoje impede que seu cérebro esqueça os erros antes da prova da PMPE!
                  </div>
                </div>
              </div>
              <span style={{
                padding: '0.45rem 0.9rem',
                borderRadius: '9px',
                background: '#dc2626',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.76rem'
              }}>
                Revisar Fila de Hoje ➔
              </span>
            </div>
          )}

          {/* BANNER DE ACESSO DIRETO À TELA DE COMANDO (EXCLUSIVO GEAN - PADRÃO BOPE) */}
          {isMasterUser(currentUser) && (
            <div 
              onClick={() => {
                sound.playClick();
                setIsCommanderScreenOpen(true);
              }}
              style={{
                cursor: 'pointer',
                padding: '0.95rem 1.35rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1.5px solid rgba(201, 162, 107, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1rem',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 20px rgba(201, 162, 107, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.6)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #1f232c, #13151b)',
                  border: '1px solid rgba(201, 162, 107, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 15px rgba(0, 0, 0, 0.5)'
                }}>
                  <Shield color="#c9a26b" size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff' }}>
                      Sala de Comando Geral & Gestão de Alunos
                    </span>
                    <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                      COMANDANTE GEAN
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#a1a1aa', marginTop: '0.15rem' }}>
                    Clique aqui para gerenciar os alunos matriculados, certidões militares, bloqueios e senhas
                  </div>
                </div>
              </div>

              <button 
                className="btn-primary" 
                style={{
                  padding: '0.5rem 1.15rem',
                  fontSize: '0.84rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #b88e58, #7c5c34)',
                  border: 'none',
                  color: '#07080a',
                  fontWeight: 900,
                  cursor: 'pointer',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
                }}
              >
                Abrir Tela de Gestão de Alunos ➔
              </button>
            </div>
          )}

          {/* BANNER DE DEGUSTAÇÃO ATIVA: TESTE GRÁTIS DE 2 DIAS (CRONÔMETRO AO VIVO + CONVERSÃO WHATSAPP) */}
          {isActiveTrial && (
            <div
              onClick={() => requestTrialUpgrade('Desbloqueio Total da Plataforma BASE 35')}
              style={{
                cursor: 'pointer',
                padding: '1rem 1.3rem',
                borderRadius: '15px',
                background: 'linear-gradient(135deg, rgba(14, 34, 24, 0.98) 0%, rgba(12, 16, 20, 0.99) 100%)',
                border: '1.5px solid rgba(34, 197, 94, 0.65)',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.55), 0 0 22px rgba(34, 197, 94, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.9rem',
                marginBottom: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '250px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #22c55e, #15803d)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#ffffff',
                    boxShadow: '0 0 16px rgba(34, 197, 94, 0.4)'
                  }}
                >
                  <Gift size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#ffffff' }}>
                      🎁 TESTE GRÁTIS DE 2 DIAS ATIVO (MODO DEGUSTAÇÃO)
                    </span>
                    <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.55rem', borderRadius: '999px', background: 'rgba(201, 162, 107, 0.22)', border: '1px solid rgba(201, 162, 107, 0.55)', color: '#e2c396', fontWeight: 900 }}>
                      ⏳ RESTAM {trialStatus.remainingLabel.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#dcfce7', marginTop: '0.18rem', lineHeight: 1.4 }}>
                    Liberado na amostra: <strong>40 questões comentadas</strong> (5 de cada matéria), <strong>15 Flashcards</strong> e <strong>Guia RLM</strong>. Garanta sua matrícula para destravar as <strong>{questions.length.toLocaleString('pt-BR')} questões</strong>, <strong>Central TAF + IA Coach Físico</strong> e todos os módulos!
                  </div>
                </div>
              </div>
              <button
                type="button"
                style={{
                  padding: '0.62rem 1.15rem',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #22c55e, #15803d)',
                  border: '1px solid #4ade80',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  boxShadow: '0 4px 16px rgba(34, 197, 94, 0.35)'
                }}
              >
                <Sparkles size={16} />
                <span>Liberar Plataforma Completa ➔</span>
              </button>
            </div>
          )}

          {/* BANNER DE ATUALIZAÇÃO PAGA BASE 35 (APARECE APENAS PARA ALUNOS ANTIGOS SEM ATUALIZAÇÃO) */}
          {!isActiveTrial && !hasBase35Update && !isMasterUser(currentUser) && (
            <div
              onClick={() => requestBase35Upgrade('Pacote Completo da Atualização BASE 35 (2026)')}
              style={{
                cursor: 'pointer',
                padding: '1rem 1.3rem',
                borderRadius: '15px',
                background: 'linear-gradient(135deg, rgba(28, 22, 14, 0.98) 0%, rgba(15, 16, 22, 0.99) 100%)',
                border: '1.5px solid rgba(201, 162, 107, 0.65)',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.6), 0 0 22px rgba(201, 162, 107, 0.16)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.9rem',
                marginBottom: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flex: 1, minWidth: '250px' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #c9a26b, #8a6539)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    color: '#07080a',
                    boxShadow: '0 0 16px rgba(201, 162, 107, 0.4)'
                  }}
                >
                  <Lock size={22} />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#ffffff' }}>
                      NOVA ATUALIZAÇÃO BASE 35 DISPONÍVEL
                    </span>
                    <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.5rem', borderRadius: '999px', background: 'rgba(34, 197, 94, 0.2)', border: '1px solid rgba(34, 197, 94, 0.5)', color: '#86efac', fontWeight: 900 }}>
                      {base35Config.updatePriceLabel ? `UPGRADE • ${base35Config.updatePriceLabel}` : 'LIBERAÇÃO VIA WHATSAPP'}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#d4d4d8', marginTop: '0.18rem', lineHeight: 1.4 }}>
                    Sua conta está na versão anterior. Ative a atualização com o Comandante Gean para liberar <strong>+400 questões inéditas</strong>, <strong>Simulado Novo Automático todo Domingo</strong>, <strong>Corretor de Redação por Foto</strong> e <strong>Voz Masculina de Quartel (74 falas)</strong>.
                  </div>
                </div>
              </div>
              <button
                type="button"
                style={{
                  padding: '0.62rem 1.15rem',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #22c55e, #15803d)',
                  border: '1px solid #4ade80',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  boxShadow: '0 4px 16px rgba(34, 197, 94, 0.35)'
                }}
              >
                <Sparkles size={16} />
                <span>Quero Atualizar no WhatsApp ➔</span>
              </button>
            </div>
          )}

          {/* AVISO INTERATIVO DO SIMULADO AUTOMÁTICO DE DOMINGO (PARA ALUNOS ATUALIZADOS) */}
          {hasBase35Update && (() => {
            void sundayHistoryTick;
            const sundayInfo = getCurrentSundayEditionInfo();
            const currentAttempt = getAttemptForSundayEdition(currentUser || '', sundayInfo.editionId);
            if (!sundayInfo.isSundayToday && !currentAttempt) return null;
            return (
              <div
                onClick={() => {
                  sound.playClick();
                  handleOpenSundaySimuladoGuarded();
                }}
                style={{
                  cursor: 'pointer',
                  padding: '0.9rem 1.25rem',
                  borderRadius: '14px',
                  background: currentAttempt
                    ? 'linear-gradient(135deg, rgba(14, 30, 22, 0.96), rgba(10, 14, 18, 0.98))'
                    : 'linear-gradient(135deg, rgba(42, 13, 15, 0.96), rgba(16, 12, 16, 0.98))',
                  border: currentAttempt
                    ? '1.5px solid rgba(34, 197, 94, 0.5)'
                    : '1.5px solid rgba(239, 68, 68, 0.65)',
                  boxShadow: currentAttempt
                    ? '0 8px 22px rgba(0,0,0,0.45)'
                    : '0 8px 26px rgba(220, 38, 38, 0.22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.85rem',
                  marginBottom: '1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      background: currentAttempt ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.22)',
                      border: currentAttempt ? '1px solid #22c55e' : '1px solid #ef4444',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {currentAttempt ? <CheckCircle2 size={20} color="#4ade80" /> : <Calendar size={20} color="#f87171" />}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>
                        {currentAttempt
                          ? `✅ Simulado de Domingo #${sundayInfo.editionNumber} Concluído: ${currentAttempt.correctCount}/${currentAttempt.totalCount} (${currentAttempt.percentage}%)`
                          : `🔴 NOVO SIMULADO DE DOMINGO #${sundayInfo.editionNumber} LIBERADO HOJE!`}
                      </span>
                      <span style={{ fontSize: '0.66rem', padding: '0.12rem 0.48rem', borderRadius: '6px', background: 'rgba(201, 162, 107, 0.18)', color: '#e2c396', fontWeight: 900 }}>
                        Próximo automático em {sundayInfo.countdownLabel}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.76rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                      {currentAttempt
                        ? `B1: ${currentAttempt.bloco1Correct}/20 • B2: ${currentAttempt.bloco2Correct}/20 • B3: ${currentAttempt.bloco3Correct}/20 — Clique para ver sua evolução, revisar erros ou gerar um simulado extra de 60Q.`
                        : 'A plataforma criou automaticamente 60 questões inéditas (3 Blocos AOCP) hoje às 00:00 com auto-save, diagnóstico e retreino de erros!'}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    padding: '0.52rem 1rem',
                    borderRadius: '10px',
                    background: currentAttempt
                      ? 'linear-gradient(135deg, #c9a26b, #8a6539)'
                      : 'linear-gradient(135deg, #ef4444, #b91c1c)',
                    color: currentAttempt ? '#07080a' : '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.8rem'
                  }}
                >
                  {currentAttempt ? 'Ver Evolução & Revisar ➔' : 'Fazer Simulado Agora ➔'}
                </span>
              </div>
            );
          })()}

          {/* CENTRAL INTERATIVA DE EVOLUÇÃO, SABEDORIA & ESTATÍSTICAS DO ALUNO (SÓ PAGANTES) */}
          <StudentEvolutionSpotlightCard
            userName={currentUser || 'Soldado'}
            stats={stats}
            telemetry={liveTelemetry}
            allQuestions={questions}
            isPaidAccess={isPaidBase35User}
            isTrialUser={trialStatus.isTrial}
            onOpenHub={(tab) =>
              guardBase35('Central de Estatísticas, Evolução & Sabedoria do Aluno', () =>
                setPerformanceHubTab(tab)
              )
            }
            onTrainSubject={(catId) => {
              guardBase35('Treino Cirúrgico por Matéria (Central de Evolução)', () => {
                setSelectedCategory(catId);
                setSelectedSimulado('all');
                setSmartFilter('all');
                setBlitzQuestionsOverride(null);
                setGameSessionNonce((p) => p + 1);
                setActiveMode('quiz');
              });
            }}
            onStartWeakPointsBlitz={() =>
              guardBase35('Bateria Relâmpago Pontos Fracos (10Q)', () => handleStartWeakPointsBlitz())
            }
          />

          {/* PAINEL TÁTICO DE COMANDO, ESTATÍSTICAS EM TEMPO REAL & TEMPO NA PLATAFORMA */}
          <TacticalCommandDashboard
            userName={currentUser || ''}
            stats={stats}
            liveTelemetry={liveTelemetry}
            pendingMistakesCount={pendingMistakesCount}
            onOpenSimulado={handleOpenSundaySimuladoGuarded}
            onOpenMistakes={() => guardTrial('Caderno de Erros Inteligente', () => setIsMistakeNotebookOpen(true))}
            onOpenRadar={() => guardTrial('Raio-X Radar de Proficiência', () => setIsRadarOpen(true))}
            onOpenPdf={() => guardTrial('Baixar Caderno em PDF', () => setIsPdfModalOpen(true))}
            onOpenSchedule={() => guardTrial('Cronograma de Estudos', () => setIsScheduleModalOpen(true))}
            onOpenTaf={() => guardBase35('Central TAF & IA Coach Físico Personalizado', () => setIsTafOpen(true))}
            hasPaidTafAccess={isPaidBase35User}
            onOpenPegadinhas={() => guardTrial('Pegadinhas da AOCP', () => setIsPegadinhasOpen(true))}
            onOpenLawBooklet={() => guardTrial('Caderno de Leis Secas (Vade Mecum)', () => setIsLawBookletOpen(true))}
            onOpenRedacao={() => guardTrial('QG da Redação PMPE + Corretor por Foto', () => setIsRedacaoOpen(true))}
            onOpenAnalytics={() => guardTrial('Estatísticas do Pelotão', () => setIsAnalyticsModalOpen(true))}
            onOpenStudyReport={() => {
              if (isPaidBase35User) setPerformanceHubTab('evolucao');
              else setIsStudyReportOpen(true);
            }}
          />

          {/* #11 MISSÕES DIÁRIAS DO SARGENTO (3 ORDENS COM BÔNUS +250 XP) */}
          <DailyMissionsPanel
            state={dailyMissionsState}
            onActionMission={(mission) => {
              if (mission.type === 'review_or_traps') {
                guardTrial('Pegadinhas de Lei Seca / Caderno de Erros', () => {
                  if (pendingMistakesCount > 0) setIsMistakeNotebookOpen(true);
                  else setIsPegadinhasOpen(true);
                });
                return;
              }
              if (mission.type === 'correct_subject' && mission.categoryId) {
                setSelectedCategory(mission.categoryId);
                setSelectedSimulado('all');
                setSmartFilter('all');
                setBlitzQuestionsOverride(null);
                setGameSessionNonce((p) => p + 1);
                setActiveMode('quiz');
                return;
              }
              setBlitzQuestionsOverride(null);
              setGameSessionNonce((p) => p + 1);
              setActiveMode('survival');
            }}
          />

          {/* BANCO DE QUESTÕES ORGANIZADO + FILTROS INTELIGENTES (#10) + BATERIA RELÂMPAGO */}
          <CategorySelector
            categories={CATEGORIES}
            selectedCategoryId={selectedCategory}
            onSelectCategory={setSelectedCategory}
            hasCustomDecks={hasCustomDecks && !isActiveTrial}
            selectedSimulado={selectedSimulado}
            onSelectSimulado={setSelectedSimulado}
            totalFilteredQuestions={filteredQuestions.length}
            allQuestions={accessibleQuestions}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            hasBase35Update={hasBase35Update}
            onRequestUpgrade={requestBase35Upgrade}
            isTrialMode={isActiveTrial}
            totalFullBankCount={questions.length}
            onRequestTrialUpgrade={requestTrialUpgrade}
            smartFilter={smartFilter}
            onSelectSmartFilter={setSmartFilter}
            unseenCount={unseenQuestionsCount}
            wrongCount={wrongQuestionsCount}
            onStartWeakBlitz={handleStartWeakPointsBlitz}
            weakSubjectsPreview={weakSubjectsPreview}
            onQuickStartMode={(mode) => {
              if (isActiveTrial && mode !== 'survival' && mode !== 'quiz') {
                requestTrialUpgrade('Modo Batalha Boss AOCP');
                return;
              }
              setBlitzQuestionsOverride(null);
              setGameSessionNonce((prev) => prev + 1);
              setActiveMode(mode);
            }}
          />

          {/* CABEÇALHO ORGANIZADO: GUIA ESTRATÉGICO PMPE 2026 & CENTRAL DO ALUNO */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginTop: '0.65rem',
            marginBottom: '0.75rem',
            padding: '0 0.25rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span style={{ fontSize: '1.2rem', color: '#c9a26b' }}>⚡</span>
              <div>
                <h2 style={{ fontSize: '1rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                  Central Operacional do Aluno • PMPE 2026
                </h2>
                <p style={{ fontSize: '0.78rem', color: '#a1a1aa' }}>
                  Tudo o que separa o aprovado do eliminado: Redação, Pegadinhas AOCP, TAF, Leis Secas, Caderno de Erros e Simulados
                </p>
              </div>
            </div>
            <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'rgba(201, 162, 107, 0.14)', color: '#e2c396', fontWeight: 800, border: '1px solid rgba(201, 162, 107, 0.4)' }}>
              12 FERRAMENTAS DO APROVADO
            </span>
          </div>

          {/* FAIXA DE INFORMAÇÕES ESTRATÉGICAS DO EDITAL PMPE 2026 (INSTITUTO AOCP) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '0.75rem',
            marginBottom: '1rem'
          }}>
            <div style={{
              padding: '0.9rem 1rem',
              borderRadius: '13px',
              background: 'linear-gradient(145deg, rgba(20, 22, 28, 0.96), rgba(11, 12, 16, 0.98))',
              border: '1px solid rgba(201, 162, 107, 0.35)'
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                📋 Estrutura Oficial da Prova
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff', marginTop: '0.25rem' }}>
                60 Questões AOCP + Redação
              </div>
              <div style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '0.2rem', lineHeight: 1.4 }}>
                5 alternativas (A–E), 4 horas de prova e redação dissertativa de 20 a 30 linhas sobre Segurança Pública.
              </div>
            </div>

            <div style={{
              padding: '0.9rem 1rem',
              borderRadius: '13px',
              background: 'linear-gradient(145deg, rgba(26, 13, 13, 0.95), rgba(13, 9, 10, 0.98))',
              border: '1px solid rgba(239, 68, 68, 0.45)'
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#fca5a5', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                🚨 Regra Eliminatória do Edital
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff', marginTop: '0.25rem' }}>
                Mínimo 30% em CADA Bloco
              </div>
              <div style={{ fontSize: '0.75rem', color: '#d4d4d8', marginTop: '0.2rem', lineHeight: 1.4 }}>
                Bloco I (Português/História PE), Bloco II (RLM/Informática) e Bloco III (Direitos/Leis). Abaixo de 30% em 1 bloco = eliminado!
              </div>
            </div>

            <div style={{
              padding: '0.9rem 1rem',
              borderRadius: '13px',
              background: 'linear-gradient(145deg, rgba(20, 22, 28, 0.96), rgba(11, 12, 16, 0.98))',
              border: '1px solid rgba(201, 162, 107, 0.35)'
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                🏃‍♂️ Etapas até Vestir a Farda
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff', marginTop: '0.25rem' }}>
                Objetiva → Médico → TAF → CFP
              </div>
              <div style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '0.2rem', lineHeight: 1.4 }}>
                Prepare a mente nas questões e o físico no Simulador TAF (barra, corrida 2.400m, abdominal e salto em distância).
              </div>
            </div>

            <div style={{
              padding: '0.9rem 1rem',
              borderRadius: '13px',
              background: 'linear-gradient(145deg, rgba(20, 22, 28, 0.96), rgba(11, 12, 16, 0.98))',
              border: '1px solid rgba(201, 162, 107, 0.35)'
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                ⚔️ Diferencial BASE 35
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff', marginTop: '0.25rem' }}>
                {accessibleQuestions.length.toLocaleString('pt-BR')} Questões Únicas {hasBase35Update ? '+ Voz Quartel' : ''}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '0.2rem', lineHeight: 1.4 }}>
                Errou? O Sargento cobra firme na hora, salva no Caderno de Erros e exibe a fundamentação legal completa.
              </div>
            </div>
          </div>

          {/* 12 MÓDULOS OPERACIONAIS 100% VOLTADOS PARA A APROVAÇÃO DO ALUNO */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
            gap: '0.95rem',
            marginBottom: '1rem'
          }}>
            {/* Card 1: QG da Redação PMPE */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('QG da Redação PMPE + Corretor por Foto (0–40 pts)', () => setIsRedacaoOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1.5px solid rgba(201, 162, 107, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = '#e2c396';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 18px rgba(201, 162, 107, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.45)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #27231a, #151412)',
                border: '1px solid rgba(201, 162, 107, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <PenTool size={23} color="#e2c396" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    QG da Redação PMPE
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.2)', color: '#e2c396', border: '1px solid rgba(201, 162, 107, 0.4)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA COMPLETA' : '20–30 LINHAS'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Folha pautada oficial, temas quentes de Segurança Pública e esqueletos coringa nota máxima
                </div>
              </div>
            </div>

            {/* Card 2: Pegadinhas Mortais da AOCP */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Pegadinhas Mortais da Banca AOCP', () => setIsPegadinhasOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #161012 0%, #1b1315 100%)',
                border: '1.5px solid rgba(220, 38, 38, 0.5)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = '#ef4444';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 18px rgba(220, 38, 38, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(220, 38, 38, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #2b1010, #160909)',
                border: '1px solid rgba(239, 68, 68, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <AlertTriangle size={23} color="#f87171" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Pegadinhas da AOCP
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: '#dc2626', color: '#ffffff', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : 'ARMADILHAS'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#d4d4d8', marginTop: '0.2rem' }}>
                  Desarme as trocas de palavras e pegadinhas clássicas que derrubam 70% dos candidatos no domingo
                </div>
              </div>
            </div>

            {/* Card 3: Central TAF & IA Coach Físico */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Central TAF & IA Coach Físico Personalizado', () => setIsTafOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: hasBase35Update && !isActiveTrial ? '1.5px solid rgba(34, 197, 94, 0.42)' : '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = hasBase35Update && !isActiveTrial ? 'rgba(34, 197, 94, 0.42)' : '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Activity size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Central TAF &amp; IA Coach
                  </span>
                  <span
                    style={{
                      fontSize: '0.66rem',
                      padding: '0.14rem 0.42rem',
                      borderRadius: '4px',
                      background: isActiveTrial
                        ? 'rgba(239, 68, 68, 0.18)'
                        : !hasBase35Update
                          ? 'rgba(245, 158, 11, 0.18)'
                          : 'rgba(34, 197, 94, 0.18)',
                      color: isActiveTrial ? '#fca5a5' : !hasBase35Update ? '#fbbf24' : '#86efac',
                      border: isActiveTrial
                        ? '1px solid rgba(239, 68, 68, 0.45)'
                        : !hasBase35Update
                          ? '1px solid rgba(245, 158, 11, 0.45)'
                          : '1px solid rgba(34, 197, 94, 0.45)',
                      fontWeight: 900
                    }}
                  >
                    {trialStatus.isTrial ? '🔒 SÓ PAGANTES' : !hasBase35Update ? '🔒 UPGRADE R$ 10' : '🤖 IA + PRÓXIMO PASSO'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Informe peso, altura e marcas das 5 provas: a IA calcula sua média de evolução, mostra o que falta e prescreve seu treino
                </div>
              </div>
            </div>

            {/* Card 4: Operação Reta Final (15 Dias) */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Operação Reta Final (15 Dias)', () => setIsRetaFinalOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Flame size={23} color="#e2c396" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Operação Reta Final
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : '15 DIAS'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Plano cirúrgico de revisão acelerada com os tópicos de maior cobrança histórica na PMPE
                </div>
              </div>
            </div>

            {/* Card 5: Cronograma Inteligente */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Cronograma Inteligente de Estudos', () => setIsScheduleModalOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0, 0, 0, 0.6)',
                flexShrink: 0
              }}>
                <Calendar size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Cronograma de Estudos
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : 'VIP'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Metodologia neurocientífica de alta retenção adaptada à sua rotina diária (AOCP)
                </div>
              </div>
            </div>

            {/* Card 6: Baixar Caderno em PDF */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Baixar Caderno em PDF p/ Imprimir', () => setIsPdfModalOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0, 0, 0, 0.6)',
                flexShrink: 0
              }}>
                <FileText size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Baixar Caderno em PDF
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : 'IMPRIMIR'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Gere listas prontas para imprimir com gabarito (incluindo o novo caderno +200 BASE 35)
                </div>
              </div>
            </div>

            {/* Card 7: Caderno de Leis Secas */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Caderno de Leis Secas (Vade Mecum Completo)', () => setIsLawBookletOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0, 0, 0, 0.6)',
                flexShrink: 0
              }}>
                <BookOpen size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Caderno de Leis Secas
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : 'VADE MECUM'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Planalto atualizado na íntegra: CF/88, Estatuto PMPE, Crimes Hediondos, Drogas e Direitos Humanos
                </div>
              </div>
            </div>

            {/* Card 8: Caderno de Erros Inteligente */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Caderno de Erros Inteligente (Revisão SRS)', () => setIsMistakeNotebookOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: pendingMistakesCount > 0 ? '1.5px solid rgba(220, 38, 38, 0.65)' : '1px solid #27272a',
                boxShadow: pendingMistakesCount > 0
                  ? '0 8px 24px rgba(0, 0, 0, 0.6), 0 0 18px rgba(220, 38, 38, 0.2)'
                  : '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(220, 38, 38, 0.7)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(220, 38, 38, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = pendingMistakesCount > 0 ? 'rgba(220, 38, 38, 0.65)' : '#27272a';
                e.currentTarget.style.boxShadow = pendingMistakesCount > 0 ? '0 8px 24px rgba(0, 0, 0, 0.6), 0 0 18px rgba(220, 38, 38, 0.2)' : '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #220e0e, #140808)',
                border: '1px solid rgba(220, 38, 38, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(220, 38, 38, 0.3)',
                flexShrink: 0
              }}>
                <Target size={23} color="#dc2626" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Caderno de Erros Inteligente
                  </span>
                  <span style={{
                    fontSize: '0.66rem',
                    padding: '0.14rem 0.42rem',
                    borderRadius: '4px',
                    background: pendingMistakesCount > 0 ? '#dc2626' : 'rgba(201, 162, 107, 0.15)',
                    border: pendingMistakesCount > 0 ? '1px solid #ef4444' : '1px solid rgba(201, 162, 107, 0.35)',
                    color: pendingMistakesCount > 0 ? '#ffffff' : '#c9a26b',
                    fontWeight: 900
                  }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : pendingMistakesCount > 0 ? `${pendingMistakesCount} FALHAS` : '0 FALHAS'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Retreine taticamente apenas as questões que você errou até alcançar 100% de domínio
                </div>
              </div>
            </div>

            {/* Card 9: Simulado Oficial de Domingo (Novo Automático Todo Domingo) */}
            {(() => {
              void sundayHistoryTick;
              const sundayInfo = getCurrentSundayEditionInfo();
              const currentAttempt = hasBase35Update
                ? getAttemptForSundayEdition(currentUser || '', sundayInfo.editionId)
                : null;
              return (
                <div
                  onClick={() => {
                    sound.playClick();
                    handleOpenSundaySimuladoGuarded();
                  }}
                  style={{
                    cursor: 'pointer',
                    padding: '1.05rem 1.2rem',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                    border: !hasBase35Update
                      ? '1px dashed rgba(201, 162, 107, 0.5)'
                      : sundayInfo.isSundayToday
                        ? '1.5px solid rgba(239, 68, 68, 0.65)'
                        : '1px solid rgba(201, 162, 107, 0.4)',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.95rem',
                    transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.borderColor = '#e2c396';
                    e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = !hasBase35Update
                      ? 'rgba(201, 162, 107, 0.5)'
                      : sundayInfo.isSundayToday
                        ? 'rgba(239, 68, 68, 0.65)'
                        : 'rgba(201, 162, 107, 0.4)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
                  }}
                >
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #1f232c, #13151b)',
                    border: '1px solid rgba(201, 162, 107, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 12px rgba(0, 0, 0, 0.6)',
                    flexShrink: 0
                  }}>
                    {hasBase35Update ? <Award size={23} color="#c9a26b" /> : <Lock size={21} color="#e2c396" />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                        Simulado de Domingo #{sundayInfo.editionNumber}
                      </span>
                      <span style={{ fontSize: '0.64rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: !hasBase35Update ? 'rgba(201, 162, 107, 0.22)' : currentAttempt ? '#15803d' : sundayInfo.isSundayToday ? '#dc2626' : 'rgba(201, 162, 107, 0.16)', color: !hasBase35Update ? '#e2c396' : currentAttempt || sundayInfo.isSundayToday ? '#ffffff' : '#e2c396', border: '1px solid rgba(201, 162, 107, 0.38)', fontWeight: 900 }}>
                        {!hasBase35Update
                          ? '🔒 ATUALIZAÇÃO BASE 35'
                          : currentAttempt
                            ? `✅ FEITO: ${currentAttempt.correctCount}/${currentAttempt.totalCount}`
                            : sundayInfo.isSundayToday
                              ? 'NOVO HOJE • 60Q'
                              : `NOVO EM ${sundayInfo.countdownLabel}`}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                      Gera automaticamente 60 questões inéditas todo domingo com auto-save, gráfico de evolução e retreino de erros
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Card 10: Guia Raciocínio Lógico (RLM) */}
            <div
              onClick={() => {
                sound.playClick();
                setIsRlmGuideOpen(true);
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0, 0, 0, 0.6)',
                flexShrink: 0
              }}>
                <BrainCircuit size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Guia Raciocínio Lógico (RLM)
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: isActiveTrial ? 'rgba(34, 197, 94, 0.22)' : 'rgba(201, 162, 107, 0.15)', color: isActiveTrial ? '#86efac' : '#c9a26b', border: isActiveTrial ? '1px solid rgba(34, 197, 94, 0.5)' : '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🎁 LIBERADO NO TESTE' : 'MANÉ & TABELA'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Tabela-verdade interativa, proposições, regra do MANÉ, Leis de De Morgan e equivalências
                </div>
              </div>
            </div>

            {/* Card 11: Podcast Tático PMPE */}
            <div
              onClick={() => {
                sound.playClick();
                guardTrial('Podcast Tático PMPE (8 Aulas em Áudio)', () => setIsPodcastOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Headphones size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Podcast Tático PMPE
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : '8 AULAS ÁUDIO'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Revise leis, História de Pernambuco e macetes ouvindo no ônibus, na academia ou na corrida
                </div>
              </div>
            </div>

            {/* Card 12: Operação Rua 16-Bit */}
            <div
              onClick={() => {
                guardTrial('Operação Rua 16-Bit (Ação Tática SNES)', () => {
                  try { sound.playGunshot38(); } catch {}
                  setIsActionGameOpen(true);
                });
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
                border: '1px solid #27272a',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.borderColor = 'rgba(201, 162, 107, 0.5)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 15px rgba(201, 162, 107, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#27272a';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.55)';
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(0, 0, 0, 0.6)',
                flexShrink: 0
              }}>
                <Gamepad2 size={23} color="#c9a26b" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Operação Rua 16-Bit
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : 'PAUSA TÁTICA'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Descontraia entre sessões de estudo: ação policial retrô PMPE estilo SNES
                </div>
              </div>
            </div>

            {/* Card 13 (#7): Termômetro de Nota de Corte PMPE / AOCP */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Termômetro de Nota de Corte PMPE / AOCP', () => setIsCutoffModalOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #11151b 0%, #171a22 100%)',
                border: '1.5px solid rgba(34, 197, 94, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(34, 197, 94, 0.15)',
                border: '1px solid rgba(34, 197, 94, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Gauge size={23} color="#4ade80" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Termômetro de Nota de Corte
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(34, 197, 94, 0.2)', color: '#86efac', fontWeight: 900 }}>
                    VAGAS PMPE
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Cruza Simulado + Redação + TAF + mínimo 30% por bloco e mostra quantos pontos faltam pras vagas
                </div>
              </div>
            </div>

            {/* Card 14 (#2): Card Pronto para Instagram Stories / Status WhatsApp */}
            <div
              onClick={() => {
                sound.playClick();
                setStoryCardCustom(null);
                setIsStoryCardModalOpen(true);
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #18131a 0%, #16141d 100%)',
                border: '1.5px solid rgba(201, 162, 107, 0.48)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(201, 162, 107, 0.16)',
                border: '1px solid rgba(201, 162, 107, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Camera size={23} color="#e2c396" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Card para Stories & Status
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.2)', color: '#fde68a', fontWeight: 900 }}>
                    PNG 9:16
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Gere arte oficial BASE 35 com sua patente, acertos e ofensiva pronta para postar no Instagram/WhatsApp
                </div>
              </div>
            </div>

            {/* Card 15 (#3): Recrute um Guerreiro (Sistema de Indicação) */}
            <div
              onClick={() => {
                sound.playClick();
                setIsReferralModalOpen(true);
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #11161a 0%, #151820 100%)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(56, 189, 248, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Users size={23} color="#7dd3fc" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Recrute um Guerreiro
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(56, 189, 248, 0.2)', color: '#7dd3fc', fontWeight: 900 }}>
                    INDICAÇÃO
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Compartilhe seu link exclusivo: seu amigo ganha 2 dias grátis e você sobe no ranking de recrutadores
                </div>
              </div>
            </div>

            {/* Card 16 (#4): Ativar Chave VIP (Pós-Pix) */}
            <div
              onClick={() => {
                sound.playClick();
                setIsRedeemKeyModalOpen(true);
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #17140f 0%, #15161c 100%)',
                border: '1px solid rgba(201, 162, 107, 0.42)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(201, 162, 107, 0.16)',
                border: '1px solid rgba(201, 162, 107, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <KeyRound size={23} color="#fde68a" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Ativar Chave VIP (Pós-Pix)
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.2)', color: '#fde68a', fontWeight: 900 }}>
                    INSTANTÂNEO
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Recebeu um código de liberação do Comandante Gean? Cole aqui para destravar sua conta na hora
                </div>
              </div>
            </div>

            {/* Card 17 (#4): Edital Verticalizado Interativo PMPE 2026 */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Edital Verticalizado Interativo PMPE (52 Tópicos)', () => setIsEditalModalOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #121716 0%, #151820 100%)',
                border: '1.5px solid rgba(34, 197, 94, 0.42)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(34, 197, 94, 0.15)',
                border: '1px solid rgba(34, 197, 94, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <CheckSquare size={23} color="#4ade80" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Edital Verticalizado PMPE
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(34, 197, 94, 0.2)', color: '#86efac', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : !hasBase35Update ? '🔒 UPGRADE R$ 10' : '52 TÓPICOS'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Checklist completo das 8 matérias cruzado com sua % real de acerto e botão para treinar cada assunto
                </div>
              </div>
            </div>

            {/* Card 18 (#6): Vídeo-Aulas & Apostilas em PDF (Exclusivo Atualização BASE 35) */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Vídeo-Aulas & Apostilas em PDF (BASE 35)', () => setIsMaterialsModalOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #19121a 0%, #15161f 100%)',
                border: '1.5px solid rgba(236, 72, 153, 0.42)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(236, 72, 153, 0.16)',
                border: '1px solid rgba(236, 72, 153, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Video size={23} color="#f472b6" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Vídeo-Aulas & Apostilas PDF
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(236, 72, 153, 0.2)', color: '#f9a8d4', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : !hasBase35Update ? '🔒 UPGRADE R$ 10' : 'AULAS VIP'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Assista às aulas do Comandante direto no app e baixe apostilas em PDF separadas por disciplina
                </div>
              </div>
            </div>

            {/* Card 19 (#1): Caderno de Ouro (Favoritas ⭐ + Anotações Pessoais) */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Caderno de Ouro ⭐ (Favoritas & Notas na Nuvem)', () => setGoldenNotebookTab('bookmarks'));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #1a1610 0%, #15161e 100%)',
                border: '1.5px solid rgba(251, 191, 36, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(251, 191, 36, 0.16)',
                border: '1px solid rgba(251, 191, 36, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Star size={23} color="#fbbf24" fill="#fbbf24" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Caderno de Ouro ⭐
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(251, 191, 36, 0.2)', color: '#fde68a', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : !hasBase35Update ? '🔒 UPGRADE R$ 10' : 'FAVORITAS & NOTAS'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Suas questões favoritadas com lembretes pessoais na nuvem + botão para treinar só elas
                </div>
              </div>
            </div>

            {/* Card 20 (#5): Radar de Tempo por Matéria (Gestão de Prova AOCP) */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Radar de Tempo por Matéria (Gestão de Prova AOCP)', () => setGoldenNotebookTab('timing'));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #10161e 0%, #141720 100%)',
                border: '1px solid rgba(56, 189, 248, 0.42)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(56, 189, 248, 0.16)',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Clock size={23} color="#38bdf8" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Radar de Tempo AOCP
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(56, 189, 248, 0.2)', color: '#7dd3fc', fontWeight: 900 }}>
                    {isActiveTrial ? '🔒 MATRÍCULA' : !hasBase35Update ? '🔒 UPGRADE R$ 10' : 'META ≤ 3M/Q'}
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Descubra em qual matéria você está travando e se vai dar tempo de fazer 60Q + Redação em 4h
                </div>
              </div>
            </div>

            {/* Card 21 (#3): Modo "Portão de Prova" (Revisão Turbo 24h Antes) */}
            <div
              onClick={() => {
                sound.playClick();
                guardBase35('Modo "Portão de Prova" (Revisão Turbo 24h Antes)', () => setIsPortaoProvaOpen(true));
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #1b1012 0%, #17131a 100%)',
                border: '1.5px solid rgba(239, 68, 68, 0.48)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Flame size={23} color="#f87171" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Modo "Portão de Prova"
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: '#dc2626', color: '#ffffff', fontWeight: 900 }}>
                    VÉSPERA 24H
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Revisão turbo sem distração: 20 prazos fatais, 16 mnemônicos, 12 marcos de PE, RLM e Redação 40pts
                </div>
              </div>
            </div>

            {/* Card 22 (#6): Checkout Pix no App (QR Code Oficial) */}
            <div
              onClick={() => {
                sound.playClick();
                setPixCheckoutPlan(isActiveTrial ? 'matricula_completa' : 'atualizacao_base35');
              }}
              style={{
                cursor: 'pointer',
                padding: '1.05rem 1.2rem',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #0f1a17 0%, #13171e 100%)',
                border: '1.5px solid rgba(16, 185, 129, 0.45)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.95rem'
              }}
            >
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.18)',
                border: '1px solid rgba(16, 185, 129, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <QrCode size={23} color="#34d399" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff' }}>
                    Pagar com Pix no App
                  </span>
                  <span style={{ fontSize: '0.66rem', padding: '0.14rem 0.42rem', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.22)', color: '#6ee7b7', fontWeight: 900 }}>
                    QR CODE PIX
                  </span>
                </div>
                <div style={{ fontSize: '0.77rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Gere QR Code Pix oficial + Copia-e-Cola na hora para liberar Matrícula ou Atualização BASE 35
                </div>
              </div>
            </div>
          </div>

          {/* BANNER MILITAR: DISPUTA DE PELOTÃO • DUELO 1 VS 1 TÁTICO */}
          <div 
            onClick={() => {
              guardTrial('Duelo 1 vs 1 do Pelotão (5 Tiros Táticos)', () => {
                sound.playGunshot38();
                setIsPlatoonDuelOpen(true);
              });
            }}
            style={{
              cursor: 'pointer',
              padding: '1.15rem 1.4rem',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #111216 0%, #18191f 100%)',
              border: '1.5px solid rgba(201, 162, 107, 0.45)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              marginBottom: '0.75rem'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.8), 0 0 20px rgba(201, 162, 107, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.6)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #1f232c, #13151b)',
                border: '1px solid rgba(201, 162, 107, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 15px rgba(0, 0, 0, 0.5)',
                flexShrink: 0
              }}>
                <Swords size={24} color="#c9a26b" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                    ⚔️ DUELO 1 VS 1 DO PELOTÃO (5 TIROS TÁTICOS)
                  </span>
                  <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.5rem', borderRadius: '4px', background: 'rgba(201, 162, 107, 0.15)', color: '#c9a26b', border: '1px solid rgba(201, 162, 107, 0.35)', fontWeight: 900 }}>
                    DISPUTA DIRETA
                  </span>
                </div>
                <div style={{ fontSize: '0.82rem', color: '#a1a1aa', marginTop: '0.2rem' }}>
                  Desafie qualquer colega do pelotão em um tiroteio rápido de 5 questões AOCP e veja quem é mais rápido e certeiro!
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick();
                  guardTrial('Telemetria e Ranking do Pelotão', () => setIsAnalyticsModalOpen(true));
                }}
                style={{
                  padding: '0.55rem 0.95rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(201, 162, 107, 0.35)',
                  color: '#f4f4f5',
                  fontWeight: 800,
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                📊 Telemetria do Pelotão
              </button>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.15rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #b88e58, #7c5c34)',
                color: '#07080a',
                fontWeight: 900,
                fontSize: '0.84rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
              }}>
                <span>Iniciar Duelo 1 vs 1</span>
                <ArrowRight size={15} />
              </div>
            </div>
          </div>

          {/* Seletor de Modo de Jogo */}
          <ModeSelector
            isTrialMode={isActiveTrial}
            onRequestTrialUpgrade={requestTrialUpgrade}
            onSelectMode={(mode) => {
              setGameSessionNonce((prev) => prev + 1);
              setActiveMode(mode);
            }}
          />
        </>
      )}

      {/* MODO LIVRE DE QUESTÕES (SIMULADO SEM VIDAS + BATERIA RELÂMPAGO 10Q + CADERNO DE OURO) */}
      {activeMode === 'quiz' && (
        <QuizGame
          key={`quiz-${selectedCategory}-${selectedSimulado}-${smartFilter}-${blitzQuestionsOverride ? 'blitz' : 'std'}-${gameSessionNonce}`}
          userName={currentUser || undefined}
          questions={
            blitzQuestionsOverride && blitzQuestionsOverride.length > 0
              ? blitzQuestionsOverride
              : filteredQuestions.length > 0
                ? filteredQuestions
                : accessibleQuestions
          }
          onFinish={(res) => {
            setBlitzQuestionsOverride(null);
            handleQuizFinish(res);
          }}
          onExit={() => {
            setBlitzQuestionsOverride(null);
            setActiveMode(null);
          }}
          onAwardXp={addXp}
          onQuestionAnswered={handleQuestionAnswered}
        />
      )}

      {/* NOVO MODO: OPERAÇÃO SOBREVIVÊNCIA (TIRO CERTO) */}
      {activeMode === 'survival' && (
        <SurvivalGame
          key={`survival-${selectedCategory}-${selectedSimulado}-${gameSessionNonce}`}
          questions={filteredQuestions.length > 0 ? filteredQuestions : accessibleQuestions}
          userName={currentUser || ''}
          onFinish={handleQuizFinish}
          onExit={() => setActiveMode(null)}
          onAwardXp={addXp}
          onQuestionAnswered={handleQuestionAnswered}
        />
      )}

      {/* MODO 2: CONEXÃO TÁTICA (MATCH) */}
      {activeMode === 'match' && (
        <MatchGame
          key={`match-${selectedCategory}-${selectedSimulado}-${gameSessionNonce}`}
          pairs={filteredMatchPairs.length > 0 ? filteredMatchPairs : matchPairs}
          onFinish={handleMatchFinish}
          onExit={() => setActiveMode(null)}
          onAwardXp={addXp}
        />
      )}

      {/* MODO 3: OPERAÇÃO CFSD (BOSS AOCP) */}
      {activeMode === 'battle' && (
        <BossBattleGame
          key={`battle-${selectedCategory}-${selectedSimulado}-${gameSessionNonce}`}
          questions={filteredQuestions.length > 0 ? filteredQuestions : accessibleQuestions}
          boss={BOSS_ENEMIES[0]}
          onFinish={handleBossFinish}
          onExit={() => setActiveMode(null)}
          onAwardXp={addXp}
          onQuestionAnswered={handleQuestionAnswered}
        />
      )}

      {/* MODO 4: COFRE DA LEI SECA (FLASHCARDS 3D) */}
      {activeMode === 'flashcards' && (
        <FlashcardGame
          key={`flashcards-${selectedCategory}-${selectedSimulado}-${gameSessionNonce}`}
          cards={filteredFlashcards.length > 0 ? filteredFlashcards : accessibleFlashcards}
          onFinish={handleFlashcardFinish}
          onExit={() => setActiveMode(null)}
        />
      )}

      {/* NOVO MODO: LABIRINTO TÁTICO POLICIAL */}
      {activeMode === 'maze' && (
        <TacticalMazeGame
          key={`maze-${selectedCategory}-${gameSessionNonce}`}
          questions={accessibleQuestions}
          selectedCategory={selectedCategory}
          onBack={() => setActiveMode(null)}
          onFinishGame={(summary) => {
            setSummaryData(summary);
            if (summary.xpEarned) addXp(summary.xpEarned);
          }}
          onQuestionAnswered={handleQuestionAnswered}
        />
      )}

      {/* NOVO MODO: CAÇA-PALAVRAS TÁTICO (VARREDURA) */}
      {activeMode === 'wordsearch' && (
        <WordSearchGame
          key={`wordsearch-${gameSessionNonce}`}
          userName={currentUser || ''}
          onAwardXp={addXp}
          onExit={() => setActiveMode(null)}
        />
      )}

      {/* MODAL: MURAL DE CONQUISTAS */}
      {isAchievementsOpen && (
        <AchievementsModal
          achievements={stats.achievements}
          onClose={() => setIsAchievementsOpen(false)}
        />
      )}

      {/* MODAL: ESTÚDIO DE CRIAÇÃO DE QUESTÕES */}
      {isDeckCreatorOpen && (
        <DeckCreatorModal
          onClose={() => setIsDeckCreatorOpen(false)}
          onAddQuestion={handleAddQuestion}
          onAddMatchPair={handleAddMatchPair}
          onAddFlashcard={handleAddFlashcard}
          customQuestionsCount={questions.filter((q) => q.categoryId === 'custom').length}
        />
      )}

      {/* MODAL: RESUMO PÓS-SIMULADO */}
      {summaryData && (
        <SummaryModal
          title={summaryData.title}
          score={summaryData.score}
          xpEarned={summaryData.xpEarned}
          statsDetail={summaryData.statsDetail}
          onPlayAgain={() => {
            setGameSessionNonce((prev) => prev + 1);
            setSummaryData(null);
          }}
          onHome={() => {
            setSummaryData(null);
            setActiveMode(null);
          }}
          onOpenAnalytics={() => setIsAnalyticsModalOpen(true)}
        />
      )}

      {/* MODAL: MENSAGEM MOTIVACIONAL DO DIA */}
      {isMotivationModalOpen && currentUser && (
        <DailyMotivationModal
          userName={currentUser}
          quote={dailyQuote}
          onClose={() => setIsMotivationModalOpen(false)}
        />
      )}

      {/* MODAL: RELATÓRIO E COMPARATIVO DE ALUNOS DO PELOTÃO */}
      {isAnalyticsModalOpen && currentUser && (
        <StudentAnalyticsModal
          currentUserName={currentUser}
          onClose={() => setIsAnalyticsModalOpen(false)}
        />
      )}

      {/* MODAL: CRONOGRAMA INTELIGENTE DE ESTUDOS VIP */}
      <StudyScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        userName={currentUser}
      />

      {/* MODAL: GERADOR & DOWNLOAD DE CADERNO EM PDF */}
      <QuestionPdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        questions={accessibleQuestions}
        initialSimuladoId={selectedSimulado}
        userName={currentUser}
      />



      {/* MODAL: CANAL DE PEDIDOS & DÚVIDAS */}
      <OrderRequestsModal
        isOpen={isOrderRequestsOpen}
        onClose={() => setIsOrderRequestsOpen(false)}
        userName={currentUser}
      />

      {/* TOAST VISUAL GLOBAL DA VOZ MOTIVACIONAL IRÔNICA BASE 35 */}
      <IronicVoiceToast />

      {/* BANNER / MODAL TÁTICO: ALARME DE ESTUDOS DISPARADO */}
      {showStudyAlarmBanner && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 99999,
          padding: '1rem'
        }}>
          <div style={{
            maxWidth: '500px',
            width: '100%',
            background: 'linear-gradient(145deg, #09130d 0%, #030805 100%)',
            border: '2px solid #22c55e',
            borderRadius: '20px',
            padding: '2rem',
            textAlign: 'center',
            boxShadow: '0 25px 60px rgba(34, 197, 94, 0.35)',
            position: 'relative'
          }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'rgba(34, 197, 94, 0.15)',
              border: '2px solid #22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.15rem',
              boxShadow: '0 0 25px rgba(34, 197, 94, 0.4)'
            }}>
              <Bell size={34} color="#4ade80" />
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.25rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(201, 162, 107, 0.15)',
              border: '1px solid rgba(201, 162, 107, 0.4)',
              color: '#facc15',
              fontSize: '0.78rem',
              fontWeight: 800,
              marginBottom: '0.85rem'
            }}>
              🚨 ALARME TÁTICO PROGRAMADO: {activeAlarmTime || '07:00'}H
            </div>

            <h2 style={{
              fontSize: '1.45rem',
              fontWeight: 900,
              color: '#ffffff',
              marginBottom: '0.65rem',
              letterSpacing: '-0.02em'
            }}>
              HORA DE ESTUDAR, SOLDADO!
            </h2>

            <p style={{
              fontSize: '0.9rem',
              color: '#cbd5e1',
              lineHeight: 1.5,
              marginBottom: '1.4rem'
            }}>
              O seu cronograma marcou este exato horário para o seu treinamento tático da <strong>PMPE 2026</strong>. 
              Sua concorrência não está descansando. Vista a carcaça e inicie agora!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowStudyAlarmBanner(false);
                  setActiveMode('survival');
                  setSelectedCategory('all');
                }}
                style={{
                  padding: '0.85rem 1.4rem',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  color: '#052e16',
                  fontWeight: 900,
                  fontSize: '0.92rem',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 20px rgba(34, 197, 94, 0.4)'
                }}
              >
                <Swords size={18} />
                Entrar em Combate Agora (Iniciar Questões)
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowStudyAlarmBanner(false);
                  setIsScheduleModalOpen(true);
                }}
                style={{
                  padding: '0.7rem 1.25rem',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#e2e8f0',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                Ver Meu Cronograma de Estudos
              </button>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setShowStudyAlarmBanner(false);
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: '0.35rem'
                }}
              >
                Dispensar Alarme por Hoje
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CADERNO DE ERROS INTELIGENTE (PRONTUÁRIO DE FALHAS AOCP) */}
      {isMistakeNotebookOpen && (
        <MistakeNotebookModal
          onClose={() => {
            setIsMistakeNotebookOpen(false);
            if (currentUser) {
              setPendingMistakesCount(getPendingMistakesCount(currentUser));
            }
          }}
          allQuestions={questions}
          userName={currentUser || 'Soldado'}
          onQuestionAnswered={handleQuestionAnswered}
        />
      )}

      {/* MODAL: SIMULADO GERAL OFICIAL DE DOMINGO (60 QUESTÕES ESPELHO AOCP + FOLHA ÓPTICA) */}
      {isSundaySimuladoOpen && (
        <SundaySimuladoModal
          onClose={() => {
            setIsSundaySimuladoOpen(false);
            setSundayHistoryTick((t) => t + 1);
          }}
          allQuestions={accessibleQuestions}
          userName={currentUser || 'Soldado'}
          onQuestionAnswered={handleQuestionAnswered}
          onOpenStoryCard={(score, total, editionNumber) => {
            setIsSundaySimuladoOpen(false);
            setStoryCardCustom({
              headline: `SIMULADO OFICIAL DE DOMINGO #${editionNumber}`,
              value: `${score}/${total}`,
              label: `PONTUAÇÃO OFICIAL AOCP (${Math.round((score / Math.max(1, total)) * 100)}%)`
            });
            setIsStoryCardModalOpen(true);
          }}
        />
      )}

      {/* MODAL: DUELO 1 VS 1 DO PELOTÃO (COM LINK DIRETO WHATSAPP & AUTO-JOIN ?desafio=) */}
      {isPlatoonDuelOpen && (
        <PlatoonDuelModal
          onClose={() => {
            setIsPlatoonDuelOpen(false);
            setIncomingChallengeCode(null);
          }}
          allQuestions={accessibleQuestions}
          userName={currentUser || 'Soldado'}
          onQuestionAnswered={handleQuestionAnswered}
          initialRoomCode={incomingChallengeCode || undefined}
        />
      )}

      {/* APRESENTAÇÃO KEYNOTE INTERATIVA DO INVESTIDOR */}
      {isInvestorPitchOpen && (
        <InvestorPitchView
          onClose={() => setIsInvestorPitchOpen(false)}
          onStartDemo={() => {
            setIsInvestorPitchOpen(false);
            setActiveMode('survival');
          }}
        />
      )}

      {/* GUIA COMPLETO DE RACIOCÍNIO LÓGICO PROPOSICIONAL (RLM AOCP) */}
      {isRlmGuideOpen && (
        <LogicalReasoningGuideView
          onClose={() => setIsRlmGuideOpen(false)}
          onOpenSurvivalMode={() => {
            setIsRlmGuideOpen(false);
            setActiveMode('survival');
            setSelectedCategory('raciocinio');
          }}
        />
      )}

      {/* MODAL: QG DA REDAÇÃO PMPE (AOCP 20 A 30 LINHAS) — LAZY 4G (só carrega OCR quando abrir!) */}
      {isRedacaoOpen && (
        <RedacaoPmpeModal
          isOpen={isRedacaoOpen}
          onClose={() => setIsRedacaoOpen(false)}
          userName={currentUser || 'Soldado PMPE'}
          hasBase35Update={hasBase35Update}
          onRequestUpgrade={requestBase35Upgrade}
        />
      )}

      {/* MODAL: RAIO-X RADAR DE PROFICIÊNCIA */}
      {isRadarOpen && (
        <ProficiencyRadarModal
          isOpen={isRadarOpen}
          onClose={() => setIsRadarOpen(false)}
          currentUser={currentUser}
          onNavigateToCategory={(catId) => {
            setSelectedCategory(catId as any);
            setIsRadarOpen(false);
          }}
        />
      )}

      {/* MODAL: SIMULADOR OFICIAL DO TAF PMPE (EXCLUSIVO PAGANTES) */}
      {isTafOpen && isPaidBase35User && (
        <TafSimulatorModal
          isOpen={isTafOpen}
          onClose={() => setIsTafOpen(false)}
          userName={currentUser || 'Soldado PMPE'}
          isPaidAccess={isPaidBase35User}
          onRequestUpgrade={() =>
            trialStatus.isTrial
              ? requestTrialUpgrade('Central TAF & IA Coach Físico Personalizado')
              : requestBase35Upgrade('Central TAF & IA Coach Físico Personalizado')
          }
        />
      )}

      {/* MODAL: LABORATÓRIO DE PEGADINHAS + BATE-PRONTO LEI SECA (CERTO/ERRADO) */}
      {isPegadinhasOpen && (
        <AocpPegadinhasModal
          isOpen={isPegadinhasOpen}
          onClose={() => setIsPegadinhasOpen(false)}
          onTrapAnswered={(isCorrect, xpEarned) => {
            if (xpEarned > 0) addXp(xpEarned);
            if (currentUser) {
              const mRes = recordDailyMissionProgress(currentUser, {
                kind: 'review_or_trap',
                isCorrect
              });
              setDailyMissionsTick((t) => t + 1);
              if (mRes.xpAwarded > 0) addXp(mRes.xpAwarded);
            }
          }}
        />
      )}

      {/* #4 MODAL: EDITAL VERTICALIZADO INTERATIVO PMPE 2026 */}
      {isEditalModalOpen && currentUser && (
        <EditalVerticalizadoModal
          userName={currentUser}
          allQuestions={accessibleQuestions}
          onClose={() => setIsEditalModalOpen(false)}
          onTrainTopic={(catId, keyword) => {
            setSelectedCategory(catId);
            setSelectedSimulado('all');
            setSmartFilter('all');
            setSearchQuery(keyword);
            setBlitzQuestionsOverride(null);
            setGameSessionNonce((p) => p + 1);
            setActiveMode('quiz');
          }}
        />
      )}

      {/* #6 MODAL: VÍDEO-AULAS & APOSTILAS PDF */}
      {isMaterialsModalOpen && (
        <StudyMaterialsModal
          onClose={() => setIsMaterialsModalOpen(false)}
        />
      )}

      {/* #1 & #5 MODAL: CADERNO DE OURO ⭐ + RADAR DE TEMPO POR MATÉRIA AOCP */}
      {goldenNotebookTab && currentUser && (
        <GoldenNotebookModal
          userName={currentUser}
          allQuestions={accessibleQuestions}
          initialTab={goldenNotebookTab}
          onClose={() => setGoldenNotebookTab(null)}
          onStartBookmarksQuiz={(favQs) => {
            setBlitzQuestionsOverride(favQs);
            setGameSessionNonce((p) => p + 1);
            setActiveMode('quiz');
          }}
        />
      )}

      {/* #3 MODAL: MODO "PORTÃO DE PROVA" (REVISÃO TURBO 24H ANTES) */}
      {isPortaoProvaOpen && (
        <PortaoProvaModal
          onClose={() => setIsPortaoProvaOpen(false)}
        />
      )}

      {/* #6 MODAL: CHECKOUT PIX AUTOMÁTICO DENTRO DO APP */}
      {pixCheckoutPlan && currentUser && (
        <PixCheckoutModal
          userName={currentUser}
          initialPlan={pixCheckoutPlan}
          onClose={() => setPixCheckoutPlan(null)}
          onPaymentConfirmed={(paidPlan) => {
            if (paidPlan === 'matricula_completa') {
              setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
              setHasBase35Update(true);
            } else if (paidPlan === 'atualizacao_base35') {
              setHasBase35Update(true);
            }
            setUpgradeModalFeature(null);
            setTrialModalFeature(null);
            setTimeout(() => setPixCheckoutPlan(null), 1200);
          }}
        />
      )}

      {/* #4 POMODORO MILITAR FLUTUANTE COM TOQUE DE CORNETA */}
      {currentUser && (
        <MilitaryPomodoroWidget
          onFocusCycleComplete={(mins) => {
            addXp(50);
            const updatedFeed = recordPlatformActivityEvent(
              currentUser,
              'milestone',
              `Pomodoro Militar Concluído (${mins} min)`,
              '+50 XP de foco tático'
            );
            setLiveTelemetry(updatedFeed);
          }}
        />
      )}

      {/* BOLINHA FLUTUANTE ESTILO ASSISTIVETOUCH DO IPHONE — REPORTAR ERRO EM QUESTÃO */}
      {currentUser && (
        <AssistiveErrorReporterBall
          userName={currentUser}
          openReportsCount={openQuestionReportsCount}
          onOpenCommanderReportsInbox={isMasterUser(currentUser) ? () => setIsCommanderReportsInboxOpen(true) : undefined}
        />
      )}

      {/* POP-UP DIÁRIO (1x POR DIA) — UPGRADE R$ 10,00 PARA QUEM JÁ TINHA ADQUIRIDO A PLATAFORMA */}
      {isDailyUpgradePromoOpen && currentUser && !isMasterUser(currentUser) && !hasBase35Update && !trialStatus.isTrial && (
        <DailyUpgradePromoModal
          userName={currentUser}
          config={base35Config}
          priceReais={10}
          onClose={() => setIsDailyUpgradePromoOpen(false)}
          onOpenPixCheckout={() => setPixCheckoutPlan('atualizacao_base35')}
          onOpenRedeemKey={() => setIsRedeemKeyModalOpen(true)}
        />
      )}

      {/* CAIXA EXCLUSIVA DE ERROS NAS QUESTÕES DO COMANDANTE GEAN (ACESSO RÁPIDO PELO TOPO OU BOLINHA) */}
      {isCommanderReportsInboxOpen && currentUser && isMasterUser(currentUser) && (
        <CommanderQuestionReportsBox
          asModal
          onClose={() => setIsCommanderReportsInboxOpen(false)}
          onOpenCountChange={setOpenQuestionReportsCount}
        />
      )}

      {/* #7 MODAL: TERMÔMETRO DE NOTA DE CORTE PMPE / AOCP */}
      {isCutoffModalOpen && currentUser && (
        <CutoffThermometerModal
          userName={currentUser}
          stats={stats}
          onClose={() => setIsCutoffModalOpen(false)}
          onOpenSundaySimulado={handleOpenSundaySimuladoGuarded}
          onOpenRedacao={() => guardTrial('QG da Redação PMPE', () => setIsRedacaoOpen(true))}
          onOpenTaf={() => guardBase35('Central TAF & IA Coach Físico Personalizado', () => setIsTafOpen(true))}
        />
      )}

      {/* #2 MODAL: CARD PRONTO PARA INSTAGRAM STORIES / STATUS WHATSAPP */}
      {isStoryCardModalOpen && currentUser && (
        <StoryCardModal
          userName={currentUser}
          stats={stats}
          customHeadline={storyCardCustom?.headline}
          customHighlightValue={storyCardCustom?.value}
          customHighlightLabel={storyCardCustom?.label}
          onClose={() => {
            setIsStoryCardModalOpen(false);
            setStoryCardCustom(null);
          }}
        />
      )}

      {/* #3 MODAL: RECRUTE UM GUERREIRO (PROGRAMA DE INDICAÇÃO) */}
      {isReferralModalOpen && currentUser && (
        <ReferralModal
          userName={currentUser}
          onClose={() => setIsReferralModalOpen(false)}
        />
      )}

      {/* #4 MODAL: RESGATAR CHAVE VIP PÓS-PIX */}
      {isRedeemKeyModalOpen && currentUser && (
        <RedeemKeyModal
          userName={currentUser}
          onClose={() => setIsRedeemKeyModalOpen(false)}
          onUnlocked={(plan) => {
            if (plan === 'matricula_completa') {
              setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
              setHasBase35Update(true);
            } else if (plan === 'atualizacao_base35') {
              setHasBase35Update(true);
            }
            setUpgradeModalFeature(null);
            setTrialModalFeature(null);
            setTimeout(() => setIsRedeemKeyModalOpen(false), 1200);
          }}
        />
      )}

      {/* MODAL: CERTIFICADO MILITAR DE CONCLUSÃO */}
      {isCertificateOpen && (
        <MilitaryCertificateModal
          isOpen={isCertificateOpen}
          onClose={() => setIsCertificateOpen(false)}
          userName={currentUser || 'Soldado Combatente'}
          userLevel={stats.level}
          totalAnswered={stats.totalAnswered}
          correctAnswers={stats.correctAnswers}
          xp={stats.xp}
        />
      )}

      {/* MODAL: OPERAÇÃO RETA FINAL (ÚLTIMOS 15 DIAS) */}
      {isRetaFinalOpen && (
        <RetaFinalModal
          isOpen={isRetaFinalOpen}
          onClose={() => setIsRetaFinalOpen(false)}
          userName={currentUser || 'Soldado PMPE'}
          onStartSurvival={(catId) => {
            setSelectedCategory(catId as any);
            setActiveMode('survival');
            setIsRetaFinalOpen(false);
          }}
          onOpenSimulado={() => {
            setIsRetaFinalOpen(false);
            handleOpenSundaySimuladoGuarded();
          }}
          onOpenRedacao={() => {
            setIsRetaFinalOpen(false);
            setIsRedacaoOpen(true);
          }}
          onOpenMistakes={() => {
            setIsRetaFinalOpen(false);
            setIsMistakeNotebookOpen(true);
          }}
        />
      )}

      {/* MODAL: PODCAST TÁTICO / FLASH-AULAS EM ÁUDIO */}
      {isPodcastOpen && (
        <TacticalPodcastModal
          onClose={() => setIsPodcastOpen(false)}
          userName={currentUser || 'Soldado'}
        />
      )}

      {/* ESTÚDIO DE VOZ REAL (GRAVAR NO MICROFONE OU ENVIAR ÁUDIO MP3 / WHATSAPP) */}
      {isVoiceStudioOpen && (
        <VoiceStudioModal
          isOpen={isVoiceStudioOpen}
          onClose={() => setIsVoiceStudioOpen(false)}
        />
      )}

      {/* CENTRAL INTERATIVA DE EVOLUÇÃO, REGRESSÃO & SABEDORIA DO ALUNO (EXCLUSIVO PAGANTES) */}
      {performanceHubTab && isPaidBase35User && (
        <StudentPerformanceHubModal
          isOpen={Boolean(performanceHubTab)}
          onClose={() => setPerformanceHubTab(null)}
          userName={currentUser || 'Soldado'}
          stats={stats}
          telemetry={liveTelemetry}
          allQuestions={questions}
          initialTab={performanceHubTab}
          isPaidAccess={isPaidBase35User}
          onRequestUpgrade={() =>
            trialStatus.isTrial
              ? requestTrialUpgrade('Central de Estatísticas, Evolução & Sabedoria do Aluno')
              : requestBase35Upgrade('Central de Estatísticas, Evolução & Sabedoria do Aluno')
          }
          onTrainSubject={(catId) => {
            setSelectedCategory(catId);
            setSelectedSimulado('all');
            setSmartFilter('all');
            setBlitzQuestionsOverride(null);
            setGameSessionNonce((p) => p + 1);
            setActiveMode('quiz');
          }}
          onStartWeakPointsBlitz={handleStartWeakPointsBlitz}
          onOpenMistakes={() => setIsMistakeNotebookOpen(true)}
          onOpenSundaySimulado={handleOpenSundaySimuladoGuarded}
          onOpenTaf={() => guardBase35('Central TAF & IA Coach Físico Personalizado', () => setIsTafOpen(true))}
          onOpenGoldenNotebook={() =>
            guardBase35('Caderno de Ouro ⭐ (Favoritas & Notas na Nuvem)', () => setGoldenNotebookTab('bookmarks'))
          }
        />
      )}

      {/* RELATÓRIO COMPLETO DE ESTUDOS, TEMPO ACUMULADO & HISTÓRICO DE ENTRADAS/SAÍDAS */}
      {isStudyReportOpen && (
        <StudentStudyReportModal
          isOpen={isStudyReportOpen}
          onClose={() => setIsStudyReportOpen(false)}
          userName={currentUser || 'Soldado'}
          stats={stats}
          telemetry={liveTelemetry}
        />
      )}

      {/* MODAL DE ATUALIZAÇÃO PAGA BASE 35 VIA WHATSAPP DO COMANDANTE GEAN */}
      {upgradeModalFeature && currentUser && (
        <Base35UpgradeModal
          userName={currentUser}
          config={base35Config}
          featureLabel={upgradeModalFeature}
          fullScreen={false}
          onClose={() => setUpgradeModalFeature(null)}
          onOpenRedeemKey={() => {
            setUpgradeModalFeature(null);
            setIsRedeemKeyModalOpen(true);
          }}
          onOpenPixCheckout={() => {
            setUpgradeModalFeature(null);
            setPixCheckoutPlan('atualizacao_base35');
          }}
          onUnlocked={(nextCfg) => {
            setHasBase35Update(true);
            setBase35Config(nextCfg);
            setUpgradeModalFeature(null);
          }}
        />
      )}

      {/* MODAL DE CONVERSÃO DO TESTE GRÁTIS 2 DIAS (DEGUSTAÇÃO -> MATRÍCULA COMPLETA WHATSAPP) */}
      {trialModalFeature && currentUser && (
        <TrialGateModal
          userName={currentUser}
          phoneNumber={userPhoneNumber}
          config={base35Config}
          trial={trialStatus}
          featureLabel={trialModalFeature}
          expired={false}
          statsSummary={{
            totalAnswered: stats.totalAnswered,
            correctAnswers: stats.correctAnswers,
            accuracy: stats.totalAnswered > 0 ? Math.round((stats.correctAnswers / stats.totalAnswered) * 100) : 0
          }}
          onClose={() => setTrialModalFeature(null)}
          onOpenRedeemKey={() => {
            setTrialModalFeature(null);
            setIsRedeemKeyModalOpen(true);
          }}
          onOpenPixCheckout={() => {
            setTrialModalFeature(null);
            setPixCheckoutPlan('matricula_completa');
          }}
          onConvertedToFull={(nextCfg, unlocked) => {
            setTrialStatus({ isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' });
            setHasBase35Update(unlocked);
            setBase35Config(nextCfg);
            setTrialModalFeature(null);
          }}
        />
      )}
    </div>
    </Suspense>
  );
}

export default App;

