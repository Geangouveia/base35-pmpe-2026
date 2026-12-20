import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  KeyRound,
  Megaphone,
  Users,
  Database,
  Copy,
  Check,
  Trash2,
  Send,
  RefreshCw,
  CheckCircle2,
  Clock,
  Sparkles,
  Plus,
  CloudUpload,
  ShieldCheck,
  PenTool,
  Video,
  DollarSign,
  ExternalLink,
  Flag,
  QrCode,
  Edit3,
  Save,
  RotateCcw,
  Search
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questions';
import {
  computeTrialStatus,
  isMasterUser,
  grantBase35UpdateAccess,
  grantScheduleAccess,
  convertTrialToFullStudent,
  type UserAccessRecord,
  type Base35UpdateConfig
} from '../utils/authManager';
import {
  formatStudyDuration,
  type LiveStudentTelemetryWithPresence
} from '../utils/platformTracker';
import {
  fetchVipKeysFromCloud,
  createVipActivationKey,
  deleteVipActivationKey,
  VIP_KEY_PLAN_LABELS,
  fetchCommanderOrderFromCloud,
  saveCommanderOrderToCloud,
  getLocalCommanderOrder,
  getReferralLeaderboardFromRegistry,
  type VipActivationKey,
  type VipKeyPlan,
  type CommanderOrderBanner
} from '../utils/growthManager';
import {
  getSupabaseConfig,
  saveSupabaseConfig,
  testSupabaseConnection,
  migrateAllKvdbToSupabase,
  SUPABASE_SCHEMA_SQL,
  type SupabaseCloudConfig
} from '../utils/cloudStorage';
import {
  fetchAllStudentEssaysForCommander,
  fetchStudyMaterials,
  createStudyMaterial,
  deleteStudyMaterial,
  fetchFinancialPayments,
  recordFinancialPayment,
  deleteFinancialPayment,
  formatBrlFromCents,
  FINANCIAL_PLAN_LABELS,
  type CloudEssayRecord,
  type StudyMaterialRecord,
  type FinancialPaymentRecord,
  type FinancialPlanType
} from '../utils/supabaseModules';
import {
  fetchAllQuestionReportsForCommander,
  updateQuestionReportStatus,
  fetchQuestionOverridesFromCloud,
  getLocalQuestionOverrides,
  saveQuestionOverrideToCloud,
  removeQuestionOverrideFromCloud,
  fetchPixConfigFromCloud,
  getLocalPixConfig,
  savePixConfigToCloud,
  fetchAllPixOrdersForCommander,
  markPixOrderPaid,
  type QuestionErrorReport,
  type QuestionOverrideRecord,
  type PixCheckoutConfig,
  type PixOrderRecord
} from '../utils/studyProFeatures';
import { sound } from '../utils/sound';

interface CommanderGrowthHubProps {
  users: Record<string, UserAccessRecord>;
  liveTelemetryMap: Record<string, LiveStudentTelemetryWithPresence>;
  base35Config: Base35UpdateConfig;
  onNotify?: (msg: string) => void;
}

type HubSection = 'alerts' | 'keys' | 'orders' | 'referrals' | 'essays' | 'materials' | 'finance' | 'reports' | 'pix' | 'supabase';

function sanitizeWhatsAppNumber(phone?: string): string {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('55') && digits.length >= 12) return digits;
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  return digits;
}

function buildDirectWhatsAppLink(phone: string | undefined, message: string): string {
  const clean = sanitizeWhatsAppNumber(phone);
  if (clean) {
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  }
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
}

