import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Shield, 
  ShieldCheck, 
  ShieldAlert, 
  Users, 
  UserCheck, 
  UserX, 
  Ban, 
  KeyRound, 
  Lock, 
  Unlock,
  RefreshCw, 
  CheckCircle2, 
  Search, 
  ArrowLeft, 
  Trash2, 
  Sparkles, 
  Clock, 
  Eye, 
  EyeOff,
  Filter,
  DollarSign,
  AlertTriangle,
  Smartphone,
  UserPlus,
  Download,
  Upload,
  Copy,
  Check,
  Calendar,
  MessageSquare,
  MapPin,
  Activity,
  FileText,
  Send,
  PhoneCall,
  Trophy,
  Award,
  Gift,
  Flag
} from 'lucide-react';
import { PelotaoCompetitionView } from './PelotaoCompetitionView';
import { CommanderGrowthHub } from './CommanderGrowthHub';
import { CommanderQuestionReportsBox } from './CommanderQuestionReportsBox';
import { fetchAllQuestionReportsForCommander, QUESTION_REPORTS_EVENT } from '../utils/studyProFeatures';
import { 
  fetchRegistryFromCloud, 
  approveUserAccess, 
  rejectUserAccess, 
  resetUserToDefaultPass,
  deleteUserPermanently,
  setMasterUserPassword,
  registerStudentByCommander,
  unbindUserDevice,
  getAuthorizedDevicesList,
  MAX_AUTHORIZED_DEVICES,
  saveLocalUsersRegistry,
  getLocalUsersRegistry,
  pushRegistryToCloud,
  normalizeUserName,
  formatCpf,
  normalizeCpf,
  isMasterUser,
  grantScheduleAccess,
  revokeScheduleAccess,
  grantBase35UpdateAccess,
  revokeBase35UpdateAccess,
  convertTrialToFullStudent,
  computeTrialStatus,
  getLocalBase35UpdateConfig,
  fetchBase35UpdateConfigFromCloud,
  saveBase35UpdateConfig,
  clearActiveSession,
  fetchSupportRequests,
  updateSupportRequestStatus,
  type UserAccessRecord,
  type StudentSupportRequest,
  type Base35UpdateConfig
} from '../utils/authManager';
import { sound } from '../utils/sound';
import {
  fetchAllLiveTelemetry,
  formatStudyDuration,
  formatLastSeen,
  getLocalTodayDate,
  isUserOnlineNow,
  type LiveStudentTelemetryWithPresence
} from '../utils/platformTracker';
import { PmpeBrasaoLogo } from './PmpeBrasaoLogo';

interface CommanderDashboardViewProps {
  onBackToApp: () => void;
  onRefreshPendingCount?: () => void;
  onOpenInvestorPitch?: () => void;
}

