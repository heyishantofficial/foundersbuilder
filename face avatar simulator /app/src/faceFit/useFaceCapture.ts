/**
 * useFaceCapture.ts
 *
 * Drives the "match my face" capture: collect landmark frames while the user
 * holds a neutral, front-facing pose, then reduce them to one stable set of
 * proportions plus a skin tone.
 *
 * Frames are gated rather than blindly averaged — a smile during capture would
 * bake a permanently wider mouth into the avatar's geometry, and a head turn
 * foreshortens every horizontal span.
 *
 * But a gate that never yields is worse than a slightly noisy fit. Two things
 * keep this bounded:
 *
 *   - The sample target is small. These are medians of a near-static
 *     measurement, so a couple of dozen frames is as stable as a hundred, and
 *     the tracker only emits 10-20 frames a second — the target is what sets
 *     how long the user stands still.
 *   - The thresholds loosen as time passes. Some faces (or lighting) read as
 *     permanently non-neutral to MediaPipe, and on those a fixed gate stalls
 *     forever. Relaxing over a few seconds guarantees convergence, trading a
 *     little precision for always finishing.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  blendshapes,
  faceLandmarks,
  activeVideo,
  setLandmarkStream,
} from "../FaceTracking";
import {
  frontalness,
  isNeutralExpression,
  measureFace,
  medianMetrics,
  type FaceMetrics,
} from "./faceMetrics";
import { averageSkinSamples, sampleSkinTone, type SkinSample } from "./skinTone";
import { saveFaceFit } from "./faceFitStore";

/**
 * Accepted frames needed to finish. Deliberately small: the measurements are
 * medians of an essentially static quantity, and at ~15 tracker fps this is
 * a bit over a second of holding still.
 */
const TARGET_SAMPLES = 18;

/** Enough frames to compute a usable median if we have to stop early. */
const MIN_USABLE_SAMPLES = 8;

/** Below this, the head is turned too far for horizontal spans to be valid. */
const BASE_MIN_FRONTALNESS = 0.72;

/** Gates start loosening once a scan has run this long without finishing. */
const RELAX_AFTER_MS = 2500;

/** Point at which gates are fully relaxed. */
const FULLY_RELAXED_MS = 7000;

/** Hard stop. Past here we either fit from what we have or report failure. */
const TIMEOUT_MS = 11000;

export type CaptureStatus =
  | "idle"
  | "waiting-face"
  | "turn-to-camera"
  | "relax-face"
  | "capturing"
  | "done"
  | "failed";

export interface CaptureState {
  status: CaptureStatus;
  /** 0..1 toward TARGET_SAMPLES. */
  progress: number;
  message: string;
}

const MESSAGES: Record<CaptureStatus, string> = {
  idle: "",
  "waiting-face": "Looking for your face…",
  "turn-to-camera": "Face the camera straight on",
  "relax-face": "Relax your face — neutral expression",
  capturing: "Hold still…",
  done: "Got it",
  failed: "Couldn't get a clear read — try again in better light",
};

/** 0 at the start of a scan, 1 once gates should be fully permissive. */
function relaxation(elapsedMs: number): number {
  if (elapsedMs <= RELAX_AFTER_MS) return 0;
  const t =
    (elapsedMs - RELAX_AFTER_MS) / (FULLY_RELAXED_MS - RELAX_AFTER_MS);
  return Math.max(0, Math.min(1, t));
}

export function useFaceCapture() {
  const [state, setState] = useState<CaptureState>({
    status: "idle",
    progress: 0,
    message: "",
  });

  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(false);
  const metricSamplesRef = useRef<FaceMetrics[]>([]);
  const skinSamplesRef = useRef<SkinSample[]>([]);
  const startedAtRef = useRef(0);
  // The worker allocates a fresh buffer per result, so identity comparison is
  // how we avoid counting one tracker frame many times — rAF spins at 60fps
  // while detection lands closer to 15.
  const lastBufferRef = useRef<Float32Array | null>(null);

  const stop = useCallback(() => {
    runningRef.current = false;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setLandmarkStream(false);
  }, []);

  const cancel = useCallback(() => {
    stop();
    setState({ status: "idle", progress: 0, message: "" });
  }, [stop]);

  /** Reduces whatever has been collected into a saved fit. */
  const commit = useCallback((): boolean => {
    const metrics = medianMetrics(metricSamplesRef.current);
    if (!metrics) return false;

    saveFaceFit({
      metrics,
      skin: averageSkinSamples(skinSamplesRef.current),
      strength: 1,
      applySkin: skinSamplesRef.current.length > 0,
      capturedAt: Date.now(),
    });
    return true;
  }, []);

  const start = useCallback(() => {
    if (runningRef.current) return;

    runningRef.current = true;
    metricSamplesRef.current = [];
    skinSamplesRef.current = [];
    startedAtRef.current = performance.now();
    lastBufferRef.current = null;

    setLandmarkStream(true);
    setState({
      status: "waiting-face",
      progress: 0,
      message: MESSAGES["waiting-face"],
    });

    const tick = () => {
      if (!runningRef.current) return;

      const elapsed = performance.now() - startedAtRef.current;
      const slack = relaxation(elapsed);

      // Both gates ease off together as slack rises.
      const minFrontal = BASE_MIN_FRONTALNESS - 0.22 * slack;
      const tolerance = 1 + 1.4 * slack;

      const lm = faceLandmarks;
      let status: CaptureStatus =
        metricSamplesRef.current.length > 0 ? "capturing" : "waiting-face";

      if (lm && lm.length >= 468 * 3 && lm !== lastBufferRef.current) {
        lastBufferRef.current = lm;

        if (frontalness(lm) < minFrontal) {
          status = "turn-to-camera";
        } else if (!isNeutralExpression(blendshapes, tolerance)) {
          status = "relax-face";
        } else {
          const m = measureFace(lm);
          if (m) {
            metricSamplesRef.current.push(m);
            status = "capturing";

            // Skin is sampled sparsely — getImageData costs far more than the
            // landmark arithmetic, and tone barely moves frame to frame.
            if (metricSamplesRef.current.length % 4 === 1 && activeVideo) {
              const s = sampleSkinTone(activeVideo, lm);
              if (s) skinSamplesRef.current.push(s);
            }
          }
        }
      }

      const collected = metricSamplesRef.current.length;

      if (collected >= TARGET_SAMPLES && commit()) {
        stop();
        setState({ status: "done", progress: 1, message: MESSAGES.done });
        return;
      }

      if (elapsed > TIMEOUT_MS) {
        // Fitting from a partial set beats making the user start over.
        if (collected >= MIN_USABLE_SAMPLES && commit()) {
          stop();
          setState({ status: "done", progress: 1, message: MESSAGES.done });
        } else {
          stop();
          setState({ status: "failed", progress: 0, message: MESSAGES.failed });
        }
        return;
      }

      setState({
        status,
        progress: Math.min(1, collected / TARGET_SAMPLES),
        message: MESSAGES[status],
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [stop, commit]);

  // Never leave landmark streaming on after unmount.
  useEffect(() => stop, [stop]);

  return { state, start, cancel };
}
