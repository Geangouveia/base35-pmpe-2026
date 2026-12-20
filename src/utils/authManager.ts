/**
 * GERENCIADOR DE ACESSO MILITAR & AUTORIZAÇÃO MASTER (CONTA GEAN)
 * Permite que apenas a conta titular do Comandante Gean autorize novos alunos (ex: Thiago).
 * Sincronizado em tempo real na nuvem KVdb para múltiplos aparelhos (PC, celular, tablet).
 */

import { cloudGetJson, cloudPutJson, isSupabaseActive, supabaseTableDelete } from './cloudStorage';

export const MAX_AUTHORIZED_DEVICES = 2;

export interface AuthorizedDeviceInfo {
  deviceId: string;
  deviceName: string;
  boundAt: string;
  lastSeenAt?: string;
}

export interface UserAccessRecord {
  name: string;
  status: 'approved' | 'pending' | 'rejected';
  isAdmin: boolean;
  requestedAt: string;
  approvedAt?: string;
  personalPassword?: string;
  hasChangedPassword: boolean;
  // Trava de Aparelhos Autorizados (até 2 aparelhos eletrônicos por conta)
  boundDeviceId?: string;
  boundDeviceName?: string;
  boundAt?: string;
  boundDevices?: AuthorizedDeviceInfo[];
  // Liberação VIP de Recursos pelo Comandante Gean (R$ 4,00)
  hasScheduleAccess?: boolean;
  // Controle de Atualização Paga BASE 35 (liberado manualmente pelo Comandante Gean após pagamento via WhatsApp)
  hasBase35Update?: boolean;
  base35UpdatedAt?: string;
  // Teste Grátis de 2 Dias (48h) para Novos Alunos (Acesso Parcial Degustação)
  isTrial?: boolean;
  trialStartedAt?: string;
  trialExpiresAt?: string;
  convertedFromTrialAt?: string;
  // Resumo dos Simulados Automáticos de Domingo (visível no Painel do Comandante)
  lastSundayEdition?: number;
  lastSundayScore?: number;
  lastSundayTotal?: number;
  lastSundayDate?: string;
  sundaySimuladosCount?: number;
  // Sistema de Indicação ("Recrute um Guerreiro")
  referralCode?: string;
  referredBy?: string;
  referredByCode?: string;
  // Sessão Ativa & Anti-Fraude
  activeSessionToken?: string;
  lastSessionHeartbeat?: string;
  // Telemetria & Monitoramento Operacional pelo Comandante Gean
  cpf?: string;
  phoneNumber?: string;
  email?: string;
  studyAlertTime?: string;
  lastActiveTime?: string;
  lastLocationCity?: string;
  questionsTodayCount?: number;
  correctTodayCount?: number;
  questionsTotalCount?: number;
  correctTotalCount?: number;
  wrongTotalCount?: number;
  overallAccuracy?: number;
  timeTodaySeconds?: number;
  totalTimeSeconds?: number;
  currentActivity?: string;
  lastHeartbeatIso?: string;
}

/**
 * Obtém ou gera a impressão digital de hardware única deste dispositivo
 * Combina GPU WebGL, proporções de tela/retina, núcleos de processador, touchpoints e token criptográfico persistente
 */
export function getCurrentDeviceId(): string {
  try {
    let devId = localStorage.getItem('pmpe_device_fingerprint_id') || sessionStorage.getItem('pmpe_device_fingerprint_id');
    if (!devId) {
      // Coleta características físicas e de hardware do dispositivo
      let gpuInfo = '';
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
          const debugInfo = (gl as any).getExtension('WEBGL_debug_renderer_info');
          if (debugInfo) {
            gpuInfo = String((gl as any).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '');
          }
        }
      } catch {}

      const screenMetrics = typeof window !== 'undefined' && window.screen 
        ? `${window.screen.width}x${window.screen.height}_${window.screen.colorDepth}_${window.devicePixelRatio || 1}`
        : 'scr_std';

      const hwCores = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 4) : 4;
      const touchPts = typeof navigator !== 'undefined' ? (navigator.maxTouchPoints || 0) : 0;
      const platform = typeof navigator !== 'undefined' ? (navigator.platform || '') : '';
      const uaSnippet = typeof navigator !== 'undefined' ? navigator.userAgent.substring(0, 45) : '';

      // Gera assinatura física combinada
      const rawSeed = `${screenMetrics}__${gpuInfo}__c${hwCores}__t${touchPts}__${platform}__${uaSnippet}`;
      let hash = 0;
      for (let i = 0; i < rawSeed.length; i++) {
        hash = ((hash << 5) - hash) + rawSeed.charCodeAt(i);
        hash |= 0;
      }
      const hexHash = Math.abs(hash).toString(16).padStart(8, '0');
      devId = `dev_hw_${hexHash}`;
      localStorage.setItem('pmpe_device_fingerprint_id', devId);
      sessionStorage.setItem('pmpe_device_fingerprint_id', devId);
    }
    return devId;
  } catch {
    return 'dev_generic_' + Date.now();
  }
}

/**
 * Identifica o nome amigável e especificações do dispositivo atual
 */
export function getDeviceFriendlyName(): string {
  try {
    const ua = navigator.userAgent;
    const width = window.screen?.width || 0;
    const height = window.screen?.height || 0;
    const res = width > 0 ? ` (${width}x${height})` : '';

    let os = 'Dispositivo';
    if (/iphone/i.test(ua)) os = `iPhone / iOS${res}`;
    else if (/ipad/i.test(ua)) os = `iPad / iPadOS${res}`;
    else if (/android/i.test(ua)) os = `Celular Android${res}`;
    else if (/windows/i.test(ua)) os = `PC Windows${res}`;
    else if (/macintosh|mac os x/i.test(ua)) os = `Mac / Apple${res}`;
    else if (/linux/i.test(ua)) os = `Linux${res}`;
    return os;
  } catch {
    return 'Dispositivo Móvel / PC';
  }
}

const LOCAL_AUTH_KEY = 'pmpe_users_auth_registry_v2';
const CLOUD_BUCKET_ID = 'NdxEHuePZcZiBQmK9oR99o';
const CLOUD_API_BASE = `https://kvdb.io/${CLOUD_BUCKET_ID}`;
const MASTER_KEY_PREFIX = 'auth_registry_pmpe_v2';

// Senhas Padrão Militares Iniciais
export const DEFAULT_PASSCODES = ['PMPE2026', 'AOCP2026', 'FARDADO2026', 'POLICIA2026'];

/**
 * Normaliza o nome do usuário para chave única
 */
export function normalizeUserName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '_');
}

/**
 * Normaliza e simplifica nomes para busca resiliente (remove acentos e prefixos militares comuns)
 */
export function simplifyNameForSearch(name: string): string {
  if (!name) return '';
  return name
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove acentos (joão -> joao)
    .replace(/^(soldado|sd\.?|recruta|aluno|guerreiro|pmpe)\s+/i, '') // remove prefixos militares
    .replace(/[_\-\s]+/g, ' ')
    .trim();
}

/**
 * Verifica se a conta é o Comandante Titular Gean
 */
export function isMasterUser(name: string): boolean {
  if (!name) return false;
  const clean = simplifyNameForSearch(name);
  return clean === 'gean' || clean === 'gean gouveia' || clean === 'comandante gean' || clean === 'soldado gean';
}

export const PURGED_LEGACY_KEYS: string[] = [];

export function filterPurgedUsers(record: Record<string, UserAccessRecord>): Record<string, UserAccessRecord> {
  const clean: Record<string, UserAccessRecord> = { ...record };
  if (!clean['gean']) {
    clean['gean'] = {
      name: 'Soldado Gean',
      status: 'approved',
      isAdmin: true,
      requestedAt: '2026-10-13T09:49:38.463Z',
      approvedAt: '2026-10-14T14:26:07.510Z',
      hasChangedPassword: true,
      personalPassword: 'PMPE2026',
    };
  }
  return clean;
}

/**
 * Carrega todos os usuários do localStorage, expurgando automaticamente os usuários antigos
 */
export function getLocalUsersRegistry(): Record<string, UserAccessRecord> {
  try {
    const raw = localStorage.getItem(LOCAL_AUTH_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const filtered = filterPurgedUsers(parsed);
      return filtered;
    }
  } catch (err) {
    console.error('Erro ao ler registro local de usuários:', err);
  }

  // Inicialização padrão com o Comandante Gean
  const initial: Record<string, UserAccessRecord> = {
    gean: {
      name: 'Soldado Gean',
      status: 'approved',
      isAdmin: true,
      requestedAt: '2026-10-13T09:49:38.463Z',
      approvedAt: '2026-10-14T14:26:07.510Z',
      hasChangedPassword: true,
      personalPassword: 'PMPE2026',
    },
  };
  saveLocalUsersRegistry(initial);
  return initial;
}

/**
 * Salva todos os usuários no localStorage
 */
export function saveLocalUsersRegistry(registry: Record<string, UserAccessRecord>): void {
  try {
    localStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(registry));
  } catch (err) {
    console.error('Erro ao salvar registro local de usuários:', err);
  }
}

/**
 * Apaga todos os usuários cadastrados mantendo exclusivamente o Comandante Gean (tanto local quanto em nuvem)
 */
export async function purgeAllUsersExceptCommander(): Promise<boolean> {
  const cleanRegistry: Record<string, UserAccessRecord> = {
    gean: {
      name: 'Soldado Gean',
      status: 'approved',
      isAdmin: true,
      requestedAt: '2026-10-13T09:49:38.463Z',
      approvedAt: new Date().toISOString(),
      hasChangedPassword: true,
      personalPassword: 'PMPE2026',
    },
  };
  saveLocalUsersRegistry(cleanRegistry);
  return await pushRegistryToCloud(cleanRegistry);
}

/**
 * Fetch com timeout para impedir congelamento de tela em redes lentas de celular
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 3800): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    return response;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Sincroniza o registro na nuvem KVdb garantindo preservacao total de todos os alunos
 */
export async function pushRegistryToCloud(registry: Record<string, UserAccessRecord>): Promise<boolean> {
  try {
    // 1. Busca os dados atuais da nuvem para mesclar e JAMAIS perder nenhum aluno
    let currentCloud: Record<string, UserAccessRecord> = {};
    try {
      const resCheck = await fetchWithTimeout(`${CLOUD_API_BASE}/${MASTER_KEY_PREFIX}?_t=${Date.now()}`, {
        cache: 'no-store'
      }, 3500);
      if (resCheck.ok) {
        currentCloud = await resCheck.json();
      }
    } catch {}

    const consolidated = { ...currentCloud, ...registry };

    // Espelha no Supabase automaticamente quando ativado pelo Comandante
    if (isSupabaseActive()) {
      cloudPutJson(MASTER_KEY_PREFIX, consolidated).catch(() => {});
    }

    const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${MASTER_KEY_PREFIX}?ttl=31536000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(consolidated),
    }, 4500);
    return res.ok;
  } catch (err) {
    console.warn('Erro ao sincronizar registro com a nuvem:', err);
    return false;
  }
}

/**
 * Puxa o registro mais recente da nuvem KVdb (consolidando auth_registry_pmpe e todas as contas student_*)
 */
