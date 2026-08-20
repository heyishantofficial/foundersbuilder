/**
 * syncFaceFit.ts
 *
 * Single entry point that brings a loaded avatar in line with the saved fit —
 * geometry and skin tone together — or restores it when there's no fit.
 *
 * Called on every avatar load and whenever the stored fit changes, so switching
 * characters or dragging the strength slider both route through here.
 */

import type { Mesh } from "three";
import { applyFaceFit, resetFaceFit } from "./deformMesh";
import { applySkinTone } from "./applySkinTone";
import { getFaceFit } from "./faceFitStore";

/**
 * Only meshes carrying the full facial morph set can be fitted: the region
 * masks are derived from those morphs, and without them there's no way to tell
 * an eyelid from a cheek. This also keeps teeth and eyeball meshes out — they
 * ship a partial morph set and would deform incoherently.
 */
function isFittableFaceMesh(mesh: Mesh): boolean {
  const dict = mesh.morphTargetDictionary;
  if (!dict) return false;
  return dict["eyeBlinkLeft"] !== undefined && dict["jawOpen"] !== undefined;
}

export function syncFaceFit(meshes: Mesh[]): void {
  if (!meshes?.length) return;

  const fit = getFaceFit();
  const fittable = meshes.filter(isFittableFaceMesh);

  if (!fit) {
    fittable.forEach(resetFaceFit);
    applySkinTone(meshes, null);
    return;
  }

  fittable.forEach((mesh) => {
    applyFaceFit(mesh, fit.metrics, fit.strength);
  });

  applySkinTone(meshes, fit.applySkin ? fit.skin : null);
}
