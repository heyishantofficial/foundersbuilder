/**
 * CustomAvatarCreator.tsx
 *
 * Modal that turns a selfie into a rigged 3D avatar, then hands the model back
 * to the app.
 *
 * This replaces an earlier Ready Player Me integration — RPM shut down on
 * 31 Jan 2026 after being acquired, and its model host no longer resolves.
 * Avaturn fills the same role and, importantly for this app, exports ARKit
 * blendshapes and a Mixamo-named skeleton, which is exactly what Avatar.tsx
 * drives.
 *
 * `demo` is Avaturn's public subdomain: it needs no account, no API key and no
 * backend session endpoint, so this works straight from a clone. Swap in your
 * own subdomain from developer.avaturn.me to drop the demo watermarking and
 * get the session callbacks (`load`, `assetSet`) that only fire for API
 * sessions.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AvaturnSDK } from "@avaturn/sdk";
import { saveAvatarFromExport, type StoredAvatar } from "../avaturn/avatarStore";
import "./customavatar.css";

const AVATURN_URL = "https://demo.avaturn.dev";

interface CustomAvatarCreatorProps {
  open: boolean;
  onClose: () => void;
  /** Called once the exported model has been stored. */
  onCreated: (avatar: StoredAvatar) => void;
}

const CustomAvatarCreator: React.FC<CustomAvatarCreatorProps> = ({
  open,
  onClose,
  onCreated,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sdkRef = useRef<AvaturnSDK | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "saving" | "error">(
    "loading"
  );
  const [error, setError] = useState<string | null>(null);

  // Guards against a late export callback firing after the modal closed and
  // calling setState on an unmounted tree.
  const liveRef = useRef(false);

  const handleExport = useCallback(
    async (result: any) => {
      if (!liveRef.current) return;
      setStatus("saving");

      try {
        const stored = await saveAvatarFromExport({
          url: result.url,
          urlType: result.urlType,
          avatarId: result.avatarId,
          gender: result.gender,
          avatarSupportsFaceAnimations: result.avatarSupportsFaceAnimations,
        });
        onCreated(stored);
        onClose();
      } catch (e) {
        if (!liveRef.current) return;
        setStatus("error");
        setError(
          e instanceof Error ? e.message : "Couldn't save that avatar."
        );
      }
    },
    [onCreated, onClose]
  );

  useEffect(() => {
    if (!open) return;

    liveRef.current = true;
    setStatus("loading");
    setError(null);

    const sdk = new AvaturnSDK();
    sdkRef.current = sdk;

    sdk
      .init(containerRef.current, {
        url: AVATURN_URL,
        iframeClassName: "cac-frame",
      })
      .then(() => {
        if (!liveRef.current) return;
        setStatus("ready");
      })
      .catch((e) => {
        if (!liveRef.current) return;
        setStatus("error");
        setError(
          e instanceof Error
            ? e.message
            : "Couldn't load the avatar creator. Check your connection."
        );
      });

    sdk.on("export", handleExport);
    sdk.on("error", (data: { type: string; message?: string }) => {
      if (!liveRef.current) return;
      setStatus("error");
      setError(data.message ?? `Avatar creator error: ${data.type}`);
    });

    return () => {
      liveRef.current = false;
      sdk.destroy();
      sdkRef.current = null;
    };
  }, [open, handleExport]);

  // Escape closes, matching the app's other popups.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="cac-backdrop" onClick={onClose}>
      <div
        className="cac-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Create your avatar"
      >
        <header className="cac-header">
          <span className="cac-heading">Make an avatar from your photo</span>
          <button className="cac-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <div className="cac-frame-wrap" ref={containerRef}>
          {status === "loading" && (
            <p className="cac-overlay-msg">Loading the avatar creator…</p>
          )}
          {status === "saving" && (
            <p className="cac-overlay-msg">Saving your avatar…</p>
          )}
          {status === "error" && (
            <p className="cac-overlay-msg cac-error">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomAvatarCreator;