export const CommanderDashboardView: React.FC<CommanderDashboardViewProps> = ({
  onBackToApp,
  onRefreshPendingCount,
  onOpenInvestorPitch,
}) => {
  const [users, setUsers] = useState<Record<string, UserAccessRecord>>(() => getLocalUsersRegistry());
  const [liveTelemetryMap, setLiveTelemetryMap] = useState<Record<string, LiveStudentTelemetryWithPresence>>({});
  const [lastLiveSyncLabel, setLastLiveSyncLabel] = useState<string>('Agora');
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'rejected' | 'base35_paid' | 'base35_pending' | 'trial'>('all');
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);
  const [processingUserKey, setProcessingUserKey] = useState<string | null>(null);
  const [deleteConfirmKey, setDeleteConfirmKey] = useState<string | null>(null);
  const [selectedReportUser, setSelectedReportUser] = useState<UserAccessRecord | null>(null);

  // Configuração da Trava de Atualização Paga BASE 35 (sincronizada na nuvem)
  const [base35Config, setBase35Config] = useState<Base35UpdateConfig>(() => getLocalBase35UpdateConfig());
  const [isSavingBase35Config, setIsSavingBase35Config] = useState(false);

  // Cadastro de Novo Aluno pelo Comandante Gean
  const [showAddStudentSection, setShowAddStudentSection] = useState(false);
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentPass, setNewStudentPass] = useState('PMPE2026');
  const [newStudentGrantBase35, setNewStudentGrantBase35] = useState(true);
  const [isAddingStudent, setIsAddingStudent] = useState(false);
  const [addStudentError, setAddStudentError] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Aba ativa: Gestão do Efetivo, Central de Vendas/Alertas/Chaves/Supabase, Caixa de Pedidos ou Caixa de Erros nas Questões
  const [activeViewTab, setActiveViewTab] = useState<'efetivo' | 'growth' | 'pedidos' | 'erros'>('efetivo');
  const [supportRequests, setSupportRequests] = useState<StudentSupportRequest[]>([]);
  const [isLoadingRequests, setIsLoadingRequests] = useState(false);
  const [openQuestionReportsCount, setOpenQuestionReportsCount] = useState(0);

  // Alteração de Senha Master
  const [showMasterPassSection, setShowMasterPassSection] = useState(false);
  const [newMasterPass, setNewMasterPass] = useState('');
  const [confirmMasterPass, setConfirmMasterPass] = useState('');
  const [showPassText, setShowPassText] = useState(false);
  const [masterPassError, setMasterPassError] = useState('');
  const [isSavingMasterPass, setIsSavingMasterPass] = useState(false);
  const [isCompetitionOpen, setIsCompetitionOpen] = useState(false);

  const loadData = async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const [registry, liveMap, cloudCfg] = await Promise.all([
        fetchRegistryFromCloud(),
        fetchAllLiveTelemetry(),
        fetchBase35UpdateConfigFromCloud()
      ]);
      setUsers(registry);
      setLiveTelemetryMap(liveMap);
      if (!silent) {
        setBase35Config(cloudCfg);
      }
      setLastLiveSyncLabel(
        new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
      onRefreshPendingCount?.();
      if (!silent) {
        loadSupportRequests();
      }
      fetchAllQuestionReportsForCommander()
        .then((rows) => setOpenQuestionReportsCount(rows.filter((r) => r.status === 'open').length))
        .catch(() => {});
    } catch {
      // mantém estado atual em caso de instabilidade
    } finally {
      if (!silent) setIsLoading(false);
    }
  };

  const loadSupportRequests = async () => {
    setIsLoadingRequests(true);
    try {
      const list = await fetchSupportRequests();
      setSupportRequests(list);
    } catch {} finally {
      setIsLoadingRequests(false);
    }
  };

  useEffect(() => {
    const syncReportsCount = () => {
      fetchAllQuestionReportsForCommander()
        .then((rows) => setOpenQuestionReportsCount(rows.filter((r) => r.status === 'open').length))
        .catch(() => {});
    };
    window.addEventListener(QUESTION_REPORTS_EVENT, syncReportsCount);
    return () => window.removeEventListener(QUESTION_REPORTS_EVENT, syncReportsCount);
  }, []);

  useEffect(() => {
    loadData(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Atualização automática EM TEMPO REAL dos números e tempo online dos alunos a cada 8s
    const liveInterval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        loadData(true);
      }
    }, 8000);

    return () => clearInterval(liveInterval);
  }, []);

  const showFeedback = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  // Reativar / Aprovar Acesso
  const handleApprove = async (userKey: string, displayName: string) => {
    sound.playLevelUp();
    setProcessingUserKey(userKey);

    setUsers((prev) => ({
      ...prev,
      [userKey]: {
        ...prev[userKey],
        status: 'approved',
        approvedAt: new Date().toISOString(),
      }
    }));
    showFeedback(`✅ Acesso do guerreiro "${displayName}" foi ATIVADO com sucesso!`);
    onRefreshPendingCount?.();

    try {
      await approveUserAccess(userKey);
    } catch (err) {
      console.error('Erro ao reativar:', err);
    } finally {
      setProcessingUserKey(null);
    }
  };

  // Cancelar / Bloquear Acesso do Aluno
  const handleReject = async (userKey: string, displayName: string) => {
    sound.playError();
    setProcessingUserKey(userKey);

    setUsers((prev) => ({
      ...prev,
      [userKey]: {
        ...prev[userKey],
        status: 'rejected',
      }
    }));
    showFeedback(`🚫 Acesso de "${displayName}" CANCELADO / BLOQUEADO! Ele não conseguirá mais logar.`);
    onRefreshPendingCount?.();

    try {
      await rejectUserAccess(userKey);
    } catch (err) {
      console.error('Erro ao bloquear:', err);
    } finally {
      setProcessingUserKey(null);
    }
  };

  // Resetar Senha do Aluno para o Padrão PMPE2026
  const handleResetPassword = async (userKey: string, displayName: string) => {
    sound.playClick();
    setProcessingUserKey(userKey);
    const ok = await resetUserToDefaultPass(userKey);
    setProcessingUserKey(null);

    if (ok) {
      showFeedback(`🔑 Senha do aluno "${displayName}" redefinida para: PMPE2026`);
    } else {
      showFeedback(`❌ Não foi possível resetar a senha no momento.`);
    }
  };

  // Excluir Definitivamente o Aluno
  const handleDeleteUser = async (userKey: string, displayName: string) => {
    sound.playClick();
    setProcessingUserKey(userKey);
    await deleteUserPermanently(userKey);

    setUsers((prev) => {
      const next = { ...prev };
      delete next[userKey];
      return next;
    });

    setDeleteConfirmKey(null);
    setProcessingUserKey(null);
    showFeedback(`🗑️ Cadastro do aluno "${displayName}" removido definitivamente do sistema.`);
    onRefreshPendingCount?.();
  };

  // Cadastrar Novo Aluno pelo Comandante Gean
  const handleRegisterStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddStudentError('');

    const cleanName = newStudentName.trim();
    const cleanPass = newStudentPass.trim();

    if (!cleanName || cleanName.length < 2) {
      sound.playError();
      setAddStudentError('Informe o nome do aluno com pelo menos 2 caracteres.');
      return;
    }

    if (!cleanPass || cleanPass.length < 4) {
      sound.playError();
      setAddStudentError('A senha de acesso deve ter no mínimo 4 caracteres.');
      return;
    }

    setIsAddingStudent(true);
    try {
      const res = await registerStudentByCommander(cleanName, cleanPass, newStudentGrantBase35);
      if (res.success && res.userRecord) {
        sound.playLevelUp();
        const userKey = normalizeUserName(cleanName);
        setUsers((prev) => ({
          ...prev,
          [userKey]: res.userRecord!
        }));
        showFeedback(`🎖️ Aluno "${cleanName}" matriculado! Login: "${cleanName}" | Senha: "${cleanPass}" | ${newStudentGrantBase35 ? '⭐ BASE 35 Liberada' : '🔒 Sem Atualização BASE 35'}`);
        setNewStudentName('');
        setNewStudentPass('PMPE2026');
        setNewStudentGrantBase35(true);
        setShowAddStudentSection(false);
        onRefreshPendingCount?.();
      } else {
        sound.playError();
        setAddStudentError(res.message);
      }
    } catch {
      sound.playError();
      setAddStudentError('Falha ao cadastrar aluno na nuvem.');
    } finally {
      setIsAddingStudent(false);
    }
  };

  // Desvincular Aparelho do Aluno (Permite conectar novo celular)
  const handleUnbindDevice = async (userKey: string, displayName: string) => {
    sound.playClick();
    setProcessingUserKey(userKey);
    const ok = await unbindUserDevice(userKey);
    setProcessingUserKey(null);

    if (ok) {
      sound.playSuccess();
      await clearActiveSession(displayName);
      setUsers((prev) => {
        const u = prev[userKey];
        if (!u) return prev;
        return {
          ...prev,
          [userKey]: {
            ...u,
            boundDeviceId: undefined,
            boundDeviceName: undefined,
            boundAt: undefined,
            boundDevices: undefined
          }
        };
      });
      showFeedback(`🔓 Aparelhos de "${displayName}" desvinculados com sucesso (0/${MAX_AUTHORIZED_DEVICES})! O aluno poderá conectar em até ${MAX_AUTHORIZED_DEVICES} novos aparelhos.`);
    } else {
      showFeedback(`❌ Não foi possível desvincular o aparelho no momento.`);
    }
  };

  // Liberar / Revogar Cronograma VIP (R$ 4,00)
  const handleToggleScheduleAccess = async (userKey: string, displayName: string, grant: boolean) => {
    sound.playClick();
    setProcessingUserKey(userKey);
    setUsers((prev) => {
      const u = prev[userKey];
      if (!u) return prev;
      return {
        ...prev,
        [userKey]: {
          ...u,
          hasScheduleAccess: grant
        }
      };
    });

    if (grant) {
      sound.playLevelUp();
      showFeedback(`🎉 Cronograma de Estudos VIP liberado para "${displayName}"!`);
      await grantScheduleAccess(userKey);
    } else {
      showFeedback(`🔒 Acesso ao Cronograma VIP revogado para "${displayName}".`);
      await revokeScheduleAccess(userKey);
    }
    setProcessingUserKey(null);
  };

  // Efetivar Matrícula Completa de Aluno do Teste Grátis de 2 Dias (após pagamento via WhatsApp)
  const handleConvertTrialToPaid = async (userKey: string, displayName: string) => {
    sound.playLevelUp();
    setProcessingUserKey(userKey);
    const nowIso = new Date().toISOString();
    setUsers((prev) => {
      const u = prev[userKey];
      if (!u) return prev;
      return {
        ...prev,
        [userKey]: {
          ...u,
          status: 'approved',
          isTrial: false,
          trialExpiresAt: undefined,
          convertedFromTrialAt: nowIso,
          hasBase35Update: true,
          base35UpdatedAt: nowIso
        }
      };
    });
    showFeedback(`🎖️ Matrícula Completa BASE 35 EFETIVADA para "${displayName}"! O acesso total destrava em segundos.`);
    await convertTrialToFullStudent(userKey, true);
    setProcessingUserKey(null);
  };

  // Liberar / Revogar Atualização Paga BASE 35 (pagamento via WhatsApp)
  const handleToggleBase35Update = async (userKey: string, displayName: string, grant: boolean) => {
    sound.playClick();
    setProcessingUserKey(userKey);
    setUsers((prev) => {
      const u = prev[userKey];
      if (!u) return prev;
      return {
        ...prev,
        [userKey]: {
          ...u,
          hasBase35Update: grant,
          base35UpdatedAt: grant ? new Date().toISOString() : u.base35UpdatedAt
        }
      };
    });

    if (grant) {
      sound.playLevelUp();
      showFeedback(`⭐ Atualização BASE 35 LIBERADA na nuvem para "${displayName}"! O acesso destrava em segundos no celular dele.`);
      await grantBase35UpdateAccess(userKey);
    } else {
      sound.playError();
      showFeedback(`🔒 Atualização BASE 35 TRAVADA para "${displayName}" (voltou para a versão anterior).`);
      await revokeBase35UpdateAccess(userKey);
    }
    setProcessingUserKey(null);
  };

  // Salvar configuração global da trava BASE 35 na nuvem
  const handleSaveBase35Config = async () => {
    setIsSavingBase35Config(true);
    sound.playClick();
    try {
      const ok = await saveBase35UpdateConfig(base35Config);
      if (ok) {
        sound.playLevelUp();
        showFeedback(
          `✅ Configuração da Atualização Paga BASE 35 salva na nuvem! Modo ativo: ${
            base35Config.lockMode === 'full' ? 'Bloqueio Total da Versão Nova' : 'Travar só as Novidades'
          }`
        );
      } else {
        sound.playError();
        showFeedback('⚠️ Salvo localmente — verifique a conexão para sincronizar com a nuvem.');
      }
    } finally {
      setIsSavingBase35Config(false);
    }
  };

  // Atualizar Status do Pedido no Canal de Suporte
  const handleUpdateSupportStatus = async (id: string, newStatus: 'pending' | 'resolved') => {
    sound.playClick();
    setSupportRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    await updateSupportRequestStatus(id, newStatus);
    showFeedback(newStatus === 'resolved' ? '✅ Pedido marcado como atendido!' : '⏳ Pedido marcado como pendente.');
  };

  // Exportar Backup de Todos os Alunos (Arquivo JSON)
  const handleExportBackup = () => {
    sound.playClick();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(users, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `backup_alunos_pmpe_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showFeedback('💾 Arquivo de backup dos alunos baixado com sucesso!');
  };

  // Importar / Restaurar Backup de Alunos
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && typeof parsed === 'object') {
          sound.playLevelUp();
          const merged = { ...users, ...parsed };
          setUsers(merged);
          saveLocalUsersRegistry(merged);
          await pushRegistryToCloud(merged);
          showFeedback('📥 Backup de alunos restaurado com sucesso no sistema e na nuvem!');
        }
      } catch {
        sound.playError();
        showFeedback('❌ Arquivo de backup inválido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyCredentials = (userName: string, pass?: string) => {
    sound.playClick();
    const textToCopy = `*ACESSO MILITAR PMPE 2026*\n👤 *Login:* ${userName}\n🔑 *Senha:* ${pass || 'PMPE2026'}\n🔗 *Link Oficial:* https://geangouveia.github.io/missao-pmpe-2026/`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedKey(userName);
    showFeedback(`📋 Credenciais do aluno "${userName}" copiadas para o WhatsApp!`);
    setTimeout(() => setCopiedKey(null), 3000);
  };

  // Salvar Nova Senha Master do Gean
  const handleSaveMasterPass = async () => {
    setMasterPassError('');
    if (!newMasterPass || newMasterPass.trim().length < 4) {
      setMasterPassError('A nova senha deve ter no mínimo 4 caracteres.');
      sound.playError();
      return;
    }
    if (newMasterPass !== confirmMasterPass) {
      setMasterPassError('As senhas digitadas não coincidem.');
      sound.playError();
      return;
    }

    setIsSavingMasterPass(true);
    try {
      const ok = await setMasterUserPassword(newMasterPass.trim());
      if (ok) {
        sound.playLevelUp();
        showFeedback('🔒 Senha Master do Comandante Gean atualizada com sucesso!');
        setNewMasterPass('');
        setConfirmMasterPass('');
        setShowMasterPassSection(false);
      } else {
        setMasterPassError('Erro ao salvar senha na nuvem. Tente novamente.');
        sound.playError();
      }
    } catch {
      setMasterPassError('Falha de conexão com a nuvem.');
      sound.playError();
    } finally {
      setIsSavingMasterPass(false);
    }
  };

  // Filtros dos Alunos (exclui a conta do Comandante Gean da listagem de alunos)
  const studentsOnly = useMemo(() => {
    return Object.values(users).filter((u) => {
      return !isMasterUser(u.name);
    });
  }, [users]);

  const filteredStudents = useMemo(() => {
    return studentsOnly.filter((u) => {
      // Filtro status
      if (filterStatus === 'approved' && u.status === 'rejected') return false;
      if (filterStatus === 'rejected' && u.status !== 'rejected') return false;
      if (filterStatus === 'base35_paid' && u.hasBase35Update !== true) return false;
      if (filterStatus === 'base35_pending' && (u.hasBase35Update === true || u.isTrial)) return false;
      if (filterStatus === 'trial' && !u.isTrial) return false;

      // Filtro busca (nome, CPF ou telefone)
      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase().trim();
      const digitsTerm = normalizeCpf(searchTerm);
      const matchName = u.name.toLowerCase().includes(term);
      const matchCpf = Boolean(digitsTerm && u.cpf && normalizeCpf(u.cpf).includes(digitsTerm));
      const matchPhone = Boolean(digitsTerm && u.phoneNumber && u.phoneNumber.replace(/\D/g, '').includes(digitsTerm));
      return matchName || matchCpf || matchPhone;
    });
  }, [studentsOnly, filterStatus, searchTerm]);

  const approvedCount = studentsOnly.filter(u => u.status !== 'rejected').length;
  const blockedCount = studentsOnly.filter(u => u.status === 'rejected').length;
  const base35PaidCount = studentsOnly.filter(u => u.hasBase35Update === true).length;
  const base35PendingCount = studentsOnly.filter(u => u.hasBase35Update !== true && !u.isTrial).length;
  const trialUsersCount = studentsOnly.filter(u => Boolean(u.isTrial)).length;

  // Helper para consolidar estatísticas em tempo real de qualquer aluno (Live KVdb + AuthRegistry)
  const getStudentLiveStats = (u: UserAccessRecord) => {
    const key = normalizeUserName(u.name);
    const live = liveTelemetryMap[key];
    const lastIso = live?.lastHeartbeatIso || u.lastHeartbeatIso || u.lastActiveTime;
    const isOnline = live ? live.isOnline : isUserOnlineNow(lastIso);
    const questionsToday = Math.max(live?.questionsToday || 0, u.questionsTodayCount || 0);
    const correctToday = Math.max(live?.correctToday || 0, u.correctTodayCount || 0);
    const questionsTotal = Math.max(live?.questionsTotal || 0, u.questionsTotalCount || 0);
    const correctTotal = Math.max(live?.correctTotal || 0, u.correctTotalCount || 0);
    const wrongTotal = Math.max(0, questionsTotal - correctTotal);
    const overallAccuracy = questionsTotal > 0
      ? Math.round((correctTotal / questionsTotal) * 100)
      : (live?.overallAccuracy || u.overallAccuracy || 0);
    const timeTodaySeconds = Math.max(live?.timeTodaySeconds || 0, u.timeTodaySeconds || 0);
    const totalTimeSeconds = Math.max(timeTodaySeconds, live?.totalTimeSeconds || 0, u.totalTimeSeconds || 0);
    const currentActivity = live?.currentActivity || u.currentActivity || 'Menu Principal';
    const subjectStats = live?.subjectStats || {};
    const sessionLogs = live?.sessionLogs || [];
    const moduleTimeSeconds = live?.moduleTimeSeconds || {};
    const totalLoginsCount = Math.max(live?.totalLoginsCount || 0, sessionLogs.length);
    const todayLocal = getLocalTodayDate();
    const lastLocalDate = lastIso ? getLocalTodayDate(new Date(lastIso)) : '';
    const accessedToday = isOnline || lastLocalDate === todayLocal || questionsToday > 0 || timeTodaySeconds > 0;

    return {
      isOnline,
      lastSeenLabel: formatLastSeen(lastIso),
      lastIso,
      accessedToday,
      questionsToday,
      correctToday,
      questionsTotal,
      correctTotal,
      wrongTotal,
      overallAccuracy,
      timeTodaySeconds,
      totalTimeSeconds,
      currentActivity,
      subjectStats,
      sessionLogs,
      moduleTimeSeconds,
      totalLoginsCount
    };
  };

  // KPIs agregados em tempo real de TODO o Pelotão BASE 35
  const liveCohortTotals = useMemo(() => {
    let onlineNow = 0;
    let questionsToday = 0;
    let questionsTotal = 0;
    let correctTotal = 0;
    let timeTodaySeconds = 0;
    let totalTimeSeconds = 0;

    for (const st of studentsOnly) {
      const m = getStudentLiveStats(st);
      if (m.isOnline) onlineNow += 1;
      questionsToday += m.questionsToday;
      questionsTotal += m.questionsTotal;
      correctTotal += m.correctTotal;
      timeTodaySeconds += m.timeTodaySeconds;
      totalTimeSeconds += m.totalTimeSeconds;
    }

    return {
      onlineNow,
      questionsToday,
      questionsTotal,
      correctTotal,
      avgAccuracy: questionsTotal > 0 ? Math.round((correctTotal / questionsTotal) * 100) : 0,
      timeTodaySeconds,
      totalTimeSeconds
    };
  }, [studentsOnly, liveTelemetryMap]);

  // TELA DEDICADA DE COMPETIÇÃO E PREMIAÇÃO (PÁGINA INTEIRA)
  if (isCompetitionOpen) {
    return (
      <PelotaoCompetitionView
        onBackToApp={() => {
          setIsCompetitionOpen(false);
          loadData();
        }}
        currentUser="Soldado Gean"
      />
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at top, #15161b 0%, #090a0d 55%, #050507 100%)',
      color: '#f5f6f8',
      paddingBottom: '4rem'
    }}>
      {/* BARRA SUPERIOR DE COMANDO BASE 35 */}
      <header style={{
        background: 'linear-gradient(180deg, rgba(18, 19, 24, 0.98) 0%, rgba(10, 11, 14, 0.99) 100%)',
        borderBottom: '1px solid rgba(201, 162, 107, 0.35)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backdropFilter: 'blur(12px)',
        boxShadow: '0 6px 24px rgba(0, 0, 0, 0.72)'
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '1rem 1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Lado Esquerdo: Voltar & Título */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => {
                sound.playClick();
                onBackToApp();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.6rem 1.15rem',
                borderRadius: '12px',
                background: 'rgba(197, 202, 210, 0.08)',
                border: '1px solid rgba(201, 162, 107, 0.3)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '0.86rem',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              title="Voltar ao simulador e às questões"
            >
              <ArrowLeft size={18} />
              <span>Voltar ao Treinamento</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <PmpeBrasaoLogo size={42} showText={false} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: '0.68rem',
                    padding: '0.15rem 0.6rem',
                    borderRadius: '999px',
                    background: 'linear-gradient(90deg, #946f40, #c9a26b)',
                    color: '#080809',
                    fontWeight: 900,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase'
                  }}>
                    BASE 35 • COMANDANTE GEAN
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.74rem', color: '#4ade80', fontWeight: 800 }}>
                    <span className="live-pulse-dot" style={{ width: '7px', height: '7px' }} />
                    AO VIVO ({lastLiveSyncLabel})
                  </span>
                </div>
                <h1 style={{
                  margin: '0.2rem 0 0',
                  fontSize: '1.35rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Shield color="#c9a26b" size={22} />
                  Sala de Comando & Telemetria em Tempo Real
                </h1>
              </div>
            </div>
          </div>

          {/* Lado Direito: Ações */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            {onOpenInvestorPitch && (
              <button
                onClick={() => {
                  sound.playLevelUp();
                  onOpenInvestorPitch();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.6rem 1.15rem',
                  borderRadius: '12px',
                  background: 'rgba(197, 202, 210, 0.1)',
                  border: '1px solid rgba(197, 202, 210, 0.35)',
                  color: '#e5e7eb',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
                title="Abrir Apresentação Interativa para Investidores 2026"
              >
                <Award size={16} color="#c5cad2" />
                <span>Pitch Investidores</span>
              </button>
            )}

            <button
              onClick={() => {
                sound.playClick();
                loadData(false);
              }}
              disabled={isLoading}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.6rem 1rem',
                borderRadius: '12px',
                background: 'rgba(201, 162, 107, 0.14)',
                border: '1px solid rgba(201, 162, 107, 0.42)',
                color: '#e2c396',
                fontWeight: 800,
                fontSize: '0.84rem',
                cursor: 'pointer'
              }}
              title="Atualizar dados agora (atualização automática a cada 8s)"
            >
              <RefreshCw size={15} className={isLoading ? 'animate-spin' : ''} />
              <span>{isLoading ? 'Sincronizando...' : 'Atualizar Agora'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL (TELA COMPLETA) */}
      <main style={{
        maxWidth: '1240px',
        margin: '1.5rem auto 0',
        padding: '0 1.25rem'
      }}>
        {/* MENSAGEM DE SUCESSO FLUTUANTE */}
        {actionSuccessMsg && (
          <div style={{
            background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.92) 0%, rgba(5, 150, 105, 0.96) 100%)',
            color: '#ffffff',
            padding: '1rem 1.5rem',
            borderRadius: '14px',
            marginBottom: '1.5rem',
            boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            fontWeight: 800,
            fontSize: '0.95rem'
          }}>
            <Sparkles size={20} />
            <span>{actionSuccessMsg}</span>
          </div>
        )}

        {/* CARDS DE TELEMETRIA AO VIVO DO EFETIVO (KPIs EM TEMPO REAL) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}>
          {/* Card 1: Online Agora */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(20, 22, 27, 0.96) 0%, rgba(11, 12, 15, 0.98) 100%)',
            padding: '1.2rem 1.35rem',
            borderRadius: '16px',
            border: '1px solid rgba(34, 197, 94, 0.45)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.55)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.74rem', color: '#86efac', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Online Agora
              </span>
              <span className="live-pulse-dot" />
            </div>
            <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#4ade80', margin: '0.25rem 0' }}>
              {liveCohortTotals.onlineNow} <span style={{ fontSize: '0.9rem', color: '#9ca3af', fontWeight: 600 }}>/ {approvedCount} ativos</span>
            </div>
            <div style={{ fontSize: '0.74rem', color: '#9ca3af' }}>
              {studentsOnly.length} matriculados • {blockedCount} bloqueados
            </div>
          </div>

          {/* Card 2: Questões Hoje & Geral */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(20, 22, 27, 0.96) 0%, rgba(11, 12, 15, 0.98) 100%)',
            padding: '1.2rem 1.35rem',
            borderRadius: '16px',
            border: '1px solid rgba(201, 162, 107, 0.35)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.55)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.74rem', color: '#e2c396', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Questões do Pelotão
              </span>
              <Users size={18} color="#c9a26b" />
            </div>
            <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#ffffff', margin: '0.25rem 0' }}>
              {liveCohortTotals.questionsToday} <span style={{ fontSize: '0.9rem', color: '#c9a26b', fontWeight: 700 }}>hoje</span>
            </div>
            <div style={{ fontSize: '0.74rem', color: '#9ca3af' }}>
              Acumulado geral: <strong style={{ color: '#e5e7eb' }}>{liveCohortTotals.questionsTotal}</strong> questões
            </div>
          </div>

          {/* Card 3: Taxa Média de Acertos */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(20, 22, 27, 0.96) 0%, rgba(11, 12, 15, 0.98) 100%)',
            padding: '1.2rem 1.35rem',
            borderRadius: '16px',
            border: '1px solid rgba(201, 162, 107, 0.35)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.55)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.74rem', color: '#e2c396', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Acertos Médios (Ao Vivo)
              </span>
              <CheckCircle2 size={18} color="#34d399" />
            </div>
            <div style={{ fontSize: '2.1rem', fontWeight: 900, color: liveCohortTotals.avgAccuracy >= 70 ? '#34d399' : '#e2c396', margin: '0.25rem 0' }}>
              {liveCohortTotals.avgAccuracy}%
            </div>
            <div style={{ fontSize: '0.74rem', color: '#9ca3af' }}>
              {liveCohortTotals.correctTotal} acertos de {liveCohortTotals.questionsTotal} respostas
            </div>
          </div>

          {/* Card 4: Tempo na Plataforma */}
          <div style={{
            background: 'linear-gradient(145deg, rgba(20, 22, 27, 0.96) 0%, rgba(11, 12, 15, 0.98) 100%)',
            padding: '1.2rem 1.35rem',
            borderRadius: '16px',
            border: '1px solid rgba(197, 202, 210, 0.25)',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.55)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.74rem', color: '#c5cad2', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Tempo na Plataforma
              </span>
              <Clock size={18} color="#c9a26b" />
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 900, color: '#ffffff', margin: '0.25rem 0', fontFamily: 'var(--font-mono)' }}>
              {formatStudyDuration(liveCohortTotals.timeTodaySeconds)}
            </div>
            <div style={{ fontSize: '0.74rem', color: '#9ca3af' }}>
              Hoje • Total pelotão: <strong style={{ color: '#e2c396' }}>{formatStudyDuration(liveCohortTotals.totalTimeSeconds)}</strong>
            </div>
          </div>
        </div>

        {/* CONTROLE DA ATUALIZAÇÃO PAGA BASE 35 (LIBERAÇÃO VIA WHATSAPP) */}
        <section style={{
          background: 'linear-gradient(135deg, rgba(26, 21, 14, 0.96) 0%, rgba(12, 13, 18, 0.99) 100%)',
          borderRadius: '18px',
          border: '1.5px solid rgba(201, 162, 107, 0.52)',
          padding: '1.3rem 1.5rem',
          marginBottom: '1.5rem',
          boxShadow: '0 8px 26px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '13px',
                background: 'linear-gradient(135deg, #c9a26b, #8a6539)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#07080a',
                boxShadow: '0 0 16px rgba(201, 162, 107, 0.35)'
              }}>
                <Lock size={21} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.08rem', fontWeight: 900, color: '#ffffff' }}>
                    Controle de Atualização Paga BASE 35 (WhatsApp)
                  </span>
                  <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.55rem', borderRadius: '6px', background: 'rgba(34, 197, 94, 0.2)', border: '1px solid rgba(34, 197, 94, 0.5)', color: '#86efac', fontWeight: 900 }}>
                    ⭐ {base35PaidCount} Liberados
                  </span>
                  <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.55rem', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.18)', border: '1px solid rgba(239, 68, 68, 0.45)', color: '#fca5a5', fontWeight: 900 }}>
                    🔒 {base35PendingCount} Sem Atualização
                  </span>
                  <span style={{ fontSize: '0.68rem', padding: '0.15rem 0.55rem', borderRadius: '6px', background: 'rgba(56, 189, 248, 0.18)', border: '1px solid rgba(56, 189, 248, 0.48)', color: '#7dd3fc', fontWeight: 900 }}>
                    🎁 {trialUsersCount} Teste 2 Dias
                  </span>
                </div>
                <div style={{ fontSize: '0.79rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                  Alunos antigos já matriculados começam <strong>TRAVADOS</strong> nesta atualização. Só libera quando eles pagarem no seu WhatsApp e você clicar em <strong>"Liberar BASE 35"</strong> no nome do aluno abaixo.
                </div>
              </div>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '0.85rem',
            alignItems: 'end',
            background: 'rgba(0, 0, 0, 0.32)',
            padding: '1rem',
            borderRadius: '13px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.73rem', color: '#e2c396', fontWeight: 900, marginBottom: '0.35rem', textTransform: 'uppercase' }}>
                Modo da Trava para Quem Não Pagou:
              </label>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setBase35Config((prev) => ({ ...prev, lockMode: 'features' }));
                  }}
                  style={{
                    flex: 1,
                    padding: '0.55rem 0.6rem',
                    borderRadius: '9px',
                    background: base35Config.lockMode === 'features' ? 'rgba(201, 162, 107, 0.25)' : 'rgba(255,255,255,0.04)',
                    border: base35Config.lockMode === 'features' ? '1.5px solid #e2c396' : '1px solid rgba(255,255,255,0.12)',
                    color: base35Config.lockMode === 'features' ? '#ffffff' : '#94a3b8',
                    fontSize: '0.74rem',
                    fontWeight: 900,
                    cursor: 'pointer'
                  }}
                >
                  🔓 Travar só Novidades
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setBase35Config((prev) => ({ ...prev, lockMode: 'full' }));
                  }}
                  style={{
                    flex: 1,
                    padding: '0.55rem 0.6rem',
                    borderRadius: '9px',
                    background: base35Config.lockMode === 'full' ? 'rgba(220, 38, 38, 0.28)' : 'rgba(255,255,255,0.04)',
                    border: base35Config.lockMode === 'full' ? '1.5px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
                    color: base35Config.lockMode === 'full' ? '#ffffff' : '#94a3b8',
                    fontSize: '0.74rem',
                    fontWeight: 900,
                    cursor: 'pointer'
                  }}
                >
                  🔒 Bloqueio Total
                </button>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.73rem', color: '#e2c396', fontWeight: 900, marginBottom: '0.35rem', textTransform: 'uppercase' }}>
                Seu WhatsApp (com 55 + DDD):
              </label>
              <input
                type="text"
                value={base35Config.whatsappNumber}
                onChange={(e) => setBase35Config((prev) => ({ ...prev, whatsappNumber: e.target.value }))}
                placeholder="5581987960927"
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '9px',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1px solid rgba(201, 162, 107, 0.4)',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.73rem', color: '#e2c396', fontWeight: 900, marginBottom: '0.35rem', textTransform: 'uppercase' }}>
                Valor na Tela (Opcional):
              </label>
              <input
                type="text"
                value={base35Config.updatePriceLabel}
                onChange={(e) => setBase35Config((prev) => ({ ...prev, updatePriceLabel: e.target.value }))}
                placeholder="Ex: R$ 19,90 (ou vazio)"
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '9px',
                  background: 'rgba(0,0,0,0.55)',
                  border: '1px solid rgba(201, 162, 107, 0.4)',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.73rem', color: '#e2c396', fontWeight: 900, marginBottom: '0.35rem', textTransform: 'uppercase' }}>
                Cadastro Teste Grátis (2 Dias):
              </label>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  setBase35Config((prev) => ({ ...prev, trialEnabled: prev.trialEnabled === false ? true : false }));
                }}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem',
                  borderRadius: '9px',
                  background: base35Config.trialEnabled !== false ? 'rgba(34, 197, 94, 0.22)' : 'rgba(239, 68, 68, 0.2)',
                  border: base35Config.trialEnabled !== false ? '1.5px solid #22c55e' : '1.5px solid #ef4444',
                  color: base35Config.trialEnabled !== false ? '#86efac' : '#fca5a5',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  cursor: 'pointer'
                }}
              >
                {base35Config.trialEnabled !== false ? '🎁 ATIVO (48h Degustação)' : '🚫 PAUSADO (Somente Matriculados)'}
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={handleSaveBase35Config}
                disabled={isSavingBase35Config}
                style={{
                  width: '100%',
                  padding: '0.6rem 1rem',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #22c55e, #15803d)',
                  border: '1px solid #4ade80',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(34, 197, 94, 0.3)'
                }}
              >
                {isSavingBase35Config ? 'Salvando...' : '💾 Salvar Configuração'}
              </button>
            </div>
          </div>
        </section>

        {/* SEGURANÇA DA CONTA TITULAR DO COMANDANTE GEAN */}
        <section style={{
          background: 'linear-gradient(135deg, rgba(23, 21, 19, 0.94) 0%, rgba(11, 12, 14, 0.98) 100%)',
          borderRadius: '18px',
          border: '1px solid rgba(201, 162, 107, 0.4)',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.4)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #b45309, #c9a26b)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(201, 162, 107, 0.4)'
              }}>
                <KeyRound size={22} color="#ffffff" />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
                    Segurança da Conta Titular (Comandante Gean)
                  </span>
                  <span style={{
                    fontSize: '0.66rem',
                    padding: '0.15rem 0.55rem',
                    borderRadius: '4px',
                    background: '#15803d',
                    color: '#ffffff',
                    fontWeight: 900
                  }}>
                    CONECTADO & BLINDADO
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#e2c396', marginTop: '0.15rem' }}>
                  Altere e defina sua senha exclusiva de Comandante a qualquer momento com salvamento em nuvem.
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                setShowMasterPassSection(!showMasterPassSection);
              }}
              style={{
                padding: '0.65rem 1.25rem',
                borderRadius: '10px',
                background: showMasterPassSection ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #d97706, #b45309)',
                border: '1px solid #c9a26b',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                boxShadow: showMasterPassSection ? 'none' : '0 0 15px rgba(201, 162, 107, 0.35)'
              }}
            >
              <KeyRound size={16} />
              <span>{showMasterPassSection ? 'Fechar Alteração' : '🔑 Alterar Minha Senha Master'}</span>
            </button>
          </div>

          {/* FORMULÁRIO DE ALTERAÇÃO DA SENHA MASTER */}
          {showMasterPassSection && (
            <div style={{
              marginTop: '1.25rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(201, 162, 107, 0.25)',
              background: 'rgba(0, 0, 0, 0.3)',
              padding: '1.25rem',
              borderRadius: '14px'
            }}>
              <h4 style={{ margin: '0 0 0.5rem', fontSize: '0.96rem', fontWeight: 900, color: '#fef3c7' }}>
                Definir Nova Senha Master para a Conta Gean:
              </h4>
              <p style={{ margin: '0 0 1rem', fontSize: '0.78rem', color: '#cbd5e1' }}>
                Essa senha será salva tanto no seu navegador quanto na nuvem. Apenas você terá acesso ao Painel de Comando.
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1rem',
                alignItems: 'flex-start'
              }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: '#e2c396', fontWeight: 800, marginBottom: '0.35rem' }}>
                    Nova Senha Master:
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassText ? 'text' : 'password'}
                      value={newMasterPass}
                      onChange={(e) => setNewMasterPass(e.target.value)}
                      placeholder="Mínimo 4 caracteres..."
                      style={{
                        width: '100%',
                        padding: '0.65rem 2.5rem 0.65rem 0.85rem',
                        borderRadius: '10px',
                        background: 'rgba(0, 0, 0, 0.6)',
                        border: '1px solid rgba(201, 162, 107, 0.4)',
                        color: '#ffffff',
                        fontSize: '0.9rem',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassText(!showPassText)}
                      style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        color: '#94a3b8',
                        cursor: 'pointer'
                      }}
                    >
                      {showPassText ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.76rem', color: '#e2c396', fontWeight: 800, marginBottom: '0.35rem' }}>
                    Confirmar Nova Senha:
                  </label>
                  <input
                    type={showPassText ? 'text' : 'password'}
                    value={confirmMasterPass}
                    onChange={(e) => setConfirmMasterPass(e.target.value)}
                    placeholder="Repita a nova senha..."
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '10px',
                      background: 'rgba(0, 0, 0, 0.6)',
                      border: '1px solid rgba(201, 162, 107, 0.4)',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ alignSelf: 'flex-end' }}>
                  <button
                    onClick={handleSaveMasterPass}
                    disabled={isSavingMasterPass}
                    style={{
                      width: '100%',
                      padding: '0.65rem 1.25rem',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #16a34a, #15803d)',
                      border: '1px solid #22c55e',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.86rem',
                      cursor: 'pointer',
                      boxShadow: '0 0 15px rgba(34, 197, 94, 0.35)'
                    }}
                  >
                    {isSavingMasterPass ? 'Salvando na Nuvem...' : '💾 Salvar Nova Senha'}
                  </button>
                </div>
              </div>

              {masterPassError && (
                <div style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: 800, marginTop: '0.65rem' }}>
                  ⚠️ {masterPassError}
                </div>
              )}
            </div>
          )}
        </section>

        {/* NAVEGAÇÃO DE ABAS DO COMANDANTE */}
        <div style={{
          display: 'flex',
          gap: '0.75rem',
          marginBottom: '1.5rem',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={() => {
              sound.playClick();
              setActiveViewTab('efetivo');
            }}
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '14px',
              background: activeViewTab === 'efetivo' 
                ? 'linear-gradient(135deg, #16a34a, #15803d)' 
                : 'rgba(255, 255, 255, 0.05)',
              border: activeViewTab === 'efetivo' ? '1px solid #22c55e' : '1px solid rgba(255, 255, 255, 0.12)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: activeViewTab === 'efetivo' ? '0 0 20px rgba(34, 197, 94, 0.35)' : 'none'
            }}
          >
            <Users size={18} />
            <span>Gestão do Efetivo ({studentsOnly.length})</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveViewTab('growth');
            }}
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '14px',
              background: activeViewTab === 'growth'
                ? 'linear-gradient(135deg, #c9a26b, #8f6b3a)'
                : 'rgba(255, 255, 255, 0.05)',
              border: activeViewTab === 'growth' ? '1px solid #e2c396' : '1px solid rgba(201, 162, 107, 0.35)',
              color: activeViewTab === 'growth' ? '#090a0d' : '#fde68a',
              fontWeight: 900,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: activeViewTab === 'growth' ? '0 0 20px rgba(201, 162, 107, 0.4)' : 'none'
            }}
          >
            <Sparkles size={18} />
            <span>Alertas, Chaves VIP, Ordens & Supabase</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveViewTab('pedidos');
              loadSupportRequests();
            }}
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '14px',
              background: activeViewTab === 'pedidos' 
                ? 'linear-gradient(135deg, #0284c7, #0369a1)' 
                : 'rgba(255, 255, 255, 0.05)',
              border: activeViewTab === 'pedidos' ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.12)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: activeViewTab === 'pedidos' ? '0 0 20px rgba(56, 189, 248, 0.35)' : 'none'
            }}
          >
            <MessageSquare size={18} />
            <span>Caixa de Pedidos & Dúvidas ({supportRequests.length})</span>
          </button>

          <button
            onClick={() => {
              sound.playClick();
              setActiveViewTab('erros');
            }}
            style={{
              padding: '0.85rem 1.5rem',
              borderRadius: '14px',
              background: activeViewTab === 'erros'
                ? 'linear-gradient(135deg, #f97316, #ea580c)'
                : openQuestionReportsCount > 0
                  ? 'rgba(249, 115, 22, 0.16)'
                  : 'rgba(255, 255, 255, 0.05)',
              border: activeViewTab === 'erros'
                ? '1px solid #fdba74'
                : openQuestionReportsCount > 0
                  ? '1.5px solid rgba(251, 146, 60, 0.7)'
                  : '1px solid rgba(255, 255, 255, 0.12)',
              color: '#ffffff',
              fontWeight: 900,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: activeViewTab === 'erros' || openQuestionReportsCount > 0 ? '0 0 20px rgba(249, 115, 22, 0.35)' : 'none'
            }}
          >
            <Flag size={18} />
            <span>Caixa de Erros nas Questões ({openQuestionReportsCount})</span>
          </button>
        </div>

        {activeViewTab === 'efetivo' ? (
        /* ÁREA DE GESTÃO DO EFETIVO DE ALUNOS */
        <section style={{
          background: 'linear-gradient(135deg, rgba(15, 25, 18, 0.95) 0%, rgba(9, 16, 11, 0.98) 100%)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '1.75rem',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)'
        }}>
          {/* Cabeçalho da Seção com Busca e Filtros */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '1.5rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '1.25rem'
          }}>
            <div>
              <h2 style={{
                margin: 0,
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Users size={22} color="#4ade80" />
                Quadro de Alunos Matriculados ({studentsOnly.length})
              </h2>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#94a3b8' }}>
                Gerencie quem tem autorização para treinar no sistema, matricule novos guerreiros e trave o acesso por aparelho.
              </p>
            </div>

            {/* Barra de Ações Rápidas (Matricular Aluno e Backup) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  sound.playClick();
                  setShowAddStudentSection(!showAddStudentSection);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.6rem 1.15rem',
                  borderRadius: '10px',
                  background: showAddStudentSection ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(135deg, #16a34a, #15803d)',
                  border: '1px solid #22c55e',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                  boxShadow: showAddStudentSection ? 'none' : '0 0 16px rgba(34, 197, 94, 0.35)'
                }}
              >
                <UserPlus size={16} />
                <span>{showAddStudentSection ? 'Fechar Formulário' : '➕ Matricular Aluno'}</span>
              </button>

              <button
                onClick={handleExportBackup}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.6rem 1rem',
                  borderRadius: '10px',
                  background: 'rgba(201, 162, 107, 0.15)',
                  border: '1px solid rgba(201, 162, 107, 0.4)',
                  color: '#e2c396',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
                title="Baixar cópia de segurança de todos os alunos cadastrados"
              >
                <Download size={15} />
                <span>Backup JSON</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.6rem 1rem',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#e2e8f0',
                  fontWeight: 800,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
                title="Restaurar lista de alunos a partir de um arquivo JSON anterior"
              >
                <Upload size={15} />
                <span>Restaurar Backup</span>
              </button>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImportBackup}
                accept=".json"
                style={{ display: 'none' }}
              />
            </div>
          </div>

          {/* FORMULÁRIO DE CADASTRO DE NOVO ALUNO */}
          {showAddStudentSection && (
            <div style={{
              background: 'linear-gradient(135deg, rgba(20, 45, 25, 0.95) 0%, rgba(10, 25, 15, 0.98) 100%)',
              border: '1px solid rgba(34, 197, 94, 0.5)',
              borderRadius: '16px',
              padding: '1.5rem',
              marginBottom: '1.75rem',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.4)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <UserPlus size={22} color="#4ade80" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
                  Matricular Novo Guerreiro / Aluno PMPE 2026
                </h3>
              </div>
              <p style={{ margin: '0 0 1.25rem', fontSize: '0.82rem', color: '#cbd5e1' }}>
                O auto-cadastro público está <strong>desativado</strong>. Somente você, Comandante Gean, cadastra novos alunos aqui. O primeiro aparelho em que o aluno fizer login ficará travado automaticamente na conta dele.
              </p>

              <form onSubmit={handleRegisterStudent} style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1rem',
                alignItems: 'flex-end'
              }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#86efac', fontWeight: 800, marginBottom: '0.4rem' }}>
                    Nome de Guerra / Nome do Aluno:
                  </label>
                  <input
                    type="text"
                    value={newStudentName}
                    onChange={(e) => setNewStudentName(e.target.value)}
                    placeholder="Ex: Soldado Silva ou Lucas Lima"
                    style={{
                      width: '100%',
                      padding: '0.7rem 0.9rem',
                      borderRadius: '10px',
                      background: 'rgba(0, 0, 0, 0.6)',
                      border: '1px solid rgba(34, 197, 94, 0.4)',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', color: '#86efac', fontWeight: 800, marginBottom: '0.4rem' }}>
                    Senha Inicial de Acesso:
                  </label>
                  <input
                    type="text"
                    value={newStudentPass}
                    onChange={(e) => setNewStudentPass(e.target.value)}
                    placeholder="Padrão: PMPE2026"
                    style={{
                      width: '100%',
                      padding: '0.7rem 0.9rem',
                      borderRadius: '10px',
                      background: 'rgba(0, 0, 0, 0.6)',
                      border: '1px solid rgba(34, 197, 94, 0.4)',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    cursor: 'pointer',
                    padding: '0.55rem 0.85rem',
                    borderRadius: '10px',
                    background: newStudentGrantBase35 ? 'rgba(201, 162, 107, 0.18)' : 'rgba(255,255,255,0.04)',
                    border: newStudentGrantBase35 ? '1px solid rgba(201, 162, 107, 0.5)' : '1px solid rgba(255,255,255,0.12)',
                    color: '#f8fafc',
                    fontSize: '0.82rem',
                    fontWeight: 800
                  }}>
                    <input
                      type="checkbox"
                      checked={newStudentGrantBase35}
                      onChange={(e) => setNewStudentGrantBase35(e.target.checked)}
                      style={{ accentColor: '#c9a26b', width: '16px', height: '16px' }}
                    />
                    <span>⭐ Já liberar Atualização BASE 35 para este aluno (marque para novos alunos pagantes)</span>
                  </label>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isAddingStudent}
                    style={{
                      width: '100%',
                      padding: '0.7rem 1.25rem',
                      borderRadius: '10px',
                      background: 'linear-gradient(135deg, #16a34a, #15803d)',
                      border: '1px solid #22c55e',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 0 16px rgba(34, 197, 94, 0.4)'
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>{isAddingStudent ? 'Cadastrando na Nuvem...' : 'Confirmar Matrícula'}</span>
                  </button>
                </div>
              </form>

              {addStudentError && (
                <div style={{ color: '#f87171', fontSize: '0.82rem', fontWeight: 800, marginTop: '0.75rem' }}>
                  ⚠️ {addStudentError}
                </div>
              )}
            </div>
          )}

          {/* Barra de Filtros e Busca de Alunos */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.25rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ position: 'relative', minWidth: '240px', flex: '1 1 240px', maxWidth: '400px' }}>
              <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Buscar aluno por nome..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.55rem 0.85rem 0.55rem 2.2rem',
                  borderRadius: '10px',
                  background: 'rgba(0, 0, 0, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* Botões de Filtro */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.2rem', background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '0.25rem', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <button
                onClick={() => setFilterStatus('all')}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '8px',
                  background: filterStatus === 'all' ? 'rgba(255, 255, 255, 0.15)' : 'none',
                  border: 'none',
                  color: filterStatus === 'all' ? '#ffffff' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                Todos ({studentsOnly.length})
              </button>
              <button
                onClick={() => setFilterStatus('base35_paid')}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '8px',
                  background: filterStatus === 'base35_paid' ? 'rgba(201, 162, 107, 0.28)' : 'none',
                  border: 'none',
                  color: filterStatus === 'base35_paid' ? '#e2c396' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                ⭐ BASE 35 ({base35PaidCount})
              </button>
              <button
                onClick={() => setFilterStatus('base35_pending')}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '8px',
                  background: filterStatus === 'base35_pending' ? 'rgba(234, 179, 8, 0.22)' : 'none',
                  border: 'none',
                  color: filterStatus === 'base35_pending' ? '#fde047' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                🔒 Sem Atualização ({base35PendingCount})
              </button>
              <button
                onClick={() => setFilterStatus('trial')}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '8px',
                  background: filterStatus === 'trial' ? 'rgba(56, 189, 248, 0.25)' : 'none',
                  border: 'none',
                  color: filterStatus === 'trial' ? '#7dd3fc' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                🎁 Teste 2 Dias ({trialUsersCount})
              </button>
              <button
                onClick={() => setFilterStatus('approved')}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '8px',
                  background: filterStatus === 'approved' ? 'rgba(34, 197, 94, 0.25)' : 'none',
                  border: 'none',
                  color: filterStatus === 'approved' ? '#4ade80' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                Ativos ({approvedCount})
              </button>
              <button
                onClick={() => setFilterStatus('rejected')}
                style={{
                  padding: '0.4rem 0.75rem',
                  borderRadius: '8px',
                  background: filterStatus === 'rejected' ? 'rgba(239, 68, 68, 0.25)' : 'none',
                  border: 'none',
                  color: filterStatus === 'rejected' ? '#f87171' : '#94a3b8',
                  fontWeight: 800,
                  fontSize: '0.76rem',
                  cursor: 'pointer'
                }}
              >
                Bloqueados ({blockedCount})
              </button>
            </div>
          </div>

          {/* LISTA AMPLA DE ALUNOS (CARDS GRANDES E CONFORTÁVEIS) */}
          {isLoading ? (
            <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: '#94a3b8' }}>
              <RefreshCw size={36} className="animate-spin" style={{ margin: '0 auto 0.75rem', color: '#c9a26b' }} />
              <p style={{ fontWeight: 800 }}>Carregando dados dos alunos direto da nuvem...</p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '4rem 1.5rem',
              borderRadius: '16px',
              border: '2px dashed rgba(255, 255, 255, 0.15)',
              background: 'rgba(0, 0, 0, 0.25)',
              color: '#94a3b8'
            }}>
              <Users size={48} style={{ opacity: 0.35, marginBottom: '0.85rem' }} />
              <h3 style={{ color: '#ffffff', margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>
                {searchTerm ? 'Nenhum aluno encontrado para a busca' : 'Nenhum aluno cadastrado no momento'}
              </h3>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto' }}>
                Assim que você comercializar o acesso para novos candidatos e eles se cadastrarem, eles aparecerão aqui com total controle nas suas mãos.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredStudents.map((user) => {
                const userKey = Object.keys(users).find(k => users[k] === user) || user.name.toLowerCase().replace(/\s+/g, '_');
                const isBlocked = user.status === 'rejected';
                const isProcessing = processingUserKey === userKey;
                const formattedDate = user.requestedAt ? new Date(user.requestedAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                }) : 'Recente';

                return (
                  <div
                    key={userKey}
                    style={{
                      background: isBlocked 
                        ? 'linear-gradient(135deg, rgba(35, 12, 12, 0.85) 0%, rgba(20, 8, 8, 0.9) 100%)'
                        : 'linear-gradient(135deg, rgba(19, 20, 25, 0.95) 0%, rgba(11, 12, 15, 0.97) 100%)',
                      border: isBlocked ? '1px solid rgba(239, 68, 68, 0.5)' : '1px solid rgba(34, 197, 94, 0.35)',
                      borderRadius: '16px',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '1.25rem',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {/* Informações do Aluno */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '240px' }}>
                      <div style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '14px',
                        background: isBlocked ? 'rgba(239, 68, 68, 0.2)' : 'linear-gradient(135deg, #15803d, #22c55e)',
                        border: isBlocked ? '1px solid #ef4444' : '1px solid #4ade80',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ffffff',
                        fontWeight: 900,
                        fontSize: '1.3rem',
                        boxShadow: isBlocked ? 'none' : '0 0 15px rgba(34, 197, 94, 0.35)'
                      }}>
                        {isBlocked ? '🚫' : '👮'}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff' }}>
                            {user.name}
                          </span>

                          {isBlocked ? (
                            <span style={{
                              fontSize: '0.72rem',
                              padding: '0.2rem 0.65rem',
                              borderRadius: '6px',
                              background: '#dc2626',
                              color: '#ffffff',
                              fontWeight: 900,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}>
                              <Ban size={12} />
                              ACESSO CANCELADO / BLOQUEADO
                            </span>
                          ) : (
                            <span style={{
                              fontSize: '0.72rem',
                              padding: '0.2rem 0.65rem',
                              borderRadius: '6px',
                              background: '#15803d',
                              color: '#dcfce7',
                              fontWeight: 900,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem'
                            }}>
                              <CheckCircle2 size={12} />
                              ACESSO ATIVO (LIBERADO)
                            </span>
                          )}

                          {user.isTrial ? (() => {
                            const tInfo = computeTrialStatus(user);
                            return (
                              <span style={{
                                fontSize: '0.7rem',
                                padding: '0.2rem 0.6rem',
                                borderRadius: '6px',
                                background: tInfo.isExpired ? 'rgba(239, 68, 68, 0.25)' : 'rgba(56, 189, 248, 0.2)',
                                border: tInfo.isExpired ? '1px solid #ef4444' : '1px solid #38bdf8',
                                color: tInfo.isExpired ? '#fca5a5' : '#7dd3fc',
                                fontWeight: 900,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.28rem'
                              }}>
                                <Gift size={12} />
                                {tInfo.isExpired ? '⏰ TESTE 2 DIAS EXPIRADO' : `🎁 TESTE 2 DIAS • RESTAM ${tInfo.remainingLabel.toUpperCase()}`}
                              </span>
                            );
                          })() : user.hasBase35Update ? (
                            <span style={{
                              fontSize: '0.7rem',
                              padding: '0.2rem 0.6rem',
                              borderRadius: '6px',
                              background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.28), rgba(148, 111, 64, 0.28))',
                              border: '1px solid #e2c396',
                              color: '#fef3c7',
                              fontWeight: 900,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.28rem'
                            }}>
                              <Sparkles size={12} color="#e2c396" />
                              ATUALIZAÇÃO BASE 35 LIBERADA
                            </span>
                          ) : (
                            <span style={{
                              fontSize: '0.7rem',
                              padding: '0.2rem 0.6rem',
                              borderRadius: '6px',
                              background: 'rgba(234, 179, 8, 0.14)',
                              border: '1px solid rgba(234, 179, 8, 0.45)',
                              color: '#fde047',
                              fontWeight: 900,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.28rem'
                            }}>
                              <Lock size={11} />
                              SEM ATUALIZAÇÃO BASE 35
                            </span>
                          )}
                        </div>

                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          marginTop: '0.45rem',
                          fontSize: '0.78rem',
                          color: '#cbd5e1',
                          flexWrap: 'wrap'
                        }}>
                          {/* Localização / Imediação */}
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            background: 'rgba(201, 162, 107, 0.15)',
                            padding: '0.15rem 0.55rem',
                            borderRadius: '6px',
                            border: '1px solid rgba(201, 162, 107, 0.4)',
                            color: '#e2c396',
                            fontWeight: 800,
                            fontSize: '0.74rem'
                          }}>
                            <MapPin size={12} color="#c9a26b" />
                            {user.lastLocationCity ? `📍 ${user.lastLocationCity}` : '📍 Pernambuco, BR'}
                          </span>

                          {/* Indicador de Presença em Tempo Real + Acertos + Tempo na Plataforma */}
                          {(() => {
                            const m = getStudentLiveStats(user);
                            return (
                              <>
                                {m.isOnline ? (
                                  <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    background: 'rgba(34, 197, 94, 0.22)',
                                    padding: '0.2rem 0.65rem',
                                    borderRadius: '8px',
                                    border: '1px solid rgba(34, 197, 94, 0.65)',
                                    color: '#4ade80',
                                    fontWeight: 900,
                                    fontSize: '0.74rem',
                                    boxShadow: '0 0 12px rgba(34, 197, 94, 0.3)'
                                  }}>
                                    <span className="live-pulse-dot" style={{ width: '7px', height: '7px' }} />
                                    ONLINE AGORA • {m.currentActivity}
                                  </span>
                                ) : m.accessedToday ? (
                                  <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    background: 'rgba(201, 162, 107, 0.16)',
                                    padding: '0.18rem 0.6rem',
                                    borderRadius: '7px',
                                    border: '1px solid rgba(201, 162, 107, 0.42)',
                                    color: '#e2c396',
                                    fontWeight: 800,
                                    fontSize: '0.73rem'
                                  }}>
                                    🟢 Acessou hoje ({m.lastSeenLabel})
                                  </span>
                                ) : (
                                  <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    background: 'rgba(148, 163, 184, 0.1)',
                                    padding: '0.15rem 0.55rem',
                                    borderRadius: '6px',
                                    border: '1px solid rgba(148, 163, 184, 0.2)',
                                    color: '#9ca3af',
                                    fontWeight: 700,
                                    fontSize: '0.73rem'
                                  }}>
                                    {m.lastSeenLabel}
                                  </span>
                                )}

                                {/* Estatística de Acertos em Tempo Real */}
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  background: 'rgba(201, 162, 107, 0.14)',
                                  padding: '0.2rem 0.68rem',
                                  borderRadius: '8px',
                                  border: '1px solid rgba(201, 162, 107, 0.42)',
                                  color: '#f3f4f6',
                                  fontWeight: 900,
                                  fontSize: '0.76rem'
                                }}>
                                  🎯 Hoje: {m.correctToday}/{m.questionsToday} • Total: {m.correctTotal}/{m.questionsTotal} ({m.overallAccuracy}%)
                                </span>

                                {/* Tempo Real na Plataforma (Hoje & Total) */}
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  background: 'rgba(197, 202, 210, 0.1)',
                                  padding: '0.2rem 0.68rem',
                                  borderRadius: '8px',
                                  border: '1px solid rgba(197, 202, 210, 0.3)',
                                  color: '#e2c396',
                                  fontWeight: 800,
                                  fontSize: '0.75rem'
                                }}>
                                  <Clock size={12} color="#c9a26b" />
                                  Plataforma: {formatStudyDuration(m.timeTodaySeconds)} hoje / {formatStudyDuration(m.totalTimeSeconds)} total
                                </span>
                              </>
                            );
                          })()}

                          {/* CPF do Aluno */}
                          {user.cpf && (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              background: 'rgba(201, 162, 107, 0.14)',
                              padding: '0.15rem 0.55rem',
                              borderRadius: '6px',
                              border: '1px solid rgba(201, 162, 107, 0.42)',
                              color: '#e2c396',
                              fontWeight: 800,
                              fontSize: '0.74rem',
                              fontFamily: 'monospace'
                            }}>
                              🪪 CPF: {formatCpf(user.cpf)}
                            </span>
                          )}

                          {/* Telefone / WhatsApp */}
                          {user.phoneNumber && (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              background: 'rgba(37, 211, 102, 0.15)',
                              padding: '0.15rem 0.55rem',
                              borderRadius: '6px',
                              border: '1px solid rgba(37, 211, 102, 0.4)',
                              color: '#4ade80',
                              fontWeight: 800,
                              fontSize: '0.74rem'
                            }}>
                              📱 {user.phoneNumber}
                            </span>
                          )}

                          {/* Alarme Agendado */}
                          {user.studyAlertTime && (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              color: '#e2c396',
                              fontSize: '0.74rem',
                              fontWeight: 800
                            }}>
                              ⏰ Alarme: {user.studyAlertTime}
                            </span>
                          )}

                          <span style={{ color: '#64748b' }}>•</span>
                          <span style={{ color: user.hasChangedPassword ? '#86efac' : '#c9a26b', fontWeight: 700 }}>
                            {user.hasChangedPassword ? '🔒 Senha própria cadastrada' : '🔑 Senha padrão ativa'}
                          </span>
                          <span style={{ color: '#64748b' }}>•</span>
                          {(() => {
                            const boundList = getAuthorizedDevicesList(user);
                            if (boundList.length > 0) {
                              const isFull = boundList.length >= MAX_AUTHORIZED_DEVICES;
                              const names = boundList.map((d) => d.deviceName || 'Aparelho').join(' + ');
                              return (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.3rem',
                                  color: isFull ? '#f59e0b' : '#38bdf8',
                                  background: isFull ? 'rgba(245, 158, 11, 0.14)' : 'rgba(56, 189, 248, 0.12)',
                                  padding: '0.15rem 0.55rem',
                                  borderRadius: '6px',
                                  border: isFull ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid rgba(56, 189, 248, 0.3)',
                                  fontWeight: 700,
                                  fontSize: '0.74rem'
                                }}>
                                  <Smartphone size={13} />
                                  {boundList.length}/{MAX_AUTHORIZED_DEVICES} • {names} {isFull ? '(Limite 2/2)' : '(+1 vaga livre)'}
                                </span>
                              );
                            }
                            return (
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem',
                                color: '#cbd5e1',
                                background: 'rgba(255, 255, 255, 0.06)',
                                padding: '0.15rem 0.55rem',
                                borderRadius: '6px',
                                fontSize: '0.74rem'
                              }}>
                                <Smartphone size={13} />
                                Aparelhos livres (0/{MAX_AUTHORIZED_DEVICES} • até {MAX_AUTHORIZED_DEVICES} aparelhos)
                              </span>
                            );
                          })()}
                          {typeof user.lastSundayScore === 'number' && (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              color: '#86efac',
                              background: 'rgba(34, 197, 94, 0.14)',
                              padding: '0.15rem 0.55rem',
                              borderRadius: '6px',
                              border: '1px solid rgba(34, 197, 94, 0.4)',
                              fontWeight: 800,
                              fontSize: '0.74rem'
                            }}>
                              📝 Sim. Domingo #{user.lastSundayEdition || 1}: {user.lastSundayScore}/{user.lastSundayTotal || 60} ({Math.round((user.lastSundayScore / Math.max(1, user.lastSundayTotal || 60)) * 100)}%) • {user.sundaySimuladosCount || 1} feito(s)
                            </span>
                          )}

                          {user.hasScheduleAccess && (
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              color: '#e2c396',
                              background: 'rgba(201, 162, 107, 0.15)',
                              padding: '0.15rem 0.55rem',
                              borderRadius: '6px',
                              border: '1px solid rgba(201, 162, 107, 0.4)',
                              fontWeight: 800,
                              fontSize: '0.74rem'
                            }}>
                              <Sparkles size={12} color="#e2c396" />
                              CRONOGRAMA VIP ATIVO
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Botões de Ação do Comandante Gean */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      flexWrap: 'wrap'
                    }}>
                      {/* Botão Principal: Efetivar Matrícula (se Teste 2 Dias) OU Liberar/Travar BASE 35 */}
                      {user.isTrial ? (
                        <>
                          <button
                            onClick={() => handleConvertTrialToPaid(userKey, user.name)}
                            disabled={isProcessing}
                            style={{
                              padding: '0.6rem 1.05rem',
                              borderRadius: '10px',
                              background: 'linear-gradient(135deg, #22c55e, #15803d)',
                              border: '1px solid #4ade80',
                              color: '#ffffff',
                              fontWeight: 900,
                              fontSize: '0.82rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              boxShadow: '0 0 16px rgba(34, 197, 94, 0.4)'
                            }}
                            title="Efetivar matrícula definitiva após pagamento — libera 100% da plataforma BASE 35 sem prazo de expiração"
                          >
                            <Award size={15} />
                            <span>Efetivar Matrícula (Pago)</span>
                          </button>

                          {user.phoneNumber && (
                            <a
                              href={`https://wa.me/55${user.phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Fala ${user.name}! Aqui é o Comandante Gean da BASE 35 PMPE! Vi que você ativou o teste grátis de 2 dias na plataforma. O que achou das questões e da voz do Sargento? Bora garantir sua vaga definitiva na PMPE!`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => sound.playClick()}
                              style={{
                                padding: '0.6rem 0.95rem',
                                borderRadius: '10px',
                                background: 'rgba(37, 211, 102, 0.18)',
                                border: '1px solid rgba(37, 211, 102, 0.55)',
                                color: '#4ade80',
                                fontWeight: 900,
                                fontSize: '0.82rem',
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.35rem'
                              }}
                              title="Chamar este aluno do Teste Grátis no WhatsApp para fechar matrícula"
                            >
                              <PhoneCall size={14} />
                              <span>Chamar Lead</span>
                            </a>
                          )}
                        </>
                      ) : user.hasBase35Update ? (
                        <button
                          onClick={() => handleToggleBase35Update(userKey, user.name, false)}
                          disabled={isProcessing}
                          style={{
                            padding: '0.6rem 0.95rem',
                            borderRadius: '10px',
                            background: 'rgba(234, 179, 8, 0.16)',
                            border: '1px solid rgba(234, 179, 8, 0.5)',
                            color: '#fde047',
                            fontWeight: 900,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem'
                          }}
                          title="Travar novamente a Atualização BASE 35 para este aluno"
                        >
                          <Lock size={15} />
                          <span>Travar BASE 35</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleBase35Update(userKey, user.name, true)}
                          disabled={isProcessing}
                          style={{
                            padding: '0.6rem 1.05rem',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #d7b27c 0%, #946f40 100%)',
                            border: '1px solid #f0d7b0',
                            color: '#07080a',
                            fontWeight: 900,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            boxShadow: '0 0 16px rgba(201, 162, 107, 0.4)'
                          }}
                          title="Clique após o aluno pagar pelo WhatsApp para liberar todas as novidades da BASE 35 na hora"
                        >
                          <Unlock size={15} />
                          <span>Liberar BASE 35</span>
                        </button>
                      )}

                      {/* Botão Laudo Tático do Aluno */}
                      <button
                        onClick={() => {
                          sound.playClick();
                          setSelectedReportUser(user);
                        }}
                        style={{
                          padding: '0.6rem 0.95rem',
                          borderRadius: '10px',
                          background: 'linear-gradient(135deg, rgba(201, 162, 107, 0.25), rgba(180, 83, 9, 0.35))',
                          border: '1px solid #c9a26b',
                          color: '#e2c396',
                          fontWeight: 900,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          transition: 'all 0.2s',
                          boxShadow: '0 0 12px rgba(201, 162, 107, 0.3)'
                        }}
                        title="Ver o Laudo Tático Completo (Localização, Horário de Alerta, Questões Feitas Hoje)"
                      >
                        <FileText size={15} />
                        <span>Laudo Tático</span>
                      </button>

                      {/* Cronograma de Estudos 100% Liberado */}
                      <div
                        style={{
                          padding: '0.6rem 0.95rem',
                          borderRadius: '10px',
                          background: 'rgba(34, 197, 94, 0.15)',
                          border: '1px solid rgba(34, 197, 94, 0.4)',
                          color: '#86efac',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                        title="Cronograma de Estudos 100% Liberado e Gratuito para todos os alunos"
                      >
                        <Calendar size={15} color="#4ade80" />
                        <span>Cronograma (Liberado)</span>
                      </div>

                      {/* Copiar Credenciais para WhatsApp */}
                      <button
                        onClick={() => handleCopyCredentials(user.name, user.personalPassword)}
                        style={{
                          padding: '0.6rem 0.95rem',
                          borderRadius: '10px',
                          background: copiedKey === user.name ? 'rgba(34, 197, 94, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                          border: copiedKey === user.name ? '1px solid #22c55e' : '1px solid rgba(255, 255, 255, 0.2)',
                          color: copiedKey === user.name ? '#4ade80' : '#f1f5f9',
                          fontWeight: 800,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          transition: 'all 0.2s'
                        }}
                        title="Copiar dados de acesso formatados para enviar no WhatsApp do aluno"
                      >
                        {copiedKey === user.name ? <Check size={15} /> : <Copy size={15} />}
                        <span>{copiedKey === user.name ? 'Copiado!' : 'Copiar WhatsApp'}</span>
                      </button>

                      {/* Desvincular Aparelhos (Reseta as 2 vagas se o aluno trocar de celular/computador) */}
                      {getAuthorizedDevicesList(user).length > 0 && (
                        <button
                          onClick={() => handleUnbindDevice(userKey, user.name)}
                          disabled={isProcessing}
                          style={{
                            padding: '0.6rem 0.95rem',
                            borderRadius: '10px',
                            background: 'rgba(56, 189, 248, 0.15)',
                            border: '1px solid rgba(56, 189, 248, 0.4)',
                            color: '#38bdf8',
                            fontWeight: 800,
                            fontSize: '0.82rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem'
                          }}
                          title="Desvincula os aparelhos atuais do aluno para liberar novas conexões (0/2)"
                        >
                          <Smartphone size={15} />
                          <span>Resetar Aparelhos ({getAuthorizedDevicesList(user).length}/{MAX_AUTHORIZED_DEVICES})</span>
                        </button>
                      )}
                      {/* Botão de Cancelar / Bloquear ou Reativar */}
                      {isBlocked ? (
                        <button
                          onClick={() => handleApprove(userKey, user.name)}
                          disabled={isProcessing}
                          style={{
                            padding: '0.6rem 1.15rem',
                            borderRadius: '10px',
                            background: 'linear-gradient(135deg, #15803d, #16a34a)',
                            border: '1px solid #22c55e',
                            color: '#ffffff',
                            fontWeight: 900,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            boxShadow: '0 0 14px rgba(34, 197, 94, 0.4)'
                          }}
                          title="Reativar e permitir a entrada deste aluno"
                        >
                          <UserCheck size={16} />
                          <span>Reativar Acesso</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleReject(userKey, user.name)}
                          disabled={isProcessing}
                          style={{
                            padding: '0.6rem 1.15rem',
                            borderRadius: '10px',
                            background: 'rgba(239, 68, 68, 0.2)',
                            border: '1px solid #ef4444',
                            color: '#fca5a5',
                            fontWeight: 900,
                            fontSize: '0.84rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.45rem'
                          }}
                          title="Cancelar e suspender a conta deste aluno (ele não conseguirá mais entrar)"
                        >
                          <Ban size={16} color="#ef4444" />
                          <span>Cancelar / Bloquear</span>
                        </button>
                      )}

                      {/* Resetar Senha para PMPE2026 */}
                      <button
                        onClick={() => handleResetPassword(userKey, user.name)}
                        disabled={isProcessing}
                        style={{
                          padding: '0.6rem 1rem',
                          borderRadius: '10px',
                          background: 'rgba(201, 162, 107, 0.15)',
                          border: '1px solid rgba(201, 162, 107, 0.4)',
                          color: '#e2c396',
                          fontWeight: 800,
                          fontSize: '0.84rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                        title="Redefinir senha para PMPE2026 caso o aluno esqueça"
                      >
                        <KeyRound size={15} />
                        <span>Resetar Senha</span>
                      </button>

                      {/* Excluir Aluno Permanentemente */}
                      {deleteConfirmKey === userKey ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <button
                            onClick={() => handleDeleteUser(userKey, user.name)}
                            disabled={isProcessing}
                            style={{
                              padding: '0.6rem 1rem',
                              borderRadius: '10px',
                              background: '#dc2626',
                              border: '1px solid #ef4444',
                              color: '#ffffff',
                              fontWeight: 900,
                              fontSize: '0.82rem',
                              cursor: 'pointer'
                            }}
                          >
                            Confirmar Exclusão?
                          </button>
                          <button
                            onClick={() => setDeleteConfirmKey(null)}
                            style={{
                              padding: '0.6rem 0.8rem',
                              borderRadius: '10px',
                              background: 'rgba(255,255,255,0.1)',
                              border: 'none',
                              color: '#cbd5e1',
                              cursor: 'pointer'
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            sound.playClick();
                            setDeleteConfirmKey(userKey);
                          }}
                          disabled={isProcessing}
                          style={{
                            padding: '0.6rem 0.85rem',
                            borderRadius: '10px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            color: '#94a3b8',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.82rem'
                          }}
                          title="Excluir o aluno definitivamente do banco"
                        >
                          <Trash2 size={15} />
                          <span>Excluir</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
        ) : activeViewTab === 'growth' ? (
        /* CENTRAL DE VENDAS, ALERTAS WHATSAPP, CHAVES VIP, ORDENS DO DIA, INDICAÇÕES & SUPABASE */
        <section style={{
          background: 'linear-gradient(135deg, rgba(16, 18, 25, 0.96) 0%, rgba(9, 10, 14, 0.98) 100%)',
          borderRadius: '20px',
          border: '1px solid rgba(201, 162, 107, 0.35)',
          padding: '1.5rem',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
        }}>
          <CommanderGrowthHub
            users={users}
            liveTelemetryMap={liveTelemetryMap}
            base35Config={base35Config}
            onNotify={(msg) => {
              setActionSuccessMsg(msg);
              setTimeout(() => setActionSuccessMsg(null), 5000);
            }}
          />
        </section>
        ) : activeViewTab === 'erros' ? (
        /* CAIXA EXCLUSIVA DE ERROS NAS QUESTÕES REPORTADOS PELOS ALUNOS */
        <CommanderQuestionReportsBox
          onNotify={(msg) => {
            setActionSuccessMsg(msg);
            setTimeout(() => setActionSuccessMsg(null), 5000);
          }}
          onOpenCountChange={setOpenQuestionReportsCount}
        />
        ) : (
        /* ÁREA DA CAIXA DE PEDIDOS & DÚVIDAS DOS ALUNOS */
        <section style={{
          background: 'linear-gradient(135deg, rgba(15, 25, 18, 0.95) 0%, rgba(9, 16, 11, 0.98) 100%)',
          borderRadius: '20px',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          padding: '1.75rem',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '1.25rem'
          }}>
            <div>
              <h2 style={{
                margin: 0,
                fontSize: '1.25rem',
                fontWeight: 900,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <MessageSquare size={22} color="#38bdf8" />
                Caixa de Mensagens & Pedidos dos Alunos ({supportRequests.length})
              </h2>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: '#94a3b8' }}>
                Pedidos de liberação de cronograma, dúvidas sobre matérias e sugestões enviadas pelos guerreiros.
              </p>
            </div>

            <button
              onClick={loadSupportRequests}
              disabled={isLoadingRequests}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.6rem 1rem',
                borderRadius: '10px',
                background: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                color: '#38bdf8',
                fontWeight: 800,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              <RefreshCw size={15} className={isLoadingRequests ? 'spin' : ''} />
              <span>Atualizar Mensagens</span>
            </button>
          </div>

          {supportRequests.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#94a3b8' }}>
              <MessageSquare size={42} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f1f5f9' }}>Nenhum pedido pendente no momento.</div>
              <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>As solicitações dos alunos enviadas pelo Canal de Pedidos aparecerão aqui.</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {supportRequests.map((req) => (
                <div
                  key={req.id}
                  style={{
                    padding: '1.25rem',
                    borderRadius: '16px',
                    background: req.status === 'resolved' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(24, 34, 27, 0.85)',
                    border: req.status === 'resolved' ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(56, 189, 248, 0.3)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        background: req.type === 'teste_gratis_2dias'
                          ? 'rgba(56, 189, 248, 0.22)'
                          : req.type === 'atualizacao_base35'
                            ? 'rgba(34, 197, 94, 0.22)'
                            : req.type === 'cronograma_vip'
                              ? 'rgba(201, 162, 107, 0.2)'
                              : 'rgba(56, 189, 248, 0.2)',
                        border: req.type === 'teste_gratis_2dias'
                          ? '1px solid #38bdf8'
                          : req.type === 'atualizacao_base35'
                            ? '1px solid #22c55e'
                            : req.type === 'cronograma_vip'
                              ? '1px solid #eab308'
                              : '1px solid #38bdf8',
                        color: req.type === 'teste_gratis_2dias'
                          ? '#7dd3fc'
                          : req.type === 'atualizacao_base35'
                            ? '#86efac'
                            : req.type === 'cronograma_vip'
                              ? '#e2c396'
                              : '#38bdf8',
                        fontSize: '0.74rem',
                        fontWeight: 900
                      }}>
                        {req.type === 'teste_gratis_2dias'
                          ? '🎁 NOVO LEAD • TESTE GRÁTIS 2 DIAS'
                          : req.type === 'atualizacao_base35'
                            ? '⭐ PEDIDO ATUALIZAÇÃO BASE 35 (WHATSAPP)'
                            : req.type === 'cronograma_vip'
                              ? '🛡️ PEDIDO CRONOGRAMA VIP (R$ 4,00)'
                              : '💬 DÚVIDA / SUGESTÃO'}
                      </span>
                      <strong style={{ fontSize: '0.96rem', color: '#f8fafc' }}>{req.userName}</strong>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#94a3b8' }}>
                      <Clock size={13} />
                      <span>{new Date(req.createdAt).toLocaleString('pt-BR')}</span>
                    </div>
                  </div>

                  <div style={{
                    fontSize: '0.9rem',
                    color: '#e2e8f0',
                    lineHeight: 1.5,
                    background: 'rgba(0, 0, 0, 0.3)',
                    padding: '0.85rem 1rem',
                    borderRadius: '10px'
                  }}>
                    "{req.message}"
                  </div>

                  {/* Ações para o Pedido */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.65rem' }}>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
                      {req.whatsappContact && (
                        <span>📱 WhatsApp informado: <strong style={{ color: '#4ade80' }}>{req.whatsappContact}</strong></span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {/* Se for Lead de Teste 2 Dias Grátis, botão direto para efetivar matrícula completa */}
                      {req.type === 'teste_gratis_2dias' && (
                        <button
                          onClick={async () => {
                            await handleConvertTrialToPaid(normalizeUserName(req.userName), req.userName);
                            await handleUpdateSupportStatus(req.id, 'resolved');
                          }}
                          style={{
                            padding: '0.55rem 0.95rem',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #22c55e, #15803d)',
                            border: '1px solid #4ade80',
                            color: '#ffffff',
                            fontWeight: 900,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <Award size={14} />
                          <span>Efetivar Matrícula Completa</span>
                        </button>
                      )}

                      {/* Se for pedido de Atualização BASE 35, botão direto para liberar */}
                      {req.type === 'atualizacao_base35' && (
                        <button
                          onClick={async () => {
                            await handleToggleBase35Update(normalizeUserName(req.userName), req.userName, true);
                            await handleUpdateSupportStatus(req.id, 'resolved');
                          }}
                          style={{
                            padding: '0.55rem 0.95rem',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                            border: '1px solid #f0d7b0',
                            color: '#07080a',
                            fontWeight: 900,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <Unlock size={14} />
                          <span>Liberar BASE 35 Agora</span>
                        </button>
                      )}

                      {/* Se for pedido de cronograma VIP, botão direto para liberar */}
                      {req.type === 'cronograma_vip' && (
                        <button
                          onClick={() => handleToggleScheduleAccess(normalizeUserName(req.userName), req.userName, true)}
                          style={{
                            padding: '0.55rem 0.95rem',
                            borderRadius: '8px',
                            background: 'linear-gradient(135deg, #eab308, #ca8a04)',
                            border: 'none',
                            color: '#0f172a',
                            fontWeight: 900,
                            fontSize: '0.8rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <Sparkles size={14} />
                          <span>Liberar Cronograma VIP</span>
                        </button>
                      )}

                      {/* Abrir WhatsApp do Aluno se informado */}
                      {req.whatsappContact && (
                        <a
                          href={`https://wa.me/55${req.whatsappContact.replace(/\D/g, '')}?text=${encodeURIComponent(
                            `Olá, ${req.userName}! Aqui é o Comandante Gean da Missão PMPE. Recebi seu pedido na plataforma sobre: "${req.message}"`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            padding: '0.55rem 0.95rem',
                            borderRadius: '8px',
                            background: 'rgba(34, 197, 94, 0.2)',
                            border: '1px solid #22c55e',
                            color: '#4ade80',
                            fontWeight: 800,
                            fontSize: '0.8rem',
                            textDecoration: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}
                        >
                          <span>Responder no WhatsApp</span>
                        </a>
                      )}

                      {/* Alternar Status Atendido / Pendente */}
                      <button
                        onClick={() => handleUpdateSupportStatus(req.id, req.status === 'resolved' ? 'pending' : 'resolved')}
                        style={{
                          padding: '0.55rem 0.85rem',
                          borderRadius: '8px',
                          background: req.status === 'resolved' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(34, 197, 94, 0.25)',
                          border: req.status === 'resolved' ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid #22c55e',
                          color: req.status === 'resolved' ? '#94a3b8' : '#4ade80',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          cursor: 'pointer'
                        }}
                      >
                        {req.status === 'resolved' ? 'Marcar como Pendente' : 'Marcar como Atendido'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
        )}

        {/* ORIENTAÇÕES DE MONETIZAÇÃO & CONTROLE PARA O COMANDANTE GEAN */}
        <section style={{
          marginTop: '2rem',
          background: 'rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem'
        }}>
          <AlertTriangle size={24} color="#c9a26b" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
          <div style={{ fontSize: '0.84rem', color: '#cbd5e1', lineHeight: '1.5' }}>
            <strong style={{ color: '#e2c396', display: 'block', marginBottom: '0.25rem' }}>
              Doutrina de Operação Militar & Comercial (Gestão do Comandante Gean):
            </strong>
            1. <strong>Cadastro Exclusivo:</strong> O auto-cadastro público foi desativado. Apenas você matricula novos alunos no botão <strong>"➕ Matricular Aluno"</strong>.
            <br />
            2. <strong>Trava de Aparelho Único:</strong> Cada aluno só consegue entrar em 1 celular. Se passar a senha para outra pessoa, o acesso em outro celular é bloqueado na hora. Se o aluno trocar de aparelho, você clica em <strong>"Liberar Novo Celular"</strong>.
            <br />
            3. <strong>Envio Fácil via WhatsApp:</strong> Clique em <strong>"Copiar WhatsApp"</strong> para mandar os dados de acesso já prontos e formatados direto no WhatsApp do aluno.
            <br />
            4. <strong>Backup de Segurança:</strong> Salve uma cópia de todos os seus alunos clicando em <strong>"Backup JSON"</strong> sempre que desejar.
          </div>
        </section>
      </main>

      {/* MODAL DE LAUDO TÁTICO COMPLETO DO ALUNO (TELEMETRIA EM TEMPO REAL) */}
      {selectedReportUser && (() => {
        const liveMetrics = getStudentLiveStats(selectedReportUser);
        const subjectEntries = Object.entries(liveMetrics.subjectStats);
        return (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '1rem'
          }}>
            <div style={{
              maxWidth: '620px',
              width: '100%',
              maxHeight: '92vh',
              overflowY: 'auto',
              background: 'linear-gradient(145deg, #131419 0%, #090a0d 100%)',
              border: '1.5px solid rgba(201, 162, 107, 0.55)',
              borderRadius: '20px',
              padding: '1.75rem',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.95), 0 0 35px rgba(201, 162, 107, 0.2)',
              position: 'relative',
              color: '#ffffff'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 15px rgba(201, 162, 107, 0.35)'
                  }}>
                    <FileText size={24} color="#080809" />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#c9a26b', letterSpacing: '0.1em' }}>
                      BASE 35 • LAUDO DE TELEMETRIA AO VIVO
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
                      {selectedReportUser.name}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedReportUser(null)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(197, 202, 210, 0.2)',
                    color: '#cbd5e1',
                    borderRadius: '8px',
                    width: '32px',
                    height: '32px',
                    cursor: 'pointer',
                    fontSize: '1.1rem'
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Conteúdo do Laudo em Tempo Real */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.035)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(201, 162, 107, 0.25)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af' }}>📡 Status & Atividade Atual</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 900, color: liveMetrics.isOnline ? '#4ade80' : '#e2c396', marginTop: '0.2rem' }}>
                      {liveMetrics.isOnline ? `🟢 ONLINE • ${liveMetrics.currentActivity}` : liveMetrics.lastSeenLabel}
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.035)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(201, 162, 107, 0.25)' }}>
                    <div style={{ fontSize: '0.72rem', color: '#9ca3af' }}>⏱️ Tempo na Plataforma</div>
                    <div style={{ fontSize: '0.96rem', fontWeight: 900, color: '#ffffff', marginTop: '0.2rem', fontFamily: 'var(--font-mono)' }}>
                      {formatStudyDuration(liveMetrics.timeTodaySeconds)} hoje • {formatStudyDuration(liveMetrics.totalTimeSeconds)} total
                    </div>
                  </div>
                </div>

                {/* Bloco de Estatísticas de Acertos de Questões */}
                <div style={{
                  background: 'rgba(201, 162, 107, 0.08)',
                  padding: '0.95rem 1rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(201, 162, 107, 0.32)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#e2c396', textTransform: 'uppercase' }}>
                      🎯 Estatísticas de Acertos de Questões
                    </span>
                    <span style={{ fontSize: '1.05rem', fontWeight: 900, color: liveMetrics.overallAccuracy >= 70 ? '#34d399' : '#e2c396' }}>
                      {liveMetrics.overallAccuracy}% de Acerto
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', textAlign: 'center' }}>
                    <div style={{ background: 'rgba(0,0,0,0.4)', padding: '0.5rem', borderRadius: '8px' }}>
                      <div style={{ fontSize: '0.65rem', color: '#9ca3af' }}>HOJE</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff' }}>{liveMetrics.correctToday}/{liveMetrics.questionsToday}</div>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.4)', padding: '0.5rem', borderRadius: '8px' }}>
                      <div style={{ fontSize: '0.65rem', color: '#9ca3af' }}>TOTAL</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#e2c396' }}>{liveMetrics.questionsTotal}</div>
                    </div>
                    <div style={{ background: 'rgba(16, 185, 129, 0.14)', padding: '0.5rem', borderRadius: '8px' }}>
                      <div style={{ fontSize: '0.65rem', color: '#6ee7b7' }}>ACERTOS</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#34d399' }}>{liveMetrics.correctTotal}</div>
                    </div>
                    <div style={{ background: 'rgba(220, 38, 38, 0.14)', padding: '0.5rem', borderRadius: '8px' }}>
                      <div style={{ fontSize: '0.65rem', color: '#fca5a5' }}>ERROS</div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#f87171' }}>{liveMetrics.wrongTotal}</div>
                    </div>
                  </div>
                </div>

                {/* Desempenho por Matéria */}
                {subjectEntries.length > 0 && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(197, 202, 210, 0.15)' }}>
                    <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#c5cad2', marginBottom: '0.55rem' }}>
                      📊 Precisão por Disciplina
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                      {subjectEntries.map(([subKey, subStat]) => (
                        <div key={subKey} style={{ padding: '0.45rem 0.65rem', borderRadius: '8px', background: 'rgba(0,0,0,0.38)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem' }}>
                            <span style={{ color: '#e5e7eb', fontWeight: 700, textTransform: 'capitalize' }}>{subKey.replace(/_/g, ' ')}</span>
                            <strong style={{ color: subStat.accuracy >= 70 ? '#34d399' : subStat.accuracy >= 50 ? '#e2c396' : '#f87171' }}>
                              {subStat.accuracy}% ({subStat.correct}/{subStat.answered})
                            </strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Histórico de Entradas/Saídas e Tempo por Módulo (Visível no Laudo do Comandante) */}
                {(liveMetrics.sessionLogs.length > 0 || Object.keys(liveMetrics.moduleTimeSeconds).length > 0) && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(56, 189, 248, 0.25)', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.74rem', fontWeight: 900, color: '#7dd3fc', textTransform: 'uppercase' }}>
                        🕒 Histórico de Entradas & Saídas ({liveMetrics.totalLoginsCount} acessos)
                      </span>
                    </div>

                    {Object.keys(liveMetrics.moduleTimeSeconds).length > 0 && (
                      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                        {Object.entries(liveMetrics.moduleTimeSeconds)
                          .sort((a, b) => b[1] - a[1])
                          .slice(0, 4)
                          .map(([mod, secs]) => (
                            <span key={mod} style={{ fontSize: '0.68rem', padding: '0.16rem 0.5rem', borderRadius: '6px', background: 'rgba(201, 162, 107, 0.14)', border: '1px solid rgba(201, 162, 107, 0.35)', color: '#e2c396', fontWeight: 800 }}>
                              {mod}: {formatStudyDuration(secs)}
                            </span>
                          ))}
                      </div>
                    )}

                    {liveMetrics.sessionLogs.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '150px', overflowY: 'auto' }}>
                        {liveMetrics.sessionLogs.slice(0, 6).map((s) => (
                          <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', padding: '0.42rem 0.6rem', borderRadius: '8px', background: 'rgba(0,0,0,0.4)', fontSize: '0.72rem' }}>
                            <span style={{ color: '#e5e7eb', fontWeight: 700 }}>
                              {new Date(s.startedAt).toLocaleDateString('pt-BR')} • {new Date(s.startedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} → {s.status === 'active' ? '🟢 Agora' : (s.endedAt ? new Date(s.endedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) : '--:--')}
                            </span>
                            <span style={{ color: '#e2c396', fontWeight: 900, fontFamily: 'var(--font-mono)' }}>
                              {formatStudyDuration(s.durationSeconds)} • {s.correctAnswers}/{s.questionsAnswered}Q
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.035)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(201, 162, 107, 0.3)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>⭐ Atualização BASE 35</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 900, color: selectedReportUser.hasBase35Update ? '#4ade80' : '#fde047', marginTop: '0.15rem' }}>
                      {selectedReportUser.hasBase35Update ? '✅ Liberada (Completa)' : '🔒 Sem Atualização (Versão Base)'}
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.035)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(201, 162, 107, 0.3)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>📝 Simulado de Domingo</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 900, color: '#e2c396', marginTop: '0.15rem' }}>
                      {typeof selectedReportUser.lastSundayScore === 'number'
                        ? `Ed. #${selectedReportUser.lastSundayEdition || 1}: ${selectedReportUser.lastSundayScore}/${selectedReportUser.lastSundayTotal || 60} (${selectedReportUser.sundaySimuladosCount || 1} feitos)`
                        : 'Nenhum simulado entregue ainda'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.035)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>📍 Localização Estimada</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#e2c396', marginTop: '0.15rem' }}>
                      {selectedReportUser.lastLocationCity ? `📍 ${selectedReportUser.lastLocationCity}` : '📍 Pernambuco, BR'}
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255, 255, 255, 0.035)', padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>📱 WhatsApp / ⏰ Alarme</div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.15rem' }}>
                      {selectedReportUser.phoneNumber || 'Sem tel.'} • {selectedReportUser.studyAlertTime || 'Sem alarme'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Ações do Laudo */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    sound.playClick();
                    const text = `📋 *[LAUDO BASE 35 • TELEMETRIA AO VIVO]*\n👤 *Aluno:* ${selectedReportUser.name}\n📡 *Status:* ${liveMetrics.isOnline ? `ONLINE (${liveMetrics.currentActivity})` : liveMetrics.lastSeenLabel}\n🎯 *Questões Hoje:* ${liveMetrics.correctToday}/${liveMetrics.questionsToday}\n📊 *Total Acertos:* ${liveMetrics.correctTotal}/${liveMetrics.questionsTotal} (${liveMetrics.overallAccuracy}%)\n⏱️ *Tempo na Plataforma:* ${formatStudyDuration(liveMetrics.timeTodaySeconds)} hoje | ${formatStudyDuration(liveMetrics.totalTimeSeconds)} total\n📍 *Localização:* ${selectedReportUser.lastLocationCity || 'Pernambuco, BR'}\n\n*BASE 35 • P. Santos — Comandante Gean*`;
                    navigator.clipboard.writeText(text);
                    showFeedback('📋 Laudo Tático ao vivo copiado para a área de transferência!');
                  }}
                  style={{
                    flex: 1,
                    padding: '0.85rem',
                    borderRadius: '12px',
                    background: 'rgba(201, 162, 107, 0.14)',
                    border: '1px solid rgba(201, 162, 107, 0.45)',
                    color: '#e2c396',
                    fontWeight: 800,
                    fontSize: '0.86rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <Copy size={16} />
                  <span>Copiar Laudo Ao Vivo</span>
                </button>

                {selectedReportUser.phoneNumber && (
                  <a
                    href={`https://wa.me/55${selectedReportUser.phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Olá ${selectedReportUser.name}, aqui é o Comandante Gean (BASE 35)! Acompanhei sua telemetria hoje: ${liveMetrics.correctToday}/${liveMetrics.questionsToday} questões e ${formatStudyDuration(liveMetrics.timeTodaySeconds)} na plataforma. Foco total na aprovação!`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    style={{
                      flex: 1,
                      padding: '0.85rem',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #d7b27c, #946f40)',
                      border: 'none',
                      color: '#080809',
                      fontWeight: 900,
                      fontSize: '0.86rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      textDecoration: 'none'
                    }}
                  >
                    <Send size={16} />
                    <span>Notificar no WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