export async function fetchRegistryFromCloud(): Promise<Record<string, UserAccessRecord>> {
  const local = getLocalUsersRegistry();
  const t = Date.now();
  let cloudRegistry: Record<string, UserAccessRecord> = {};

  // 0. Se Supabase estiver ativo, lê dele com prioridade
  if (isSupabaseActive()) {
    try {
      const sbData = await cloudGetJson<Record<string, UserAccessRecord>>(MASTER_KEY_PREFIX);
      if (sbData && typeof sbData === 'object') {
        cloudRegistry = sbData;
      }
    } catch {}
  }

  // 1. Busca auth_registry_pmpe com cache-busting (rapido e confiavel em 1 unica requisicao)
  try {
    const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${MASTER_KEY_PREFIX}?_t=${t}`, {
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    }, 4500);
    if (res.ok) {
      const cloudData: Record<string, UserAccessRecord> = await res.json();
      if (cloudData && typeof cloudData === 'object') {
        cloudRegistry = { ...cloudData, ...cloudRegistry };
      }
    }
  } catch (err) {
    console.warn('Nuvem indisponivel no momento para auth_registry_pmpe, utilizando dados locais.');
  }

  // 2. Busca e integra eventuais chaves student_* que ainda nao estejam em cloudRegistry
  try {
    const listRes = await fetchWithTimeout(`${CLOUD_API_BASE}/?prefix=student_&format=json&_t=${t}`, {
      cache: 'no-store'
    }, 3500);
    if (listRes.ok) {
      const keys: string[] = await listRes.json();
      if (Array.isArray(keys)) {
        const missingKeys = keys.filter(k => {
          const raw = k.replace(/^student_/, '');
          return !cloudRegistry[raw] && !local[raw];
        });

        // Carrega apenas os faltantes em pequenos lotes de 4 para nao saturar as conexoes HTTP
        for (let i = 0; i < missingKeys.length; i += 4) {
          const batch = missingKeys.slice(i, i + 4);
          await Promise.all(
            batch.map(async (k) => {
              try {
                const sRes = await fetchWithTimeout(`${CLOUD_API_BASE}/${encodeURIComponent(k)}?_t=${t}`, {
                  cache: 'no-store'
                }, 3000);
                if (sRes.ok) {
                  const sp = await sRes.json();
                  if (sp && sp.name && !isMasterUser(sp.name)) {
                    const sKey = normalizeUserName(sp.name);
                    if (!cloudRegistry[sKey]) {
                      cloudRegistry[sKey] = {
                        name: sp.name,
                        status: 'approved',
                        isAdmin: false,
                        requestedAt: sp.firstLogin || new Date().toISOString(),
                        approvedAt: sp.firstLogin || new Date().toISOString(),
                        hasChangedPassword: true,
                        personalPassword: sp.personalPassword || 'PMPE2026',
                        boundDeviceId: sp.boundDeviceId,
                        boundDeviceName: sp.boundDeviceName,
                        boundAt: sp.boundAt,
                        boundDevices: Array.isArray(sp.boundDevices) ? sp.boundDevices : undefined,
                        hasScheduleAccess: sp.hasScheduleAccess,
                        hasBase35Update: Boolean(sp.hasBase35Update),
                        base35UpdatedAt: sp.base35UpdatedAt,
                        isTrial: Boolean(sp.isTrial),
                        trialStartedAt: sp.trialStartedAt,
                        trialExpiresAt: sp.trialExpiresAt,
                        convertedFromTrialAt: sp.convertedFromTrialAt,
                        cpf: sp.cpf,
                        phoneNumber: sp.phoneNumber,
                        lastSundayEdition: sp.lastSundayEdition,
                        lastSundayScore: sp.lastSundayScore,
                        lastSundayTotal: sp.lastSundayTotal,
                        lastSundayDate: sp.lastSundayDate,
                        sundaySimuladosCount: sp.sundaySimuladosCount,
                        activeSessionToken: sp.activeSessionToken
                      };
                    }
                  }
                }
              } catch {}
            })
          );
        }
      }
    }
  } catch (err) {
    console.warn('Erro ao ler chaves student_* da nuvem:', err);
  }

  // 3. Mescla sem perdas: local + nuvem registry
  const merged: Record<string, UserAccessRecord> = { ...local, ...cloudRegistry };
  
  // Garante que a conta titular do Comandante Gean sempre exista
  if (!merged['gean']) {
    merged['gean'] = {
      name: 'Soldado Gean',
      status: 'approved',
      isAdmin: true,
      requestedAt: '2026-10-13T09:49:38.463Z',
      approvedAt: new Date().toISOString(),
      hasChangedPassword: true,
      personalPassword: 'PMPE2026',
    };
  }

  saveLocalUsersRegistry(merged);
  return merged;
}

/**
 * Exclui permanentemente um usuário (da nuvem e do armazenamento local)
 */
export async function deleteUserPermanently(targetKeyOrName: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const key = findUserKey(local, targetKeyOrName) || normalizeUserName(targetKeyOrName);
  
  if (local[key]) {
    delete local[key];
    saveLocalUsersRegistry(local);
  }

  try {
    const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${MASTER_KEY_PREFIX}`, {}, 3500);
    if (res.ok) {
      const cloudData: Record<string, UserAccessRecord> = await res.json();
      if (cloudData && cloudData[key]) {
        delete cloudData[key];
        const clean = filterPurgedUsers(cloudData);
        saveLocalUsersRegistry(clean);
        await pushRegistryToCloud(clean);
      }
    }
  } catch {}

  try {
    const studentKey = `student_${key}`;
    await fetch(`${CLOUD_API_BASE}/${studentKey}`, { method: 'DELETE' });
  } catch {}

  return true;
}

/**
 * Solicita ou recupera registro de um usuário
 */
export async function getOrCreateUser(name: string): Promise<UserAccessRecord> {
  const cleanName = name.trim();
  const key = normalizeUserName(cleanName);
  const registry = await fetchRegistryFromCloud();

  if (isMasterUser(cleanName)) {
    const existing = registry[key] || registry['gean'];
    const masterRecord: UserAccessRecord = {
      name: cleanName,
      status: 'approved',
      isAdmin: true,
      requestedAt: existing?.requestedAt || new Date().toISOString(),
      approvedAt: new Date().toISOString(),
      hasChangedPassword: existing?.hasChangedPassword ?? true,
      personalPassword: existing?.personalPassword || 'PMPE2026',
    };
    registry[key] = masterRecord;
    registry['gean'] = masterRecord;
    saveLocalUsersRegistry(registry);
    pushRegistryToCloud(registry);
    return masterRecord;
  }

  // Busca se já existe por chave direta ou normalizada
  const existingKey = Object.keys(registry).find(
    k => k === key || k.toLowerCase() === key || (registry[k].name && registry[k].name.trim().toLowerCase() === cleanName.toLowerCase())
  );

  if (existingKey && registry[existingKey]) {
    return registry[existingKey];
  }

  // Novo usuário solicitando acesso: AUTO-APROVAÇÃO ATIVA! Entrada imediata sem fila.
  const newRecord: UserAccessRecord = {
    name: cleanName,
    status: 'approved',
    isAdmin: false,
    requestedAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
    hasChangedPassword: false,
    personalPassword: 'PMPE2026',
  };

  registry[key] = newRecord;
  saveLocalUsersRegistry(registry);
  pushRegistryToCloud(registry);
  return newRecord;
}

/**
 * Cadastra um novo usuário militar e libera entrada IMEDIATA sem necessidade de aprovação
 */
export async function registerNewUser(
  name: string,
  pass: string
): Promise<{ success: boolean; message: string; userRecord?: UserAccessRecord }> {
  const cleanName = name.trim();
  const cleanPass = pass.trim();

  if (!cleanName || cleanName.length < 2) {
    return { success: false, message: 'Informe seu nome ou identificação com pelo menos 2 caracteres.' };
  }

  if (!cleanPass || cleanPass.length < 4) {
    return { success: false, message: 'A sua senha de segurança deve conter pelo menos 4 caracteres.' };
  }

  const key = normalizeUserName(cleanName);
  const registry = await fetchRegistryFromCloud();

  const existingKey = Object.keys(registry).find(
    k => k === key || (registry[k].name && registry[k].name.trim().toLowerCase() === cleanName.toLowerCase())
  );

  // Se já existe e já tem senha pessoal cadastrada:
  if (existingKey && registry[existingKey] && registry[existingKey].hasChangedPassword) {
    if (registry[existingKey].personalPassword && registry[existingKey].personalPassword.toUpperCase() === cleanPass.toUpperCase()) {
      return {
        success: true,
        message: `Bem-vindo de volta, guerreiro ${cleanName}!`,
        userRecord: registry[existingKey]
      };
    }
    return {
      success: false,
      message: `O guerreiro "${cleanName}" já está cadastrado. Vá para a aba "Entrar" e digite sua senha de acesso.`
    };
  }

  const newUser: UserAccessRecord = {
    name: cleanName,
    status: 'approved',
    isAdmin: isMasterUser(cleanName),
    requestedAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
    hasChangedPassword: true,
    personalPassword: cleanPass,
  };

  registry[key] = newUser;
  saveLocalUsersRegistry(registry);
  await pushRegistryToCloud(registry);

  return {
    success: true,
    message: `Alistamento concluído com sucesso! Bem-vindo(a) à Missão PMPE, ${cleanName}!`,
    userRecord: newUser
  };
}

/**
 * Cadastra e matricula um novo aluno pelo Comandante Gean
 * Cria já com status 'approved', senha definida e opção de liberar ou não a Atualização BASE 35
 */
