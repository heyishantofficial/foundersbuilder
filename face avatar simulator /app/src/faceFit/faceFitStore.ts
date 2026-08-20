/**
 * faceFitStore.ts
 *
 * Persists a completed face fit and notifies the avatar when it changes.
 *
 * The fit outlives a page load deliberately: capturing takes a few seconds of
 * holding still, and having to redo it on every refresh would make the feature
 * feel disposable. Avatar.tsx subscribes so a saved fit re-applies whenever a
 * mesh loads or the user switches characters.
 */

import type { FaceMetrics } from "./faceMetrics";
import type { SkinSample } from "./skinTone";

const STORAGE_KEY = "faceFit.v1";

export interface FaceFit {
  metrics: FaceMetrics;
  skin: SkinSample | null;
  /** 0..1 blend toward the measured shape. */
  strength: number;
  /** Whether the sampled skin tone should be applied to the avatar. */
  applySkin: boolean;
  capturedAt: number;
}

type Listener = (fit: FaceFit | null) => void;
const listeners = new Set<Listener>();

let cached: FaceFit | null | undefined;

export function getFaceFit(): FaceFit | null {
  if (cached !== undefined) return cached;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cached = raw ? (JSON.parse(raw) as FaceFit) : null;
  } catch {
    cached = null; // a corrupt entry shouldn't block the app
  }
  return cached;
}

export function saveFaceFit(fit: FaceFit): void {
  cached = fit;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fit));
  } catch {
    // Out of quota — keep the in-memory fit so the session still works.
  }
  listeners.forEach((l) => l(fit));
}

export function clearFaceFit(): void {
  cached = null;
  localStorage.removeItem(STORAGE_KEY);
  listeners.forEach((l) => l(null));
}

/** Updates individual fields without re-running a capture. */
export function updateFaceFit(patch: Partial<FaceFit>): void {
  const current = getFaceFit();
  if (!current) return;
  saveFaceFit({ ...current, ...patch });
}

export function subscribeFaceFit(listener: Listener): () => void {
  listeners.add(listener);
  // Deliberately not returning Set.delete's boolean — this is used directly as
  // a useEffect cleanup, which must return void.
  return () => {
    listeners.delete(listener);
  };
}
