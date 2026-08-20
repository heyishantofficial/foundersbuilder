/**
 * faceMetrics.ts
 *
 * Turns MediaPipe's 478-point face mesh into a small set of scale- and
 * pose-invariant proportions describing what a face is *shaped* like.
 *
 * Why ratios rather than raw points: the landmarks arrive in normalised image
 * space, so they change with how close you sit to the camera and where you are
 * in frame. Dividing every measurement by one reference span (the distance
 * between the outer eye corners) cancels that out, leaving numbers that only
 * describe proportion — a wide-set-eyes face reads the same at any distance.
 */

/**
 * Landmark indices from MediaPipe's canonical face mesh topology. These are
 * fixed by the model, so they're stable across runs and faces.
 */
const IDX = {
  eyeOuterL: 33,
  eyeInnerL: 133,
  eyeOuterR: 263,
  eyeInnerR: 362,
  eyeTopL: 159,
  eyeBottomL: 145,
  eyeTopR: 386,
  eyeBottomR: 374,
  browL: 65,
  browR: 295,
  noseBridge: 168,
  noseTip: 1,
  noseBase: 2,
  noseAlarL: 129,
  noseAlarR: 358,
  mouthCornerL: 61,
  mouthCornerR: 291,
  lipTop: 0,
  lipBottom: 17,
  chin: 152,
  forehead: 10,
  cheekL: 234,
  cheekR: 454,
  jawL: 172,
  jawR: 397,
} as const;

/** One face's proportions. Every value is a multiple of biocular width. */
export interface FaceMetrics {
  faceWidth: number;
  faceHeight: number;
  eyeWidth: number;
  eyeHeight: number;
  eyeSpacing: number;
  browHeight: number;
  noseWidth: number;
  noseLength: number;
  mouthWidth: number;
  lipHeight: number;
  jawWidth: number;
  chinHeight: number;
}

/**
 * Population-average proportions, used as the neutral point a fit deforms away
 * from. A user measuring exactly these values produces zero deformation; the
 * further they differ, the more the avatar's corresponding region moves.
 *
 * These are approximations of adult facial anthropometry, not a per-avatar
 * measurement — the avatar's own head is assumed to start near average. That
 * assumption is why the fit exposes a strength control: it sets where "neutral"
 * sits for a given base mesh.
 */
export const REFERENCE_METRICS: FaceMetrics = {
  faceWidth: 1.35,
  faceHeight: 1.75,
  eyeWidth: 0.31,
  eyeHeight: 0.12,
  eyeSpacing: 0.38,
  browHeight: 0.22,
  noseWidth: 0.40,
  noseLength: 0.50,
  mouthWidth: 0.53,
  lipHeight: 0.25,
  jawWidth: 1.05,
  chinHeight: 0.40,
};

type Vec3 = [number, number, number];

function point(lm: Float32Array, i: number): Vec3 {
  return [lm[i * 3], lm[i * 3 + 1], lm[i * 3 + 2]];
}

/** 2D distance. Z is excluded: MediaPipe's depth is far noisier than x/y. */
function dist2(a: Vec3, b: Vec3): number {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  return Math.hypot(dx, dy);
}

/**
 * Computes proportions from one frame of landmarks.
 * Returns null when the reference span is degenerate (face lost or edge-on).
 */
