import { MathUtils } from 'three/src/math/MathUtils.js';

/** Scroll ilerlemesi (0–1) → sahne durumu. Sahne ve HTML etiketleri aynı işlevleri kullanır. */
export const LAYER_COUNT = 4;
const OPEN_START = 0.08;
const OPEN_END = 0.3;

export const explodeAt = (p: number) => MathUtils.smoothstep(p, OPEN_START, OPEN_END);
export const introOpacityAt = (p: number) => 1 - MathUtils.smoothstep(p, 0.05, 0.16);
export const labelOpacityAt = (p: number) => MathUtils.smoothstep(p, 0.18, OPEN_END);

/** Öne çıkan katman; küp tam açılmadan önce -1. */
export function activeLayerAt(p: number) {
  if (p < OPEN_END) return -1;
  return Math.min(LAYER_COUNT - 1, Math.floor(((p - OPEN_END) / (1 - OPEN_END)) * LAYER_COUNT));
}