export async function registerStudentByCommander(
  name: string,
  pass: string,
  grantBase35Update: boolean = true
): Promise<{ success: boolean; message: string; userRecord?: UserAccessRecord }> {
  const cleanName = name.trim();
  const cleanPass = pass.trim();

  if (!cleanName || cleanName.length < 2) {
    return { success: false, message: 'Informe o nome do aluno com pelo menos 2 caracteres.' };
  }

  if (!cleanPass || cleanPass.length < 4) {
    return { success: false, message: 'A senha de acesso militar deve ter pelo menos 4 caracteres.' };
  }

  const key = normalizeUserName(cleanName);
  const registry = await fetchRegistryFromCloud();

  const existingKey = Object.keys(registry).find(
    k => k === key || (registry[k].name && registry[k].name.trim().toLowerCase() === cleanName.toLowerCase())
  );

  if (existingKey && registry[existingKey]) {
    // Aluno já existe, atualiza senha e garante aprovação ativa
    registry[existingKey].status = 'approved';
    registry[existingKey].personalPassword = cleanPass;
    registry[existingKey].hasChangedPassword = true;
    registry[existingKey].hasBase35Update = grantBase35Update;
    if (grantBase35Update) {
      registry[existingKey].base35UpdatedAt = new Date().toISOString();
    }
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    await syncAtomicBase35Flag(existingKey, grantBase35Update);
    return {
      success: true,
      message: `Aluno "${cleanName}" já existia e teve a matrícula e senha atualizadas com sucesso!`,
      userRecord: registry[existingKey]
    };
  }

  const newStudent: UserAccessRecord = {
    name: cleanName,
    status: 'approved',
    isAdmin: isMasterUser(cleanName),
    requestedAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
    hasChangedPassword: true,
    personalPassword: cleanPass,
    hasBase35Update: grantBase35Update,
    base35UpdatedAt: grantBase35Update ? new Date().toISOString() : undefined,
  };

  registry[key] = newStudent;
  saveLocalUsersRegistry(registry);
  await pushRegistryToCloud(registry);
  await syncAtomicBase35Flag(key, grantBase35Update);

  // Também registra na nuvem de pelotão (student_*) para sincronizar com o ranking e estatísticas!
  try {
    const studentCloudKey = `student_${encodeURIComponent(key)}`;
    await fetch(`${CLOUD_API_BASE}/${studentCloudKey}?ttl=31536000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: cleanName,
        firstLogin: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        hasBase35Update: grantBase35Update,
        base35UpdatedAt: grantBase35Update ? new Date().toISOString() : undefined,
        totalSessions: 0,
        totalAnswered: 0,
        totalCorrect: 0,
        totalWrong: 0,
        overallAccuracy: 0,
        totalScore: 0,
        totalXp: 0,
        totalTimeSpentSeconds: 0,
        averageTimePerQuestion: 0,
        sessions: [],
        subjectStats: {}
      })
    });
  } catch {}

  return {
    success: true,
    message: `Aluno "${cleanName}" matriculado com sucesso no Batalhão! ${grantBase35Update ? 'Atualização BASE 35 já liberada.' : 'Versão base liberada (BASE 35 bloqueada até pagamento).'}`,
    userRecord: newStudent
  };
}

/**
 * Consolida todos os aparelhos autorizados de uma conta (compatível com o formato legado de 1 aparelho + novo formato de 2 aparelhos)
 */
export function getAuthorizedDevicesList(
  u?: Partial<UserAccessRecord> | null,
  cloudLock?: {
    deviceId?: string;
    deviceName?: string;
    boundAt?: string;
    devices?: AuthorizedDeviceInfo[];
    cleared?: boolean;
  } | null
): AuthorizedDeviceInfo[] {
  const byId = new Map<string, AuthorizedDeviceInfo>();

  const pushDev = (id?: string, name?: string, boundAt?: string, lastSeenAt?: string) => {
    if (!id || typeof id !== 'string') return;
    const cleanId = id.trim();
    if (!cleanId) return;
    const existing = byId.get(cleanId);
    if (!existing) {
      byId.set(cleanId, {
        deviceId: cleanId,
        deviceName: name || 'Aparelho Autorizado',
        boundAt: boundAt || new Date().toISOString(),
        lastSeenAt: lastSeenAt || boundAt
      });
    } else {
      byId.set(cleanId, {
        deviceId: cleanId,
        deviceName: name || existing.deviceName,
        boundAt: existing.boundAt || boundAt || new Date().toISOString(),
        lastSeenAt: lastSeenAt || existing.lastSeenAt
      });
    }
  };

  if (cloudLock && !cloudLock.cleared) {
    if (Array.isArray(cloudLock.devices)) {
      cloudLock.devices.forEach((d) => pushDev(d?.deviceId, d?.deviceName, d?.boundAt, d?.lastSeenAt));
    }
    if (cloudLock.deviceId) {
      pushDev(cloudLock.deviceId, cloudLock.deviceName, cloudLock.boundAt);
    }
  }

  if (u) {
    if (Array.isArray(u.boundDevices)) {
      u.boundDevices.forEach((d) => pushDev(d?.deviceId, d?.deviceName, d?.boundAt, d?.lastSeenAt));
    }
    if (u.boundDeviceId) {
      pushDev(u.boundDeviceId, u.boundDeviceName, u.boundAt);
    }
  }

  return Array.from(byId.values());
}

/**
 * Desvincula todos os aparelhos autorizados do aluno para permitir novas conexões (reseta 0/2 vagas)
 */
export async function unbindUserDevice(targetKeyOrName: string): Promise<boolean> {
  const normKey = normalizeUserName(targetKeyOrName);
  const devlockKey = `devlock_${encodeURIComponent(normKey)}`;

  // 1. Apaga a trava atômica direta na nuvem (KVdb + Supabase)!
  try {
    await Promise.allSettled([
      fetch(`${CLOUD_API_BASE}/${devlockKey}`, { method: 'DELETE' }),
      supabaseTableDelete('base35_kv_store', `key=eq.${encodeURIComponent(devlockKey)}`)
    ]);
  } catch {}

  // 2. Apaga também os tokens de sessão ativa
  await clearActiveSession(normKey);

  // 3. Limpa no registro local
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName) || normKey;
  if (localKey && local[localKey]) {
    delete local[localKey].boundDeviceId;
    delete local[localKey].boundDeviceName;
    delete local[localKey].boundAt;
    delete local[localKey].boundDevices;
    saveLocalUsersRegistry(local);
  }

  // 4. Limpa no registro da nuvem
  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;

  if (key && key !== normKey) {
    const altDevlockKey = `devlock_${encodeURIComponent(key)}`;
    try {
      await Promise.allSettled([
        fetch(`${CLOUD_API_BASE}/${altDevlockKey}`, { method: 'DELETE' }),
        supabaseTableDelete('base35_kv_store', `key=eq.${encodeURIComponent(altDevlockKey)}`)
      ]);
    } catch {}
  }

  if (key && registry[key]) {
    delete registry[key].boundDeviceId;
    delete registry[key].boundDeviceName;
    delete registry[key].boundAt;
    delete registry[key].boundDevices;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    return true;
  } else if (localKey) {
    await pushRegistryToCloud(local);
    return true;
  }
  return false;
}

/**
 * Encontra a chave exata no registro
 */
export function findUserKey(registry: Record<string, UserAccessRecord>, targetKeyOrName: string): string | null {
  if (!targetKeyOrName) return null;
  if (registry[targetKeyOrName]) return targetKeyOrName;
  const norm = normalizeUserName(targetKeyOrName);
  if (registry[norm]) return norm;
  const lower = targetKeyOrName.trim().toLowerCase();
  for (const [k, u] of Object.entries(registry)) {
    if (k.toLowerCase() === lower || (u.name && u.name.trim().toLowerCase() === lower)) {
      return k;
    }
  }

  // Busca resiliente com remoção de acentos e prefixos militares (ex: "sd lucas" encontra "Lucas" ou "Soldado Lucas")
  const simplifiedTarget = simplifyNameForSearch(targetKeyOrName);
  if (simplifiedTarget) {
    for (const [k, u] of Object.entries(registry)) {
      const simplifiedKey = simplifyNameForSearch(k);
      const simplifiedUserName = u.name ? simplifyNameForSearch(u.name) : '';
      if (
        simplifiedKey === simplifiedTarget ||
        simplifiedUserName === simplifiedTarget ||
        simplifiedUserName.split(' ')[0] === simplifiedTarget ||
        simplifiedTarget.split(' ')[0] === simplifiedUserName
      ) {
        return k;
      }
    }
  }

  return null;
}

/**
 * Autoriza um usuário (Apenas o Comandante Gean pode acionar)
 */
export async function approveUserAccess(targetKeyOrName: string): Promise<boolean> {
  // 1. Atualização local imediata
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName);
  if (localKey && local[localKey]) {
    local[localKey].status = 'approved';
    local[localKey].approvedAt = new Date().toISOString();
    saveLocalUsersRegistry(local);
  }

  // 2. Atualização e sincronização na nuvem
  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;

  if (key && registry[key]) {
    registry[key].status = 'approved';
    registry[key].approvedAt = new Date().toISOString();
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    return true;
  } else if (localKey) {
    await pushRegistryToCloud(local);
    return true;
  }
  return false;
}

/**
 * Rejeita ou bloqueia o acesso de um usuário
 */
export async function rejectUserAccess(targetKeyOrName: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName);
  if (localKey && local[localKey]) {
    local[localKey].status = 'rejected';
    saveLocalUsersRegistry(local);
  }

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;

  if (key && registry[key]) {
    registry[key].status = 'rejected';
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    return true;
  } else if (localKey) {
    await pushRegistryToCloud(local);
    return true;
  }
  return false;
}

/**
 * Registra a nova senha pessoal do usuário (obrigatório no primeiro acesso)
 */
export async function setUserPersonalPassword(targetKeyOrName: string, newPass: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName);
  if (localKey && local[localKey]) {
    local[localKey].personalPassword = newPass.trim();
    local[localKey].hasChangedPassword = true;
    saveLocalUsersRegistry(local);
  }

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;

  if (key && registry[key]) {
    registry[key].personalPassword = newPass.trim();
    registry[key].hasChangedPassword = true;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    return true;
  } else if (localKey) {
    await pushRegistryToCloud(local);
    return true;
  }
  return false;
}

/**
 * Reseta a senha de um aluno de volta para o padrão (pelo Comandante Gean)
 */
export async function resetUserToDefaultPass(targetKeyOrName: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName);
  if (localKey && local[localKey]) {
    delete local[localKey].personalPassword;
    local[localKey].hasChangedPassword = false;
    saveLocalUsersRegistry(local);
  }

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;

  if (key && registry[key]) {
    delete registry[key].personalPassword;
    registry[key].hasChangedPassword = false;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    return true;
  } else if (localKey) {
    await pushRegistryToCloud(local);
    return true;
  }
  return false;
}

/**
 * Altera a senha da conta titular do Comandante Gean
 */
export async function setMasterUserPassword(newPass: string): Promise<boolean> {
  const cleanPass = newPass.trim();
  if (!cleanPass || cleanPass.length < 4) return false;

  const registry = await fetchRegistryFromCloud();
  const masterKey = 'gean';

  const existing = registry[masterKey] || {
    name: 'Soldado Gean',
    status: 'approved' as const,
    isAdmin: true,
    requestedAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
  };

  registry[masterKey] = {
    ...existing,
    personalPassword: cleanPass,
    hasChangedPassword: true,
  };

  saveLocalUsersRegistry(registry);
  await pushRegistryToCloud(registry);
  return true;
}

export interface LoginValidationResult {
  allowed: boolean;
  status: 'approved' | 'pending' | 'rejected' | 'wrong_password' | 'needs_new_password' | 'device_locked';
  message: string;
  userRecord?: UserAccessRecord;
  isFirstLogin?: boolean;
}

/**
 * Validação e Vinculação Atômica de Até 2 Aparelhos Eletrônicos Autorizados em Nuvem (Supabase + KVdb)
 * Contas antigas com 1 aparelho já vinculado recebem automaticamente +1 vaga livre para conectar um 2º aparelho!
 */
export async function verifyDeviceLock(cleanName: string, u?: UserAccessRecord): Promise<{ allowed: boolean; message?: string }> {
  // Comandante Gean tem livre acesso em qualquer dispositivo
  if (isMasterUser(cleanName)) {
    return { allowed: true };
  }

  const currentDevId = getCurrentDeviceId();
  const currentDevName = getDeviceFriendlyName();
  const nowIso = new Date().toISOString();
  const key = normalizeUserName(cleanName);
  const devlockKey = `devlock_${encodeURIComponent(key)}`;

  // 1. Garante que o registro do usuário está carregado se não foi passado
  if (!u) {
    const registry = await fetchRegistryFromCloud();
    const foundKey = findUserKey(registry, cleanName);
    if (foundKey) u = registry[foundKey];
  }

  // 2. Checagem Atômica na Nuvem (Supabase + KVdb)
  let cloudLock: {
    deviceId?: string;
    deviceName?: string;
    boundAt?: string;
    devices?: AuthorizedDeviceInfo[];
  } | null = null;

  try {
    cloudLock = await cloudGetJson(devlockKey);
    if (!cloudLock) {
      const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${devlockKey}?_t=${Date.now()}`, {
        cache: 'no-store'
      }, 3800);
      if (res.ok) {
        cloudLock = await res.json();
      }
    }
  } catch (e) {
    console.warn('Verificação atômica de devlock em nuvem temporariamente indisponível:', e);
  }

  // 3. Consolida todos os aparelhos já vinculados (legado + lista nova)
  const devices = getAuthorizedDevicesList(u, cloudLock);
  const existingIdx = devices.findIndex((d) => d.deviceId === currentDevId);

  if (existingIdx >= 0) {
    // Dispositivo já está autorizado! Atualiza lastSeenAt e garante formato novo na nuvem
    const updatedDevices = devices.map((d, idx) =>
      idx === existingIdx ? { ...d, deviceName: currentDevName || d.deviceName, lastSeenAt: nowIso } : d
    );
    const shouldUpgradeSchema = !cloudLock?.devices || !u?.boundDevices || u.boundDevices.length !== updatedDevices.length;
    if (shouldUpgradeSchema) {
      const payload = {
        deviceId: updatedDevices[0].deviceId,
        deviceName: updatedDevices[0].deviceName,
        boundAt: updatedDevices[0].boundAt,
        devices: updatedDevices,
        userName: cleanName,
        updatedAt: nowIso
      };
      cloudPutJson(devlockKey, payload).catch(() => {});
      if (u) {
        u.boundDeviceId = updatedDevices[0].deviceId;
        u.boundDeviceName = updatedDevices[0].deviceName;
        u.boundAt = updatedDevices[0].boundAt;
        u.boundDevices = updatedDevices;
      }
      const registry = getLocalUsersRegistry();
      const regKey = findUserKey(registry, cleanName) || key;
      if (registry[regKey]) {
        registry[regKey].boundDeviceId = updatedDevices[0].deviceId;
        registry[regKey].boundDeviceName = updatedDevices[0].deviceName;
        registry[regKey].boundAt = updatedDevices[0].boundAt;
        registry[regKey].boundDevices = updatedDevices;
        saveLocalUsersRegistry(registry);
        pushRegistryToCloud(registry).catch(() => {});
      }
    }
    return { allowed: true };
  }

  // 4. Se já atingiu o limite máximo de 2 aparelhos autorizados -> bloqueia o 3º aparelho
  if (devices.length >= MAX_AUTHORIZED_DEVICES) {
    const boundLabels = devices.map((d) => `"${d.deviceName || 'Aparelho Autorizado'}"`).join(' e ');
    return {
      allowed: false,
      message: `🚫 ACESSO RECUSADO: Esta conta já atingiu o limite de ${MAX_AUTHORIZED_DEVICES} aparelhos eletrônicos autorizados (${boundLabels}). Caso tenha trocado de celular ou computador, fale com o Comandante Gean para desvincular os aparelhos antigos.`
    };
  }

  // 5. Ainda há vaga (1º ou 2º aparelho): vincula o aparelho atual automaticamente na nuvem e no registro!
  const nextDevices: AuthorizedDeviceInfo[] = [
    ...devices,
    {
      deviceId: currentDevId,
      deviceName: currentDevName,
      boundAt: nowIso,
      lastSeenAt: nowIso
    }
  ];

  const primaryDev = nextDevices[0];
  const devlockPayload = {
    deviceId: primaryDev.deviceId,
    deviceName: primaryDev.deviceName,
    boundAt: primaryDev.boundAt,
    devices: nextDevices,
    userName: cleanName,
    updatedAt: nowIso
  };

  try {
    await Promise.allSettled([
      cloudPutJson(devlockKey, devlockPayload),
      fetchWithTimeout(`${CLOUD_API_BASE}/${devlockKey}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(devlockPayload)
      }, 4000)
    ]);
  } catch {}

  if (u) {
    u.boundDeviceId = primaryDev.deviceId;
    u.boundDeviceName = primaryDev.deviceName;
    u.boundAt = primaryDev.boundAt;
    u.boundDevices = nextDevices;
  }

  const registry = getLocalUsersRegistry();
  const regKey = findUserKey(registry, cleanName) || key;
  if (registry[regKey]) {
    registry[regKey].boundDeviceId = primaryDev.deviceId;
    registry[regKey].boundDeviceName = primaryDev.deviceName;
    registry[regKey].boundAt = primaryDev.boundAt;
    registry[regKey].boundDevices = nextDevices;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
  }

  return { allowed: true };
}

/**
 * Validação completa de Login e Senha com a Hierarquia Militar e Trava de Dispositivo Único
 */
export async function validateLoginAttempt(
  name: string,
  passAttempt: string
): Promise<LoginValidationResult> {
  const cleanName = name.trim();
  const rawPass = passAttempt.trim();
  const cleanPass = rawPass.toUpperCase();

  if (!cleanName) {
    return {
      allowed: false,
      status: 'rejected',
      message: 'Informe o nome de guerra do guerreiro.',
    };
  }

  const registry = await fetchRegistryFromCloud();
  const existingKey = findUserKey(registry, cleanName);

  // Aluno não cadastrado pelo Comandante Gean
  if (!existingKey && !isMasterUser(cleanName)) {
    return {
      allowed: false,
      status: 'rejected',
      message: `O guerreiro "${cleanName}" ainda não possui matrícula ativa. Fale com o Comandante Gean para liberar seu acesso.`
    };
  }

  const user = existingKey ? registry[existingKey] : await getOrCreateUser(cleanName);

  // 1. Caso seja o Comandante Titular Gean (Acesso Total irrestrito em qualquer aparelho)
  if (user.isAdmin || isMasterUser(cleanName)) {
    const hasCustomPass = Boolean(user.personalPassword && user.personalPassword.toUpperCase() !== 'PMPE2026');
    const isMasterPassValid = hasCustomPass
      ? (user.personalPassword && (cleanPass === user.personalPassword.toUpperCase() || rawPass === user.personalPassword))
      : (DEFAULT_PASSCODES.includes(cleanPass) || cleanPass === 'GEAN2026' || cleanPass === 'COMANDANTE');

    if (isMasterPassValid) {
      return {
        allowed: true,
        status: 'approved',
        message: 'Acesso Master Autorizado: Bem-vindo, Comandante Gean!',
        userRecord: user,
      };
    } else {
      return {
        allowed: false,
        status: 'wrong_password',
        message: hasCustomPass 
          ? 'Senha Master Incorreta. Digite a sua nova senha pessoal de Comandante.'
          : 'Chave Master Incorreta. Digite sua chave de segurança titular.',
      };
    }
  }

  // 2. Auto-aprovação Militar
  if (user.status === 'pending') {
    user.status = 'approved';
    user.approvedAt = new Date().toISOString();
    const localReg = getLocalUsersRegistry();
    const localUserKey = findUserKey(localReg, cleanName);
    if (localUserKey && localReg[localUserKey]) {
      localReg[localUserKey].status = 'approved';
      localReg[localUserKey].approvedAt = user.approvedAt;
      saveLocalUsersRegistry(localReg);
      pushRegistryToCloud(localReg);
    }
  }

  if (user.status === 'rejected') {
    return {
      allowed: false,
      status: 'rejected',
      message: `Acesso Restrito: A identificação ${cleanName} foi desativada pelo Comando Militar.`,
      userRecord: user,
    };
  }

  // 3. Usuário APROVADO: Checagem de Senha e Dispositivo
  // Caso 3.1: Já cadastrou senha pessoal própria
  if (user.hasChangedPassword && user.personalPassword) {
    const userPass = user.personalPassword.trim();
    const isPassValid = 
      cleanPass === userPass.toUpperCase() || 
      rawPass === userPass || 
      cleanPass === userPass;

    if (isPassValid) {
      // Senha correta -> Checa a trava de dispositivo único
      const deviceCheck = await verifyDeviceLock(cleanName, user);
      if (!deviceCheck.allowed) {
        return {
          allowed: false,
          status: 'device_locked',
          message: deviceCheck.message || 'Dispositivo não autorizado para esta conta.',
          userRecord: user
        };
      }

      return {
        allowed: true,
        status: 'approved',
        message: `Acesso Autorizado! Bem-vindo(a), ${cleanName}!`,
        userRecord: user,
      };
    } else {
      return {
        allowed: false,
        status: 'wrong_password',
        message: `Senha incorreta para ${cleanName}. Digite a senha cadastrada pelo guerreiro.`,
      };
    }
  }

  // Caso 3.2: Usuário novo definindo senha ou usando chave padrão
  const isDefaultValid = DEFAULT_PASSCODES.includes(cleanPass) || DEFAULT_PASSCODES.includes(rawPass);
  if (isDefaultValid) {
    return {
      allowed: false,
      status: 'needs_new_password',
      message: `Primeiro Acesso Autorizado! Cadastre agora sua nova senha pessoal para ${cleanName}.`,
      userRecord: user,
      isFirstLogin: true,
    };
  } else if (rawPass.length >= 4) {
    // Aluno digitou uma senha pessoal inédita no login: grava e vincula dispositivo
    await setUserPersonalPassword(user.name || cleanName, rawPass);
    user.hasChangedPassword = true;
    user.personalPassword = rawPass;

    const deviceCheck = await verifyDeviceLock(cleanName, user);
    if (!deviceCheck.allowed) {
      return {
        allowed: false,
        status: 'device_locked',
        message: deviceCheck.message || 'Dispositivo não autorizado para esta conta.',
        userRecord: user
      };
    }

    return {
      allowed: true,
      status: 'approved',
      message: `Acesso Militar Liberado! Senha e aparelho registrados com sucesso para ${cleanName}.`,
      userRecord: user,
    };
  } else {
    return {
      allowed: false,
      status: 'wrong_password',
      message: 'A senha de acesso deve ter pelo menos 4 dígitos.',
    };
  }
}

/**
 * Cria e grava uma sessão ativa para o aparelho atual (permite até 2 aparelhos autorizados simultâneos sem um derrubar o outro)
 */
export async function createAndRecordSession(userName: string): Promise<string> {
  const sessionToken = 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 9);
  const currentDevId = getCurrentDeviceId();
  const currentDevName = getDeviceFriendlyName();
  const nowIso = new Date().toISOString();
  try {
    localStorage.setItem('pmpe_session_token', sessionToken);
    localStorage.setItem('pmpe_session_user', userName);
    localStorage.setItem('pmpe_session_created', nowIso);
  } catch {}

  const userKey = normalizeUserName(userName);
  const sessionKey = `session_${encodeURIComponent(userKey)}`;

  // Preserva a sessão do outro aparelho autorizado (até MAX_AUTHORIZED_DEVICES = 2 aparelhos)
  type DeviceSessionEntry = {
    sessionToken: string;
    deviceId: string;
    deviceName: string;
    createdAt: string;
    updatedAt: string;
  };
  let sessionsByDevice: Record<string, DeviceSessionEntry> = {};

  try {
    const existing = await cloudGetJson<{
      sessionToken?: string;
      deviceId?: string;
      deviceName?: string;
      createdAt?: string;
      updatedAt?: string;
      sessionsByDevice?: Record<string, DeviceSessionEntry>;
    }>(sessionKey);

    if (existing?.sessionsByDevice && typeof existing.sessionsByDevice === 'object') {
      sessionsByDevice = { ...existing.sessionsByDevice };
    } else if (existing?.deviceId && existing?.sessionToken) {
      sessionsByDevice[existing.deviceId] = {
        sessionToken: existing.sessionToken,
        deviceId: existing.deviceId,
        deviceName: existing.deviceName || 'Aparelho Anterior',
        createdAt: existing.createdAt || nowIso,
        updatedAt: existing.updatedAt || nowIso
      };
    }
  } catch {}

  sessionsByDevice[currentDevId] = {
    sessionToken,
    deviceId: currentDevId,
    deviceName: currentDevName,
    createdAt: nowIso,
    updatedAt: nowIso
  };

  // Mantém no máximo as MAX_AUTHORIZED_DEVICES (2) sessões mais recentes
  const sortedEntries = Object.values(sessionsByDevice)
    .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime())
    .slice(0, MAX_AUTHORIZED_DEVICES);

  const trimmedMap: Record<string, DeviceSessionEntry> = {};
  sortedEntries.forEach((entry) => {
    trimmedMap[entry.deviceId] = entry;
  });

  const sessionPayload = {
    sessionToken,
    deviceId: currentDevId,
    deviceName: currentDevName,
    userName,
    createdAt: nowIso,
    updatedAt: nowIso,
    sessionsByDevice: trimmedMap
  };

  try {
    await Promise.allSettled([
      cloudPutJson(sessionKey, sessionPayload),
      fetchWithTimeout(`${CLOUD_API_BASE}/${sessionKey}?ttl=2592000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionPayload)
      }, 4000)
    ]);
  } catch {}

  return sessionToken;
}

