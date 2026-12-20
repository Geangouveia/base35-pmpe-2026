/**
 * MOTOR DE CRESCIMENTO, GESTÃO & VENDAS BASE 35
 *  - #3 Sistema de Indicação ("Recrute um Guerreiro") com código único + rastreio de URL (?ref=)
 *  - #4 Chaves de Liberação Automática Pós-Pix (uso único, sincronizadas na nuvem)
 *  - #5 Mural de "Ordens do Dia" do Comandante (aviso global em tempo real)
 */

import { cloudGetJson, cloudPutJson } from './cloudStorage';
import {
  fetchRegistryFromCloud,
  saveLocalUsersRegistry,
  pushRegistryToCloud,
  normalizeUserName,
  grantBase35UpdateAccess,
  grantScheduleAccess,
  convertTrialToFullStudent,
  getCurrentDeviceId,
  getDeviceFriendlyName,
  getAuthorizedDevicesList,
  MAX_AUTHORIZED_DEVICES,
  type UserAccessRecord
} from './authManager';

// ==================== #3 SISTEMA DE INDICAÇÃO ("RECRUTE UM GUERREIRO") ====================

const PENDING_REF_CODE_STORAGE_KEY = 'base35_pending_referral_code_v1';

/**
 * Gera um código de indicação curto, determinístico e memorável para qualquer aluno (ex: B35-GEAN42)
 */
export function buildUserReferralCode(userName: string): string {
  const clean = userName
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(SOLDADO|SD\.?|RECRUTA|ALUNO|GUERREIRO|PMPE)\s+/i, '')
    .replace(/[^A-Z0-9]/g, '');

  const prefix = (clean.slice(0, 5) || 'PMPE').padEnd(4, 'X');
  let hash = 0;
  const seed = userName.trim().toLowerCase();
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 90 + 10;
  }
  return `B35-${prefix}${hash}`;
}

