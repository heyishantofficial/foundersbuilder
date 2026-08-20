/**
 * deformMesh.ts
 *
 * Reshapes a head mesh so its proportions move toward a measured face.
 *
 * Each measurement drives one localised operation — scale a region about its
 * own centroid, or slide it along an axis — weighted by that region's soft mask
 * so the change fades out into neighbouring geometry.
 *
 * Two properties make this safe to run on a live avatar:
 *
 *   - It edits the *base* position attribute only. Morph targets are stored as
 *     deltas added on top, so expression tracking keeps working unchanged after
 *     a fit; the face simply emotes from a new resting shape.
 *   - The untouched original positions are cached on the geometry the first
 *     time through, and every fit re-derives from that cache. Re-fitting or
 *     changing strength therefore never compounds, and reset is exact.
 */

import type { Mesh } from "three";
import type { FaceMetrics } from "./faceMetrics";
import { metricDeltas } from "./faceMetrics";
import {
  buildRegionMasks,
  positionBounds,
  regionCentroid,
  type RegionName,
} from "./faceRegions";

const ORIGINAL_KEY = "__faceFitOriginalPositions";

/**
 * Caps how far any single measurement can push the mesh. Real faces vary more
 * than this, but past roughly a third the head stops reading as anatomically
 * plausible and starts reading as a funhouse mirror — the failure mode is much
 * worse than an under-shot likeness, so the clamp is deliberately tight.
 */
const MAX_DELTA = 0.35;

/**
 * Per-operation gain. Values below 1 damp measurements that are noisier or
 * whose visual effect is disproportionate to their numeric change (eye height
 * is only a few pixels on the landmark mesh, so it gets damped hard).
 */
const GAIN: Record<string, number> = {
  faceWidth: 0.60,
  faceHeight: 0.45,
  eyeWidth: 0.70,
  eyeHeight: 0.40,
  eyeSpacing: 0.65,
  browHeight: 0.50,
  noseWidth: 0.80,
  noseLength: 0.60,
  mouthWidth: 0.80,
  lipHeight: 0.65,
  jawWidth: 0.70,
  chinHeight: 0.55,
};

function clampDelta(v: number): number {
  return Math.max(-MAX_DELTA, Math.min(MAX_DELTA, v));
}

/** Snapshots the pristine geometry once, so fits are always re-derivable. */
function originalPositions(mesh: Mesh): Float32Array {
  const geom = mesh.geometry;
  const cached = geom.userData[ORIGINAL_KEY] as Float32Array | undefined;
  if (cached) return cached;

  const copy = new Float32Array(geom.attributes.position.array as ArrayLike<number>);
  geom.userData[ORIGINAL_KEY] = copy;
  return copy;
}

/** Restores the mesh to its as-loaded shape. */
export function resetFaceFit(mesh: Mesh): void {
  const geom = mesh.geometry;
  const original = geom.userData[ORIGINAL_KEY] as Float32Array | undefined;
  if (!original) return;

  const pos = geom.attributes.position;
  (pos.array as Float32Array).set(original);
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  geom.computeBoundingSphere();
}

/** A working buffer of positions plus the masks needed to edit them. */
interface FitContext {
  /** Pristine positions — the source of truth for every pivot and bound. */
  base: Float32Array;
  out: Float32Array;
  masks: Partial<Record<RegionName, Float32Array>>;
  /** Vertical weight isolating the head from the neck, 0..1 per vertex. */
  headWeight: Float32Array;
}

/**
 * Scales a masked region about its own centroid along the given axes.
 * `axes` entries are fractional changes: 0.1 = 10% larger on that axis.
 */
function scaleRegion(
  ctx: FitContext,
  region: RegionName,
  axes: [number, number, number]
): void {
  const mask = ctx.masks[region];
  if (!mask) return;
  if (axes.every((a) => Math.abs(a) < 1e-4)) return;

  const [cx, cy, cz] = regionCentroid(ctx.base, mask);
  const { base, out } = ctx;

  // Offsets are measured from `base` and accumulated into `out`, so operations
  // compose additively instead of each one scaling the previous one's result.
  for (let i = 0; i < mask.length; i++) {
    const w = mask[i];
    if (w <= 0.001) continue;
    const o = i * 3;
    out[o] += (base[o] - cx) * axes[0] * w;
    out[o + 1] += (base[o + 1] - cy) * axes[1] * w;
    out[o + 2] += (base[o + 2] - cz) * axes[2] * w;
  }
}

/** Slides a masked region along an axis, in units of the mesh's head height. */
function translateRegion(
  ctx: FitContext,
  region: RegionName,
  axis: 0 | 1 | 2,
  amount: number,
  /** When set, motion is mirrored: +amount on +X vertices, -amount on -X. */
  mirrorOnX = false
): void {
  const mask = ctx.masks[region];
  if (!mask || Math.abs(amount) < 1e-6) return;

  const { base, out } = ctx;
  for (let i = 0; i < mask.length; i++) {
    const w = mask[i];
    if (w <= 0.001) continue;
    const o = i * 3;
    // Side is decided from the pristine X so a prior op can't flip it.
    const sign = mirrorOnX ? Math.sign(base[o] || 1) : 1;
    out[o + axis] += amount * w * sign;
  }
}