/**
 * Checa a validade da sessão ativa atual contra a nuvem (suporta até 2 aparelhos autorizados por conta)
 */
export async function checkActiveSessionValidity(
  userName: string
): Promise<{ valid: boolean; reason?: 'other_device_logged_in' | 'device_mismatch' | 'revoked'; deviceName?: string; loginTime?: string }> {
  if (!userName || isMasterUser(userName)) {
    return { valid: true };
  }

  const localToken = localStorage.getItem('pmpe_session_token');
  const localDevId = getCurrentDeviceId();
  const userKey = normalizeUserName(userName);
  const devlockKey = `devlock_${encodeURIComponent(userKey)}`;
  const sessionKey = `session_${encodeURIComponent(userKey)}`;

  try {
    // 1. Checa a trava de aparelhos autorizados (até 2 dispositivos permitidos)
    let lockData: {
      deviceId?: string;
      deviceName?: string;
      boundAt?: string;
      devices?: AuthorizedDeviceInfo[];
    } | null = await cloudGetJson(devlockKey);

    if (!lockData) {
      const devlockRes = await fetchWithTimeout(`${CLOUD_API_BASE}/${devlockKey}?_t=${Date.now()}`, {
        cache: 'no-store'
      }, 3000);
      if (devlockRes.ok) {
        lockData = await devlockRes.json();
      }
    }

    if (lockData) {
      const authorizedDevices = getAuthorizedDevicesList(null, lockData);
      const isCurrentAuthorized = authorizedDevices.some((d) => d.deviceId === localDevId);
      if (!isCurrentAuthorized && authorizedDevices.length >= MAX_AUTHORIZED_DEVICES) {
        return {
          valid: false,
          reason: 'device_mismatch',
          deviceName: authorizedDevices.map((d) => d.deviceName).join(' e ') || 'Outros Aparelhos',
          loginTime: authorizedDevices[0]?.boundAt
        };
      }
    }

    // 2. Checa a sessão ativa deste aparelho em tempo real (permite até 2 aparelhos simultâneos)
    let remoteSession: {
      sessionToken?: string;
      deviceId?: string;
      deviceName?: string;
      createdAt?: string;
      sessionsByDevice?: Record<string, { sessionToken: string; deviceId: string; deviceName: string; createdAt: string }>;
    } | null = await cloudGetJson(sessionKey);

    if (!remoteSession) {
      const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${sessionKey}?_t=${Date.now()}`, {
        cache: 'no-store'
      }, 3000);
      if (res.ok) {
        remoteSession = await res.json();
      }
    }

    if (remoteSession?.sessionsByDevice && typeof remoteSession.sessionsByDevice === 'object') {
      const deviceSessions = Object.values(remoteSession.sessionsByDevice);
      const myRemoteSession = remoteSession.sessionsByDevice[localDevId];
      if (myRemoteSession) {
        if (localToken && myRemoteSession.sessionToken !== localToken) {
          return {
            valid: false,
            reason: 'other_device_logged_in',
            deviceName: myRemoteSession.deviceName || 'Nova Sessão',
            loginTime: myRemoteSession.createdAt
          };
        }
      } else if (deviceSessions.length >= MAX_AUTHORIZED_DEVICES) {
        // Já existem 2 outros aparelhos ativos com sessão e este aparelho foi substituído
        return {
          valid: false,
          reason: 'other_device_logged_in',
          deviceName: deviceSessions.map((s) => s.deviceName).join(' e ') || 'Outros Aparelhos',
          loginTime: deviceSessions[0]?.createdAt
        };
      }
    }
  } catch {
    // Falha temporária de conexão com o servidor: preserva a sessão local
  }

  return { valid: true };
}

/**
 * Encerra e limpa a sessão local e na nuvem
 */
export async function clearActiveSession(userName: string): Promise<void> {
  try {
    localStorage.removeItem('pmpe_session_token');
    localStorage.removeItem('pmpe_session_user');
  } catch {}

  if (userName && !isMasterUser(userName)) {
    const userKey = normalizeUserName(userName);
    const sessionKey = `session_${encodeURIComponent(userKey)}`;
    try {
      await Promise.allSettled([
        fetch(`${CLOUD_API_BASE}/${sessionKey}`, { method: 'DELETE' }),
        supabaseTableDelete('base35_kv_store', `key=eq.${encodeURIComponent(sessionKey)}`)
      ]);
    } catch {}
  }
}

/**
 * Verifica se o aluno tem o Cronograma de Estudos VIP liberado
 * 100% LIBERADO E GRATUITO PARA TODOS OS ALUNOS DA PMPE
 */
export function isScheduleUnlocked(_userName?: string, _userRecord?: UserAccessRecord): boolean {
  return true;
}

/**
 * Libera o Cronograma VIP para o aluno (pelo Comandante Gean ou via chave de ativação)
 */
export async function grantScheduleAccess(targetKeyOrName: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName) || normalizeUserName(targetKeyOrName);
  if (local[localKey]) {
    local[localKey].hasScheduleAccess = true;
    saveLocalUsersRegistry(local);
  }
  localStorage.setItem(`pmpe_vip_schedule_${localKey}`, 'true');

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;
  if (registry[key]) {
    registry[key].hasScheduleAccess = true;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
  }

  // Também grava na chave individual do estudante
  try {
    const studentCloudKey = `student_${encodeURIComponent(key)}`;
    const curRes = await fetchWithTimeout(`${CLOUD_API_BASE}/${studentCloudKey}`, {}, 3000);
    if (curRes.ok) {
      const data = await curRes.json();
      data.hasScheduleAccess = true;
      await fetch(`${CLOUD_API_BASE}/${studentCloudKey}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    }
  } catch {}

  return true;
}

