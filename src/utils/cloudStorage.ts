/**
 * ADAPTADOR DE NUVEM OFICIAL BASE 35 (SUPABASE POSTGRESQL + FALLBACK KVdb.io)
 * Conectado oficialmente ao projeto Supabase PostgreSQL `base35-pmpe-2026` (sa-east-1 • São Paulo).
 * Suporta tanto armazenamento chave-valor (`base35_kv_store`) quanto tabelas relacionais
 * (`base35_essays`, `base35_materials`, `base35_payments`) com Publishable Key moderna.
 */

export const DEFAULT_KVDB_BUCKET_ID = 'NdxEHuePZcZiBQmK9oR99o';
export const DEFAULT_KVDB_BASE = `https://kvdb.io/${DEFAULT_KVDB_BUCKET_ID}`;

export const OFFICIAL_SUPABASE_URL = 'https://vkiditpumfxnnbwakrzv.supabase.co';
export const OFFICIAL_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ZGgUawPa3NoymM3Z8PVbkw_BJuVmWN6';

const SUPABASE_CFG_KEY = 'base35_supabase_cloud_config_v2';

export interface SupabaseCloudConfig {
  enabled: boolean;
  url: string;
  anonKey: string;
  tableName: string;
  lastTestedAt?: string;
  lastMigratedAt?: string;
}

export const SUPABASE_SCHEMA_SQL = `-- Schema Oficial BASE 35 PMPE 2026 (já aplicado no projeto base35-pmpe-2026):
create table if not exists public.base35_kv_store (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create index if not exists idx_base35_kv_updated_at on public.base35_kv_store (updated_at desc);

create table if not exists public.base35_essays (
  id text primary key,
  user_key text not null,
  user_name text not null,
  theme_title text not null,
  essay_text text not null,
  lines_count integer not null default 0,
  score integer not null default 0,
  source text not null default 'editor',
  criteria_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.base35_materials (
  id text primary key,
  title text not null,
  category_id text not null,
  material_type text not null default 'video',
  url text not null,
  description text not null default '',
  created_by text not null default 'Comandante Gean',
  created_at timestamptz not null default now()
);

create table if not exists public.base35_payments (
  id text primary key,
  user_key text not null,
  user_name text not null,
  plan_type text not null,
  amount_cents integer not null default 0,
  paid_at timestamptz not null default now(),
  expires_at timestamptz,
  notes text not null default '',
  created_at timestamptz not null default now()
);`;

function normalizeSupabaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

