/**
 * ARMAZENAMENTO DE ÁUDIOS REAIS DO COMANDANTE / INSTRUTOR (IndexedDB)
 * Permite gravar voz real pelo microfone ou subir arquivos MP3/OGG/WAV/M4A (inclusive áudios do WhatsApp)
 * sem estourar o limite do localStorage, mantendo cache em memória para reprodução instantânea (0 ms).
 */

export interface CustomVoiceClipMeta {
  id: string;
  label: string;
  createdAt: string;
  mimeType: string;
  sizeBytes: number;
}

interface StoredCustomVoiceClip extends CustomVoiceClipMeta {
  blob: Blob;
}

const DB_NAME = 'base35_custom_voice_studio_db';
const STORE_NAME = 'voice_clips';
const DB_VERSION = 1;

let cachedClips: (CustomVoiceClipMeta & { objectUrl: string })[] = [];
let hasHydrated = false;

function openVoiceDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB indisponível neste navegador.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Erro ao abrir banco de áudio.'));
  });
}

export async function hydrateCustomVoiceClips(): Promise<(CustomVoiceClipMeta & { objectUrl: string })[]> {
  try {
    const db = await openVoiceDb();
    const records: StoredCustomVoiceClip[] = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getAllReq = store.getAll();
      getAllReq.onsuccess = () => resolve(getAllReq.result || []);
      getAllReq.onerror = () => reject(getAllReq.error);
    });
    db.close();

    // Revoga URLs antigas antes de recriar
    for (const c of cachedClips) {
      try { URL.revokeObjectURL(c.objectUrl); } catch {}
    }

    cachedClips = records
      .sort((a, b) => (b.id > a.id ? 1 : -1))
      .map((rec) => ({
        id: rec.id,
        label: rec.label,
        createdAt: rec.createdAt,
        mimeType: rec.mimeType,
        sizeBytes: rec.sizeBytes,
        objectUrl: URL.createObjectURL(rec.blob)
      }));
    hasHydrated = true;
    return cachedClips;
  } catch {
    hasHydrated = true;
    return cachedClips;
  }
}

export function getCachedCustomVoiceClips(): (CustomVoiceClipMeta & { objectUrl: string })[] {
  return cachedClips;
}

export function isCustomVoiceHydrated(): boolean {
  return hasHydrated;
}

export async function addCustomVoiceClip(label: string, blob: Blob): Promise<CustomVoiceClipMeta & { objectUrl: string }> {
  const id = `custom_voice_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record: StoredCustomVoiceClip = {
    id,
    label: label.trim() || `Cobrança Real #${cachedClips.length + 1}`,
    createdAt: new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }),
    mimeType: blob.type || 'audio/webm',
    sizeBytes: blob.size,
    blob
  };

  const db = await openVoiceDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();

  const item = {
    id: record.id,
    label: record.label,
    createdAt: record.createdAt,
    mimeType: record.mimeType,
    sizeBytes: record.sizeBytes,
    objectUrl: URL.createObjectURL(blob)
  };
  cachedClips = [item, ...cachedClips];
  hasHydrated = true;
  return item;
}

export async function deleteCustomVoiceClip(id: string): Promise<void> {
  const db = await openVoiceDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();

  const existing = cachedClips.find((c) => c.id === id);
  if (existing) {
    try { URL.revokeObjectURL(existing.objectUrl); } catch {}
  }
  cachedClips = cachedClips.filter((c) => c.id !== id);
}

// Pré-hidrata silenciosamente ao iniciar no navegador
if (typeof window !== 'undefined') {
  hydrateCustomVoiceClips().catch(() => {});
}