/**
 * Revoga o Cronograma VIP do aluno
 */
export async function revokeScheduleAccess(targetKeyOrName: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName) || normalizeUserName(targetKeyOrName);
  if (local[localKey]) {
    local[localKey].hasScheduleAccess = false;
    saveLocalUsersRegistry(local);
  }
  localStorage.removeItem(`pmpe_vip_schedule_${localKey}`);

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;
  if (registry[key]) {
    registry[key].hasScheduleAccess = false;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
  }
  return true;
}

/**
 * Estrutura para mensagens do Canal de Pedidos & Dúvidas
 */
export interface StudentSupportRequest {
  id: string;
  userName: string;
  type: 'teste_gratis_2dias' | 'atualizacao_base35' | 'cronograma_vip' | 'sugestao' | 'duvida' | 'report_erro' | 'outro';
  message: string;
  whatsappContact?: string;
  createdAt: string;
  status: 'pending' | 'resolved';
}

/**
 * Registra novo pedido do aluno no Canal de Pedidos
 */
export async function submitSupportRequest(
  userName: string,
  type: StudentSupportRequest['type'],
  message: string,
  whatsappContact?: string
): Promise<boolean> {
  const req: StudentSupportRequest = {
    id: 'req_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 6),
    userName,
    type,
    message: message.trim(),
    whatsappContact: (whatsappContact || '').trim(),
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  try {
    const raw = localStorage.getItem('pmpe_support_requests');
    const list: StudentSupportRequest[] = raw ? JSON.parse(raw) : [];
    list.unshift(req);
    localStorage.setItem('pmpe_support_requests', JSON.stringify(list.slice(0, 50)));
  } catch {}

  try {
    await fetch(`${CLOUD_API_BASE}/support_req_${encodeURIComponent(req.id)}?ttl=2592000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req)
    });
    return true;
  } catch {
    return true;
  }
}

/**
 * Busca todos os pedidos recebidos para exibição no painel do Comandante Gean
 */
export async function fetchSupportRequests(): Promise<StudentSupportRequest[]> {
  const local: StudentSupportRequest[] = (() => {
    try {
      return JSON.parse(localStorage.getItem('pmpe_support_requests') || '[]');
    } catch {
      return [];
    }
  })();

  try {
    const listRes = await fetchWithTimeout(`${CLOUD_API_BASE}/?prefix=support_req_&format=json&_t=${Date.now()}`, {}, 3500);
    if (listRes.ok) {
      const keys: string[] = await listRes.json();
      if (Array.isArray(keys)) {
        const fetched = await Promise.all(
          keys.slice(0, 30).map(async (k) => {
            try {
              const r = await fetchWithTimeout(`${CLOUD_API_BASE}/${encodeURIComponent(k)}`, {}, 3000);
              if (r.ok) return await r.json();
            } catch {}
            return null;
          })
        );
        const valid = fetched.filter(Boolean) as StudentSupportRequest[];
        const map = new Map<string, StudentSupportRequest>();
        valid.forEach((v) => map.set(v.id, v));
        local.forEach((l) => map.set(l.id, l));
        return Array.from(map.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      }
    }
  } catch {}

  return local;
}

/**
 * Marca um pedido como resolvido/atendido
 */
export async function updateSupportRequestStatus(id: string, status: 'pending' | 'resolved'): Promise<boolean> {
  try {
    const raw = localStorage.getItem('pmpe_support_requests');
    if (raw) {
      const list: StudentSupportRequest[] = JSON.parse(raw);
      const found = list.find((r) => r.id === id);
      if (found) {
        found.status = status;
        localStorage.setItem('pmpe_support_requests', JSON.stringify(list));
      }
    }
  } catch {}

  try {
    const r = await fetchWithTimeout(`${CLOUD_API_BASE}/support_req_${encodeURIComponent(id)}`, {}, 3000);
    if (r.ok) {
      const req: StudentSupportRequest = await r.json();
      req.status = status;
      await fetch(`${CLOUD_API_BASE}/support_req_${encodeURIComponent(id)}?ttl=2592000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req)
      });
      return true;
    }
  } catch {}
  return true;
}

/**
 * Detecta a localização/imediação aproximada do aluno (Cidade, Estado) por IP ou fuso
 */
export async function detectApproximateLocation(): Promise<string> {
  try {
    const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(2800) });
    if (res.ok) {
      const data = await res.json();
      if (data.city && data.region_code) {
        return `${data.city}, ${data.region_code}`;
      }
    }
  } catch {}

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz.includes('Recife')) return 'Recife, PE';
    if (tz.includes('Fortaleza')) return 'Nordeste, BR';
    if (tz.includes('Sao_Paulo')) return 'São Paulo, SP';
    return 'Pernambuco, BR';
  } catch {
    return 'Região de Acesso Conectada';
  }
}

/**
 * Atualiza os dados de telemetria e progresso do aluno no registro local e na nuvem
 */
