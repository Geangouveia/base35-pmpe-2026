/**
 * MOTOR PRO BASE 35 (FEATURES #1, #2, #5 e #6)
 * - #1 Caderno de Ouro (Favoritar questões ⭐ + Anotações pessoais na nuvem Supabase)
 * - #2 Reportar Erro / Lei Atualizada nas questões (Fila no Painel do Comandante)
 * - #5 Radar de Tempo por Matéria (Gestão de Prova AOCP — meta <= 3m00s por questão)
 * - #6 Checkout Pix Automático (Gerador oficial BR Code EMV CRC16-CCITT Banco Central + Webhook MP/Asaas)
 */

import {
  cloudGetJson,
  cloudPutJson,
  supabaseTableSelect,
  supabaseTableUpsert,
  supabaseTableDelete
} from './cloudStorage';
import { normalizeUserName } from './authManager';

// ==================== #1 CADERNO DE OURO (FAVORITAS + ANOTAÇÕES) ====================

export interface GoldenBookmark {
  id: string;
  user_key: string;
  question_id: string;
  category_id: string;
  note: string;
  created_at: string;
  updated_at: string;
}

function getLocalBookmarksKey(userName: string): string {
  return `base35_golden_bookmarks_v1_${normalizeUserName(userName)}`;
}

export function getLocalBookmarks(userName: string | null | undefined): Record<string, GoldenBookmark> {
  if (!userName) return {};
  try {
    const raw = localStorage.getItem(getLocalBookmarksKey(userName));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // fallback
  }
  return {};
}

function saveLocalBookmarks(userName: string, map: Record<string, GoldenBookmark>): void {
  try {
    localStorage.setItem(getLocalBookmarksKey(userName), JSON.stringify(map));
  } catch {
    // fallback
  }
}

export async function fetchUserBookmarks(userName: string): Promise<Record<string, GoldenBookmark>> {
  const local = getLocalBookmarks(userName);
  const userKey = normalizeUserName(userName);
  const rows = await supabaseTableSelect<GoldenBookmark>(
    'base35_bookmarks',
    `select=*&user_key=eq.${encodeURIComponent(userKey)}&order=updated_at.desc&limit=500`
  );
  if (!rows) return local;
  const merged: Record<string, GoldenBookmark> = { ...local };
  for (const r of rows) {
    merged[r.question_id] = r;
  }
  saveLocalBookmarks(userName, merged);
  return merged;
}

export async function toggleQuestionBookmark(
  userName: string,
  questionId: string,
  categoryId: string
): Promise<{ bookmarked: boolean; map: Record<string, GoldenBookmark> }> {
  const map = getLocalBookmarks(userName);
  const userKey = normalizeUserName(userName);
  const id = `${userKey}__${questionId}`;

  if (map[questionId]) {
    delete map[questionId];
    saveLocalBookmarks(userName, map);
    await supabaseTableDelete('base35_bookmarks', `id=eq.${encodeURIComponent(id)}`);
    return { bookmarked: false, map };
  }

  const nowIso = new Date().toISOString();
  const item: GoldenBookmark = {
    id,
    user_key: userKey,
    question_id: questionId,
    category_id: categoryId || 'geral',
    note: '',
    created_at: nowIso,
    updated_at: nowIso
  };
  map[questionId] = item;
  saveLocalBookmarks(userName, map);
  await supabaseTableUpsert('base35_bookmarks', item as unknown as Record<string, unknown>);
  return { bookmarked: true, map };
}

export async function saveBookmarkNote(
  userName: string,
  questionId: string,
  categoryId: string,
  note: string
): Promise<Record<string, GoldenBookmark>> {
  const map = getLocalBookmarks(userName);
  const userKey = normalizeUserName(userName);
  const id = `${userKey}__${questionId}`;
  const nowIso = new Date().toISOString();
  const existing = map[questionId];

  const item: GoldenBookmark = {
    id,
    user_key: userKey,
    question_id: questionId,
    category_id: existing?.category_id || categoryId || 'geral',
    note: note.trim(),
    created_at: existing?.created_at || nowIso,
    updated_at: nowIso
  };
  map[questionId] = item;
  saveLocalBookmarks(userName, map);
  await supabaseTableUpsert('base35_bookmarks', item as unknown as Record<string, unknown>);
  return map;
}

