/**
 * faceRegions.ts
 *
 * Works out which vertices of a head mesh belong to the eyes, nose, mouth, jaw
 * and brows — without any hand-authored vertex list, and without knowing
 * anything about how a particular avatar was modelled.
 *
 * The trick is to read the answer off the mesh's own ARKit blendshapes. A
 * morph target is a per-vertex displacement, so the vertices that move under
 * `eyeBlinkLeft` are, by definition, the left eyelid; the ones that move under
 * `jawOpen` are the jaw. Displacement magnitude doubles as a soft weight, which
 * means the masks come out already feathered at their edges and deformations
 * blend into surrounding geometry instead of creasing.
 *
 * Both avatar sources carry ARKit morphs — the bundled stock characters and
 * Avaturn exports alike — so the segmentation is generally available. Meshes
 * without them are filtered out upstream in syncFaceFit.
 */

import type { Mesh } from "three";

export type RegionName =
  | "eyeL"
  | "eyeR"
  | "brow"
  | "nose"
  | "mouth"
  | "jaw"
  | "cheek";

/** ARKit morphs whose motion defines each anatomical region. */
const REGION_MORPHS: Record<RegionName, string[]> = {
  eyeL: ["eyeBlinkLeft", "eyeSquintLeft", "eyeWideLeft"],
  eyeR: ["eyeBlinkRight", "eyeSquintRight", "eyeWideRight"],
  brow: [
    "browInnerUp",
    "browOuterUpLeft",
    "browOuterUpRight",
    "browDownLeft",
    "browDownRight",
  ],
  nose: ["noseSneerLeft", "noseSneerRight"],
  mouth: [
    "mouthPucker",
    "mouthFunnel",
    "mouthSmileLeft",
    "mouthSmileRight",
    "mouthFrownLeft",
    "mouthFrownRight",
    "mouthStretchLeft",
    "mouthStretchRight",
    "mouthRollUpper",
    "mouthRollLower",
  ],
  jaw: ["jawOpen", "jawLeft", "jawRight", "jawForward"],
  cheek: ["cheekPuff", "cheekSquintLeft", "cheekSquintRight"],
};

export interface RegionMasks {
  /** Per-region, per-vertex weights in 0..1. Missing regions are omitted. */
  masks: Partial<Record<RegionName, Float32Array>>;
  vertexCount: number;
}

/**
 * Builds normalised 0..1 weights for one region by taking, per vertex, the
 * largest displacement across that region's morphs.
 */
function maskFromMorphs(mesh: Mesh, morphNames: string[]): Float32Array | null {
  const dict = mesh.morphTargetDictionary;
  const morphAttrs = mesh.geometry.morphAttributes?.position;
  if (!dict || !morphAttrs) return null;

  const count = mesh.geometry.attributes.position.count;
  const mask = new Float32Array(count);
  let found = false;
  let peak = 0;

  for (const name of morphNames) {
    const idx = dict[name];
    if (idx === undefined) continue;
    const attr = morphAttrs[idx];
    if (!attr) continue;
    found = true;

    for (let i = 0; i < count; i++) {
      const m = Math.hypot(attr.getX(i), attr.getY(i), attr.getZ(i));
      if (m > mask[i]) {
        mask[i] = m;
        if (m > peak) peak = m;
      }
    }
  }

  if (!found || peak <= 0) return null;

  // Normalise, then apply a gentle gamma. Raw displacement falls off steeply,
  // which would confine a deformation to only the most mobile vertices and
  // leave a visible ridge; the curve widens each region's soft shoulder.
  for (let i = 0; i < count; i++) {
    mask[i] = Math.pow(mask[i] / peak, 0.55);
  }

  return mask;
}

export function buildRegionMasks(mesh: Mesh): RegionMasks {
  const vertexCount = mesh.geometry.attributes.position.count;
  const masks: Partial<Record<RegionName, Float32Array>> = {};

  (Object.keys(REGION_MORPHS) as RegionName[]).forEach((region) => {
    const mask = maskFromMorphs(mesh, REGION_MORPHS[region]);
    if (mask) masks[region] = mask;
  });

  return { masks, vertexCount };
}

/**
 * Mask-weighted centroid — the pivot a region is scaled around.
 *
 * Takes a flat xyz array rather than reading the mesh's live attribute: a fit
 * is always derived from the pristine positions, so pivots must come from the
 * same snapshot. Reading the live attribute instead would compute pivots from
 * an already-deformed mesh and let repeated fits drift.
 */
export function regionCentroid(
  positions: Float32Array,
  mask: Float32Array
): [number, number, number] {
  let cx = 0;
  let cy = 0;
  let cz = 0;
  let total = 0;

  for (let i = 0; i < mask.length; i++) {
    const w = mask[i];
    if (w <= 0.001) continue;
    const o = i * 3;
    cx += positions[o] * w;
    cy += positions[o + 1] * w;
    cz += positions[o + 2] * w;
    total += w;
  }

  if (total <= 0) return [0, 0, 0];
  return [cx / total, cy / total, cz / total];
}

/** Axis-aligned bounds of a flat xyz array: [minX,minY,minZ,maxX,maxY,maxZ]. */
export function positionBounds(
  positions: Float32Array
): [number, number, number, number, number, number] {
  let minX = Infinity;
  let minY = Infinity;
  let minZ = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  let maxZ = -Infinity;

  for (let o = 0; o < positions.length; o += 3) {
    const x = positions[o];
    const y = positions[o + 1];
    const z = positions[o + 2];
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
    if (z > maxZ) maxZ = z;
  }

  return [minX, minY, minZ, maxX, maxY, maxZ];
}