export async function updateStudentTelemetry(
  userName: string,
  data: {
    locationCity?: string;
    questionsTodayCount?: number;
    correctTodayCount?: number;
    questionsTotalCount?: number;
    correctTotalCount?: number;
    wrongTotalCount?: number;
    overallAccuracy?: number;
    timeTodaySeconds?: number;
    totalTimeSeconds?: number;
    currentActivity?: string;
    lastHeartbeatIso?: string;
  }
): Promise<void> {
  if (!userName) return;
  const key = normalizeUserName(userName);

  try {
    const registry = getLocalUsersRegistry();
    const foundKey = findUserKey(registry, userName) || key;
    if (registry[foundKey]) {
      registry[foundKey].lastActiveTime = data.lastHeartbeatIso || new Date().toISOString();
      if (data.locationCity) registry[foundKey].lastLocationCity = data.locationCity;
      if (typeof data.questionsTodayCount === 'number') registry[foundKey].questionsTodayCount = data.questionsTodayCount;
      if (typeof data.correctTodayCount === 'number') registry[foundKey].correctTodayCount = data.correctTodayCount;
      if (typeof data.questionsTotalCount === 'number') registry[foundKey].questionsTotalCount = data.questionsTotalCount;
      if (typeof data.correctTotalCount === 'number') registry[foundKey].correctTotalCount = data.correctTotalCount;
      if (typeof data.wrongTotalCount === 'number') registry[foundKey].wrongTotalCount = data.wrongTotalCount;
      if (typeof data.overallAccuracy === 'number') registry[foundKey].overallAccuracy = data.overallAccuracy;
      if (typeof data.timeTodaySeconds === 'number') registry[foundKey].timeTodaySeconds = data.timeTodaySeconds;
      if (typeof data.totalTimeSeconds === 'number') registry[foundKey].totalTimeSeconds = data.totalTimeSeconds;
      if (data.currentActivity) registry[foundKey].currentActivity = data.currentActivity;
      if (data.lastHeartbeatIso) registry[foundKey].lastHeartbeatIso = data.lastHeartbeatIso;

      saveLocalUsersRegistry(registry);
      pushRegistryToCloud(registry).catch(() => {});
    }
  } catch {}
}

/**
 * Salva o telefone, e-mail do aluno e horário de estudos configurado no cronograma
 */
export async function saveStudentPhoneAndScheduleTime(
  userName: string,
  phoneNumber: string,
  studyAlertTime: string,
  email?: string
): Promise<boolean> {
  if (!userName) return false;
  const key = normalizeUserName(userName);

  try {
    const registry = getLocalUsersRegistry();
    if (!registry[key]) {
      registry[key] = {
        name: userName.trim(),
        status: 'approved',
        isAdmin: false,
        requestedAt: new Date().toISOString(),
        hasChangedPassword: false
      };
    }

    registry[key].phoneNumber = phoneNumber.trim();
    registry[key].studyAlertTime = studyAlertTime.trim();
    if (email && email.trim()) {
      registry[key].email = email.trim();
    }
    registry[key].lastActiveTime = new Date().toISOString();

    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
    return true;
  } catch (err) {
    console.error('Erro ao salvar dados de contato do aluno:', err);
    return false;
  }
}

// ============================================================================
// CONTROLE DE ATUALIZAÇÃO PAGA BASE 35 (LIBERAÇÃO VIA WHATSAPP PELO COMANDANTE)
// ============================================================================

export type Base35LockMode = 'features' | 'full';

export interface Base35UpdateConfig {
  lockMode: Base35LockMode; // 'features' = trava novidades (+400Q, Voz Quartel, Redação Foto, Simulado Domingo); 'full' = trava plataforma nova inteira
  whatsappNumber: string;   // Ex: '5581987960927'
  updatePriceLabel: string; // Ex: 'R$ 19,90' ou '' (negociar direto no WhatsApp)
  trialEnabled?: boolean;   // Permite cadastro de novos alunos por 2 dias grátis (degustação parcial)
  updatedAt?: string;
}

const BASE35_CONFIG_LOCAL_KEY = 'base35_update_config_v1';
const BASE35_CONFIG_CLOUD_KEY = 'base35_update_config_v1';
export const DEFAULT_COMMANDER_WHATSAPP = '5581987960927';
export const TRIAL_DURATION_MS = 48 * 60 * 60 * 1000; // 48 horas exatas (2 dias grátis)

export interface TrialStatusInfo {
  isTrial: boolean;
  isExpired: boolean;
  remainingMs: number;
  remainingLabel: string;
  expiresAtIso?: string;
}

export function formatTrialRemaining(ms: number): string {
  const safe = Math.max(0, Math.floor(ms / 1000));
  if (safe <= 0) return 'Expirado';
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  if (days > 0) return `${days}d ${hours}h ${mins}min`;
  if (hours > 0) return `${hours}h ${mins}min`;
  return `${Math.max(1, mins)}min`;
}

export function computeTrialStatus(
  record?: Pick<UserAccessRecord, 'isTrial' | 'trialExpiresAt'> | null
): TrialStatusInfo {
  if (!record || !record.isTrial) {
    return { isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' };
  }
  const expMs = record.trialExpiresAt ? new Date(record.trialExpiresAt).getTime() : 0;
  const remainingMs = Math.max(0, expMs - Date.now());
  const isExpired = !expMs || remainingMs <= 0;
  return {
    isTrial: true,
    isExpired,
    remainingMs,
    remainingLabel: formatTrialRemaining(remainingMs),
    expiresAtIso: record.trialExpiresAt
  };
}

export function getUserTrialStatusLocal(userName?: string | null): TrialStatusInfo {
  if (!userName || isMasterUser(userName)) {
    return { isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' };
  }
  try {
    const reg = getLocalUsersRegistry();
    const key = findUserKey(reg, userName);
    if (key && reg[key]) {
      return computeTrialStatus(reg[key]);
    }
    const norm = normalizeUserName(userName);
    const raw = localStorage.getItem(`base35_trial_meta_${norm}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      return computeTrialStatus(parsed);
    }
  } catch {}
  return { isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' };
}

export function getDefaultBase35UpdateConfig(): Base35UpdateConfig {
  return {
    lockMode: 'features',
    whatsappNumber: DEFAULT_COMMANDER_WHATSAPP,
    updatePriceLabel: 'R$ 10,00',
    trialEnabled: true
  };
}

export function getLocalBase35UpdateConfig(): Base35UpdateConfig {
  try {
    const raw = localStorage.getItem(BASE35_CONFIG_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        lockMode: parsed.lockMode === 'full' ? 'full' : 'features',
        whatsappNumber: String(parsed.whatsappNumber || DEFAULT_COMMANDER_WHATSAPP).replace(/\D/g, '') || DEFAULT_COMMANDER_WHATSAPP,
        updatePriceLabel: typeof parsed.updatePriceLabel === 'string' ? parsed.updatePriceLabel : '',
        trialEnabled: parsed.trialEnabled !== false,
        updatedAt: parsed.updatedAt
      };
    }
  } catch {}
  return getDefaultBase35UpdateConfig();
}

export async function fetchBase35UpdateConfigFromCloud(): Promise<Base35UpdateConfig> {
  const local = getLocalBase35UpdateConfig();
  try {
    const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${BASE35_CONFIG_CLOUD_KEY}?_t=${Date.now()}`, {
      cache: 'no-store'
    }, 3500);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        const merged: Base35UpdateConfig = {
          lockMode: data.lockMode === 'full' ? 'full' : 'features',
          whatsappNumber: String(data.whatsappNumber || DEFAULT_COMMANDER_WHATSAPP).replace(/\D/g, '') || DEFAULT_COMMANDER_WHATSAPP,
          updatePriceLabel: typeof data.updatePriceLabel === 'string' ? data.updatePriceLabel : '',
          trialEnabled: data.trialEnabled !== false,
          updatedAt: data.updatedAt
        };
        try {
          localStorage.setItem(BASE35_CONFIG_LOCAL_KEY, JSON.stringify(merged));
        } catch {}
        return merged;
      }
    }
  } catch {}
  return local;
}

