/**
 * skinTone.ts
 *
 * Samples the user's skin colour from the webcam.
 *
 * Skin tone carries a surprising amount of the "that's me" signal — more than
 * most individual geometry changes — and unlike face shape it can be read from
 * a single frame. Patches are chosen from landmark positions (cheeks, forehead)
 * rather than fixed image coordinates so they track the face wherever it sits.
 */

/** Landmark indices for flat, usually-unshadowed patches of skin. */
const SAMPLE_POINTS = [
  50,  // left cheek
  280, // right cheek
  151, // mid forehead
  9,   // upper forehead
  118, // under left eye
  347, // under right eye
];

const PATCH = 5; // half-width in pixels of each sampled square

export interface SkinSample {
  /** Linear-ish sRGB values, 0..1. */
  r: number;
  g: number;
  b: number;
  hex: string;
}

/**
 * Reads skin colour from the current video frame at landmark positions.
 * Returns null if the video isn't ready or no patch was usable.
 */
export function sampleSkinTone(
  video: HTMLVideoElement,
  landmarks: Float32Array
): SkinSample | null {
  const w = video.videoWidth;
  const h = video.videoHeight;
  if (!w || !h || landmarks.length < 468 * 3) return null;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  ctx.drawImage(video, 0, 0, w, h);

  // Collect each patch's mean separately so one bad patch (hair, shadow, a
  // hand crossing the face) can be discarded without skewing the result.
  const patchMeans: Array<[number, number, number]> = [];

  for (const idx of SAMPLE_POINTS) {
    const px = Math.round(landmarks[idx * 3] * w);
    const py = Math.round(landmarks[idx * 3 + 1] * h);

    const x0 = Math.max(0, px - PATCH);
    const y0 = Math.max(0, py - PATCH);
    const x1 = Math.min(w, px + PATCH);
    const y1 = Math.min(h, py + PATCH);
    if (x1 <= x0 || y1 <= y0) continue;

    let r = 0;
    let g = 0;
    let b = 0;
    let n = 0;

    const data = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data;
    for (let i = 0; i < data.length; i += 4) {
      // Skip near-black and blown-out pixels; both are shadow/specular, not skin.
      const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (lum < 25 || lum > 245) continue;
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      n++;
    }

    if (n > 0) patchMeans.push([r / n, g / n, b / n]);
  }

  if (!patchMeans.length) return null;

  // Median across patches, per channel — robust to a single outlier patch.
  const median = (vals: number[]) => {
    const s = [...vals].sort((a, b) => a - b);
    const m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  };

  const r = median(patchMeans.map((p) => p[0]));
  const g = median(patchMeans.map((p) => p[1]));
  const b = median(patchMeans.map((p) => p[2]));

  const hex =
    "#" +
    [r, g, b]
      .map((c) => Math.round(Math.max(0, Math.min(255, c))).toString(16).padStart(2, "0"))
      .join("");

  return { r: r / 255, g: g / 255, b: b / 255, hex };
}

/**
 * Averages several samples, discarding the extremes. Lighting flickers frame to
 * frame, so a single reading is noticeably less stable than a trimmed mean.
 */
export function averageSkinSamples(samples: SkinSample[]): SkinSample | null {
  if (!samples.length) return null;

  const trimmed = (vals: number[]) => {
    const s = [...vals].sort((a, b) => a - b);
    const cut = Math.floor(s.length * 0.2);
    const keep = s.slice(cut, s.length - cut || s.length);
    const use = keep.length ? keep : s;
    return use.reduce((a, b) => a + b, 0) / use.length;
  };

  const r = trimmed(samples.map((s) => s.r));
  const g = trimmed(samples.map((s) => s.g));
  const b = trimmed(samples.map((s) => s.b));

  const hex =
    "#" +
    [r, g, b]
      .map((c) =>
        Math.round(Math.max(0, Math.min(255, c * 255)))
          .toString(16)
          .padStart(2, "0")
      )
      .join("");

  return { r, g, b, hex };
}
