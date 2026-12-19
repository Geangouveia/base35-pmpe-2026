/**
 * MÓDULOS RELACIONAIS SUPABASE POSTGRESQL • BASE 35
 *  - #5 Histórico de Redações Corrigidas (`public.base35_essays`)
 *  - #6 Área de Vídeo-Aulas & Apostilas PDF (`public.base35_materials`)
 *  - #7 Controle Financeiro & Planos/Vencimentos (`public.base35_payments`)
 * Todos operam direto no PostgreSQL oficial (São Paulo) com fallback local offline.
 */

import {
  supabaseTableSelect,
  supabaseTableUpsert,
  supabaseTableDelete
} from './cloudStorage';
import { normalizeUserName } from './authManager';

// ==================== #5 HISTÓRICO DE REDAÇÕES (ALUNO + COMANDANTE) ====================

export interface CloudEssayRecord {
  id: string;
  user_key: string;
  user_name: string;
  theme_title: string;
  essay_text: string;
  lines_count: number;
  score: number;
  source: 'editor' | 'foto_ocr';
  criteria_json?: Record<string, unknown>;
  created_at: string;
}

function getLocalEssaysKey(userName: string): string {
  return `base35_essays_v2_${normalizeUserName(userName)}`;
}

export function getLocalStudentEssays(userName: string): CloudEssayRecord[] {
  const userKey = normalizeUserName(userName);
  try {
    const raw = localStorage.getItem(getLocalEssaysKey(userName));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    // Retrocompatibilidade com chave antiga 'pmpe_saved_essays'
    const legacy = localStorage.getItem('pmpe_saved_essays');
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (Array.isArray(parsed)) {
        return parsed.map((e: Record<string, unknown>) => ({
          id: String(e.id || Date.now()),
          user_key: userKey,
          user_name: userName,
          theme_title: String(e.themeTitle || 'Redação PMPE'),
          essay_text: String(e.text || ''),
          lines_count: Number(e.linesCount || 0),
          score: Number(e.score || 0),
          source: 'editor' as const,
          created_at: String(e.createdAt || new Date().toISOString())
        }));
      }
    }
  } catch {
    // fallback
  }
  return [];
}

function saveLocalStudentEssays(userName: string, list: CloudEssayRecord[]): void {
  try {
    localStorage.setItem(getLocalEssaysKey(userName), JSON.stringify(list));
    if (list.length > 0) {
      const safe = normalizeUserName(userName);
      localStorage.setItem(`base35_redacao_last_score_${safe}`, JSON.stringify(list[0].score));
    }
  } catch {
    // fallback
  }
}

export async function saveStudentEssayToCloud(input: {
  id?: string;
  userName: string;
  themeTitle: string;
  essayText: string;
  linesCount: number;
  score: number;
  source: 'editor' | 'foto_ocr';
  criteria?: Record<string, unknown>;
}): Promise<CloudEssayRecord> {
  const userKey = normalizeUserName(input.userName);
  const record: CloudEssayRecord = {
    id: input.id || `red_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    user_key: userKey,
    user_name: input.userName,
    theme_title: input.themeTitle,
    essay_text: input.essayText,
    lines_count: Math.max(0, Math.round(input.linesCount)),
    score: Math.min(40, Math.max(0, Math.round(input.score))),
    source: input.source,
    criteria_json: input.criteria || {},
    created_at: new Date().toISOString()
  };

  const existing = getLocalStudentEssays(input.userName);
  const next = [record, ...existing.filter((e) => e.id !== record.id)].slice(0, 60);
  saveLocalStudentEssays(input.userName, next);

  await supabaseTableUpsert('base35_essays', record as unknown as Record<string, unknown>);
  return record;
}

export async function fetchStudentEssays(userName: string): Promise<CloudEssayRecord[]> {
  const local = getLocalStudentEssays(userName);
  const userKey = normalizeUserName(userName);
  const remote = await supabaseTableSelect<CloudEssayRecord>(
    'base35_essays',
    `select=*&user_key=eq.${encodeURIComponent(userKey)}&order=created_at.desc&limit=60`
  );
  if (!remote) return local;

  const map = new Map<string, CloudEssayRecord>();
  for (const r of [...remote, ...local]) {
    if (!map.has(r.id)) map.set(r.id, r);
  }
  const merged = Array.from(map.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  saveLocalStudentEssays(userName, merged);
  return merged;
}

export async function deleteStudentEssay(userName: string, essayId: string): Promise<CloudEssayRecord[]> {
  const next = getLocalStudentEssays(userName).filter((e) => e.id !== essayId);
  saveLocalStudentEssays(userName, next);
  await supabaseTableDelete('base35_essays', `id=eq.${encodeURIComponent(essayId)}`);
  return next;
}

export async function fetchAllStudentEssaysForCommander(): Promise<CloudEssayRecord[]> {
  const remote = await supabaseTableSelect<CloudEssayRecord>(
    'base35_essays',
    'select=*&order=created_at.desc&limit=150'
  );
  return remote || [];
}

// ==================== #6 ÁREA DE VÍDEO-AULAS & APOSTILAS PDF ====================

export interface StudyMaterialRecord {
  id: string;
  title: string;
  category_id: string;
  material_type: 'video' | 'pdf' | 'link';
  url: string;
  description: string;
  created_by: string;
  created_at: string;
}

const LOCAL_MATERIALS_KEY = 'base35_materials_cache_v1';

export function getLocalStudyMaterials(): StudyMaterialRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_MATERIALS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // fallback
  }
  return [];
}

function saveLocalStudyMaterials(list: StudyMaterialRecord[]): void {
  try {
    localStorage.setItem(LOCAL_MATERIALS_KEY, JSON.stringify(list));
  } catch {
    // fallback
  }
}

export async function fetchStudyMaterials(): Promise<StudyMaterialRecord[]> {
  const remote = await supabaseTableSelect<StudyMaterialRecord>(
    'base35_materials',
    'select=*&order=created_at.desc&limit=200'
  );
  if (remote) {
    saveLocalStudyMaterials(remote);
    return remote;
  }
  return getLocalStudyMaterials();
}

export async function createStudyMaterial(input: {
  title: string;
  categoryId: string;
  materialType: 'video' | 'pdf' | 'link';
  url: string;
  description?: string;
}): Promise<StudyMaterialRecord> {
  const record: StudyMaterialRecord = {
    id: `mat_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: input.title.trim(),
    category_id: input.categoryId,
    material_type: input.materialType,
    url: input.url.trim(),
    description: (input.description || '').trim(),
    created_by: 'Comandante Gean',
    created_at: new Date().toISOString()
  };

  const next = [record, ...getLocalStudyMaterials()];
  saveLocalStudyMaterials(next);
  await supabaseTableUpsert('base35_materials', record as unknown as Record<string, unknown>);
  return record;
}