export function buildReferralShareUrl(userName: string): string {
  const code = buildUserReferralCode(userName);
  if (typeof window === 'undefined') {
    return `https://geangouveia.github.io/missao-pmpe-2026/?ref=${encodeURIComponent(code)}`;
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?ref=${encodeURIComponent(code)}`;
}

export function savePendingReferralCode(code: string | null): void {
  try {
    if (!code || !code.trim()) {
      localStorage.removeItem(PENDING_REF_CODE_STORAGE_KEY);
    } else {
      localStorage.setItem(PENDING_REF_CODE_STORAGE_KEY, code.trim().toUpperCase());
    }
  } catch {
    // fallback
  }
}

export function getPendingReferralCode(): string {
  try {
    return localStorage.getItem(PENDING_REF_CODE_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

/**
 * Resolve o nome do aluno indicador a partir de um código (ex: B35-JOAO47)
 */
export function resolveReferrerFromRegistry(
  registry: Record<string, UserAccessRecord>,
  refCode?: string
): { key: string; name: string; code: string } | null {
  if (!refCode || !refCode.trim()) return null;
  const target = refCode.trim().toUpperCase();
  for (const [key, rec] of Object.entries(registry)) {
    const userCode = (rec.referralCode || buildUserReferralCode(rec.name)).toUpperCase();
    if (userCode === target || normalizeUserName(rec.name).toUpperCase() === target) {
      return { key, name: rec.name, code: userCode };
    }
  }
  return null;
}

export interface ReferralEntry {
  referredKey: string;
  referredName: string;
  referredPhone?: string;
  referrerName: string;
  referrerCode: string;
  joinedAt: string;
  status: 'trial' | 'paid' | 'pending';
}

export function getReferralLeaderboardFromRegistry(registry: Record<string, UserAccessRecord>): {
  entries: ReferralEntry[];
  byReferrer: Array<{
    referrerName: string;
    referrerCode: string;
    totalRecruited: number;
    paidConversions: number;
    recruits: ReferralEntry[];
  }>;
} {
  const entries: ReferralEntry[] = [];
  const grouped = new Map<string, { referrerName: string; referrerCode: string; recruits: ReferralEntry[] }>();

  for (const [key, rec] of Object.entries(registry)) {
    if (!rec.referredBy && !rec.referredByCode) continue;
    const refName = rec.referredBy || rec.referredByCode || 'Indicação';
    const refCode = rec.referredByCode || buildUserReferralCode(refName);
    const entry: ReferralEntry = {
      referredKey: key,
      referredName: rec.name,
      referredPhone: rec.phoneNumber,
      referrerName: refName,
      referrerCode: refCode,
      joinedAt: rec.requestedAt,
      status: rec.isTrial ? 'trial' : rec.status === 'approved' ? 'paid' : 'pending'
    };
    entries.push(entry);

    const groupKey = refCode.toUpperCase();
    const cur = grouped.get(groupKey) || { referrerName: refName, referrerCode: refCode, recruits: [] };
    cur.recruits.push(entry);
    grouped.set(groupKey, cur);
  }

  entries.sort((a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime());

  const byReferrer = Array.from(grouped.values())
    .map((g) => ({
      referrerName: g.referrerName,
      referrerCode: g.referrerCode,
      totalRecruited: g.recruits.length,
      paidConversions: g.recruits.filter((r) => r.status === 'paid').length,
      recruits: g.recruits
    }))
    .sort((a, b) => b.paidConversions - a.paidConversions || b.totalRecruited - a.totalRecruited);

  return { entries, byReferrer };
}

// ==================== #4 CHAVES VIP DE LIBERAÇÃO AUTOMÁTICA (PÓS-PIX) ====================

const VIP_KEYS_CLOUD_KEY = 'base35_vip_activation_keys_v1';
const VIP_KEYS_LOCAL_KEY = 'base35_vip_activation_keys_local_v1';

export type VipKeyPlan = 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip';

export interface VipActivationKey {
  code: string;
  plan: VipKeyPlan;
  note?: string;
  createdAt: string;
  usedBy?: string;
  usedAt?: string;
}

export const VIP_KEY_PLAN_LABELS: Record<VipKeyPlan, string> = {
  matricula_completa: 'Matrícula Completa + BASE 35 + Cronograma',
  atualizacao_base35: 'Atualização BASE 35 (Voz + +400Q + Redação Foto)',
  cronograma_vip: 'Cronograma Inteligente VIP'
};

function generateRandomBlock(len = 4): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return out;
}

export function getLocalVipKeys(): VipActivationKey[] {
  try {
    const raw = localStorage.getItem(VIP_KEYS_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // fallback
  }
  return [];
}

function saveLocalVipKeys(keys: VipActivationKey[]): void {
  try {
    localStorage.setItem(VIP_KEYS_LOCAL_KEY, JSON.stringify(keys));
  } catch {
    // fallback
  }
}

export async function fetchVipKeysFromCloud(): Promise<VipActivationKey[]> {
  const cloud = await cloudGetJson<VipActivationKey[]>(VIP_KEYS_CLOUD_KEY);
  if (Array.isArray(cloud)) {
    saveLocalVipKeys(cloud);
    return cloud;
  }
  return getLocalVipKeys();
}

export async function createVipActivationKey(plan: VipKeyPlan, note?: string): Promise<VipActivationKey> {
  const existing = await fetchVipKeysFromCloud();
  const prefix = plan === 'matricula_completa' ? 'B35M' : plan === 'atualizacao_base35' ? 'B35U' : 'B35C';
  let code = `${prefix}-${generateRandomBlock(4)}-${generateRandomBlock(4)}`;
  while (existing.some((k) => k.code === code)) {
    code = `${prefix}-${generateRandomBlock(4)}-${generateRandomBlock(4)}`;
  }

  const newKey: VipActivationKey = {
    code,
    plan,
    note: note?.trim() || undefined,
    createdAt: new Date().toISOString()
  };

  const next = [newKey, ...existing].slice(0, 300);
  saveLocalVipKeys(next);
  await cloudPutJson(VIP_KEYS_CLOUD_KEY, next);
  return newKey;
}

export async function deleteVipActivationKey(code: string): Promise<VipActivationKey[]> {
  const existing = await fetchVipKeysFromCloud();
  const next = existing.filter((k) => k.code !== code);
  saveLocalVipKeys(next);
  await cloudPutJson(VIP_KEYS_CLOUD_KEY, next);
  return next;
}

/**
 * Resgata uma chave VIP de uso único para um aluno JÁ logado (desbloqueio imediato pós-Pix!)
 */
export async function redeemVipKeyForLoggedStudent(
  userName: string,
  rawCode: string
): Promise<{ success: boolean; plan?: VipKeyPlan; message: string }> {
  const cleanCode = rawCode.trim().toUpperCase();
  if (!cleanCode || cleanCode.length < 6) {
    return { success: false, message: 'Digite uma Chave VIP válida (ex: B35U-XXXX-XXXX).' };
  }

  const keys = await fetchVipKeysFromCloud();
  const idx = keys.findIndex((k) => k.code.toUpperCase() === cleanCode);
  if (idx === -1) {
    return { success: false, message: 'Chave VIP não encontrada. Confira letra por letra ou confirme com o Comandante.' };
  }
  const found = keys[idx];
  if (found.usedBy) {
    return {
      success: false,
      message: `Esta chave já foi utilizada por ${found.usedBy}. Cada chave VIP é de uso único.`
    };
  }

  // Marca a chave como utilizada antes de liberar (evita reuso concorrente)
  keys[idx] = {
    ...found,
    usedBy: userName,
    usedAt: new Date().toISOString()
  };
  saveLocalVipKeys(keys);
  await cloudPutJson(VIP_KEYS_CLOUD_KEY, keys);

  // Aplica os benefícios reais no cadastro na nuvem
  if (found.plan === 'matricula_completa') {
    await convertTrialToFullStudent(userName, true);
    await grantBase35UpdateAccess(userName);
    await grantScheduleAccess(userName);
  } else if (found.plan === 'atualizacao_base35') {
    await grantBase35UpdateAccess(userName);
  } else if (found.plan === 'cronograma_vip') {
    await grantScheduleAccess(userName);
  }

  return {
    success: true,
    plan: found.plan,
    message: `Chave validada! ${VIP_KEY_PLAN_LABELS[found.plan]} liberado na sua conta agora mesmo!`
  };
}

/**
 * Resgata uma chave VIP direto na Tela de Login para aluno NOVO que acabou de pagar no Pix
 */
export async function registerOrUnlockWithVipKey(
  rawName: string,
  rawPhone: string,
  rawPassword: string,
  rawCode: string,
  referredByCode?: string
): Promise<{ success: boolean; message: string; userName?: string }> {
  const cleanName = rawName.trim();
  const cleanPass = rawPassword.trim();
  const cleanPhone = rawPhone.trim();
  const cleanCode = rawCode.trim().toUpperCase();

  if (cleanName.length < 3) {
    return { success: false, message: 'Informe seu nome completo ou nome de guerra.' };
  }
  if (cleanPass.length < 4) {
    return { success: false, message: 'Crie uma senha com pelo menos 4 caracteres.' };
  }
  if (!cleanCode) {
    return { success: false, message: 'Informe a Chave VIP recebida no WhatsApp.' };
  }

  const keys = await fetchVipKeysFromCloud();
  const idx = keys.findIndex((k) => k.code.toUpperCase() === cleanCode);
  if (idx === -1) {
    return { success: false, message: 'Chave VIP inválida ou não localizada.' };
  }
  const found = keys[idx];
  if (found.usedBy) {
    return { success: false, message: `Chave já resgatada anteriormente por ${found.usedBy}.` };
  }

  const registry = await fetchRegistryFromCloud();
  const key = normalizeUserName(cleanName);
  const nowIso = new Date().toISOString();
  const referrer = resolveReferrerFromRegistry(registry, referredByCode || getPendingReferralCode());

  const existing = registry[key];
  const grantsBase35 = found.plan === 'matricula_completa' || found.plan === 'atualizacao_base35';
  const grantsSchedule = found.plan === 'matricula_completa' || found.plan === 'cronograma_vip';
  const curDevId = getCurrentDeviceId();
  const curDevName = getDeviceFriendlyName();
  const existingDevices = getAuthorizedDevicesList(existing);
  const nextBoundDevices = existingDevices.some((d) => d.deviceId === curDevId)
    ? existingDevices
    : existingDevices.length < MAX_AUTHORIZED_DEVICES
      ? [...existingDevices, { deviceId: curDevId, deviceName: curDevName, boundAt: nowIso, lastSeenAt: nowIso }]
      : existingDevices;

  registry[key] = {
    ...(existing || {}),
    name: cleanName,
    status: 'approved',
    isAdmin: existing?.isAdmin || false,
    requestedAt: existing?.requestedAt || nowIso,
    approvedAt: nowIso,
    personalPassword: cleanPass,
    hasChangedPassword: true,
    phoneNumber: cleanPhone || existing?.phoneNumber,
    boundDeviceId: nextBoundDevices[0]?.deviceId || curDevId,
    boundDeviceName: nextBoundDevices[0]?.deviceName || curDevName,
    boundAt: nextBoundDevices[0]?.boundAt || nowIso,
    boundDevices: nextBoundDevices,
    isTrial: false,
    convertedFromTrialAt: existing?.isTrial ? nowIso : existing?.convertedFromTrialAt,
    hasBase35Update: grantsBase35 ? true : existing?.hasBase35Update,
    base35UpdatedAt: grantsBase35 ? nowIso : existing?.base35UpdatedAt,
    hasScheduleAccess: grantsSchedule ? true : existing?.hasScheduleAccess,
    referralCode: existing?.referralCode || buildUserReferralCode(cleanName),
    referredBy: existing?.referredBy || referrer?.name,
    referredByCode: existing?.referredByCode || referrer?.code
  };

  saveLocalUsersRegistry(registry);
  await pushRegistryToCloud(registry);

  if (grantsBase35) {
    await grantBase35UpdateAccess(cleanName);
  }
  if (grantsSchedule) {
    await grantScheduleAccess(cleanName);
  }

  // Consome a chave VIP
  keys[idx] = {
    ...found,
    usedBy: cleanName,
    usedAt: nowIso
  };
  saveLocalVipKeys(keys);
  await cloudPutJson(VIP_KEYS_CLOUD_KEY, keys);
  savePendingReferralCode(null);

  return {
    success: true,
    userName: cleanName,
    message: `Acesso liberado automaticamente com a chave ${cleanCode}! Bem-vindo à BASE 35!`
  };
}

// ==================== #5 MURAL DE "ORDENS DO DIA" DO COMANDANTE ====================

const COMMANDER_ORDER_CLOUD_KEY = 'base35_commander_daily_order_v1';
const COMMANDER_ORDER_LOCAL_KEY = 'base35_commander_daily_order_local_v1';
const DISMISSED_ORDER_KEY = 'base35_dismissed_order_ts_v1';

export interface CommanderOrderBanner {
  enabled: boolean;
  title: string;
  message: string;
  priority: 'normal' | 'alerta' | 'urgente';
  linkUrl?: string;
  linkLabel?: string;
  updatedAt: string;
  updatedBy?: string;
}

export const DEFAULT_COMMANDER_ORDER: CommanderOrderBanner = {
  enabled: false,
  title: 'ORDEM DO DIA • COMANDANTE GEAN',
  message: '',
  priority: 'normal',
  linkUrl: '',
  linkLabel: 'Abrir Link',
  updatedAt: ''
};

export function getLocalCommanderOrder(): CommanderOrderBanner {
  try {
    const raw = localStorage.getItem(COMMANDER_ORDER_LOCAL_KEY);
    if (raw) {
      return { ...DEFAULT_COMMANDER_ORDER, ...JSON.parse(raw) };
    }
  } catch {
    // fallback
  }
  return DEFAULT_COMMANDER_ORDER;
}

export async function fetchCommanderOrderFromCloud(): Promise<CommanderOrderBanner> {
  const cloud = await cloudGetJson<CommanderOrderBanner>(COMMANDER_ORDER_CLOUD_KEY);
  if (cloud && typeof cloud.enabled === 'boolean') {
    const merged = { ...DEFAULT_COMMANDER_ORDER, ...cloud };
    try {
      localStorage.setItem(COMMANDER_ORDER_LOCAL_KEY, JSON.stringify(merged));
    } catch {
      // fallback
    }
    return merged;
  }
  return getLocalCommanderOrder();
}

export async function saveCommanderOrderToCloud(
  order: Omit<CommanderOrderBanner, 'updatedAt'>
): Promise<CommanderOrderBanner> {
  const payload: CommanderOrderBanner = {
    ...DEFAULT_COMMANDER_ORDER,
    ...order,
    updatedAt: new Date().toISOString()
  };
  try {
    localStorage.setItem(COMMANDER_ORDER_LOCAL_KEY, JSON.stringify(payload));
  } catch {
    // fallback
  }
  await cloudPutJson(COMMANDER_ORDER_CLOUD_KEY, payload);
  return payload;
}

export function isCommanderOrderDismissed(updatedAt: string): boolean {
  if (!updatedAt) return false;
  try {
    return localStorage.getItem(DISMISSED_ORDER_KEY) === updatedAt;
  } catch {
    return false;
  }
}

export function dismissCommanderOrder(updatedAt: string): void {
  try {
    localStorage.setItem(DISMISSED_ORDER_KEY, updatedAt);
  } catch {
    // fallback
  }
}