// ==================== #2 REPORTAR ERRO / LEI ATUALIZADA ====================

export const QUESTION_REPORTS_EVENT = 'base35:question-reports-updated';
const LOCAL_REPORTS_BACKUP_KEY = 'base35_question_reports_local_v1';

export interface QuestionErrorReport {
  id: string;
  question_id: string;
  category_id: string;
  question_snippet: string;
  reporter_name: string;
  reason: string;
  details: string;
  status: 'open' | 'resolved' | 'dismissed';
  created_at: string;
}

function getLocalReportsBackup(): QuestionErrorReport[] {
  try {
    const raw = localStorage.getItem(LOCAL_REPORTS_BACKUP_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as QuestionErrorReport[];
    }
  } catch {}
  return [];
}

function saveLocalReportsBackup(list: QuestionErrorReport[]): void {
  try {
    localStorage.setItem(LOCAL_REPORTS_BACKUP_KEY, JSON.stringify(list.slice(0, 200)));
  } catch {}
}

export async function submitQuestionReport(input: {
  questionId: string;
  categoryId: string;
  questionSnippet: string;
  reporterName: string;
  reason: string;
  details?: string;
}): Promise<QuestionErrorReport> {
  const record: QuestionErrorReport = {
    id: `rep_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    question_id: input.questionId,
    category_id: input.categoryId || 'geral',
    question_snippet: input.questionSnippet.slice(0, 260),
    reporter_name: input.reporterName || 'Aluno BASE 35',
    reason: input.reason,
    details: (input.details || '').trim(),
    status: 'open',
    created_at: new Date().toISOString()
  };

  const prevLocal = getLocalReportsBackup();
  saveLocalReportsBackup([record, ...prevLocal]);
  await supabaseTableUpsert('base35_question_reports', record as unknown as Record<string, unknown>);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUESTION_REPORTS_EVENT));
  }
  return record;
}

export async function fetchAllQuestionReportsForCommander(): Promise<QuestionErrorReport[]> {
  const rows = await supabaseTableSelect<QuestionErrorReport>(
    'base35_question_reports',
    'select=*&order=created_at.desc&limit=200'
  );
  if (rows !== null) {
    saveLocalReportsBackup(rows);
    return rows;
  }
  return getLocalReportsBackup();
}

export async function updateQuestionReportStatus(
  id: string,
  status: 'open' | 'resolved' | 'dismissed'
): Promise<boolean> {
  const local = getLocalReportsBackup();
  saveLocalReportsBackup(local.map((r) => (r.id === id ? { ...r, status } : r)));

  const rows = await supabaseTableSelect<QuestionErrorReport>(
    'base35_question_reports',
    `select=*&id=eq.${encodeURIComponent(id)}`
  );
  const existing = rows?.[0];
  if (!existing) return false;
  const ok = await supabaseTableUpsert('base35_question_reports', {
    ...existing,
    status
  } as unknown as Record<string, unknown>);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUESTION_REPORTS_EVENT));
  }
  return ok;
}

export async function deleteQuestionReport(id: string): Promise<boolean> {
  const local = getLocalReportsBackup();
  saveLocalReportsBackup(local.filter((r) => r.id !== id));
  const ok = await supabaseTableDelete('base35_question_reports', `id=eq.${encodeURIComponent(id)}`);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUESTION_REPORTS_EVENT));
  }
  return ok;
}

// ==================== #5 RADAR DE TEMPO POR MATÉRIA (GESTÃO DE PROVA AOCP) ====================

export interface SubjectTimingStat {
  categoryId: string;
  totalSeconds: number;
  answeredCount: number;
  avgSeconds: number;
}

function getTimingStorageKey(userName: string): string {
  return `base35_subject_timing_v1_${normalizeUserName(userName)}`;
}

export function getSubjectTimingMap(userName: string | null | undefined): Record<string, SubjectTimingStat> {
  if (!userName) return {};
  try {
    const raw = localStorage.getItem(getTimingStorageKey(userName));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // fallback
  }
  return {};
}

export function recordQuestionTiming(
  userName: string | null | undefined,
  categoryId: string | undefined,
  elapsedSeconds: number
): void {
  if (!userName || !categoryId) return;
  // Ignora tempos absurdos (ex: aluno deixou a aba aberta 20 min e foi beber água)
  const clamped = Math.min(480, Math.max(2, Math.round(elapsedSeconds)));
  const map = getSubjectTimingMap(userName);
  const prev = map[categoryId] || { categoryId, totalSeconds: 0, answeredCount: 0, avgSeconds: 0 };
  const totalSeconds = prev.totalSeconds + clamped;
  const answeredCount = prev.answeredCount + 1;
  map[categoryId] = {
    categoryId,
    totalSeconds,
    answeredCount,
    avgSeconds: Math.round(totalSeconds / answeredCount)
  };
  try {
    localStorage.setItem(getTimingStorageKey(userName), JSON.stringify(map));
  } catch {
    // fallback
  }
}

export function formatSecondsClock(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}m ${String(r).padStart(2, '0')}s`;
}

// ==================== #6 CHECKOUT PIX AUTOMÁTICO (BR CODE EMV BANCO CENTRAL + WEBHOOK) ====================

const PIX_CONFIG_CLOUD_KEY = 'base35_pix_checkout_config_v1';
const PIX_CONFIG_LOCAL_KEY = 'base35_pix_checkout_config_local_v1';

export interface PixCheckoutConfig {
  enabled: boolean;
  pixKey: string;
  merchantName: string;
  merchantCity: string;
  matriculaAmountReais: number;
  updateAmountReais: number;
  cronogramaAmountReais: number;
  gatewayProvider: 'direct_pix' | 'mercadopago' | 'asaas';
  edgeFunctionUrl: string;
}

export const OFFICIAL_PIX_KEY = '12969695413';
export const OFFICIAL_PIX_STATIC_BR_CODE_30 =
  '00020126330014BR.GOV.BCB.PIX011112969695413520400005303986540530.005802BR5925Gean Gouveia da Silva Jun6009SAO PAULO62140510IFp2FnUm9h6304A461';
export const OFFICIAL_PIX_QR_IMAGE = './pix-qr-base35.jpg';

export const DEFAULT_PIX_CONFIG: PixCheckoutConfig = {
  enabled: true,
  pixKey: OFFICIAL_PIX_KEY,
  merchantName: 'Gean Gouveia da Silva Jun',
  merchantCity: 'SAO PAULO',
  matriculaAmountReais: 30,
  updateAmountReais: 10,
  cronogramaAmountReais: 9.9,
  gatewayProvider: 'direct_pix',
  edgeFunctionUrl: 'https://vkiditpumfxnnbwakrzv.supabase.co/functions/v1/pix-checkout'
};

function safePositivePrice(val: unknown, fallback: number): number {
  const n = typeof val === 'number' ? val : Number(String(val ?? '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function mergePixConfigWithOfficialFallback(raw?: Partial<PixCheckoutConfig> | null): PixCheckoutConfig {
  if (!raw || typeof raw !== 'object') return DEFAULT_PIX_CONFIG;
  const merged: PixCheckoutConfig = {
    ...DEFAULT_PIX_CONFIG,
    ...raw,
    pixKey: typeof raw.pixKey === 'string' && raw.pixKey.trim() ? raw.pixKey.trim() : DEFAULT_PIX_CONFIG.pixKey,
    merchantName:
      typeof raw.merchantName === 'string' && raw.merchantName.trim()
        ? raw.merchantName.trim()
        : DEFAULT_PIX_CONFIG.merchantName,
    merchantCity:
      typeof raw.merchantCity === 'string' && raw.merchantCity.trim()
        ? raw.merchantCity.trim()
        : DEFAULT_PIX_CONFIG.merchantCity,
    matriculaAmountReais: safePositivePrice(raw.matriculaAmountReais, DEFAULT_PIX_CONFIG.matriculaAmountReais),
    updateAmountReais: safePositivePrice(raw.updateAmountReais, DEFAULT_PIX_CONFIG.updateAmountReais),
    cronogramaAmountReais: safePositivePrice(raw.cronogramaAmountReais, DEFAULT_PIX_CONFIG.cronogramaAmountReais),
    gatewayProvider:
      raw.gatewayProvider === 'mercadopago' || raw.gatewayProvider === 'asaas' ? raw.gatewayProvider : 'direct_pix',
    edgeFunctionUrl:
      typeof raw.edgeFunctionUrl === 'string' && raw.edgeFunctionUrl.trim()
        ? raw.edgeFunctionUrl.trim()
        : DEFAULT_PIX_CONFIG.edgeFunctionUrl
  };
  return merged;
}

export function getLocalPixConfig(): PixCheckoutConfig {
  try {
    const raw = localStorage.getItem(PIX_CONFIG_LOCAL_KEY);
    if (raw) return mergePixConfigWithOfficialFallback(JSON.parse(raw));
  } catch {
    // fallback
  }
  return DEFAULT_PIX_CONFIG;
}

export async function fetchPixConfigFromCloud(): Promise<PixCheckoutConfig> {
  const cloud = await cloudGetJson<PixCheckoutConfig>(PIX_CONFIG_CLOUD_KEY);
  if (cloud && typeof cloud === 'object') {
    const merged = mergePixConfigWithOfficialFallback(cloud);
    try {
      localStorage.setItem(PIX_CONFIG_LOCAL_KEY, JSON.stringify(merged));
    } catch {}
    return merged;
  }
  return getLocalPixConfig();
}

export async function savePixConfigToCloud(cfg: PixCheckoutConfig): Promise<PixCheckoutConfig> {
  const merged = { ...DEFAULT_PIX_CONFIG, ...cfg };
  try {
    localStorage.setItem(PIX_CONFIG_LOCAL_KEY, JSON.stringify(merged));
  } catch {}
  await cloudPutJson(PIX_CONFIG_CLOUD_KEY, merged);
  return merged;
}

// CRC16-CCITT (0xFFFF, polinômio 0x1021) — padrão oficial EMV / Banco Central do Brasil para Pix!
function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function emvField(id: string, value: string): string {
  const len = String(value.length).padStart(2, '0');
  return `${id}${len}${value}`;
}

function sanitizeEmvText(text: string, maxLen: number): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase()
    .slice(0, maxLen) || 'BASE35';
}

/**
 * Gera código oficial Pix Copia-e-Cola (BR Code EMV válido em todos os bancos brasileiros!)
 */
export function generateOfficialPixBrCode(params: {
  pixKey: string;
  merchantName: string;
  merchantCity: string;
  amountReais: number;
  txid: string;
}): string {
  const cleanKey = params.pixKey.trim();
  if (!cleanKey) return '';
  const gui = emvField('00', 'BR.GOV.BCB.PIX');
  const keyField = emvField('01', cleanKey);
  const merchantAccount = emvField('26', `${gui}${keyField}`);

  const amountStr = params.amountReais > 0 ? params.amountReais.toFixed(2) : '';
  const cleanTxid = params.txid.replace(/[^A-Za-z0-9]/g, '').slice(0, 25) || 'BASE35PMPE';
  const additionalData = emvField('62', emvField('05', cleanTxid));

  const body =
    emvField('00', '01') + // Payload Format Indicator
    merchantAccount +
    emvField('52', '0000') + // Merchant Category Code
    emvField('53', '986') + // BRL
    (amountStr ? emvField('54', amountStr) : '') +
    emvField('58', 'BR') +
    emvField('59', sanitizeEmvText(params.merchantName, 25)) +
    emvField('60', sanitizeEmvText(params.merchantCity, 15)) +
    additionalData +
    '6304';

  return `${body}${crc16Ccitt(body)}`;
}

export interface PixOrderRecord {
  id: string;
  user_key: string;
  user_name: string;
  plan_type: 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip';
  amount_cents: number;
  provider: string;
  external_id?: string | null;
  pix_payload: string;
  status: 'pending' | 'paid' | 'cancelled';
  created_at: string;
  paid_at?: string | null;
}

export async function createPixCheckoutOrder(input: {
  userName: string;
  planType: 'matricula_completa' | 'atualizacao_base35' | 'cronograma_vip';
  config: PixCheckoutConfig;
}): Promise<{ order: PixOrderRecord; qrImageUrl: string; isAutomatedGateway: boolean }> {
  const amountReais =
    input.planType === 'matricula_completa'
      ? input.config.matriculaAmountReais
      : input.planType === 'cronograma_vip'
        ? input.config.cronogramaAmountReais
        : input.config.updateAmountReais;

  const orderId = `PIX${Date.now().toString(36).toUpperCase()}`;

  // Tenta gateway automático (Mercado Pago / Asaas) via Supabase Edge Function se configurado
  if (input.config.gatewayProvider !== 'direct_pix' && input.config.edgeFunctionUrl) {
    try {
      const res = await fetch(input.config.edgeFunctionUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_pix',
          orderId,
          userName: input.userName,
          userKey: normalizeUserName(input.userName),
          planType: input.planType,
          amountReais,
          provider: input.config.gatewayProvider
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.pixPayload) {
          const order: PixOrderRecord = {
            id: data.orderId || orderId,
            user_key: normalizeUserName(input.userName),
            user_name: input.userName,
            plan_type: input.planType,
            amount_cents: Math.round(amountReais * 100),
            provider: input.config.gatewayProvider,
            external_id: data.externalId || null,
            pix_payload: data.pixPayload,
            status: 'pending',
            created_at: new Date().toISOString()
          };
          await supabaseTableUpsert('base35_pix_orders', order as unknown as Record<string, unknown>);
          return {
            order,
            qrImageUrl: data.qrCodeBase64
              ? `data:image/png;base64,${data.qrCodeBase64}`
              : `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(data.pixPayload)}`,
            isAutomatedGateway: true
          };
        }
      }
    } catch {
      // fallback transparente para BR Code Direto com Chave Pix do Comandante
    }
  }

  // Fallback / Modo Direto: usa o QR Code & Código Pix oficial do Nubank (R$ 30,00) ou gera BR Code EMV dinâmico na mesma chave!
  const isOfficialKey30 =
    Math.abs(amountReais - 30) < 0.01 &&
    (input.config.pixKey || OFFICIAL_PIX_KEY).replace(/\D/g, '') === OFFICIAL_PIX_KEY;

  const pixPayload = isOfficialKey30
    ? OFFICIAL_PIX_STATIC_BR_CODE_30
    : generateOfficialPixBrCode({
        pixKey: input.config.pixKey || OFFICIAL_PIX_KEY,
        merchantName: input.config.merchantName || DEFAULT_PIX_CONFIG.merchantName,
        merchantCity: input.config.merchantCity || DEFAULT_PIX_CONFIG.merchantCity,
        amountReais,
        txid: orderId
      });

  const order: PixOrderRecord = {
    id: orderId,
    user_key: normalizeUserName(input.userName),
    user_name: input.userName,
    plan_type: input.planType,
    amount_cents: Math.round(amountReais * 100),
    provider: 'direct_pix',
    pix_payload: pixPayload,
    status: 'pending',
    created_at: new Date().toISOString()
  };

  await supabaseTableUpsert('base35_pix_orders', order as unknown as Record<string, unknown>);
  return {
    order,
    qrImageUrl: isOfficialKey30
      ? OFFICIAL_PIX_QR_IMAGE
      : pixPayload
        ? `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(pixPayload)}`
        : '',
    isAutomatedGateway: false
  };
}

export async function checkPixOrderStatus(orderId: string): Promise<PixOrderRecord | null> {
  const rows = await supabaseTableSelect<PixOrderRecord>(
    'base35_pix_orders',
    `select=*&id=eq.${encodeURIComponent(orderId)}`
  );
  return rows?.[0] || null;
}

export async function fetchAllPixOrdersForCommander(): Promise<PixOrderRecord[]> {
  const rows = await supabaseTableSelect<PixOrderRecord>(
    'base35_pix_orders',
    'select=*&order=created_at.desc&limit=150'
  );
  return rows || [];
}

export async function markPixOrderPaid(orderId: string): Promise<boolean> {
  const existing = await checkPixOrderStatus(orderId);
  if (!existing) return false;
  return await supabaseTableUpsert('base35_pix_orders', {
    ...existing,
    status: 'paid',
    paid_at: new Date().toISOString()
  } as unknown as Record<string, unknown>);
}

// ==================== BOLINHA FLUTUANTE (CONTEXTO DA QUESTÃO ATIVA) + CORREÇÕES AO VIVO NA NUVEM ====================

export interface ActiveQuestionContext {
  questionId: string;
  categoryId: string;
  questionText: string;
  sourceMode?: string;
}

export const ACTIVE_QUESTION_EVENT = 'base35:active-question-change';
export const QUESTION_OVERRIDES_EVENT = 'base35:question-overrides-updated';

let _currentActiveQuestion: ActiveQuestionContext | null = null;
let _lastViewedQuestion: ActiveQuestionContext | null = null;

export function setActiveQuestionContext(ctx: ActiveQuestionContext): void {
  _currentActiveQuestion = ctx;
  _lastViewedQuestion = ctx;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ACTIVE_QUESTION_EVENT, { detail: ctx }));
  }
}

