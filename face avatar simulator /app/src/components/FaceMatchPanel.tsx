/**
 * FaceMatchPanel.tsx
 *
 * UI for capturing the user's face shape and tuning how strongly it's applied.
 *
 * The strength slider isn't decoration. The fit measures a face against
 * population-average proportions, but the avatar's own head doesn't start at
 * exactly average — so the right amount of deformation is partly a per-avatar
 * judgement the user can see and we can't compute. Full strength is the
 * default; dialling back is how you trade likeness for staying on-model.
 */

import React, { useCallback, useEffect, useState } from "react";
import { useFaceCapture } from "../faceFit/useFaceCapture";
import {
  clearFaceFit,
  getFaceFit,
  subscribeFaceFit,
  updateFaceFit,
  type FaceFit,
} from "../faceFit/faceFitStore";
import "./facematch.css";

interface FaceMatchPanelProps {
  open: boolean;
  onClose: () => void;
  /** False while the tracker is still starting up — capture needs live data. */
  trackingReady: boolean;
}

const FaceMatchPanel: React.FC<FaceMatchPanelProps> = ({
  open,
  onClose,
  trackingReady,
}) => {
  const { state, start, cancel } = useFaceCapture();
  const [fit, setFit] = useState<FaceFit | null>(() => getFaceFit());

  useEffect(() => subscribeFaceFit(setFit), []);

  // Leaving mid-capture must not leave landmark streaming switched on.
  useEffect(() => {
    if (!open) cancel();
  }, [open, cancel]);

  const handleStrength = useCallback((value: number) => {
    updateFaceFit({ strength: value });
  }, []);

  const handleSkinToggle = useCallback((enabled: boolean) => {
    updateFaceFit({ applySkin: enabled });
  }, []);

  if (!open) return null;

  const capturing =
    state.status !== "idle" &&
    state.status !== "done" &&
    state.status !== "failed";

  return (
    <div className="fm-backdrop" onClick={onClose}>
      <div
        className="fm-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Match my face"
      >
        <header className="fm-header">
          <h2 className="fm-title">Match my face</h2>
          <button className="fm-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <div className="fm-body">
          <p className="fm-help">
            Look straight at the camera with a relaxed, neutral expression. This
            measures your facial proportions and reshapes the avatar's head to
            match them.
          </p>

          {!trackingReady && (
            <p className="fm-warn">
              Waiting for face tracking to start…
            </p>
          )}

          {capturing ? (
            <div className="fm-capture">
              <div className="fm-progress-track">
                <div
                  className="fm-progress-fill"
                  style={{ width: `${Math.round(state.progress * 100)}%` }}
                />
              </div>
              <p className="fm-status">{state.message}</p>
              <button className="fm-secondary" onClick={cancel}>
                Cancel
              </button>
            </div>
          ) : (
            <button
              className="fm-primary"
              onClick={start}
              disabled={!trackingReady}
            >
              {fit ? "Re-scan my face" : "Scan my face"}
            </button>
          )}

          {state.status === "failed" && (
            <p className="fm-error">{state.message}</p>
          )}

          {fit && !capturing && (
            <div className="fm-controls">
              <label className="fm-field">
                <span className="fm-label-row">
                  <span>Likeness strength</span>
                  <span className="fm-value">
                    {Math.round(fit.strength * 100)}%
                  </span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={fit.strength}
                  onChange={(e) => handleStrength(parseFloat(e.target.value))}
                />
              </label>

              <label className="fm-checkbox">
                <input
                  type="checkbox"
                  checked={fit.applySkin}
                  onChange={(e) => handleSkinToggle(e.target.checked)}
                  disabled={!fit.skin}
                />
                <span>
                  Match my skin tone
                  {fit.skin && (
                    <span
                      className="fm-swatch"
                      style={{ background: fit.skin.hex }}
                    />
                  )}
                </span>
              </label>

              <button className="fm-secondary" onClick={clearFaceFit}>
                Reset to original face
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FaceMatchPanel;
