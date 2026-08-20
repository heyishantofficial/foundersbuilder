/**
 * avatarStore.ts
 *
 * Persistence for user-generated avatars.
 *
 * Avaturn hands back either an `httpURL` or a `dataURL`, and the dataURL case
 * is the whole GLB inlined as base64 — several megabytes. That rules out
 * localStorage, whose ~5 MB quota is shared with everything else the app
 * stores. So the model bytes live in IndexedDB and only a small index
 * (id, gender, flags) goes in localStorage.
 *
 * At read time each stored model becomes an object URL, which is what useGLTF
 * consumes. Those URLs are per-session, so they're minted on load rather than
 * persisted.
 */

const DB_NAME = "miniface-avatars";
const DB_VERSION = 1;
const STORE = "models";
const INDEX_KEY = "customAvatars.v2";

/** Lightweight record kept in localStorage; the bytes live in IndexedDB. */
export interface StoredAvatar {
  id: string;
  createdAt: number;
  gender?: string;
  /**
   * False when Avaturn reports the model has no facial blendshapes — the head
   * will still move but the face can't emote, so the UI warns about it.
   */
  supportsFaceAnimations: boolean;
  /** Set when the model is served remotely and needs no IndexedDB entry. */
  remoteUrl?: string;
}

// ─── IndexedDB ───────────────────────────────────────────────────────────────

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function putBlob(id: string, blob: Blob): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(blob, id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

async function getBlob(id: string): Promise<Blob | null> {
  const db = await openDB();
  const blob = await new Promise<Blob | null>((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    const req = tx.objectStore(STORE).get(id);
    req.onsuccess = () => resolve((req.result as Blob) ?? null);
    req.onerror = () => reject(req.error);
  });
  db.close();
  return blob;
}

async function deleteBlob(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  db.close();
}

// ─── Index ───────────────────────────────────────────────────────────────────

export function getStoredAvatars(): StoredAvatar[] {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((a): a is StoredAvatar => typeof a?.id === "string")
      : [];
  } catch {
    return []; // a corrupt index shouldn't take the app down
  }
}

function writeIndex(list: StoredAvatar[]): void {
  localStorage.setItem(INDEX_KEY, JSON.stringify(list));
}

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Fetches the exported model and stores it.
 *
 * Both url types are fetched the same way — `fetch` handles data: URLs — which
 * normalises everything to a Blob and avoids keeping a multi-megabyte base64
 * string in memory longer than necessary.
 */
export async function saveAvatarFromExport(result: {
  url: string;
  urlType: "dataURL" | "httpURL";
  avatarId: string;
  gender?: string;
  avatarSupportsFaceAnimations: boolean;
}): Promise<StoredAvatar> {
  const record: StoredAvatar = {
    id: result.avatarId || `avatar-${Date.now()}`,
    createdAt: Date.now(),
    gender: result.gender,
    supportsFaceAnimations: result.avatarSupportsFaceAnimations,
  };

  if (result.urlType === "httpURL") {
    // Remote models are cached by the browser; storing the URL keeps the
    // index small and survives eviction of the IndexedDB entry.
    record.remoteUrl = result.url;
  } else {
    const blob = await fetch(result.url).then((r) => r.blob());
    await putBlob(record.id, blob);
  }

  const list = getStoredAvatars().filter((a) => a.id !== record.id);
  writeIndex([...list, record]);

  return record;
}

/**
 * Resolves a stored avatar to a URL useGLTF can load. Object URLs are created
 * fresh each session; callers should revoke them when done.
 */
export async function resolveAvatarUrl(
  avatar: StoredAvatar
): Promise<string | null> {
  if (avatar.remoteUrl) return avatar.remoteUrl;

  const blob = await getBlob(avatar.id);
  if (!blob) return null;
  return URL.createObjectURL(blob);
}

export async function removeStoredAvatar(id: string): Promise<void> {
  writeIndex(getStoredAvatars().filter((a) => a.id !== id));
  try {
    await deleteBlob(id);
  } catch {
    // Index is already updated; a stranded blob is harmless.
  }
}
