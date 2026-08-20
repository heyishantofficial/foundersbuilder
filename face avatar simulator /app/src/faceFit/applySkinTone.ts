/**
 * applySkinTone.ts
 *
 * Shifts an avatar's skin material toward a sampled tone.
 *
 * This tints rather than replaces. A GLTF skin material carries a base-colour
 * texture holding lips, brows and shading, and `material.color` multiplies it.
 * Writing the sampled RGB straight into `color` would multiply skin-on-skin and
 * come out muddy, so instead we apply the *ratio* between the measured tone and
 * a mid reference tone — leaving the texture's detail intact while moving its
 * overall warmth and darkness toward the user.
 *
 * The multiplier is clamped: webcam white balance is unreliable enough that an
 * unbounded correction can swing a face green under fluorescent light.
 */

import { Color, Mesh, MeshStandardMaterial } from "three";
import type { SkinSample } from "./skinTone";

/**
 * Approximate mid-tone of a typical GLTF skin texture, in the same 0..1 sRGB
 * space the sampler reports. The measured tone is expressed relative to this.
 */
const REFERENCE_SKIN = { r: 0.76, g: 0.60, b: 0.52 };

const MIN_MULT = 0.65;
const MAX_MULT = 1.35;

const ORIGINAL_COLOR_KEY = "__faceFitOriginalColor";

function isSkinMaterial(mat: MeshStandardMaterial): boolean {
  const name = (mat.name || "").toLowerCase();
  // RPM names its body material Wolf3D_Skin; fall back to anything skin/body
  // shaped so non-RPM heads still get tinted.
  return (
    name.includes("skin") || name.includes("body") || name.includes("head")
  );
}

function clamp(v: number): number {
  return Math.max(MIN_MULT, Math.min(MAX_MULT, v));
}

/**
 * Applies the tone to every skin material found under the given meshes.
 * Materials are cloned on first touch so the change can't leak through
 * useGLTF's shared cache into other avatars.
 */
export function applySkinTone(meshes: Mesh[], skin: SkinSample | null): void {
  const mult = skin
    ? new Color(
        clamp(skin.r / REFERENCE_SKIN.r),
        clamp(skin.g / REFERENCE_SKIN.g),
        clamp(skin.b / REFERENCE_SKIN.b)
      )
    : null;

  for (const mesh of meshes) {
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];

    mats.forEach((raw, i) => {
      const mat = raw as MeshStandardMaterial;
      if (!mat || !("color" in mat)) return;
      if (!isSkinMaterial(mat)) return;

      // Clone once, then keep reusing our own copy.
      let target = mat;
      if (!mat.userData[ORIGINAL_COLOR_KEY]) {
        target = mat.clone();
        target.userData[ORIGINAL_COLOR_KEY] = mat.color.clone();
        if (Array.isArray(mesh.material)) {
          (mesh.material as MeshStandardMaterial[])[i] = target;
        } else {
          mesh.material = target;
        }
      }

      const original = target.userData[ORIGINAL_COLOR_KEY] as Color;
      if (mult) {
        target.color.copy(original).multiply(mult);
      } else {
        target.color.copy(original);
      }
      target.needsUpdate = true;
    });
  }
}

/** Restores the materials' as-loaded colours. */
export function resetSkinTone(meshes: Mesh[]): void {
  applySkinTone(meshes, null);
}