export function clearActiveQuestionContext(questionId?: string): void {
  if (questionId && _currentActiveQuestion && _currentActiveQuestion.questionId !== questionId) {
    return;
  }
  _currentActiveQuestion = null;
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(ACTIVE_QUESTION_EVENT, { detail: null }));
  }
}

export function getActiveQuestionContext(): {
  current: ActiveQuestionContext | null;
  last: ActiveQuestionContext | null;
} {
  return {
    current: _currentActiveQuestion,
    last: _lastViewedQuestion
  };
}

export interface QuestionOverrideRecord {
  questionId: string;
  question?: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
  disabled?: boolean;
  updatedBy: string;
  updatedAt: string;
  reason?: string;
}

const OVERRIDES_CLOUD_KEY = 'base35_question_overrides_v1';
const OVERRIDES_LOCAL_KEY = 'base35_question_overrides_local_v1';

export function getLocalQuestionOverrides(): Record<string, QuestionOverrideRecord> {
  try {
    const raw = localStorage.getItem(OVERRIDES_LOCAL_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed as Record<string, QuestionOverrideRecord>;
    }
  } catch {
    // fallback
  }
  return {};
}

export async function fetchQuestionOverridesFromCloud(): Promise<Record<string, QuestionOverrideRecord>> {
  const local = getLocalQuestionOverrides();
  try {
    const cloud = await cloudGetJson<Record<string, QuestionOverrideRecord>>(OVERRIDES_CLOUD_KEY);
    if (cloud && typeof cloud === 'object') {
      const merged = { ...local, ...cloud };
      try {
        localStorage.setItem(OVERRIDES_LOCAL_KEY, JSON.stringify(merged));
      } catch {}
      return merged;
    }
  } catch {
    // fallback local
  }
  return local;
}