export async function saveBase35UpdateConfig(config: Base35UpdateConfig): Promise<boolean> {
  const clean: Base35UpdateConfig = {
    lockMode: config.lockMode === 'full' ? 'full' : 'features',
    whatsappNumber: (config.whatsappNumber || DEFAULT_COMMANDER_WHATSAPP).replace(/\D/g, '') || DEFAULT_COMMANDER_WHATSAPP,
    updatePriceLabel: (config.updatePriceLabel || '').trim(),
    trialEnabled: config.trialEnabled !== false,
    updatedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(BASE35_CONFIG_LOCAL_KEY, JSON.stringify(clean));
  } catch {}

  try {
    const res = await fetchWithTimeout(`${CLOUD_API_BASE}/${BASE35_CONFIG_CLOUD_KEY}?ttl=31536000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(clean)
    }, 4500);
    return res.ok;
  } catch {
    return false;
  }
}

export function buildTrialEnrollWhatsAppUrl(
  userName: string,
  phoneNumber?: string,
  featureLabel?: string,
  expired: boolean = false,
  config?: Base35UpdateConfig
): string {
  const cfg = config || getLocalBase35UpdateConfig();
  const phone = (cfg.whatsappNumber || DEFAULT_COMMANDER_WHATSAPP).replace(/\D/g, '') || DEFAULT_COMMANDER_WHATSAPP;
  const normalizedPhone = phone.startsWith('55') ? phone : `55${phone}`;
  const phoneSnippet = phoneNumber ? ` (Meu WhatsApp: ${phoneNumber})` : '';
  const intro = expired
    ? `Olá Comandante Gean! Meu teste grátis de 2 dias na *BASE 35 PMPE 2026* encerrou e eu quero fazer minha matrícula completa agora!`
    : `Olá Comandante Gean! Estou no teste grátis de 2 dias da *BASE 35 PMPE 2026* e quero liberar a plataforma completa!`;
  const featureSnippet = featureLabel ? ` Quero desbloquear "${featureLabel}" e todos os módulos!` : '';
  const text = `${intro}\n👤 *Nome:* ${userName || 'Novo Aluno'}${phoneSnippet}${featureSnippet}`;
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(text)}`;
}

export function buildBase35UpgradeWhatsAppUrl(
  userName: string,
  featureLabel?: string,
  config?: Base35UpdateConfig
): string {
  const cfg = config || getLocalBase35UpdateConfig();
  const phone = (cfg.whatsappNumber || DEFAULT_COMMANDER_WHATSAPP).replace(/\D/g, '') || DEFAULT_COMMANDER_WHATSAPP;
  const normalizedPhone = phone.startsWith('55') ? phone : `55${phone}`;
  const priceSnippet = cfg.updatePriceLabel ? ` (Valor: ${cfg.updatePriceLabel})` : '';
  const featureSnippet = featureLabel ? ` Quero desbloquear "${featureLabel}" e todas as novidades!` : ' Quero desbloquear todas as novidades da versão atualizada!';
  const text = `Olá Comandante Gean! Sou o(a) aluno(a) *${userName || 'Matriculado'}* da plataforma PMPE 2026 e quero efetuar o pagamento para liberar a *Atualização BASE 35* na minha conta${priceSnippet}.${featureSnippet}`;
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(text)}`;
}

async function syncAtomicBase35Flag(
  userKey: string,
  granted: boolean,
  extra?: { isTrial?: boolean; trialExpiresAt?: string }
): Promise<void> {
  const atomicKey = `base35_access_${encodeURIComponent(userKey)}`;
  try {
    await fetchWithTimeout(`${CLOUD_API_BASE}/${atomicKey}?ttl=31536000`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hasBase35Update: granted,
        isTrial: Boolean(extra?.isTrial),
        trialExpiresAt: extra?.trialExpiresAt,
        updatedAt: new Date().toISOString()
      })
    }, 3500);
  } catch {}
}

/**
 * Utilitários oficiais de CPF (normalização, máscara 000.000.000-00 e validação dos dígitos verificadores)
 */
export function normalizeCpf(cpf: string): string {
  return (cpf || '').replace(/\D/g, '').slice(0, 11);
}

export function formatCpf(cpf: string): string {
  const digits = normalizeCpf(cpf);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

export function isValidCpf(cpf: string): boolean {
  const digits = normalizeCpf(cpf);
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum1 = 0;
  for (let i = 0; i < 9; i++) {
    sum1 += parseInt(digits.charAt(i), 10) * (10 - i);
  }
  let check1 = (sum1 * 10) % 11;
  if (check1 === 10) check1 = 0;
  if (check1 !== parseInt(digits.charAt(9), 10)) return false;

  let sum2 = 0;
  for (let i = 0; i < 10; i++) {
    sum2 += parseInt(digits.charAt(i), 10) * (11 - i);
  }
  let check2 = (sum2 * 10) % 11;
  if (check2 === 10) check2 = 0;
  return check2 === parseInt(digits.charAt(10), 10);
}

/**
 * Cadastro público de Teste Grátis de 2 Dias (48h) para novos alunos com proteção anti-abuso (1 teste por CPF e por aparelho)
 */
export async function registerFreeTrialUser(
  name: string,
  cpfInput: string,
  phoneNumber: string,
  pass: string,
  referredByCode?: string
): Promise<{
  success: boolean;
  message: string;
  alreadyUsedDevice?: boolean;
  alreadyUsedCpf?: boolean;
  userRecord?: UserAccessRecord;
}> {
  const cleanName = name.trim();
  const cpfDigits = normalizeCpf(cpfInput);
  const formattedCpf = formatCpf(cpfDigits);
  const cleanPhone = phoneNumber.trim();
  const phoneDigits = cleanPhone.replace(/\D/g, '');
  const cleanPass = pass.trim();

  const cfg = await fetchBase35UpdateConfigFromCloud();
  if (cfg.trialEnabled === false) {
    return {
      success: false,
      message: 'O cadastro de teste grátis de 2 dias está temporariamente pausado pelo Comandante Gean. Fale direto no WhatsApp para fazer sua matrícula!'
    };
  }

  if (!cleanName || cleanName.length < 3) {
    return { success: false, message: 'Informe seu nome completo ou nome de guerra (mínimo 3 letras).' };
  }
  if (isMasterUser(cleanName)) {
    return { success: false, message: 'Esta identificação é reservada ao Comando.' };
  }
  if (!isValidCpf(cpfDigits)) {
    return {
      success: false,
      message: 'Informe um CPF válido com 11 dígitos (ex: 000.000.000-00). CPFs inválidos ou repetidos não são aceitos.'
    };
  }
  if (phoneDigits.length < 10) {
    return { success: false, message: 'Informe um WhatsApp válido com DDD (ex: 81 99999-9999).' };
  }
  if (!cleanPass || cleanPass.length < 4) {
    return { success: false, message: 'Crie uma senha com pelo menos 4 caracteres para acessar seus 2 dias grátis.' };
  }

  const deviceId = getCurrentDeviceId();
  const deviceName = getDeviceFriendlyName();
  const trialDeviceKey = `trial_dev_${encodeURIComponent(deviceId)}`;
  const trialCpfKey = `trial_cpf_${cpfDigits}`;

  // 1. Proteção Anti-Repetição por CPF (Local + Supabase + KVdb — impede o mesmo aluno de repetir teste com outro nome/celular)
  try {
    const rawUsedCpfs = localStorage.getItem('base35_trial_used_cpfs');
    const localUsedCpfs: string[] = rawUsedCpfs ? JSON.parse(rawUsedCpfs) : [];
    if (Array.isArray(localUsedCpfs) && localUsedCpfs.includes(cpfDigits)) {
      return {
        success: false,
        alreadyUsedCpf: true,
        alreadyUsedDevice: true,
        message: `O CPF ${formattedCpf} já utilizou o teste grátis da BASE 35. Cada aluno tem direito a apenas 1 degustação gratuita por CPF. Chame o Comandante Gean no WhatsApp para liberar a plataforma completa!`
      };
    }

    const existingCpfTrial = await cloudGetJson<{ cpf?: string; userName?: string }>(trialCpfKey);
    if (existingCpfTrial && (existingCpfTrial.cpf || existingCpfTrial.userName)) {
      try {
        const nextCpfs = Array.from(new Set([...(Array.isArray(localUsedCpfs) ? localUsedCpfs : []), cpfDigits]));
        localStorage.setItem('base35_trial_used_cpfs', JSON.stringify(nextCpfs));
      } catch {}
      return {
        success: false,
        alreadyUsedCpf: true,
        alreadyUsedDevice: true,
        message: `O CPF ${formattedCpf} já ativou um teste grátis anteriormente na BASE 35. Não é permitido repetir o teste gratuito com o mesmo CPF. Fale com o Comandante Gean no WhatsApp para ativar o acesso completo!`
      };
    }
  } catch {}

  // 2. Proteção Anti-Abuso por Aparelho (Local + Supabase + KVdb)
  try {
    const localUsed = localStorage.getItem('base35_trial_used_device');
    if (localUsed) {
      return {
        success: false,
        alreadyUsedDevice: true,
        message: 'Este aparelho já utilizou o teste grátis de 2 dias da BASE 35. Fale com o Comandante Gean no WhatsApp para liberar sua matrícula completa!'
      };
    }
    const existingTrial = await cloudGetJson<{ deviceId?: string; userName?: string }>(trialDeviceKey);
    if (existingTrial && existingTrial.deviceId) {
      try {
        localStorage.setItem('base35_trial_used_device', existingTrial.userName || 'used');
      } catch {}
      return {
        success: false,
        alreadyUsedDevice: true,
        message: `Este aparelho já ativou um teste grátis de 2 dias anteriormente (${existingTrial.userName || 'conta anterior'}). Fale com o Comandante Gean no WhatsApp para ativar o acesso completo!`
      };
    }
  } catch {}

  // 3. Verifica se já existe conta com esse CPF ou com esse nome no registro geral (não permite duplicidade!)
  const key = normalizeUserName(cleanName);
  const registry = await fetchRegistryFromCloud();
  const duplicateCpfAccount = Object.values(registry).find(
    (rec) => rec.cpf && normalizeCpf(rec.cpf) === cpfDigits
  );
  if (duplicateCpfAccount) {
    return {
      success: false,
      alreadyUsedCpf: true,
      alreadyUsedDevice: true,
      message: `O CPF ${formattedCpf} já está vinculado à conta "${duplicateCpfAccount.name}". Vá na aba "Já Sou Matriculado" para entrar ou fale com o Comandante Gean no WhatsApp!`
    };
  }

  const existingKey = findUserKey(registry, cleanName);
  if (existingKey && registry[existingKey]) {
    return {
      success: false,
      message: `Já existe uma conta cadastrada com o nome "${cleanName}". Vá na aba "Já Sou Matriculado" e entre com sua senha!`
    };
  }

  const nowIso = new Date().toISOString();
  const expiresIso = new Date(Date.now() + TRIAL_DURATION_MS).toISOString();

  // Resolve indicador (Sistema "Recrute um Guerreiro") caso tenha vindo por link ?ref= ou código
  let resolvedReferrerName: string | undefined;
  let resolvedReferrerCode: string | undefined;
  const cleanRefInput = (referredByCode || '').trim().toUpperCase();
  if (cleanRefInput) {
    resolvedReferrerCode = cleanRefInput;
    for (const rec of Object.values(registry)) {
      const recClean = rec.name
        .trim()
        .toUpperCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/^(SOLDADO|SD\.?|RECRUTA|ALUNO|GUERREIRO|PMPE)\s+/i, '')
        .replace(/[^A-Z0-9]/g, '');
      const prefix = (recClean.slice(0, 5) || 'PMPE').padEnd(4, 'X');
      let h = 0;
      const seed = rec.name.trim().toLowerCase();
      for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 90 + 10;
      const derivedCode = (rec.referralCode || `B35-${prefix}${h}`).toUpperCase();
      if (derivedCode === cleanRefInput || normalizeUserName(rec.name).toUpperCase() === cleanRefInput) {
        resolvedReferrerName = rec.name;
        resolvedReferrerCode = derivedCode;
        break;
      }
    }
    if (!resolvedReferrerName) {
      resolvedReferrerName = cleanRefInput;
    }
  }

  // Gera código próprio de indicação para o novo recruta
  const ownClean = cleanName
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(SOLDADO|SD\.?|RECRUTA|ALUNO|GUERREIRO|PMPE)\s+/i, '')
    .replace(/[^A-Z0-9]/g, '');
  const ownPrefix = (ownClean.slice(0, 5) || 'PMPE').padEnd(4, 'X');
  let ownHash = 0;
  const ownSeed = cleanName.toLowerCase();
  for (let i = 0; i < ownSeed.length; i++) ownHash = (ownHash * 31 + ownSeed.charCodeAt(i)) % 90 + 10;
  const ownReferralCode = `B35-${ownPrefix}${ownHash}`;

  const trialUser: UserAccessRecord = {
    name: cleanName,
    status: 'approved',
    isAdmin: false,
    requestedAt: nowIso,
    approvedAt: nowIso,
    hasChangedPassword: true,
    personalPassword: cleanPass,
    cpf: cpfDigits,
    phoneNumber: cleanPhone,
    hasBase35Update: false,
    isTrial: true,
    trialStartedAt: nowIso,
    trialExpiresAt: expiresIso,
    boundDeviceId: deviceId,
    boundDeviceName: deviceName,
    boundAt: nowIso,
    boundDevices: [{ deviceId, deviceName, boundAt: nowIso, lastSeenAt: nowIso }],
    referralCode: ownReferralCode,
    referredBy: resolvedReferrerName,
    referredByCode: resolvedReferrerCode
  };

  // Salva localmente + marca CPF e aparelho + sincroniza na nuvem
  registry[key] = trialUser;
  saveLocalUsersRegistry(registry);
  try {
    localStorage.setItem('base35_trial_used_device', cleanName);
    const rawUsedCpfs = localStorage.getItem('base35_trial_used_cpfs');
    const prevCpfs: string[] = rawUsedCpfs ? JSON.parse(rawUsedCpfs) : [];
    const nextCpfs = Array.from(new Set([...(Array.isArray(prevCpfs) ? prevCpfs : []), cpfDigits]));
    localStorage.setItem('base35_trial_used_cpfs', JSON.stringify(nextCpfs));
    localStorage.setItem(`base35_trial_meta_${key}`, JSON.stringify({ isTrial: true, trialExpiresAt: expiresIso }));
    localStorage.setItem(`base35_update_unlocked_${key}`, 'false');
  } catch {}

  await pushRegistryToCloud(registry);
  await syncAtomicBase35Flag(key, false, { isTrial: true, trialExpiresAt: expiresIso });

  // Grava bloqueio permanente por CPF e por aparelho no Supabase + KVdb e trava de dispositivo único
  try {
    await Promise.allSettled([
      cloudPutJson(trialCpfKey, {
        cpf: cpfDigits,
        formattedCpf,
        userName: cleanName,
        phoneNumber: cleanPhone,
        deviceId,
        createdAt: nowIso
      }),
      cloudPutJson(trialDeviceKey, {
        deviceId,
        deviceName,
        userName: cleanName,
        cpf: cpfDigits,
        phoneNumber: cleanPhone,
        createdAt: nowIso
      }),
      cloudPutJson(`devlock_${encodeURIComponent(key)}`, {
        deviceId,
        deviceName,
        userName: cleanName,
        boundAt: nowIso,
        devices: [{ deviceId, deviceName, boundAt: nowIso, lastSeenAt: nowIso }]
      }),
      fetchWithTimeout(`${CLOUD_API_BASE}/devlock_${encodeURIComponent(key)}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceId,
          deviceName,
          userName: cleanName,
          boundAt: nowIso,
          devices: [{ deviceId, deviceName, boundAt: nowIso, lastSeenAt: nowIso }]
        })
      }, 3500),
      fetchWithTimeout(`${CLOUD_API_BASE}/student_${encodeURIComponent(key)}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          cpf: cpfDigits,
          phoneNumber: cleanPhone,
          firstLogin: nowIso,
          lastLogin: nowIso,
          isTrial: true,
          trialStartedAt: nowIso,
          trialExpiresAt: expiresIso,
          hasBase35Update: false,
          totalSessions: 1,
          totalAnswered: 0,
          totalCorrect: 0,
          totalWrong: 0,
          overallAccuracy: 0,
          totalScore: 0,
          totalXp: 0,
          totalTimeSpentSeconds: 0,
          averageTimePerQuestion: 0,
          sessions: [],
          subjectStats: {}
        })
      }, 3500)
    ]);
  } catch {}

  // Notifica automaticamente a Caixa de Pedidos do Comandante Gean com o novo Lead (incluindo CPF)!
  submitSupportRequest(
    cleanName,
    'teste_gratis_2dias',
    `Novo aluno ativou o Teste Grátis de 2 Dias (48h) na BASE 35! CPF: ${formattedCpf} • Expira em ${new Date(expiresIso).toLocaleString('pt-BR')}.`,
    cleanPhone
  ).catch(() => {});

  return {
    success: true,
    message: `🎁 Teste Grátis de 2 Dias (48h) ativado! Bem-vindo(a) à degustação BASE 35, ${cleanName}!`,
    userRecord: trialUser
  };
}

/**
 * Converte um aluno do Teste Grátis de 2 Dias em ALUNO MATRICULADO DEFINITIVO (+ BASE 35 liberada)
 */
export async function convertTrialToFullStudent(
  targetKeyOrName: string,
  grantBase35: boolean = true
): Promise<boolean> {
  const nowIso = new Date().toISOString();
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName) || normalizeUserName(targetKeyOrName);
  if (local[localKey]) {
    local[localKey].status = 'approved';
    local[localKey].isTrial = false;
    local[localKey].trialExpiresAt = undefined;
    local[localKey].convertedFromTrialAt = nowIso;
    local[localKey].hasBase35Update = grantBase35;
    if (grantBase35) local[localKey].base35UpdatedAt = nowIso;
    saveLocalUsersRegistry(local);
  }
  try {
    localStorage.setItem(`base35_update_unlocked_${localKey}`, grantBase35 ? 'true' : 'false');
    localStorage.setItem(`base35_trial_meta_${localKey}`, JSON.stringify({ isTrial: false }));
  } catch {}

  await syncAtomicBase35Flag(localKey, grantBase35, { isTrial: false });

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;
  if (key !== localKey) {
    await syncAtomicBase35Flag(key, grantBase35, { isTrial: false });
  }
  if (registry[key]) {
    registry[key].status = 'approved';
    registry[key].isTrial = false;
    registry[key].trialExpiresAt = undefined;
    registry[key].convertedFromTrialAt = nowIso;
    registry[key].hasBase35Update = grantBase35;
    if (grantBase35) registry[key].base35UpdatedAt = nowIso;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
  }

  try {
    const studentCloudKey = `student_${encodeURIComponent(key)}`;
    const curRes = await fetchWithTimeout(`${CLOUD_API_BASE}/${studentCloudKey}`, {}, 3000);
    if (curRes.ok) {
      const data = await curRes.json();
      data.isTrial = false;
      data.trialExpiresAt = undefined;
      data.convertedFromTrialAt = nowIso;
      data.hasBase35Update = grantBase35;
      if (grantBase35) data.base35UpdatedAt = nowIso;
      await fetch(`${CLOUD_API_BASE}/${studentCloudKey}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    }
  } catch {}

  return true;
}