function buildSupabaseHeaders(apiKey: string, extra?: Record<string, string>): Record<string, string> {
  const cleanKey = apiKey.trim();
  const headers: Record<string, string> = {
    apikey: cleanKey,
    Accept: 'application/json',
    ...extra
  };
  // Apenas adiciona Bearer se for JWT legado; chaves modernas sb_publishable_* autenticam via apikey
  if (cleanKey.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${cleanKey}`;
  }
  return headers;
}

export function getSupabaseConfig(): SupabaseCloudConfig {
  const envUrl = typeof import.meta !== 'undefined' ? (import.meta.env?.VITE_SUPABASE_URL as string | undefined) : undefined;
  const envKey = typeof import.meta !== 'undefined'
    ? ((import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env?.VITE_SUPABASE_ANON_KEY) as string | undefined)
    : undefined;

  const fallbackUrl = normalizeSupabaseUrl(envUrl || OFFICIAL_SUPABASE_URL);
  const fallbackKey = (envKey || OFFICIAL_SUPABASE_PUBLISHABLE_KEY).trim();

  try {
    const raw = localStorage.getItem(SUPABASE_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SupabaseCloudConfig>;
      const resolvedUrl = normalizeSupabaseUrl(parsed.url || fallbackUrl);
      const resolvedKey = (parsed.anonKey || fallbackKey).trim();
      return {
        enabled: parsed.enabled !== undefined ? Boolean(parsed.enabled && resolvedUrl && resolvedKey) : true,
        url: resolvedUrl,
        anonKey: resolvedKey,
        tableName: (parsed.tableName || 'base35_kv_store').trim(),
        lastTestedAt: parsed.lastTestedAt,
        lastMigratedAt: parsed.lastMigratedAt
      };
    }
  } catch {
    // fallback
  }

  return {
    enabled: Boolean(fallbackUrl && fallbackKey),
    url: fallbackUrl,
    anonKey: fallbackKey,
    tableName: 'base35_kv_store'
  };
}

export function saveSupabaseConfig(cfg: Partial<SupabaseCloudConfig>): SupabaseCloudConfig {
  const current = getSupabaseConfig();
  const next: SupabaseCloudConfig = {
    enabled: cfg.enabled !== undefined ? cfg.enabled : current.enabled,
    url: cfg.url !== undefined ? normalizeSupabaseUrl(cfg.url) : current.url,
    anonKey: cfg.anonKey !== undefined ? cfg.anonKey.trim() : current.anonKey,
    tableName: (cfg.tableName || current.tableName || 'base35_kv_store').trim(),
    lastTestedAt: cfg.lastTestedAt ?? current.lastTestedAt,
    lastMigratedAt: cfg.lastMigratedAt ?? current.lastMigratedAt
  };
  if (!next.url || !next.anonKey) {
    next.enabled = false;
  }
  try {
    localStorage.setItem(SUPABASE_CFG_KEY, JSON.stringify(next));
  } catch {
    // fallback
  }
  return next;
}

export function isSupabaseActive(): boolean {
  const cfg = getSupabaseConfig();
  return Boolean(cfg.enabled && cfg.url && cfg.anonKey);
}

async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 4500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// ==================== HELPERS RELACIONAIS REST (TABELAS POSTGRES) ====================

export async function supabaseTableSelect<T>(
  table: string,
  queryString = 'select=*&order=created_at.desc'
): Promise<T[] | null> {
  const cfg = getSupabaseConfig();
  if (!cfg.enabled || !cfg.url || !cfg.anonKey) return null;
  try {
    const endpoint = `${cfg.url}/rest/v1/${encodeURIComponent(table)}?${queryString}`;
    const res = await fetchWithTimeout(endpoint, {
      method: 'GET',
      headers: buildSupabaseHeaders(cfg.anonKey),
      cache: 'no-store'
    });
    if (!res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) ? (rows as T[]) : null;
  } catch {
    return null;
  }
}

export async function supabaseTableUpsert<T extends Record<string, unknown>>(
  table: string,
  row: T
): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg.enabled || !cfg.url || !cfg.anonKey) return false;
  try {
    const endpoint = `${cfg.url}/rest/v1/${encodeURIComponent(table)}`;
    const res = await fetchWithTimeout(endpoint, {
      method: 'POST',
      headers: buildSupabaseHeaders(cfg.anonKey, {
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates,return=minimal'
      }),
      body: JSON.stringify(row)
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function supabaseTableDelete(table: string, filterQuery: string): Promise<boolean> {
  const cfg = getSupabaseConfig();
  if (!cfg.enabled || !cfg.url || !cfg.anonKey) return false;
  try {
    const endpoint = `${cfg.url}/rest/v1/${encodeURIComponent(table)}?${filterQuery}`;
    const res = await fetchWithTimeout(endpoint, {
      method: 'DELETE',
      headers: buildSupabaseHeaders(cfg.anonKey)
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ==================== HELPERS KV HÍBRIDOS (SUPABASE ↔ KVDB) ====================

async function supabaseGetJson<T>(key: string, cfg: SupabaseCloudConfig): Promise<T | null> {
  const endpoint = `${cfg.url}/rest/v1/${encodeURIComponent(cfg.tableName)}?key=eq.${encodeURIComponent(key)}&select=value`;
  const res = await fetchWithTimeout(endpoint, {
    method: 'GET',
    headers: buildSupabaseHeaders(cfg.anonKey),
    cache: 'no-store'
  });
  if (!res.ok) return null;
  const rows = await res.json();
  if (Array.isArray(rows) && rows.length > 0 && rows[0]?.value !== undefined) {
    return rows[0].value as T;
  }
  return null;
}

async function supabasePutJson<T>(key: string, value: T, cfg: SupabaseCloudConfig): Promise<boolean> {
  const endpoint = `${cfg.url}/rest/v1/${encodeURIComponent(cfg.tableName)}`;
  const res = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: buildSupabaseHeaders(cfg.anonKey, {
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal'
    }),
    body: JSON.stringify({
      key,
      value,
      updated_at: new Date().toISOString()
    })
  });
  return res.ok;
}

async function kvdbGetJson<T>(key: string): Promise<T | null> {
  const res = await fetchWithTimeout(`${DEFAULT_KVDB_BASE}/${encodeURIComponent(key)}`, {
    method: 'GET',
    cache: 'no-store'
  });
  if (!res.ok) return null;
  const text = await res.text();
  if (!text || text.trim() === '') return null;
  return JSON.parse(text) as T;
}

async function kvdbPutJson<T>(key: string, value: T): Promise<boolean> {
  const res = await fetchWithTimeout(`${DEFAULT_KVDB_BASE}/${encodeURIComponent(key)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(value)
  });
  return res.ok;
}

