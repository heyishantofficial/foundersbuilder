
/*
 * Copyright (c) 2025 Pooya Moradi M. poamrd@gmail.com https://github.com/PooyaDeperson
 * Licensed under the MIT License with Attribution.
 *
 * Permission is hereby granted, free of charge, to use, copy, modify, merge,
 * publish, and distribute this software, provided that the following credit
 * is included in any derivative or distributed version:
 * "Created by Pooya Moradi M. poamrd@gmail.com https://github.com/PooyaDeperson"
 */


import React, { useCallback, useEffect, useRef, useState } from "react";
import { getAllAvatars } from "../avatarMetadata";
import {
  getStoredAvatars,
  removeStoredAvatar,
  resolveAvatarUrl,
  type StoredAvatar,
} from "../avaturn/avatarStore";
import CustomAvatarCreator from "./CustomAvatarCreator";

interface AvatarSwitcherProps {
  onAvatarChange: (newUrl: string) => void;
  activeUrl: string | null;
  disabled?: boolean;
}

/** A stored avatar paired with the session-local URL useGLTF can load. */
interface ResolvedAvatar extends StoredAvatar {
  url: string;
}

const AvatarSwitcher: React.FC<AvatarSwitcherProps> = ({ onAvatarChange, activeUrl, disabled = false }) => {
  // Pull avatar list from the central registry — same source of truth as Avatar.tsx
  const avatars = getAllAvatars().map((meta, index) => ({
    name: `Avatar ${index + 1}`,
    url: meta.avatarPath,
    displayName: meta.displayName,
  }));

  const [custom, setCustom] = useState<ResolvedAvatar[]>([]);
  const [creatorOpen, setCreatorOpen] = useState(false);

  // Object URLs are per-session and must be revoked, or every reload of the
  // switcher leaks a multi-megabyte blob.
  const objectUrlsRef = useRef<string[]>([]);

  const trackObjectUrl = useCallback((url: string) => {
    if (url.startsWith("blob:")) objectUrlsRef.current.push(url);
  }, []);

  const loadCustom = useCallback(async () => {
    const stored = getStoredAvatars();
    const resolved: ResolvedAvatar[] = [];

    for (const a of stored) {
      const url = await resolveAvatarUrl(a);
      // A missing blob means the model was evicted; skip rather than render a
      // tile that would fail to load when clicked.
      if (!url) continue;
      trackObjectUrl(url);
      resolved.push({ ...a, url });
    }

    setCustom(resolved);
  }, [trackObjectUrl]);

  useEffect(() => {
    loadCustom();
    const urls = objectUrlsRef;
    return () => {
      urls.current.forEach(URL.revokeObjectURL);
      urls.current = [];
    };
  }, [loadCustom]);

  // Load avatar from localStorage on mount
  useEffect(() => {
    const savedAvatar = localStorage.getItem("activeAvatar");

    // Stale local paths (/avatar/…) and dead blob: URLs from a previous session
    // both point at models that no longer exist, so neither can be restored.
    const isStale =
      savedAvatar?.startsWith("/avatar/") || savedAvatar?.startsWith("blob:");

    if (savedAvatar && !isStale) {
      onAvatarChange(savedAvatar);
    } else {
      if (isStale) localStorage.removeItem("activeAvatar");
      if (avatars.length > 0) {
        onAvatarChange(avatars[0].url);
        localStorage.setItem("activeAvatar", avatars[0].url);
      }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Save avatar to localStorage whenever it changes
  useEffect(() => {
    if (activeUrl) {
      localStorage.setItem("activeAvatar", activeUrl);
    }
  }, [activeUrl]);

  const handleCreated = useCallback(
    async (avatar: StoredAvatar) => {
      const url = await resolveAvatarUrl(avatar);
      if (!url) return;
      trackObjectUrl(url);
      setCustom((prev) => [
        ...prev.filter((a) => a.id !== avatar.id),
        { ...avatar, url },
      ]);
      onAvatarChange(url);
    },
    [onAvatarChange, trackObjectUrl]
  );

  const handleRemove = useCallback(
    async (avatar: ResolvedAvatar) => {
      await removeStoredAvatar(avatar.id);
      setCustom((prev) => prev.filter((a) => a.id !== avatar.id));
      if (avatar.url.startsWith("blob:")) URL.revokeObjectURL(avatar.url);
      // Removing the avatar on screen would leave an orphaned model, so fall
      // back to the first stock character.
      if (activeUrl === avatar.url && avatars.length > 0) {
        onAvatarChange(avatars[0].url);
      }
    },
    [activeUrl, avatars, onAvatarChange]
  );

  return (
    <>
      <div className={`avatar-switcher reveal gap-4 slide-left bottom-0 m-6 tb:center-horizontal flex-col pos-fixed z-6${disabled ? " switcher-disabled" : ""}`}>
        {avatars.map((avatar, index) => {
          const isActive = activeUrl === avatar.url;
          return (
            <button
              key={avatar.displayName}
              onClick={() => !isActive && !disabled && onAvatarChange(avatar.url)}
              className={`avatar-btn avatar-selection avatar${index + 1} ${isActive ? "active" : ""}`}
              disabled={isActive || disabled}
              aria-disabled={disabled || undefined}
            >
              {/* {avatar.name} */}
            </button>
          );
        })}

        {custom.map((avatar) => {
          const isActive = activeUrl === avatar.url;
          return (
            <button
              key={avatar.id}
              onClick={() => !isActive && !disabled && onAvatarChange(avatar.url)}
              className={`avatar-btn avatar-selection avatar-custom ${isActive ? "active" : ""}`}
              disabled={isActive || disabled}
              aria-disabled={disabled || undefined}
              aria-label="Your avatar"
              title={
                avatar.supportsFaceAnimations
                  ? "Your avatar"
                  : "Your avatar (no facial blendshapes — the face won't emote)"
              }
            >
              <span
                className="avatar-tile-remove"
                role="button"
                tabIndex={-1}
                aria-label="Remove this avatar"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(avatar);
                }}
              >
                ×
              </span>
            </button>
          );
        })}

        <button
          onClick={() => !disabled && setCreatorOpen(true)}
          className="avatar-btn avatar-selection avatar-add"
          disabled={disabled}
          aria-disabled={disabled || undefined}
          aria-label="Create an avatar from your photo"
          title="Create an avatar from your photo"
        >
          +
        </button>
      </div>

      <CustomAvatarCreator
        open={creatorOpen}
        onClose={() => setCreatorOpen(false)}
        onCreated={handleCreated}
      />
    </>
  );
};

export default AvatarSwitcher;