/**
 * Checagem local síncrona se o aluno possui a Atualização Paga BASE 35.
 * IMPORTANTE: Para alunos já matriculados anteriormente, retorna FALSE até o Comandante Gean liberar!
 */
export function hasUserBase35UpdateLocal(userName?: string | null): boolean {
  if (!userName) return false;
  if (isMasterUser(userName)) return true;
  try {
    const reg = getLocalUsersRegistry();
    const key = findUserKey(reg, userName);
    if (key && reg[key]?.hasBase35Update === true) return true;
    const norm = normalizeUserName(userName);
    if (localStorage.getItem(`base35_update_unlocked_${norm}`) === 'true') return true;
  } catch {}
  return false;
}

/**
 * Consulta em tempo real na nuvem KVdb o status de Atualização BASE 35 + Teste Grátis 2 Dias do aluno
 */
export async function checkUserBase35UpdateFromCloud(
  userName: string
): Promise<{
  unlocked: boolean;
  config: Base35UpdateConfig;
  trial: TrialStatusInfo;
  phoneNumber?: string;
}> {
  const config = await fetchBase35UpdateConfigFromCloud();
  const emptyTrial: TrialStatusInfo = { isTrial: false, isExpired: false, remainingMs: 0, remainingLabel: '' };
  if (!userName) return { unlocked: false, config, trial: emptyTrial };
  if (isMasterUser(userName)) return { unlocked: true, config, trial: emptyTrial };

  const normKey = normalizeUserName(userName);

  // 1. Checa chave atômica ultrarrápida base35_access_{key} (prioridade máxima)
  try {
    const atomicRes = await fetchWithTimeout(`${CLOUD_API_BASE}/base35_access_${encodeURIComponent(normKey)}?_t=${Date.now()}`, {
      cache: 'no-store'
    }, 3500);
    if (atomicRes.ok) {
      const data = await atomicRes.json();
      if (data && typeof data.hasBase35Update === 'boolean') {
        const unlocked = data.hasBase35Update === true;
        const trial = computeTrialStatus({
          isTrial: Boolean(data.isTrial),
          trialExpiresAt: data.trialExpiresAt
        });
        try {
          localStorage.setItem(`base35_update_unlocked_${normKey}`, unlocked ? 'true' : 'false');
          localStorage.setItem(`base35_trial_meta_${normKey}`, JSON.stringify({ isTrial: trial.isTrial, trialExpiresAt: trial.expiresAtIso }));
        } catch {}
        const localReg = getLocalUsersRegistry();
        const localFoundKey = findUserKey(localReg, userName);
        return {
          unlocked,
          config,
          trial,
          phoneNumber: localFoundKey ? localReg[localFoundKey]?.phoneNumber : undefined
        };
      }
    }
  } catch {}

  // 2. Checa registro geral na nuvem (auth_registry_pmpe_v2)
  try {
    const reg = await fetchRegistryFromCloud();
    const key = findUserKey(reg, userName);
    const rec = key ? reg[key] : undefined;
    const unlocked = Boolean(rec?.hasBase35Update === true);
    const trial = computeTrialStatus(rec);
    try {
      localStorage.setItem(`base35_update_unlocked_${normKey}`, unlocked ? 'true' : 'false');
      localStorage.setItem(`base35_trial_meta_${normKey}`, JSON.stringify({ isTrial: trial.isTrial, trialExpiresAt: trial.expiresAtIso }));
    } catch {}
    return { unlocked, config, trial, phoneNumber: rec?.phoneNumber };
  } catch {}

  return {
    unlocked: hasUserBase35UpdateLocal(userName),
    config,
    trial: getUserTrialStatusLocal(userName)
  };
}

/**
 * Libera a Atualização Paga BASE 35 para um aluno específico (uso exclusivo do Comandante Gean)
 */
export async function grantBase35UpdateAccess(targetKeyOrName: string): Promise<boolean> {
  const nowIso = new Date().toISOString();
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName) || normalizeUserName(targetKeyOrName);
  if (local[localKey]) {
    local[localKey].hasBase35Update = true;
    local[localKey].base35UpdatedAt = nowIso;
    saveLocalUsersRegistry(local);
  }
  try {
    localStorage.setItem(`base35_update_unlocked_${localKey}`, 'true');
  } catch {}

  await syncAtomicBase35Flag(localKey, true);

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;
  if (key !== localKey) {
    await syncAtomicBase35Flag(key, true);
  }
  if (registry[key]) {
    registry[key].hasBase35Update = true;
    registry[key].base35UpdatedAt = nowIso;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
  }

  // Sincroniza também na chave individual student_*
  try {
    const studentCloudKey = `student_${encodeURIComponent(key)}`;
    const curRes = await fetchWithTimeout(`${CLOUD_API_BASE}/${studentCloudKey}`, {}, 3000);
    if (curRes.ok) {
      const data = await curRes.json();
      data.hasBase35Update = true;
      data.base35UpdatedAt = nowIso;
      await fetch(`${CLOUD_API_BASE}/${studentCloudKey}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    }
  } catch {}

  return true;
}

/**
 * Revoga / trava a Atualização Paga BASE 35 de um aluno específico (uso exclusivo do Comandante Gean)
 */
export async function revokeBase35UpdateAccess(targetKeyOrName: string): Promise<boolean> {
  const local = getLocalUsersRegistry();
  const localKey = findUserKey(local, targetKeyOrName) || normalizeUserName(targetKeyOrName);
  if (local[localKey]) {
    local[localKey].hasBase35Update = false;
    saveLocalUsersRegistry(local);
  }
  try {
    localStorage.setItem(`base35_update_unlocked_${localKey}`, 'false');
  } catch {}

  await syncAtomicBase35Flag(localKey, false);

  const registry = await fetchRegistryFromCloud();
  const key = findUserKey(registry, targetKeyOrName) || localKey;
  if (key !== localKey) {
    await syncAtomicBase35Flag(key, false);
  }
  if (registry[key]) {
    registry[key].hasBase35Update = false;
    saveLocalUsersRegistry(registry);
    await pushRegistryToCloud(registry);
  }

  try {
    const studentCloudKey = `student_${encodeURIComponent(key)}`;
    const curRes = await fetchWithTimeout(`${CLOUD_API_BASE}/${studentCloudKey}`, {}, 3000);
    if (curRes.ok) {
      const data = await curRes.json();
      data.hasBase35Update = false;
      await fetch(`${CLOUD_API_BASE}/${studentCloudKey}?ttl=31536000`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    }
  } catch {}

  return true;
}

/**
 * Grava resumo do Simulado Automático de Domingo na ficha do aluno (para visibilidade ao vivo no Painel do Comandante)
 */
export async function recordStudentSundaySummary(
  userName: string,
  summary: {
    editionNumber: number;
    score: number;
    total: number;
    sundayDateStr: string;
    totalCompleted: number;
  }
): Promise<void> {
  if (!userName) return;
  const key = normalizeUserName(userName);
  try {
    const registry = getLocalUsersRegistry();
    const foundKey = findUserKey(registry, userName) || key;
    if (registry[foundKey]) {
      registry[foundKey].lastSundayEdition = summary.editionNumber;
      registry[foundKey].lastSundayScore = summary.score;
      registry[foundKey].lastSundayTotal = summary.total;
      registry[foundKey].lastSundayDate = summary.sundayDateStr;
      registry[foundKey].sundaySimuladosCount = summary.totalCompleted;
      saveLocalUsersRegistry(registry);
      pushRegistryToCloud(registry).catch(() => {});
    }
  } catch {}
}