export function measureFace(lm: Float32Array): FaceMetrics | null {
  if (lm.length < 468 * 3) return null;

  const eyeOuterL = point(lm, IDX.eyeOuterL);
  const eyeOuterR = point(lm, IDX.eyeOuterR);

  // Biocular width is the reference span everything else divides by. It's the
  // most pose-stable horizontal distance on the face — the outer eye corners
  // sit on rigid bone and stay visible across a wide range of head turns.
  const biocular = dist2(eyeOuterL, eyeOuterR);
  if (!Number.isFinite(biocular) || biocular < 1e-4) return null;

  const r = (v: number) => v / biocular;

  const eyeInnerL = point(lm, IDX.eyeInnerL);
  const eyeInnerR = point(lm, IDX.eyeInnerR);

  return {
    faceWidth: r(dist2(point(lm, IDX.cheekL), point(lm, IDX.cheekR))),
    faceHeight: r(dist2(point(lm, IDX.forehead), point(lm, IDX.chin))),

    // Averaged across both eyes so a slight head turn doesn't bias the result.
    eyeWidth: r(
      (dist2(eyeOuterL, eyeInnerL) + dist2(eyeOuterR, eyeInnerR)) / 2
    ),
    eyeHeight: r(
      (dist2(point(lm, IDX.eyeTopL), point(lm, IDX.eyeBottomL)) +
        dist2(point(lm, IDX.eyeTopR), point(lm, IDX.eyeBottomR))) /
        2
    ),
    eyeSpacing: r(dist2(eyeInnerL, eyeInnerR)),
    browHeight: r(
      (dist2(point(lm, IDX.browL), point(lm, IDX.eyeTopL)) +
        dist2(point(lm, IDX.browR), point(lm, IDX.eyeTopR))) /
        2
    ),

    noseWidth: r(dist2(point(lm, IDX.noseAlarL), point(lm, IDX.noseAlarR))),
    noseLength: r(dist2(point(lm, IDX.noseBridge), point(lm, IDX.noseBase))),

    mouthWidth: r(
      dist2(point(lm, IDX.mouthCornerL), point(lm, IDX.mouthCornerR))
    ),
    lipHeight: r(dist2(point(lm, IDX.lipTop), point(lm, IDX.lipBottom))),

    jawWidth: r(dist2(point(lm, IDX.jawL), point(lm, IDX.jawR))),
    chinHeight: r(dist2(point(lm, IDX.lipBottom), point(lm, IDX.chin))),
  };
}

/**
 * How square-on the face is, 0..1. Built from the ratio of the two eye-corner
 * spans, which diverges as the head yaws. Used to reject sampled frames where
 * foreshortening would corrupt the horizontal measurements.
 */
export function frontalness(lm: Float32Array): number {
  if (lm.length < 468 * 3) return 0;
  const left = dist2(point(lm, IDX.eyeOuterL), point(lm, IDX.eyeInnerL));
  const right = dist2(point(lm, IDX.eyeOuterR), point(lm, IDX.eyeInnerR));
  if (left < 1e-6 || right < 1e-6) return 0;
  return Math.min(left, right) / Math.max(left, right);
}

/**
 * True when the face is close enough to a neutral expression to measure. A
 * smile widens the mouth and a raised brow moves it, both of which would be
 * baked into the fit as permanent geometry.
 *
 * Only the shapes that actually corrupt a measurement are gated. MediaPipe
 * reports several channels — mouthPucker and browInnerUp especially — sitting
 * well above zero on a completely relaxed face, so tight thresholds there
 * reject nearly every frame while catching no real expression.
 *
 * @param tolerance scales every threshold; the capture raises it over time so a
 *                  scan always converges rather than stalling on a face the
 *                  tracker happens to read as permanently non-neutral.
 */
export function isNeutralExpression(blendshapes: any[], tolerance = 1): boolean {
  if (!blendshapes?.length) return false;
  const score = (name: string) =>
    blendshapes.find((b) => b.categoryName === name)?.score ?? 0;
  const limit = (base: number) => base * tolerance;

  return (
    // An open jaw is the one shape that wrecks every vertical measurement.
    score("jawOpen") < limit(0.28) &&
    // Smiles distort mouth width, the measurement most visible in the result.
    score("mouthSmileLeft") < limit(0.42) &&
    score("mouthSmileRight") < limit(0.42) &&
    // Brow position only shifts brow height, so it can run looser.
    score("browInnerUp") < limit(0.7) &&
    score("browDownLeft") < limit(0.6) &&
    score("browDownRight") < limit(0.6) &&
    score("cheekPuff") < limit(0.5)
  );
}

/** Component-wise median across samples — robust to the odd bad frame. */
export function medianMetrics(samples: FaceMetrics[]): FaceMetrics | null {
  if (!samples.length) return null;
  const keys = Object.keys(samples[0]) as (keyof FaceMetrics)[];
  const out = {} as FaceMetrics;
  for (const k of keys) {
    const sorted = samples.map((s) => s[k]).sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    out[k] =
      sorted.length % 2 === 0
        ? (sorted[mid - 1] + sorted[mid]) / 2
        : sorted[mid];
  }
  return out;
}

/**
 * Signed deviation from average per measurement, e.g. +0.2 = 20% wider than
 * the reference. This is what the deformation actually consumes.
 */
export function metricDeltas(m: FaceMetrics): Record<keyof FaceMetrics, number> {
  const out = {} as Record<keyof FaceMetrics, number>;
  (Object.keys(REFERENCE_METRICS) as (keyof FaceMetrics)[]).forEach((k) => {
    out[k] = m[k] / REFERENCE_METRICS[k] - 1;
  });
  return out;
}