export async function deleteStudyMaterial(id: string): Promise<StudyMaterialRecord[]> {
  const next = getLocalStudyMaterials().filter((m) => m.id !== id);
  saveLocalStudyMaterials(next);
  await supabaseTableDelete('base35_materials', `id=eq.${encodeURIComponent(id)}`);
  return next;
}

// ==================== #7 CONTROLE FINANCEIRO & PLANOS (COMANDANTE) ====================

export type FinancialPlanType =
  | 'matricula_completa'
  | 'atualizacao_base35'
  | 'mensalidade'
  | 'cronograma_vip'
  | 'outro';

export const FINANCIAL_PLAN_LABELS: Record<FinancialPlanType, string> = {
  matricula_completa: 'Matrícula Completa BASE 35',
  atualizacao_base35: 'Atualização BASE 35',
  mensalidade: 'Renovação / Mensalidade',
  cronograma_vip: 'Cronograma VIP',
  outro: 'Outro Recebimento'
};

export interface FinancialPaymentRecord {
  id: string;
  user_key: string;
  user_name: string;
  plan_type: FinancialPlanType;
  amount_cents: number;
  paid_at: string;
  expires_at?: string | null;
  notes: string;
  created_at: string;
}

const LOCAL_PAYMENTS_KEY = 'base35_payments_cache_v1';

export function getLocalFinancialPayments(): FinancialPaymentRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_PAYMENTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // fallback
  }
  return [];
}

function saveLocalFinancialPayments(list: FinancialPaymentRecord[]): void {
  try {
    localStorage.setItem(LOCAL_PAYMENTS_KEY, JSON.stringify(list));
  } catch {
    // fallback
  }
}

export async function fetchFinancialPayments(): Promise<FinancialPaymentRecord[]> {
  const remote = await supabaseTableSelect<FinancialPaymentRecord>(
    'base35_payments',
    'select=*&order=paid_at.desc&limit=500'
  );
  if (remote) {
    saveLocalFinancialPayments(remote);
    return remote;
  }
  return getLocalFinancialPayments();
}

export async function recordFinancialPayment(input: {
  userName: string;
  planType: FinancialPlanType;
  amountReais: number;
  paidDate?: string;
  expiresDate?: string;
  notes?: string;
}): Promise<FinancialPaymentRecord> {
  const amountCents = Math.max(0, Math.round(input.amountReais * 100));
  const nowIso = new Date().toISOString();
  const paidIso = input.paidDate ? new Date(`${input.paidDate}T12:00:00`).toISOString() : nowIso;
  const expiresIso = input.expiresDate ? new Date(`${input.expiresDate}T23:59:59`).toISOString() : null;

  const record: FinancialPaymentRecord = {
    id: `pay_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    user_key: normalizeUserName(input.userName),
    user_name: input.userName.trim(),
    plan_type: input.planType,
    amount_cents: amountCents,
    paid_at: paidIso,
    expires_at: expiresIso,
    notes: (input.notes || '').trim(),
    created_at: nowIso
  };

  const next = [record, ...getLocalFinancialPayments()];
  saveLocalFinancialPayments(next);
  await supabaseTableUpsert('base35_payments', record as unknown as Record<string, unknown>);
  return record;
}

export async function deleteFinancialPayment(id: string): Promise<FinancialPaymentRecord[]> {
  const next = getLocalFinancialPayments().filter((p) => p.id !== id);
  saveLocalFinancialPayments(next);
  await supabaseTableDelete('base35_payments', `id=eq.${encodeURIComponent(id)}`);
  return next;
}

export function formatBrlFromCents(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
