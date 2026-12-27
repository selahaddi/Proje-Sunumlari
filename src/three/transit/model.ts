/**
 * Temsili çift yıldız + gezegen modeli. Boylar, süreler ve gecikme abartılıdır; ilişkiler gerçektir:
 * geçişte akı örtülen alan kadar düşer, yıldız ortak kütle merkezi etrafında bize yaklaşıp
 * uzaklaştıkça ışığı erken veya geç varır ve O−C salınır. Gözlemci +z yönündedir.
 */
export const PRIMARY_R = 0.62;
export const COMPANION_R = 0.4;
export const PLANET_R = 0.1;
export const PLANET_A = 1.5;
export const PLANET_PERIOD = 5;
export const EPOCHS = 14;
export const BINARY_PERIOD = PLANET_PERIOD * EPOCHS;
const PRIMARY_A = 0.75;
const COMPANION_A = 3.3;
const BINARY_TILT = 0.34;
const PLANET_TILT = 0.09;
const COMPANION_LIGHT = 0.22;
const LIMB = 0.5;
/** Işık yolu gecikmesinin genliği, benzetim saniyesi. */
export const DELAY = 0.42;

const binaryAngle = (t: number) => (2 * Math.PI * t) / BINARY_PERIOD + 0.6;

/** Yıldız bize yakınken (+z) sinyal erken gelir: O−C eksi olur. */
export const delayAt = (t: number) => -DELAY * Math.cos(binaryAngle(t));

export type Vec3 = [number, number, number];

export function positionsAt(t: number) {
  const b = binaryAngle(t);
  const orbit = (a: number): Vec3 => [a * Math.sin(b), -a * Math.cos(b) * BINARY_TILT, a * Math.cos(b)];
  const primary = orbit(PRIMARY_A);
  const companion = orbit(-COMPANION_A);
  const phase = (2 * Math.PI * (t - delayAt(t))) / PLANET_PERIOD;
  const relative: Vec3 = [
    PLANET_A * Math.sin(phase),
    PLANET_A * Math.cos(phase) * PLANET_TILT,
    PLANET_A * Math.cos(phase),
  ];
  return { primary, companion, relative };
}

/** İki dairenin örtüşme alanı. */
function overlap(d: number, R: number, r: number) {
  if (d >= R + r) return 0;
  if (d <= R - r) return Math.PI * r * r;
  const a = Math.acos((d * d + r * r - R * R) / (2 * d * r));
  const b = Math.acos((d * d + R * R - r * r) / (2 * d * R));
  return r * r * (a - Math.sin(2 * a) / 2) + R * R * (b - Math.sin(2 * b) / 2);
}

/** Bütün sistemin göreceli akısı; yoldaşın ışığı çukuru sığlaştırır. */
export function fluxAt(t: number) {
  const [x, y, z] = positionsAt(t).relative;
  if (z <= 0) return 1;
  const d = Math.hypot(x, y);
  const covered = overlap(d, PRIMARY_R, PLANET_R) / (Math.PI * PRIMARY_R ** 2);
  const mu = Math.sqrt(Math.max(0, 1 - Math.min(1, d / PRIMARY_R) ** 2));
  const brightness = (1 - LIMB * (1 - mu)) / (1 - LIMB / 3);
  return 1 - (covered * brightness) / (1 + COMPANION_LIGHT);
}

/** n. geçişin gözlenen anı: T = nP + Δ(T). */
export function transitTime(n: number) {
  let t = n * PLANET_PERIOD;
  for (let i = 0; i < 8; i++) t = n * PLANET_PERIOD + delayAt(t);
  return t;
}