/**
 * Lê um objeto JSON da nuvem ativa (Supabase PostgreSQL com prioridade, fallback transparente na KVdb)
 */
export async function cloudGetJson<T>(key: string): Promise<T | null> {
  const cfg = getSupabaseConfig();
  if (cfg.enabled && cfg.url && cfg.anonKey) {
    try {
      const sbVal = await supabaseGetJson<T>(key, cfg);
      if (sbVal !== null) return sbVal;
    } catch {
      // fallback para KVdb
    }
  }
  try {
    return await kvdbGetJson<T>(key);
  } catch {
    return null;
  }
}

/**
 * Grava um objeto JSON na nuvem ativa (Supabase PostgreSQL + espelho de segurança na KVdb)
 */
export async function cloudPutJson<T>(key: string, value: T): Promise<boolean> {
  const cfg = getSupabaseConfig();
  let ok = false;
  if (cfg.enabled && cfg.url && cfg.anonKey) {
    try {
      ok = await supabasePutJson<T>(key, value, cfg);
    } catch {
      ok = false;
    }
  }
  try {
    const kvOk = await kvdbPutJson<T>(key, value);
    return ok || kvOk;
  } catch {
    return ok;
  }
}

/**
 * Testa conexão de leitura e escrita com o Supabase do Comandante
 */
export async function testSupabaseConnection(url: string, anonKey: string, tableName = 'base35_kv_store'): Promise<{
  ok: boolean;
  message: string;
}> {
  const cleanUrl = normalizeSupabaseUrl(url);
  const cleanKey = anonKey.trim();
  if (!cleanUrl.startsWith('https://') || !cleanKey) {
    return { ok: false, message: 'Informe uma URL https:// válida do Supabase e a Publishable/Anon Key.' };
  }

  const tempCfg: SupabaseCloudConfig = {
    enabled: true,
    url: cleanUrl,
    anonKey: cleanKey,
    tableName: tableName.trim() || 'base35_kv_store'
  };

  try {
    const pingKey = 'base35_healthcheck_ping';
    const writeOk = await supabasePutJson(pingKey, { ok: true, testedAt: new Date().toISOString() }, tempCfg);
    if (!writeOk) {
      return {
        ok: false,
        message: 'Conexão recusada. Confira se a tabela base35_kv_store e as policies RLS existem no Supabase.'
      };
    }
    const readBack = await supabaseGetJson<{ ok: boolean }>(pingKey, tempCfg);
    if (readBack?.ok) {
      saveSupabaseConfig({ ...tempCfg, lastTestedAt: new Date().toISOString() });
      return {
        ok: true,
        message: 'Conexão com Supabase PostgreSQL (base35-pmpe-2026) validada com sucesso (leitura + gravação 100% operacionais)!'
      };
    }
    return { ok: false, message: 'Gravação aceita, mas leitura retornou vazia. Verifique a policy SELECT da tabela.' };
  } catch {
    return { ok: false, message: 'Tempo esgotado ou URL inacessível. Verifique a URL do projeto Supabase.' };
  }
}

/**
 * Migra todas as chaves principais da KVdb atual para o Supabase em 1 clique
 */
export async function migrateAllKvdbToSupabase(keysToMigrate: string[]): Promise<{
  migratedCount: number;
  failedKeys: string[];
}> {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.anonKey) {
    return { migratedCount: 0, failedKeys: keysToMigrate };
  }

  let migratedCount = 0;
  const failedKeys: string[] = [];

  for (const key of keysToMigrate) {
    try {
      const data = await kvdbGetJson<unknown>(key);
      if (data !== null) {
        const ok = await supabasePutJson(key, data, cfg);
        if (ok) migratedCount += 1;
        else failedKeys.push(key);
      }
    } catch {
      failedKeys.push(key);
    }
  }

  if (migratedCount > 0) {
    saveSupabaseConfig({ lastMigratedAt: new Date().toISOString() });
  }

  return { migratedCount, failedKeys };
}