/**
 * Scales the whole head about its centre, tapering to zero at the neck so the
 * mesh still meets the body cleanly.
 */
function scaleHead(
  ctx: FitContext,
  axes: [number, number, number],
  centre: [number, number, number]
): void {
  if (axes.every((a) => Math.abs(a) < 1e-4)) return;
  const { base, out, headWeight } = ctx;

  for (let i = 0; i < headWeight.length; i++) {
    const w = headWeight[i];
    if (w <= 0.001) continue;
    const o = i * 3;
    out[o] += (base[o] - centre[0]) * axes[0] * w;
    out[o + 1] += (base[o + 1] - centre[1]) * axes[1] * w;
    out[o + 2] += (base[o + 2] - centre[2]) * axes[2] * w;
  }
}

/**
 * Builds the head-vs-neck weight. The head mesh usually includes some neck, and
 * widening that along with the face would detach it from the shoulders, so
 * weight ramps in above the mesh's lower quarter.
 */
function buildHeadWeight(
  base: Float32Array,
  minY: number,
  faceCentreY: number
): Float32Array {
  const count = base.length / 3;
  const weight = new Float32Array(count);

  // Ramp from fully off well below the face to fully on at face level.
  const span = Math.max(faceCentreY - minY, 1e-5);

  for (let i = 0; i < count; i++) {
    const t = (base[i * 3 + 1] - minY) / span;
    // smoothstep, so there's no crease where the ramp begins
    const c = Math.max(0, Math.min(1, t));
    weight[i] = c * c * (3 - 2 * c);
  }

  return weight;
}

/**
 * Applies a measured face to a head mesh.
 *
 * @param strength 0 = untouched, 1 = full mapped deformation.
 */
export function applyFaceFit(
  mesh: Mesh,
  metrics: FaceMetrics,
  strength = 1
): void {
  if (!mesh?.geometry?.attributes?.position) return;

  const geom = mesh.geometry;
  const base = originalPositions(mesh);
  const out = new Float32Array(base); // always re-derive; never compound

  const masks = buildRegionMasks(mesh).masks;

  const [minX, minY, minZ, maxX, maxY, maxZ] = positionBounds(base);

  // Anchor the head/neck ramp on the eyes when available — they sit at a
  // reliable height on every humanoid head.
  const eyeMask = masks.eyeL ?? masks.eyeR;
  const faceCentreY = eyeMask
    ? regionCentroid(base, eyeMask)[1]
    : (minY + maxY) / 2;
  const headWeight = buildHeadWeight(base, minY, faceCentreY);

  const ctx: FitContext = { base, out, masks, headWeight };

  const d = metricDeltas(metrics);
  const amt = (key: keyof typeof d) =>
    clampDelta(d[key]) * (GAIN[key] ?? 1) * strength;

  // Head height, used to convert unitless proportions into mesh distances.
  const headHeight = Math.max(maxY - minY, 1e-4);

  // ── Overall head ────────────────────────────────────────────────────────
  const headCentre: [number, number, number] = [
    (minX + maxX) / 2,
    (minY + maxY) / 2,
    (minZ + maxZ) / 2,
  ];
  scaleHead(ctx, [amt("faceWidth"), amt("faceHeight"), 0], headCentre);

  // ── Jaw and chin ────────────────────────────────────────────────────────
  scaleRegion(ctx, "jaw", [amt("jawWidth"), 0, 0]);
  // A longer chin reads as the jaw region dropping, not stretching in place.
  translateRegion(ctx, "jaw", 1, -amt("chinHeight") * headHeight * 0.12);

  // ── Eyes ────────────────────────────────────────────────────────────────
  const eyeScale: [number, number, number] = [
    amt("eyeWidth"),
    amt("eyeHeight"),
    0,
  ];
  scaleRegion(ctx, "eyeL", eyeScale);
  scaleRegion(ctx, "eyeR", eyeScale);

  // Wider-set eyes move outward from the midline; mirroring handles the sides.
  const spacing = amt("eyeSpacing") * headHeight * 0.06;
  translateRegion(ctx, "eyeL", 0, spacing, true);
  translateRegion(ctx, "eyeR", 0, spacing, true);

  // ── Brows ───────────────────────────────────────────────────────────────
  translateRegion(ctx, "brow", 1, amt("browHeight") * headHeight * 0.05);

  // ── Nose ────────────────────────────────────────────────────────────────
  scaleRegion(ctx, "nose", [amt("noseWidth"), amt("noseLength"), 0]);

  // ── Mouth ───────────────────────────────────────────────────────────────
  scaleRegion(ctx, "mouth", [amt("mouthWidth"), amt("lipHeight"), 0]);

  // ── Commit ──────────────────────────────────────────────────────────────
  const pos = geom.attributes.position;
  (pos.array as Float32Array).set(out);
  pos.needsUpdate = true;
  geom.computeVertexNormals(); // shading must follow the new surface
  geom.computeBoundingSphere();
}