export const CommanderGrowthHub: React.FC<CommanderGrowthHubProps> = ({
  users,
  liveTelemetryMap,
  base35Config,
  onNotify
}) => {
  const [section, setSection] = useState<HubSection>('alerts');

  // #4 Chaves VIP Pós-Pix
  const [vipKeys, setVipKeys] = useState<VipActivationKey[]>([]);
  const [loadingKeys, setLoadingKeys] = useState(false);
  const [newKeyPlan, setNewKeyPlan] = useState<VipKeyPlan>('atualizacao_base35');
  const [newKeyNote, setNewKeyNote] = useState('');
  const [creatingKey, setCreatingKey] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // #5 Ordens do Dia
  const [order, setOrder] = useState<CommanderOrderBanner>(() => getLocalCommanderOrder());
  const [savingOrder, setSavingOrder] = useState(false);

  // #14 Supabase
  const [sbCfg, setSbCfg] = useState<SupabaseCloudConfig>(() => getSupabaseConfig());
  const [sbTesting, setSbTesting] = useState(false);
  const [sbMigrating, setSbMigrating] = useState(false);
  const [sbFeedback, setSbFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  // #5 Redações da Tropa (Supabase base35_essays)
  const [allEssays, setAllEssays] = useState<CloudEssayRecord[]>([]);
  const [expandedEssayId, setExpandedEssayId] = useState<string | null>(null);

  // #6 Área de Aulas & Apostilas (Supabase base35_materials)
  const [materials, setMaterials] = useState<StudyMaterialRecord[]>([]);
  const [matTitle, setMatTitle] = useState('');
  const [matCat, setMatCat] = useState('geral');
  const [matType, setMatType] = useState<'video' | 'pdf'>('video');
  const [matUrl, setMatUrl] = useState('');
  const [matDesc, setMatDesc] = useState('');
  const [savingMat, setSavingMat] = useState(false);

  // #7 Controle Financeiro & Planos (Supabase base35_payments)
  const [payments, setPayments] = useState<FinancialPaymentRecord[]>([]);
  const [payStudentName, setPayStudentName] = useState('');
  const [payPlan, setPayPlan] = useState<FinancialPlanType>('atualizacao_base35');
  const [payAmount, setPayAmount] = useState('');
  const [payDate, setPayDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [payExpires, setPayExpires] = useState('');
  const [payNotes, setPayNotes] = useState('');
  const [savingPay, setSavingPay] = useState(false);

  // #2 Fila de Erros Reportados nas Questões + Correção ao Vivo na Nuvem
  const [questionReports, setQuestionReports] = useState<QuestionErrorReport[]>([]);
  const [questionOverrides, setQuestionOverrides] = useState<Record<string, QuestionOverrideRecord>>(() => getLocalQuestionOverrides());
  const [overrideSearch, setOverrideSearch] = useState('');
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editingReportId, setEditingReportId] = useState<string | null>(null);
  const [editQText, setEditQText] = useState('');
  const [editQOptions, setEditQOptions] = useState<string[]>([]);
  const [editQCorrectIndex, setEditQCorrectIndex] = useState(0);
  const [editQExplanation, setEditQExplanation] = useState('');
  const [editQDisabled, setEditQDisabled] = useState(false);
  const [savingOverride, setSavingOverride] = useState(false);

  const openQuestionCorrectionEditor = (questionId: string, linkedReportId?: string | null) => {
    const baseQ = ALL_QUESTIONS.find((q) => q.id === questionId);
    if (!baseQ) {
      onNotify?.(`Questão "${questionId}" não encontrada pelo ID exato. Use a busca rápida abaixo pelo enunciado!`);
      return;
    }
    const existingOv = questionOverrides[questionId];
    setEditingQuestionId(questionId);
    setEditingReportId(linkedReportId || null);
    setEditQText(existingOv?.question || baseQ.question);
    setEditQOptions(existingOv?.options && existingOv.options.length >= 2 ? [...existingOv.options] : [...baseQ.options]);
    setEditQCorrectIndex(typeof existingOv?.correctIndex === 'number' ? existingOv.correctIndex : baseQ.correctIndex);
    setEditQExplanation(existingOv?.explanation !== undefined ? existingOv.explanation : (baseQ.explanation || ''));
    setEditQDisabled(Boolean(existingOv?.disabled));
    sound.playClick();
  };

  const quickSearchMatches = useMemo(() => {
    const term = overrideSearch.trim().toLowerCase();
    if (term.length < 3) return [];
    return ALL_QUESTIONS.filter(
      (q) => q.id.toLowerCase().includes(term) || q.question.toLowerCase().includes(term)
    ).slice(0, 6);
  }, [overrideSearch]);

  // #6 Configuração de Pix Automático & Pedidos Pix
  const [pixCfg, setPixCfg] = useState<PixCheckoutConfig>(() => getLocalPixConfig());
  const [savingPixCfg, setSavingPixCfg] = useState(false);
  const [pixOrders, setPixOrders] = useState<PixOrderRecord[]>([]);

  useEffect(() => {
    setLoadingKeys(true);
    fetchVipKeysFromCloud()
      .then((list) => setVipKeys(list))
      .catch(() => {})
      .finally(() => setLoadingKeys(false));

    fetchCommanderOrderFromCloud()
      .then((o) => setOrder(o))
      .catch(() => {});

    fetchAllStudentEssaysForCommander()
      .then((rows) => setAllEssays(rows))
      .catch(() => {});

    fetchStudyMaterials()
      .then((rows) => setMaterials(rows))
      .catch(() => {});

    fetchFinancialPayments()
      .then((rows) => setPayments(rows))
      .catch(() => {});

    fetchAllQuestionReportsForCommander()
      .then((rows) => setQuestionReports(rows))
      .catch(() => {});

    fetchQuestionOverridesFromCloud()
      .then((ov) => setQuestionOverrides(ov))
      .catch(() => {});

    fetchPixConfigFromCloud()
      .then((c) => setPixCfg(c))
      .catch(() => {});

    fetchAllPixOrdersForCommander()
      .then((rows) => setPixOrders(rows))
      .catch(() => {});
  }, []);

  // ==================== #1 ALERTAS DE ALUNOS SUMIDOS & LEADS EXPIRANDO ====================
  const alertsData = useMemo(() => {
    const now = Date.now();
    const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
    const TWELVE_HOURS_MS = 12 * 60 * 60 * 1000;

    const absentStudents: Array<{
      key: string;
      user: UserAccessRecord;
      daysAway: number;
      totalTimeSeconds: number;
      accuracy: number;
    }> = [];

    const expiringTrials: Array<{
      key: string;
      user: UserAccessRecord;
      isExpired: boolean;
      remainingLabel: string;
      totalTimeSeconds: number;
      questionsTotal: number;
    }> = [];

    const upgradeCandidates: Array<{
      key: string;
      user: UserAccessRecord;
      totalTimeSeconds: number;
      questionsTotal: number;
    }> = [];

    for (const [key, u] of Object.entries(users)) {
      if (isMasterUser(u.name) || u.status === 'rejected') continue;
      const tel = liveTelemetryMap[key];
      const totalSec = Math.max(u.totalTimeSeconds || 0, tel?.totalTimeSeconds || 0);
      const qTotal = Math.max(u.questionsTotalCount || 0, tel?.questionsTotal || 0);
      const cTotal = Math.max(u.correctTotalCount || 0, tel?.correctTotal || 0);
      const acc = qTotal > 0 ? Math.round((cTotal / qTotal) * 100) : (u.overallAccuracy || 0);

      const trialInfo = computeTrialStatus(u);
      if (trialInfo.isTrial) {
        if (trialInfo.isExpired || trialInfo.remainingMs <= TWELVE_HOURS_MS) {
          expiringTrials.push({
            key,
            user: u,
            isExpired: trialInfo.isExpired,
            remainingLabel: trialInfo.remainingLabel,
            totalTimeSeconds: totalSec,
            questionsTotal: qTotal
          });
        }
        continue;
      }

      if (u.status === 'approved') {
        // Verifica ausência 3+ dias
        const lastIso = tel?.lastHeartbeatIso || u.lastHeartbeatIso || u.approvedAt || u.requestedAt;
        const lastMs = lastIso ? new Date(lastIso).getTime() : 0;
        if (lastMs > 0 && now - lastMs >= THREE_DAYS_MS) {
          absentStudents.push({
            key,
            user: u,
            daysAway: Math.floor((now - lastMs) / (24 * 60 * 60 * 1000)),
            totalTimeSeconds: totalSec,
            accuracy: acc
          });
        }

        // Matriculados ainda sem Atualização BASE 35
        if (!u.hasBase35Update) {
          upgradeCandidates.push({
            key,
            user: u,
            totalTimeSeconds: totalSec,
            questionsTotal: qTotal
          });
        }
      }
    }

    absentStudents.sort((a, b) => b.daysAway - a.daysAway);
    expiringTrials.sort((a, b) => Number(b.isExpired) - Number(a.isExpired));
    upgradeCandidates.sort((a, b) => b.questionsTotal - a.questionsTotal);

    return { absentStudents, expiringTrials, upgradeCandidates };
  }, [users, liveTelemetryMap]);

  // ==================== #3 LEADERBOARD DE INDICAÇÕES ====================
  const referralData = useMemo(() => getReferralLeaderboardFromRegistry(users), [users]);

  const handleCreateKey = async () => {
    setCreatingKey(true);
    sound.playClick();
    try {
      const created = await createVipActivationKey(newKeyPlan, newKeyNote);
      setVipKeys((prev) => [created, ...prev]);
      setNewKeyNote('');
      sound.playLevelUp();
      onNotify?.(`Chave VIP ${created.code} gerada e sincronizada na nuvem!`);
    } finally {
      setCreatingKey(false);
    }
  };

  const handleDeleteKey = async (code: string) => {
    sound.playClick();
    const updated = await deleteVipActivationKey(code);
    setVipKeys(updated);
  };

  const handleSaveOrder = async () => {
    setSavingOrder(true);
    sound.playClick();
    try {
      const saved = await saveCommanderOrderToCloud({
        enabled: order.enabled,
        title: order.title || 'ORDEM DO DIA • COMANDANTE GEAN',
        message: order.message,
        priority: order.priority,
        linkUrl: order.linkUrl,
        linkLabel: order.linkLabel,
        updatedBy: 'Comandante Gean'
      });
      setOrder(saved);
      sound.playSuccess();
      onNotify?.(saved.enabled ? 'Ordem do Dia publicada para todos os alunos!' : 'Ordem do Dia desativada.');
    } finally {
      setSavingOrder(false);
    }
  };

  const handleTestSupabase = async () => {
    setSbTesting(true);
    setSbFeedback(null);
    sound.playClick();
    try {
      const res = await testSupabaseConnection(sbCfg.url, sbCfg.anonKey, sbCfg.tableName);
      setSbFeedback({ ok: res.ok, text: res.message });
      setSbCfg(getSupabaseConfig());
      if (res.ok) sound.playSuccess();
      else sound.playError();
    } finally {
      setSbTesting(false);
    }
  };

  const handleMigrateToSupabase = async () => {
    setSbMigrating(true);
    setSbFeedback(null);
    sound.playClick();
    try {
      const keysToCopy = [
        'auth_registry_pmpe_v2',
        'base35_update_config_v1',
        'base35_vip_activation_keys_v1',
        'base35_commander_daily_order_v1',
        'pmpe_support_requests_v1',
        'pmpe_platoon_duels_v1',
        ...Object.keys(users).map((k) => `live_telemetry_${k}`),
        ...Object.keys(users).map((k) => `sunday_simulados_${k}`)
      ];
      const res = await migrateAllKvdbToSupabase(keysToCopy);
      setSbCfg(getSupabaseConfig());
      setSbFeedback({
        ok: res.migratedCount > 0,
        text:
          res.migratedCount > 0
            ? `✅ Migração concluída! ${res.migratedCount} blocos de dados (alunos, telemetria, chaves VIP, simulados e configurações) copiados para o Supabase!`
            : 'Nenhum dado migrado. Teste a conexão e confirme se a tabela base35_kv_store foi criada.'
      });
      if (res.migratedCount > 0) sound.playLevelUp();
    } finally {
      setSbMigrating(false);
    }
  };

  const totalAlertsCount = alertsData.absentStudents.length + alertsData.expiringTrials.length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      {/* Navegação interna da Central de Crescimento & Gestão */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'alerts' as HubSection, label: `Alertas & WhatsApp (${totalAlertsCount})`, icon: <AlertTriangle size={15} />, color: '#ef4444' },
          { id: 'keys' as HubSection, label: `Chaves VIP Pós-Pix (${vipKeys.filter((k) => !k.usedBy).length})`, icon: <KeyRound size={15} />, color: '#c9a26b' },
          { id: 'orders' as HubSection, label: `Ordens do Dia ${order.enabled ? '🟢' : ''}`, icon: <Megaphone size={15} />, color: '#38bdf8' },
          { id: 'referrals' as HubSection, label: `Indicações (${referralData.entries.length})`, icon: <Users size={15} />, color: '#22c55e' },
          { id: 'essays' as HubSection, label: `Redações (${allEssays.length})`, icon: <PenTool size={15} />, color: '#f59e0b' },
          { id: 'materials' as HubSection, label: `Aulas & PDFs (${materials.length})`, icon: <Video size={15} />, color: '#ec4899' },
          { id: 'finance' as HubSection, label: `Financeiro (${payments.length})`, icon: <DollarSign size={15} />, color: '#10b981' },
          { id: 'reports' as HubSection, label: `Erros Questões (${questionReports.filter((r) => r.status === 'open').length})`, icon: <Flag size={15} />, color: '#f97316' },
          { id: 'pix' as HubSection, label: `Pix Automático (${pixOrders.filter((o) => o.status === 'pending').length})`, icon: <QrCode size={15} />, color: '#14b8a6' },
          { id: 'supabase' as HubSection, label: `Banco Supabase ${sbCfg.enabled ? '✅' : ''}`, icon: <Database size={15} />, color: '#a855f7' }
        ].map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setSection(tab.id);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.58rem 0.95rem',
                borderRadius: '11px',
                background: active ? `${tab.color}28` : 'rgba(255,255,255,0.04)',
                border: active ? `1.5px solid ${tab.color}` : '1px solid rgba(255,255,255,0.1)',
                color: active ? '#ffffff' : '#a1a1aa',
                fontWeight: 900,
                fontSize: '0.78rem',
                cursor: 'pointer'
              }}
            >
              <span style={{ color: tab.color, display: 'flex' }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== SEÇÃO 1: ALERTAS & RECUPERAÇÃO WHATSAPP ==================== */}
      {section === 'alerts' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Leads do Teste Grátis de 2 Dias expirando / expirados */}
          <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.4)' }}>
            <h3 style={{ margin: '0 0 0.65rem', fontSize: '0.96rem', fontWeight: 900, color: '#fde68a', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Clock size={17} /> Leads do Teste Grátis (Expirando em &lt;12h ou Expirados): {alertsData.expiringTrials.length}
            </h3>
            {alertsData.expiringTrials.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>Nenhum lead de teste expirando nas próximas 12 horas.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {alertsData.expiringTrials.map((item) => {
                  const msg = item.isExpired
                    ? `Fala ${item.user.name}! Aqui é o Comandante Gean da BASE 35 PMPE ⚔️. Vi que seu Teste Grátis de 2 Dias encerrou (você já fez ${item.questionsTotal} questões!). Quer liberar a plataforma 100% completa com as 2.926 questões, Simulado todo domingo, Redação por Foto e Voz do Sargento hoje com condição especial?`
                    : `Fala ${item.user.name}! Aqui é o Comandante Gean da BASE 35 PMPE ⚔️. Seu Teste Grátis de 2 Dias está terminando (${item.remainingLabel})! Já viu o nível da plataforma? Me responde aqui pra já ativar sua matrícula completa sem perder seu progresso!`;
                  return (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.6rem',
                        padding: '0.7rem 0.85rem',
                        borderRadius: '11px',
                        background: 'rgba(10,12,16,0.85)',
                        border: item.isExpired ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(245,158,11,0.45)'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.88rem' }}>
                          {item.user.name}{' '}
                          <span style={{ fontSize: '0.7rem', color: item.isExpired ? '#f87171' : '#fbbf24' }}>
                            ({item.isExpired ? 'EXPIRADO' : `Resta ${item.remainingLabel}`})
                          </span>
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#a1a1aa' }}>
                          WhatsApp: {item.user.phoneNumber || 'Não informado'} • {item.questionsTotal} questões • {formatStudyDuration(item.totalTimeSeconds)} na plataforma
                        </div>
                      </div>
                      <a
                        href={buildDirectWhatsAppLink(item.user.phoneNumber, msg)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sound.playClick()}
                        style={{
                          padding: '0.5rem 0.9rem',
                          borderRadius: '9px',
                          background: 'linear-gradient(135deg, #25D366, #128C7E)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.76rem',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <Send size={14} /> Enviar Oferta no WhatsApp
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Alunos Matriculados Sumidos (3+ dias sem entrar) */}
          <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(220, 38, 38, 0.08)', border: '1px solid rgba(239, 68, 68, 0.4)' }}>
            <h3 style={{ margin: '0 0 0.65rem', fontSize: '0.96rem', fontWeight: 900, color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <AlertTriangle size={17} /> Alunos Matriculados há 3+ Dias Sem Entrar: {alertsData.absentStudents.length}
            </h3>
            {alertsData.absentStudents.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: '#86efac' }}>✅ Nenhum aluno matriculado ausente há mais de 3 dias! Tropa firme!</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {alertsData.absentStudents.map((item) => {
                  const msg = `Fala ${item.user.name}, tudo certo? Comandante Gean aqui da BASE 35 PMPE ⚔️! Notei no painel que faz ${item.daysAway} dias que você não entra pra treinar. O edital não espera! Entra hoje nem que seja 15 minutinhos na Bateria Relâmpago pra não perder o ritmo — tô acompanhando tua aprovação!`;
                  return (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '0.6rem',
                        padding: '0.7rem 0.85rem',
                        borderRadius: '11px',
                        background: 'rgba(10,12,16,0.85)',
                        border: '1px solid rgba(239,68,68,0.35)'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.88rem' }}>
                          {item.user.name}{' '}
                          <span style={{ fontSize: '0.72rem', color: '#f87171' }}>
                            ({item.daysAway} dias ausente)
                          </span>
                        </div>
                        <div style={{ fontSize: '0.74rem', color: '#a1a1aa' }}>
                          Precisão: {item.accuracy}% • Tempo total: {formatStudyDuration(item.totalTimeSeconds)} • Tel: {item.user.phoneNumber || 'sem nº'}
                        </div>
                      </div>
                      <a
                        href={buildDirectWhatsAppLink(item.user.phoneNumber, msg)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sound.playClick()}
                        style={{
                          padding: '0.5rem 0.9rem',
                          borderRadius: '9px',
                          background: 'linear-gradient(135deg, #25D366, #128C7E)',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.76rem',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <Send size={14} /> Cobrar no WhatsApp
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Oportunidades de Venda: Matriculados sem Atualização BASE 35 */}
          <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(201, 162, 107, 0.08)', border: '1px solid rgba(201, 162, 107, 0.38)' }}>
            <h3 style={{ margin: '0 0 0.65rem', fontSize: '0.96rem', fontWeight: 900, color: '#e2c396', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Sparkles size={17} /> Matriculados Ainda Sem a Atualização BASE 35 ({base35Config.updatePriceLabel}): {alertsData.upgradeCandidates.length}
            </h3>
            {alertsData.upgradeCandidates.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: '#86efac' }}>Todos os alunos matriculados já estão com a Atualização BASE 35 liberada!</div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '0.55rem' }}>
                {alertsData.upgradeCandidates.slice(0, 12).map((item) => {
                  const msg = `Fala ${item.user.name}! Aqui é o Comandante Gean ⚔️. Acabamos de liberar a super *Atualização BASE 35* (+400 questões inéditas, Voz do Sargento, Corretor de Redação por Foto e Simulado novo todo domingo!). Para alunos já matriculados o valor é apenas ${base35Config.updatePriceLabel} via Pix. Quer ativar na sua conta hoje?`;
                  return (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.65rem 0.8rem',
                        borderRadius: '10px',
                        background: 'rgba(10,12,16,0.85)',
                        border: '1px solid rgba(201,162,107,0.3)'
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '0.84rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {item.user.name}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#a1a1aa' }}>
                          {item.questionsTotal}Q • {formatStudyDuration(item.totalTimeSeconds)}
                        </div>
                      </div>
                      <a
                        href={buildDirectWhatsAppLink(item.user.phoneNumber, msg)}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => sound.playClick()}
                        style={{
                          padding: '0.42rem 0.7rem',
                          borderRadius: '8px',
                          background: 'rgba(37, 211, 102, 0.18)',
                          border: '1px solid #25D366',
                          color: '#86efac',
                          fontWeight: 800,
                          fontSize: '0.72rem',
                          textDecoration: 'none',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        Ofertar Pix
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SEÇÃO 2: CHAVES VIP PÓS-PIX ==================== */}
      {section === 'keys' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '1.1rem', borderRadius: '14px', background: 'rgba(201,162,107,0.09)', border: '1.5px solid rgba(201,162,107,0.4)' }}>
            <h3 style={{ margin: '0 0 0.4rem', fontSize: '1rem', fontWeight: 900, color: '#e2c396' }}>
              🔑 Gerar Nova Chave VIP de Uso Único (Liberação Instantânea Pós-Pix)
            </h3>
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.78rem', color: '#cbd5e1' }}>
              O aluno paga o Pix no WhatsApp → você gera uma chave aqui e manda pra ele → ele cola no app (no Login ou no menu) e o acesso libera sozinho na hora!
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <select
                value={newKeyPlan}
                onChange={(e) => setNewKeyPlan(e.target.value as VipKeyPlan)}
                style={{
                  flex: '1 1 240px',
                  padding: '0.65rem 0.8rem',
                  borderRadius: '10px',
                  background: '#090a0d',
                  border: '1px solid rgba(201,162,107,0.45)',
                  color: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 700
                }}
              >
                <option value="atualizacao_base35">Atualização BASE 35 (Voz + +400Q + Redação Foto)</option>
                <option value="matricula_completa">Matrícula Completa + BASE 35 + Cronograma</option>
                <option value="cronograma_vip">Cronograma Inteligente VIP</option>
              </select>
              <input
                type="text"
                value={newKeyNote}
                onChange={(e) => setNewKeyNote(e.target.value)}
                placeholder="Nome do comprador ou obs (opcional)"
                style={{
                  flex: '1 1 200px',
                  padding: '0.65rem 0.8rem',
                  borderRadius: '10px',
                  background: '#090a0d',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#ffffff',
                  fontSize: '0.82rem'
                }}
              />
              <button
                onClick={handleCreateKey}
                disabled={creatingKey}
                style={{
                  padding: '0.65rem 1.15rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #c9a26b, #8f6b3a)',
                  border: 'none',
                  color: '#090a0d',
                  fontWeight: 900,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Plus size={16} /> {creatingKey ? 'Gerando...' : 'Gerar Chave VIP'}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {loadingKeys ? (
              <div style={{ color: '#a1a1aa', fontSize: '0.82rem' }}>Carregando chaves da nuvem...</div>
            ) : vipKeys.length === 0 ? (
              <div style={{ color: '#a1a1aa', fontSize: '0.82rem' }}>Nenhuma chave gerada ainda. Clique em "Gerar Chave VIP" acima!</div>
            ) : (
              vipKeys.map((k) => {
                const isUsed = Boolean(k.usedBy);
                const shareMsg = `🔑 *CHAVE VIP BASE 35 PMPE*\n\nSeu pagamento foi confirmado! Use a chave exclusiva abaixo para liberar *${VIP_KEY_PLAN_LABELS[k.plan]}* imediatamente:\n\n👉 *${k.code}*\n\nComo ativar:\n• Se já tem conta: entre no app e clique em *"Ativar Chave VIP"*.\n• Se é aluno novo: na tela de login clique em *"Tenho uma Chave VIP (Pós-Pix)"*, crie sua senha e cole o código acima!\n\nBons estudos, rumo à farda! ⚔️`;
                return (
                  <div
                    key={k.code}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.6rem',
                      padding: '0.75rem 0.95rem',
                      borderRadius: '12px',
                      background: isUsed ? 'rgba(255,255,255,0.02)' : 'rgba(15,17,24,0.92)',
                      border: isUsed ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(201,162,107,0.42)',
                      opacity: isUsed ? 0.68 : 1
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'monospace', fontSize: '1.02rem', fontWeight: 900, color: isUsed ? '#94a3b8' : '#fde68a', letterSpacing: '0.06em' }}>
                          {k.code}
                        </span>
                        <span style={{
                          padding: '0.14rem 0.45rem',
                          borderRadius: '5px',
                          fontSize: '0.67rem',
                          fontWeight: 900,
                          background: isUsed ? 'rgba(34,197,94,0.18)' : 'rgba(201,162,107,0.2)',
                          color: isUsed ? '#86efac' : '#e2c396'
                        }}>
                          {isUsed ? `USADA POR ${k.usedBy}` : 'DISPONÍVEL'}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: '#a1a1aa', marginTop: '0.15rem' }}>
                        {VIP_KEY_PLAN_LABELS[k.plan]} {k.note ? `• Obs: ${k.note}` : ''} • Criada em {new Date(k.createdAt).toLocaleDateString('pt-BR')}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                      {!isUsed && (
                        <>
                          <button
                            onClick={() => {
                              sound.playClick();
                              navigator.clipboard.writeText(k.code);
                              setCopiedCode(k.code);
                              setTimeout(() => setCopiedCode(null), 2000);
                            }}
                            style={{
                              padding: '0.45rem 0.7rem',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.16)',
                              color: copiedCode === k.code ? '#4ade80' : '#ffffff',
                              fontSize: '0.74rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}
                          >
                            {copiedCode === k.code ? <Check size={14} /> : <Copy size={14} />}
                            {copiedCode === k.code ? 'Copiada!' : 'Copiar'}
                          </button>
                          <a
                            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareMsg)}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => sound.playClick()}
                            style={{
                              padding: '0.45rem 0.75rem',
                              borderRadius: '8px',
                              background: 'linear-gradient(135deg, #25D366, #128C7E)',
                              color: '#ffffff',
                              fontSize: '0.74rem',
                              fontWeight: 900,
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}
                          >
                            <Send size={13} /> Mandar WhatsApp
                          </a>
                        </>
                      )}
                      <button
                        onClick={() => handleDeleteKey(k.code)}
                        title="Remover chave"
                        style={{
                          padding: '0.45rem',
                          borderRadius: '8px',
                          background: 'rgba(239,68,68,0.12)',
                          border: '1px solid rgba(239,68,68,0.35)',
                          color: '#f87171',
                          cursor: 'pointer'
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ==================== SEÇÃO 3: MURAL ORDENS DO DIA ==================== */}
      {section === 'orders' && (
        <div style={{ padding: '1.15rem', borderRadius: '14px', background: 'rgba(56, 189, 248, 0.06)', border: '1.5px solid rgba(56, 189, 248, 0.35)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#7dd3fc' }}>
                📢 Mural de "Ordens do Dia" do Comandante
              </h3>
              <div style={{ fontSize: '0.77rem', color: '#a1a1aa' }}>
                Aparece no topo da tela inicial de TODOS os alunos assim que você publicar.
              </div>
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 900, fontSize: '0.82rem', color: order.enabled ? '#4ade80' : '#f87171', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={order.enabled}
                onChange={(e) => setOrder({ ...order, enabled: e.target.checked })}
                style={{ width: '17px', height: '17px', accentColor: '#22c55e' }}
              />
              {order.enabled ? 'AVISO ATIVO NO APP' : 'AVISO DESATIVADO'}
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.7rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                Título da Ordem
              </label>
              <input
                type="text"
                value={order.title}
                onChange={(e) => setOrder({ ...order, title: e.target.value })}
                placeholder="Ex: SIMULADO ESPECIAL DOMINGO ÀS 08H"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                Nível de Urgência (Cor do Banner)
              </label>
              <select
                value={order.priority}
                onChange={(e) => setOrder({ ...order, priority: e.target.value as CommanderOrderBanner['priority'] })}
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.84rem' }}
              >
                <option value="normal">Dourado BASE 35 (Comunicado Padrão)</option>
                <option value="alerta">Âmbar / Amarelo (Alerta de Prova / Live)</option>
                <option value="urgente">Vermelho Urgente (Ordem Prioritária)</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
              Mensagem para o Pelotão
            </label>
            <textarea
              rows={3}
              value={order.message}
              onChange={(e) => setOrder({ ...order, message: e.target.value })}
              placeholder="Ex: Atenção tropa! Hoje às 20h teremos revisão de RLM no grupo VIP e domingo às 00h entra o Simulado Inédito #4. Foco total!"
              style={{ width: '100%', padding: '0.65rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.84rem', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.7rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                Link Opcional (WhatsApp / YouTube / PDF)
              </label>
              <input
                type="url"
                value={order.linkUrl || ''}
                onChange={(e) => setOrder({ ...order, linkUrl: e.target.value })}
                placeholder="https://..."
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                Texto do Botão do Link
              </label>
              <input
                type="text"
                value={order.linkLabel || ''}
                onChange={(e) => setOrder({ ...order, linkLabel: e.target.value })}
                placeholder="Ex: Entrar na Live / Baixar Material"
                style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
              />
            </div>
          </div>

          <button
            onClick={handleSaveOrder}
            disabled={savingOrder}
            style={{
              alignSelf: 'flex-start',
              padding: '0.75rem 1.35rem',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, #0284c7, #0369a1)',
              border: 'none',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <Megaphone size={16} />
            {savingOrder ? 'Publicando na Nuvem...' : 'Salvar e Publicar Ordem do Dia'}
          </button>
        </div>
      )}

      {/* ==================== SEÇÃO 4: INDICAÇÕES ("RECRUTE UM GUERREIRO") ==================== */}
      {section === 'referrals' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.38)' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: 900, color: '#86efac' }}>
              🤝 Ranking de Recrutadores (Quem Trouxe Mais Alunos)
            </h3>
            {referralData.byReferrer.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>
                Nenhuma indicação registrada ainda. Assim que um amigo entrar pelo link `?ref=B35-XXXX` de um aluno, o crédito aparece aqui automaticamente!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {referralData.byReferrer.map((row, idx) => (
                  <div
                    key={row.referrerCode}
                    style={{
                      padding: '0.75rem 0.9rem',
                      borderRadius: '11px',
                      background: 'rgba(10,12,16,0.88)',
                      border: '1px solid rgba(34,197,94,0.3)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.9rem' }}>
                        #{idx + 1} {row.referrerName}{' '}
                        <span style={{ fontFamily: 'monospace', fontSize: '0.74rem', color: '#e2c396' }}>({row.referrerCode})</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.74rem', fontWeight: 900 }}>
                        <span style={{ color: '#fbbf24' }}>🎁 {row.totalRecruited} indicados</span>
                        <span style={{ color: '#4ade80' }}>✅ {row.paidConversions} pagantes</span>
                      </div>
                    </div>
                    <div style={{ marginTop: '0.45rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {row.recruits.map((r) => (
                        <span
                          key={r.referredKey}
                          style={{
                            fontSize: '0.7rem',
                            padding: '0.18rem 0.5rem',
                            borderRadius: '6px',
                            background: r.status === 'paid' ? 'rgba(34,197,94,0.18)' : 'rgba(255,255,255,0.06)',
                            color: r.status === 'paid' ? '#86efac' : '#cbd5e1',
                            border: '1px solid rgba(255,255,255,0.1)'
                          }}
                        >
                          {r.referredName} ({r.status === 'paid' ? 'Matriculado' : 'Teste 2d'})
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SEÇÃO 5: BANCO DE DADOS PROFISSIONAL SUPABASE ==================== */}
      {section === 'supabase' && (
        <div style={{ padding: '1.15rem', borderRadius: '14px', background: 'rgba(168, 85, 247, 0.08)', border: '1.5px solid rgba(168, 85, 247, 0.4)', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 900, color: '#d8b4fe', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Database size={18} /> Banco de Dados Profissional (Supabase PostgreSQL)
              </h3>
              <div style={{ fontSize: '0.77rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                Motor ativo agora:{' '}
                <strong style={{ color: sbCfg.enabled ? '#4ade80' : '#fbbf24' }}>
                  {sbCfg.enabled ? 'SUPABASE POSTGRESQL (ESCALA ILIMITADA)' : 'KVdb.io Padrão (Pronto para migrar em 1 clique)'}
                </strong>
              </div>
            </div>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 900, fontSize: '0.8rem', color: sbCfg.enabled ? '#4ade80' : '#cbd5e1', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={sbCfg.enabled}
                onChange={(e) => {
                  const saved = saveSupabaseConfig({ ...sbCfg, enabled: e.target.checked });
                  setSbCfg(saved);
                }}
                style={{ width: '16px', height: '16px', accentColor: '#a855f7' }}
              />
              Ativar Supabase como Motor Principal
            </label>
          </div>

          {/* Passo 1: SQL */}
          <div style={{ padding: '0.85rem', borderRadius: '11px', background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#e2c396' }}>
                PASSO 1 — Copie e execute este SQL no "SQL Editor" do seu Supabase:
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
                  setCopiedSql(true);
                  setTimeout(() => setCopiedSql(false), 2500);
                }}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: '8px',
                  background: 'rgba(168,85,247,0.22)',
                  border: '1px solid rgba(168,85,247,0.55)',
                  color: copiedSql ? '#86efac' : '#e9d5ff',
                  fontSize: '0.73rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                {copiedSql ? <Check size={14} /> : <Copy size={14} />}
                {copiedSql ? 'SQL Copiado!' : 'Copiar SQL'}
              </button>
            </div>
            <pre style={{ margin: 0, maxHeight: '130px', overflowY: 'auto', fontSize: '0.7rem', color: '#cbd5e1', whiteSpace: 'pre-wrap' }}>
              {SUPABASE_SCHEMA_SQL}
            </pre>
          </div>

          {/* Passo 2: Credenciais */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.7rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                Project URL (Settings → API)
              </label>
              <input
                type="url"
                value={sbCfg.url}
                onChange={(e) => setSbCfg({ ...sbCfg, url: e.target.value })}
                placeholder="https://seuprojeto.supabase.co"
                style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.8rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.3rem' }}>
                Anon Public Key
              </label>
              <input
                type="password"
                value={sbCfg.anonKey}
                onChange={(e) => setSbCfg({ ...sbCfg, anonKey: e.target.value })}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.8rem' }}
              />
            </div>
          </div>

          {sbFeedback && (
            <div style={{
              padding: '0.75rem',
              borderRadius: '10px',
              background: sbFeedback.ok ? 'rgba(22,163,74,0.2)' : 'rgba(220,38,38,0.18)',
              border: sbFeedback.ok ? '1px solid #22c55e' : '1px solid #ef4444',
              color: sbFeedback.ok ? '#86efac' : '#fca5a5',
              fontSize: '0.8rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}>
              {sbFeedback.ok ? <CheckCircle2 size={17} /> : <AlertTriangle size={17} />}
              <span>{sbFeedback.text}</span>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleTestSupabase}
              disabled={sbTesting}
              style={{
                padding: '0.7rem 1.05rem',
                borderRadius: '10px',
                background: 'rgba(168,85,247,0.22)',
                border: '1px solid rgba(168,85,247,0.55)',
                color: '#e9d5ff',
                fontWeight: 900,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              {sbTesting ? <RefreshCw size={15} /> : <ShieldCheck size={15} />}
              {sbTesting ? 'Testando Conexão...' : 'Salvar & Testar Conexão'}
            </button>
            <button
              onClick={handleMigrateToSupabase}
              disabled={sbMigrating || !sbCfg.url || !sbCfg.anonKey}
              style={{
                padding: '0.7rem 1.15rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #9333ea, #6b21a8)',
                border: 'none',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.82rem',
                cursor: sbMigrating ? 'wait' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <CloudUpload size={15} />
              {sbMigrating ? 'Migrando Dados...' : 'Migrar Todos os Dados (KVdb → Supabase)'}
            </button>
          </div>
        </div>
      )}

      {/* ==================== SEÇÃO 6 (#5): REDAÇÕES CORRIGIDAS DA TROPA ==================== */}
      {section === 'essays' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#fde68a' }}>
                  ✍️ Redações Corrigidas da Tropa (Supabase ao Vivo)
                </h3>
                <div style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>
                  Acompanhe cada aluno que escreveu ou fotografou redação, a nota (0–40 pts) e mande feedback no WhatsApp.
                </div>
              </div>
              <button
                onClick={() => {
                  sound.playClick();
                  fetchAllStudentEssaysForCommander().then(setAllEssays).catch(() => {});
                }}
                style={{
                  padding: '0.45rem 0.8rem',
                  borderRadius: '9px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <RefreshCw size={13} /> Atualizar
              </button>
            </div>

            {allEssays.length === 0 ? (
              <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>
                Nenhuma redação sincronizada ainda. Assim que qualquer aluno corrigir ou salvar uma redação no QG da Redação, ela aparece aqui na hora!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {allEssays.map((es) => {
                  const isExp = expandedEssayId === es.id;
                  const studentRec = users[es.user_key];
                  const scoreColor = es.score >= 30 ? '#4ade80' : es.score >= 20 ? '#fbbf24' : '#f87171';
                  const waMsg = `Fala ${es.user_name}! Vi aqui no Painel do Comandante sua redação sobre "${es.theme_title}" (${es.lines_count} linhas • Nota ${es.score}/40 pts)! Parabéns por estar treinando discursiva — bora lapidar pra buscar 36+ na prova da PMPE! ⚔️`;

                  return (
                    <div key={es.id} style={{ padding: '0.8rem 0.95rem', borderRadius: '11px', background: 'rgba(10,12,17,0.9)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                            <strong style={{ color: '#ffffff', fontSize: '0.9rem' }}>{es.user_name}</strong>
                            <span style={{ fontSize: '0.74rem', fontWeight: 900, color: scoreColor, padding: '0.12rem 0.45rem', borderRadius: '6px', background: `${scoreColor}22` }}>
                              {es.score}/40 PTS
                            </span>
                            <span style={{ fontSize: '0.68rem', color: '#cbd5e1', padding: '0.12rem 0.42rem', borderRadius: '5px', background: 'rgba(255,255,255,0.06)' }}>
                              {es.source === 'foto_ocr' ? '📸 Foto OCR' : '✍️ Editor'} • {es.lines_count} linhas
                            </span>
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '0.15rem' }}>
                            Tema: <strong style={{ color: '#e4e4e7' }}>{es.theme_title}</strong> • {new Date(es.created_at).toLocaleString('pt-BR')}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button
                            onClick={() => setExpandedEssayId(isExp ? null : es.id)}
                            style={{
                              padding: '0.42rem 0.72rem',
                              borderRadius: '8px',
                              background: 'rgba(201,162,107,0.16)',
                              border: '1px solid rgba(201,162,107,0.45)',
                              color: '#fde68a',
                              fontSize: '0.74rem',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            {isExp ? 'Ocultar Texto' : 'Ler Redação'}
                          </button>
                          <a
                            href={buildDirectWhatsAppLink(studentRec?.phoneNumber, waMsg)}
                            target="_blank"
                            rel="noreferrer"
                            style={{
                              padding: '0.42rem 0.72rem',
                              borderRadius: '8px',
                              background: 'linear-gradient(135deg, #25D366, #128C7E)',
                              color: '#ffffff',
                              fontSize: '0.74rem',
                              fontWeight: 900,
                              textDecoration: 'none',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}
                          >
                            <Send size={13} /> Feedback
                          </a>
                        </div>
                      </div>
                      {isExp && (
                        <div style={{ marginTop: '0.65rem', padding: '0.75rem', borderRadius: '9px', background: 'rgba(0,0,0,0.45)', color: '#e4e4e7', fontSize: '0.8rem', whiteSpace: 'pre-wrap', lineHeight: 1.55, maxHeight: '260px', overflowY: 'auto' }}>
                          {es.essay_text}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== SEÇÃO 7 (#6): VÍDEO-AULAS & APOSTILAS PDF ==================== */}
      {section === 'materials' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '1.05rem', borderRadius: '14px', background: 'rgba(236, 72, 153, 0.08)', border: '1.5px solid rgba(236, 72, 153, 0.38)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#f9a8d4' }}>
              🎥 Publicar Nova Vídeo-Aula ou Apostila PDF (Exclusivo Matriculados)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.6rem' }}>
              <input
                type="text"
                placeholder="Título (Ex: Aulão Crase AOCP / Apostila Art. 144)"
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                style={{ padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
              />
              <select
                value={matType}
                onChange={(e) => setMatType(e.target.value as 'video' | 'pdf')}
                style={{ padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
              >
                <option value="video">🎥 Vídeo-Aula (YouTube / Vimeo)</option>
                <option value="pdf">📄 Apostila PDF / Google Drive</option>
              </select>
              <select
                value={matCat}
                onChange={(e) => setMatCat(e.target.value)}
                style={{ padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
              >
                <option value="geral">📌 Geral / Edital</option>
                <option value="portugues">📖 Língua Portuguesa</option>
                <option value="historia_pe">🦁 História de Pernambuco</option>
                <option value="raciocinio">🧠 Raciocínio Lógico (RLM)</option>
                <option value="informatica">💻 Informática</option>
                <option value="constitucional">⚖️ Direito Constitucional</option>
                <option value="humanos_leis">🕊️ Direitos Humanos</option>
                <option value="legislacao_extravagante">🚨 Legislação Extravagante</option>
                <option value="legislacao_pmpe">🛡️ Legislação / Estatuto PMPE</option>
                <option value="redacao">✍️ Redação</option>
              </select>
            </div>
            <input
              type="url"
              placeholder="Link do YouTube (não-listado ou público) ou link do PDF no Google Drive"
              value={matUrl}
              onChange={(e) => setMatUrl(e.target.value)}
              style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }}
            />
            <input
              type="text"
              placeholder="Descrição curta (opcional — ex: Aula de 25 min focada nas pegadinhas da AOCP)"
              value={matDesc}
              onChange={(e) => setMatDesc(e.target.value)}
              style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }}
            />
            <button
              disabled={savingMat || !matTitle.trim() || !matUrl.trim()}
              onClick={async () => {
                setSavingMat(true);
                sound.playClick();
                try {
                  const created = await createStudyMaterial({
                    title: matTitle,
                    categoryId: matCat,
                    materialType: matType,
                    url: matUrl,
                    description: matDesc
                  });
                  setMaterials((prev) => [created, ...prev]);
                  setMatTitle('');
                  setMatUrl('');
                  setMatDesc('');
                  sound.playLevelUp();
                  onNotify?.('Aula/Apostila publicada no Supabase para todos os alunos matriculados!');
                } finally {
                  setSavingMat(false);
                }
              }}
              style={{
                alignSelf: 'flex-start',
                padding: '0.68rem 1.2rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #db2777, #9d174d)',
                border: 'none',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.83rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}
            >
              <Plus size={16} /> {savingMat ? 'Publicando...' : 'Publicar Material Agora'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {materials.map((m) => (
              <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem', padding: '0.7rem 0.9rem', borderRadius: '11px', background: 'rgba(15,17,24,0.9)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div>
                  <div style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.86rem' }}>
                    {m.material_type === 'video' ? '🎥' : '📄'} {m.title} <span style={{ fontSize: '0.7rem', color: '#e2c396' }}>({m.category_id})</span>
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{m.url}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem' }}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ padding: '0.4rem 0.65rem', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', color: '#e4e4e7', fontSize: '0.72rem', fontWeight: 800, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                  >
                    Abrir <ExternalLink size={12} />
                  </a>
                  <button
                    onClick={async () => {
                      sound.playClick();
                      const next = await deleteStudyMaterial(m.id);
                      setMaterials(next);
                    }}
                    style={{ padding: '0.4rem', borderRadius: '8px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171', cursor: 'pointer' }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== SEÇÃO 8 (#7): CONTROLE FINANCEIRO & VENCIMENTOS ==================== */}
      {section === 'finance' && (() => {
        const now = new Date();
        const curMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
        const totalCents = payments.reduce((sum, p) => sum + (p.amount_cents || 0), 0);
        const monthCents = payments
          .filter((p) => (p.paid_at || '').startsWith(curMonthKey))
          .reduce((sum, p) => sum + (p.amount_cents || 0), 0);
        const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
        const expiringPlans = payments.filter((p) => {
          if (!p.expires_at) return false;
          const diff = new Date(p.expires_at).getTime() - now.getTime();
          return diff <= sevenDaysMs;
        });

        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* KPIs Financeiros */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
              <div style={{ padding: '0.9rem', borderRadius: '13px', background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.45)' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#86efac' }}>RECEITA DO MÊS ATUAL</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>{formatBrlFromCents(monthCents)}</div>
              </div>
              <div style={{ padding: '0.9rem', borderRadius: '13px', background: 'rgba(201,162,107,0.12)', border: '1px solid rgba(201,162,107,0.45)' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#fde68a' }}>FATURAMENTO TOTAL REGISTRADO</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>{formatBrlFromCents(totalCents)}</div>
              </div>
              <div style={{ padding: '0.9rem', borderRadius: '13px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.45)' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#fca5a5' }}>RENOVAÇÕES VENCENDO (≤7D)</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ffffff', marginTop: '0.15rem' }}>{expiringPlans.length}</div>
              </div>
            </div>

            {/* Formulário de Registro de Pix / Pagamento */}
            <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.35)', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <h3 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 900, color: '#6ee7b7' }}>
                💰 Lançar Recebimento Pix / Mensalidade (Salvo no Supabase)
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '0.55rem' }}>
                <input
                  type="text"
                  list="base35-students-datalist"
                  placeholder="Nome do Aluno"
                  value={payStudentName}
                  onChange={(e) => setPayStudentName(e.target.value)}
                  style={{ padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
                />
                <datalist id="base35-students-datalist">
                  {Object.values(users).map((u) => <option key={u.name} value={u.name} />)}
                </datalist>
                <select
                  value={payPlan}
                  onChange={(e) => setPayPlan(e.target.value as FinancialPlanType)}
                  style={{ padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
                >
                  <option value="atualizacao_base35">Atualização BASE 35</option>
                  <option value="matricula_completa">Matrícula Completa</option>
                  <option value="mensalidade">Mensalidade / Renovação</option>
                  <option value="cronograma_vip">Cronograma VIP</option>
                  <option value="outro">Outro Recebimento</option>
                </select>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Valor R$ (Ex: 29.90)"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  style={{ padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
                />
                <input
                  type="date"
                  title="Data do Pagamento"
                  value={payDate}
                  onChange={(e) => setPayDate(e.target.value)}
                  style={{ padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.8rem' }}
                />
                <input
                  type="date"
                  title="Vencimento / Próxima Renovação (opcional)"
                  value={payExpires}
                  onChange={(e) => setPayExpires(e.target.value)}
                  style={{ padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.8rem' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  placeholder="Observação (Ex: Pix Banco Inter / Plano até a prova)"
                  value={payNotes}
                  onChange={(e) => setPayNotes(e.target.value)}
                  style={{ flex: 1, minWidth: '200px', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}
                />
                <button
                  disabled={savingPay || !payStudentName.trim() || !payAmount}
                  onClick={async () => {
                    const num = Number(payAmount.replace(',', '.'));
                    if (isNaN(num) || num <= 0) return;
                    setSavingPay(true);
                    sound.playClick();
                    try {
                      const rec = await recordFinancialPayment({
                        userName: payStudentName,
                        planType: payPlan,
                        amountReais: num,
                        paidDate: payDate,
                        expiresDate: payExpires || undefined,
                        notes: payNotes
                      });
                      setPayments((prev) => [rec, ...prev]);
                      setPayStudentName('');
                      setPayAmount('');
                      setPayExpires('');
                      setPayNotes('');
                      sound.playLevelUp();
                      onNotify?.(`Pagamento de ${formatBrlFromCents(rec.amount_cents)} registrado no Livro-Caixa Supabase!`);
                    } finally {
                      setSavingPay(false);
                    }
                  }}
                  style={{
                    padding: '0.58rem 1.15rem',
                    borderRadius: '9px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    border: 'none',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {savingPay ? 'Salvando...' : '+ Registrar Pagamento'}
                </button>
              </div>
            </div>

            {/* Extrato */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {payments.length === 0 ? (
                <div style={{ fontSize: '0.8rem', color: '#a1a1aa' }}>Nenhum lançamento financeiro ainda.</div>
              ) : (
                payments.map((p) => {
                  const isDueSoon = Boolean(p.expires_at && new Date(p.expires_at).getTime() - now.getTime() <= sevenDaysMs);
                  const studentRec = users[p.user_key];
                  const renewMsg = `Fala ${p.user_name}! Tudo certo? Comandante Gean da BASE 35 PMPE ⚔️. Passando pra lembrar que seu plano (${FINANCIAL_PLAN_LABELS[p.plan_type]}) vence em ${p.expires_at ? new Date(p.expires_at).toLocaleDateString('pt-BR') : 'breve'}. Quer já garantir a renovação no Pix pra não pausar teus estudos?`;
                  return (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem', padding: '0.7rem 0.9rem', borderRadius: '11px', background: 'rgba(15,17,24,0.92)', border: isDueSoon ? '1px solid rgba(239,68,68,0.55)' : '1px solid rgba(255,255,255,0.09)' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                          <strong style={{ color: '#ffffff', fontSize: '0.88rem' }}>{p.user_name}</strong>
                          <span style={{ color: '#4ade80', fontWeight: 900, fontSize: '0.88rem' }}>{formatBrlFromCents(p.amount_cents)}</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.12rem 0.45rem', borderRadius: '5px', background: 'rgba(201,162,107,0.18)', color: '#fde68a', fontWeight: 800 }}>
                            {FINANCIAL_PLAN_LABELS[p.plan_type]}
                          </span>
                          {isDueSoon && (
                            <span style={{ fontSize: '0.67rem', padding: '0.12rem 0.45rem', borderRadius: '5px', background: 'rgba(239,68,68,0.25)', color: '#fca5a5', fontWeight: 900 }}>
                              ⚠️ VENCE {p.expires_at ? new Date(p.expires_at).toLocaleDateString('pt-BR') : ''}
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.12rem' }}>
                          Pago em {new Date(p.paid_at).toLocaleDateString('pt-BR')} {p.expires_at ? `• Validade: ${new Date(p.expires_at).toLocaleDateString('pt-BR')}` : '• Acesso Vitalício/Sem Vencimento'} {p.notes ? `• ${p.notes}` : ''}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        {isDueSoon && (
                          <a
                            href={buildDirectWhatsAppLink(studentRec?.phoneNumber, renewMsg)}
                            target="_blank"
                            rel="noreferrer"
                            style={{ padding: '0.4rem 0.7rem', borderRadius: '8px', background: 'linear-gradient(135deg, #25D366, #128C7E)', color: '#ffffff', fontSize: '0.72rem', fontWeight: 900, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                          >
                            <Send size={12} /> Cobrar Renovação
                          </a>
                        )}
                        <button
                          onClick={async () => {
                            sound.playClick();
                            const next = await deleteFinancialPayment(p.id);
                            setPayments(next);
                          }}
                          style={{ padding: '0.4rem', borderRadius: '8px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', color: '#f87171', cursor: 'pointer' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        );
      })()}

      {/* ==================== SEÇÃO 9 (#2): FILA DE ERROS REPORTADOS + CORREÇÃO AO VIVO ==================== */}
      {section === 'reports' && (
        <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(249, 115, 22, 0.08)', border: '1px solid rgba(249, 115, 22, 0.4)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#fdba74' }}>
                🚩 Fila de Erros & Correção de Questões ao Vivo (Nuvem)
              </h3>
              <div style={{ fontSize: '0.76rem', color: '#cbd5e1' }}>
                Avisos enviados pela Bolinha Flutuante ou botão Reportar aparecem aqui na hora. Corrija gabarito, texto ou explicação e aplique automaticamente para todos os alunos!
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#86efac', background: 'rgba(34,197,94,0.16)', border: '1px solid rgba(34,197,94,0.4)', padding: '0.28rem 0.6rem', borderRadius: '8px' }}>
                {Object.keys(questionOverrides).length} correção(ões) ativa(s)
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  fetchAllQuestionReportsForCommander().then(setQuestionReports).catch(() => {});
                  fetchQuestionOverridesFromCloud().then(setQuestionOverrides).catch(() => {});
                }}
                style={{ padding: '0.42rem 0.75rem', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.74rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <RefreshCw size={13} /> Atualizar
              </button>
            </div>
          </div>

          {/* Busca rápida para corrigir qualquer questão do banco manualmente */}
          <div style={{ padding: '0.75rem', borderRadius: '11px', background: 'rgba(9,11,16,0.85)', border: '1px solid rgba(201,162,107,0.3)' }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#e2c396', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Search size={13} /> Buscar e corrigir qualquer questão pelo ID ou trecho do enunciado:
            </div>
            <input
              type="text"
              value={overrideSearch}
              onChange={(e) => setOverrideSearch(e.target.value)}
              placeholder="Digite pelo menos 3 letras (ex: ID da questão ou trecho do texto)..."
              style={{ width: '100%', padding: '0.52rem 0.75rem', borderRadius: '8px', background: '#050608', border: '1px solid rgba(255,255,255,0.15)', color: '#ffffff', fontSize: '0.8rem', boxSizing: 'border-box' }}
            />
            {quickSearchMatches.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.45rem' }}>
                {quickSearchMatches.map((mq) => (
                  <div key={mq.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', padding: '0.45rem 0.65rem', borderRadius: '8px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div style={{ fontSize: '0.74rem', color: '#e4e4e7', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <code style={{ color: '#fde68a', marginRight: '0.4rem' }}>{mq.id}</code>
                      {mq.question.slice(0, 110)}...
                    </div>
                    <button
                      onClick={() => openQuestionCorrectionEditor(mq.id, null)}
                      style={{ padding: '0.3rem 0.65rem', borderRadius: '7px', background: 'rgba(56,189,248,0.2)', border: '1px solid rgba(56,189,248,0.5)', color: '#7dd3fc', fontSize: '0.7rem', fontWeight: 900, cursor: 'pointer', whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                    >
                      <Edit3 size={12} /> Corrigir
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* EDITOR AO VIVO DE CORREÇÃO DA QUESTÃO SELECIONADA */}
          {editingQuestionId && (
            <div style={{ padding: '1rem', borderRadius: '13px', background: 'rgba(15, 23, 42, 0.96)', border: '1.5px solid rgba(56, 189, 248, 0.65)', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem' }}>
                <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#7dd3fc', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Edit3 size={16} /> Editando Questão <code style={{ color: '#fde68a' }}>{editingQuestionId}</code>
                </div>
                <button
                  onClick={() => {
                    setEditingQuestionId(null);
                    setEditingReportId(null);
                  }}
                  style={{ padding: '0.3rem 0.65rem', borderRadius: '7px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', color: '#cbd5e1', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer' }}
                >
                  Fechar Editor
                </button>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>
                  Enunciado da Questão:
                </label>
                <textarea
                  rows={3}
                  value={editQText}
                  onChange={(e) => setEditQText(e.target.value)}
                  style={{ width: '100%', padding: '0.55rem 0.7rem', borderRadius: '8px', background: '#07090e', border: '1px solid rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.8rem', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1' }}>
                  Alternativas (marque a bolinha verde da resposta CORRETA):
                </label>
                {editQOptions.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isCorrect = editQCorrectIndex === idx;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <button
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          setEditQCorrectIndex(idx);
                        }}
                        style={{
                          padding: '0.42rem 0.6rem',
                          borderRadius: '8px',
                          background: isCorrect ? 'rgba(34,197,94,0.28)' : 'rgba(255,255,255,0.06)',
                          border: isCorrect ? '1.5px solid #22c55e' : '1px solid rgba(255,255,255,0.14)',
                          color: isCorrect ? '#86efac' : '#94a3b8',
                          fontWeight: 900,
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          minWidth: '58px'
                        }}
                      >
                        {isCorrect ? `✓ ${letter}` : letter}
                      </button>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const next = [...editQOptions];
                          next[idx] = e.target.value;
                          setEditQOptions(next);
                        }}
                        style={{ flex: 1, padding: '0.48rem 0.65rem', borderRadius: '8px', background: '#07090e', border: isCorrect ? '1px solid rgba(34,197,94,0.55)' : '1px solid rgba(255,255,255,0.15)', color: '#ffffff', fontSize: '0.78rem' }}
                      />
                    </div>
                  );
                })}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>
                  Comentário / Explicação da Banca:
                </label>
                <textarea
                  rows={2}
                  value={editQExplanation}
                  onChange={(e) => setEditQExplanation(e.target.value)}
                  style={{ width: '100%', padding: '0.55rem 0.7rem', borderRadius: '8px', background: '#07090e', border: '1px solid rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.78rem', boxSizing: 'border-box' }}
                />
              </div>

              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.76rem', fontWeight: 800, color: editQDisabled ? '#fca5a5' : '#cbd5e1', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={editQDisabled}
                  onChange={(e) => setEditQDisabled(e.target.checked)}
                  style={{ accentColor: '#ef4444' }}
                />
                Anular / ocultar esta questão da plataforma para todos os alunos
              </label>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button
                  disabled={savingOverride}
                  onClick={async () => {
                    setSavingOverride(true);
                    sound.playClick();
                    try {
                      const nextOverrides = await saveQuestionOverrideToCloud({
                        questionId: editingQuestionId,
                        question: editQText.trim(),
                        options: editQOptions.map((o) => o.trim()),
                        correctIndex: editQCorrectIndex,
                        explanation: editQExplanation.trim(),
                        disabled: editQDisabled,
                        updatedBy: 'Comandante Gean',
                        updatedAt: new Date().toISOString()
                      });
                      setQuestionOverrides(nextOverrides);
                      if (editingReportId) {
                        await updateQuestionReportStatus(editingReportId, 'resolved');
                        setQuestionReports((prev) =>
                          prev.map((x) => (x.id === editingReportId ? { ...x, status: 'resolved' } : x))
                        );
                      }
                      sound.playLevelUp();
                      onNotify?.(`✅ Questão ${editingQuestionId} corrigida na nuvem! Todos os alunos já recebem a versão corrigida.`);
                      setEditingQuestionId(null);
                      setEditingReportId(null);
                    } finally {
                      setSavingOverride(false);
                    }
                  }}
                  style={{ padding: '0.6rem 1.05rem', borderRadius: '9px', background: 'linear-gradient(135deg, #22c55e, #15803d)', border: 'none', color: '#ffffff', fontSize: '0.8rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                >
                  <Save size={15} /> {savingOverride ? 'Salvando na nuvem...' : 'Salvar Correção na Nuvem (Aplica p/ Todos)'}
                </button>
                {questionOverrides[editingQuestionId] && (
                  <button
                    onClick={async () => {
                      sound.playClick();
                      const nextOverrides = await removeQuestionOverrideFromCloud(editingQuestionId);
                      setQuestionOverrides(nextOverrides);
                      onNotify?.(`Questão ${editingQuestionId} restaurada para o texto original.`);
                      setEditingQuestionId(null);
                      setEditingReportId(null);
                    }}
                    style={{ padding: '0.6rem 0.9rem', borderRadius: '9px', background: 'rgba(239,68,68,0.16)', border: '1px solid rgba(239,68,68,0.45)', color: '#fca5a5', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                  >
                    <RotateCcw size={14} /> Restaurar Original
                  </button>
                )}
              </div>
            </div>
          )}

          {questionReports.length === 0 ? (
            <div style={{ fontSize: '0.8rem', color: '#86efac' }}>✅ Nenhum erro reportado até o momento! Banco de 2.926 questões impecável.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {questionReports.map((rep) => {
                const canDirectEdit = ALL_QUESTIONS.some((q) => q.id === rep.question_id);
                const hasOverride = Boolean(questionOverrides[rep.question_id]);
                return (
                  <div key={rep.id} style={{ padding: '0.8rem 0.95rem', borderRadius: '11px', background: 'rgba(10,12,17,0.92)', border: rep.status === 'open' ? '1px solid rgba(249,115,22,0.5)' : '1px solid rgba(255,255,255,0.08)', opacity: rep.status === 'open' ? 1 : 0.72 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                          <code style={{ color: '#fde68a', fontSize: '0.78rem', fontWeight: 900 }}>{rep.question_id}</code>
                          <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#fdba74', padding: '0.12rem 0.45rem', borderRadius: '5px', background: 'rgba(249,115,22,0.2)' }}>
                            {rep.reason}
                          </span>
                          <span style={{ fontSize: '0.68rem', fontWeight: 900, color: rep.status === 'resolved' ? '#4ade80' : rep.status === 'dismissed' ? '#94a3b8' : '#fca5a5' }}>
                            [{rep.status === 'open' ? 'ABERTO' : rep.status === 'resolved' ? 'RESOLVIDO' : 'DESCARTADO'}]
                          </span>
                          {hasOverride && (
                            <span style={{ fontSize: '0.66rem', fontWeight: 900, color: '#7dd3fc', background: 'rgba(56,189,248,0.18)', padding: '0.1rem 0.4rem', borderRadius: '5px' }}>
                              ✏️ CORRIGIDA NA NUVEM
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#e4e4e7', marginTop: '0.28rem' }}>"{rep.question_snippet}..."</div>
                        {rep.details && <div style={{ fontSize: '0.74rem', color: '#93c5fd', marginTop: '0.2rem' }}>Obs do aluno ({rep.reporter_name}): {rep.details}</div>}
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {canDirectEdit && (
                          <button
                            onClick={() => openQuestionCorrectionEditor(rep.question_id, rep.id)}
                            style={{ padding: '0.38rem 0.72rem', borderRadius: '8px', background: 'rgba(56,189,248,0.2)', border: '1px solid #38bdf8', color: '#7dd3fc', fontSize: '0.72rem', fontWeight: 900, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.28rem' }}
                          >
                            <Edit3 size={12} /> Corrigir Questão
                          </button>
                        )}
                        {rep.status === 'open' && (
                          <>
                            <button
                              onClick={async () => {
                                sound.playSuccess();
                                await updateQuestionReportStatus(rep.id, 'resolved');
                                setQuestionReports((prev) => prev.map((x) => (x.id === rep.id ? { ...x, status: 'resolved' } : x)));
                              }}
                              style={{ padding: '0.38rem 0.7rem', borderRadius: '8px', background: 'rgba(34,197,94,0.2)', border: '1px solid #22c55e', color: '#86efac', fontSize: '0.72rem', fontWeight: 900, cursor: 'pointer' }}
                            >
                              ✓ Resolvido
                            </button>
                            <button
                              onClick={async () => {
                                sound.playClick();
                                await updateQuestionReportStatus(rep.id, 'dismissed');
                                setQuestionReports((prev) => prev.map((x) => (x.id === rep.id ? { ...x, status: 'dismissed' } : x)));
                              }}
                              style={{ padding: '0.38rem 0.65rem', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: '#cbd5e1', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}
                            >
                              Descartar
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== SEÇÃO 10 (#6): PIX AUTOMÁTICO DENTRO DO APP ==================== */}
      {section === 'pix' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ padding: '1.05rem', borderRadius: '14px', background: 'rgba(20, 184, 166, 0.08)', border: '1.5px solid rgba(20, 184, 166, 0.42)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 900, color: '#5eead4' }}>
              ⚡ Checkout Pix Dentro do App (Chave Direta ou Automático Mercado Pago / Asaas)
            </h3>
            <div style={{ fontSize: '0.76rem', color: '#cbd5e1', lineHeight: 1.5 }}>
              Coloque sua <strong>Chave Pix</strong> abaixo para gerar QR Code + Copia-e-Cola oficial do Banco Central dentro do app imediatamente. Quer aprovação 100% automática enquanto dorme? Selecione <strong>Mercado Pago</strong> ou <strong>Asaas</strong> e configure o Webhook apontando para: <code style={{ color: '#5eead4' }}>https://vkiditpumfxnnbwakrzv.supabase.co/functions/v1/pix-checkout</code> (Edge Function já publicada e ativa!).
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.6rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Sua Chave Pix (CPF, Tel, E-mail ou Aleatória)</label>
                <input type="text" value={pixCfg.pixKey} onChange={(e) => setPixCfg({ ...pixCfg, pixKey: e.target.value })} placeholder="Ex: 81999999999 ou seu@email.com" style={{ width: '100%', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(20,184,166,0.45)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Nome do Recebedor (sem acento)</label>
                <input type="text" value={pixCfg.merchantName} onChange={(e) => setPixCfg({ ...pixCfg, merchantName: e.target.value })} style={{ width: '100%', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Modo de Cobrança</label>
                <select value={pixCfg.gatewayProvider} onChange={(e) => setPixCfg({ ...pixCfg, gatewayProvider: e.target.value as PixCheckoutConfig['gatewayProvider'] })} style={{ width: '100%', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem' }}>
                  <option value="direct_pix">Chave Pix Direta (BR Code Oficial)</option>
                  <option value="mercadopago">Automático Mercado Pago (Webhook 5s)</option>
                  <option value="asaas">Automático Asaas (Webhook 5s)</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Preço Atualização BASE 35 (R$)</label>
                <input type="number" step="0.01" value={pixCfg.updateAmountReais} onChange={(e) => setPixCfg({ ...pixCfg, updateAmountReais: Number(e.target.value) })} style={{ width: '100%', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Preço Matrícula Completa (R$)</label>
                <input type="number" step="0.01" value={pixCfg.matriculaAmountReais} onChange={(e) => setPixCfg({ ...pixCfg, matriculaAmountReais: Number(e.target.value) })} style={{ width: '100%', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 800, color: '#cbd5e1', marginBottom: '0.25rem' }}>Preço Cronograma VIP (R$)</label>
                <input type="number" step="0.01" value={pixCfg.cronogramaAmountReais} onChange={(e) => setPixCfg({ ...pixCfg, cronogramaAmountReais: Number(e.target.value) })} style={{ width: '100%', padding: '0.58rem 0.75rem', borderRadius: '9px', background: '#090a0d', border: '1px solid rgba(255,255,255,0.16)', color: '#ffffff', fontSize: '0.82rem', boxSizing: 'border-box' }} />
              </div>
            </div>

            <button
              disabled={savingPixCfg}
              onClick={async () => {
                setSavingPixCfg(true);
                sound.playClick();
                try {
                  const saved = await savePixConfigToCloud(pixCfg);
                  setPixCfg(saved);
                  sound.playSuccess();
                  onNotify?.('Configuração do Checkout Pix salva no Supabase!');
                } finally {
                  setSavingPixCfg(false);
                }
              }}
              style={{ alignSelf: 'flex-start', padding: '0.65rem 1.25rem', borderRadius: '10px', background: 'linear-gradient(135deg, #14b8a6, #0f766e)', border: 'none', color: '#ffffff', fontWeight: 900, fontSize: '0.82rem', cursor: 'pointer' }}
            >
              {savingPixCfg ? 'Salvando...' : 'Salvar Configuração Pix na Nuvem'}
            </button>
          </div>

          {/* Lista de Pedidos Pix gerados pelos alunos no App */}
          <div style={{ padding: '1rem', borderRadius: '14px', background: 'rgba(15,17,24,0.92)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <h4 style={{ margin: '0 0 0.65rem', color: '#ffffff', fontSize: '0.92rem', fontWeight: 900 }}>
              🧾 Pedidos Pix Gerados no App ({pixOrders.length})
            </h4>
            {pixOrders.length === 0 ? (
              <div style={{ fontSize: '0.78rem', color: '#a1a1aa' }}>Nenhum pedido Pix gerado pelos alunos ainda.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {pixOrders.map((ord) => (
                  <div key={ord.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', padding: '0.68rem 0.85rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: ord.status === 'paid' ? '1px solid rgba(34,197,94,0.4)' : '1px solid rgba(245,158,11,0.4)' }}>
                    <div>
                      <div style={{ fontWeight: 900, color: '#ffffff', fontSize: '0.85rem' }}>
                        {ord.user_name} • <span style={{ color: '#4ade80' }}>{formatBrlFromCents(ord.amount_cents)}</span>{' '}
                        <code style={{ fontSize: '0.72rem', color: '#e2c396' }}>({ord.id})</code>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                        Plano: {ord.plan_type} • Status: <strong style={{ color: ord.status === 'paid' ? '#4ade80' : '#fbbf24' }}>{ord.status.toUpperCase()}</strong> • {new Date(ord.created_at).toLocaleString('pt-BR')}
                      </div>
                    </div>
                    {ord.status !== 'paid' && (
                      <button
                        onClick={async () => {
                          sound.playLevelUp();
                          await markPixOrderPaid(ord.id);
                          if (ord.plan_type === 'matricula_completa') {
                            await convertTrialToFullStudent(ord.user_name, true);
                            await grantBase35UpdateAccess(ord.user_name);
                            await grantScheduleAccess(ord.user_name);
                          } else if (ord.plan_type === 'atualizacao_base35') {
                            await grantBase35UpdateAccess(ord.user_name);
                          } else {
                            await grantScheduleAccess(ord.user_name);
                          }
                          await recordFinancialPayment({
                            userName: ord.user_name,
                            planType: ord.plan_type,
                            amountReais: ord.amount_cents / 100,
                            notes: `Confirmação Pix App • Pedido ${ord.id}`
                          });
                          setPixOrders((prev) => prev.map((x) => (x.id === ord.id ? { ...x, status: 'paid' } : x)));
                          fetchFinancialPayments().then(setPayments).catch(() => {});
                          onNotify?.(`Pix ${ord.id} confirmado! Acesso de ${ord.user_name} liberado e receita lançada no Financeiro!`);
                        }}
                        style={{ padding: '0.45rem 0.85rem', borderRadius: '8px', background: 'linear-gradient(135deg, #22c55e, #15803d)', border: 'none', color: '#ffffff', fontWeight: 900, fontSize: '0.74rem', cursor: 'pointer' }}
                      >
                        ✅ Confirmar Pix & Liberar Aluno
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