export async function saveQuestionOverrideToCloud(
  override: QuestionOverrideRecord
): Promise<Record<string, QuestionOverrideRecord>> {
  const latest = await fetchQuestionOverridesFromCloud();
  const next: Record<string, QuestionOverrideRecord> = {
    ...latest,
    [override.questionId]: override
  };
  try {
    localStorage.setItem(OVERRIDES_LOCAL_KEY, JSON.stringify(next));
  } catch {}
  await cloudPutJson(OVERRIDES_CLOUD_KEY, next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUESTION_OVERRIDES_EVENT, { detail: next }));
  }
  return next;
}

export async function removeQuestionOverrideFromCloud(
  questionId: string
): Promise<Record<string, QuestionOverrideRecord>> {
  const latest = await fetchQuestionOverridesFromCloud();
  const next = { ...latest };
  delete next[questionId];
  try {
    localStorage.setItem(OVERRIDES_LOCAL_KEY, JSON.stringify(next));
  } catch {}
  await cloudPutJson(OVERRIDES_CLOUD_KEY, next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUESTION_OVERRIDES_EVENT, { detail: next }));
  }
  return next;
}

export function applyQuestionOverrides<
  T extends { id: string; question: string; options: string[]; correctIndex: number; explanation?: string }
>(list: T[], overrides: Record<string, QuestionOverrideRecord>): T[] {
  if (!overrides || Object.keys(overrides).length === 0) return list;
  const result: T[] = [];
  for (const item of list) {
    const ov = overrides[item.id];
    if (!ov) {
      result.push(item);
      continue;
    }
    if (ov.disabled) {
      continue;
    }
    result.push({
      ...item,
      question: ov.question && ov.question.trim() ? ov.question : item.question,
      options: Array.isArray(ov.options) && ov.options.length >= 2 ? ov.options : item.options,
      correctIndex: typeof ov.correctIndex === 'number' ? ov.correctIndex : item.correctIndex,
      explanation: ov.explanation !== undefined ? ov.explanation : item.explanation
    });
  }
  return result;
}
