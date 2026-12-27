/** Ölçüler mm. Tezgahta motorunun sadeleştirilmiş bir örneği: iki kapaklı, raflı alt dolap. */
export const THICKNESS = 18;
export const HEIGHT = 900;
export const DEPTH = 400;
export const BACK = 8;
const SHELF_SETBACK = 20;
const DOOR_GAP = 3;
/** Sistem 32: delikler ön ve arka kenardan 37 mm içeride, 32 mm aralıkla dizilir. */
export const HOLE_PITCH = 32;
export const HOLE_INSET = 37;
export const HOLE_DIAMETER = 5;
const FIRST_HOLE = 96;

export interface CabinetParams {
  width: number;
  shelves: number;
}

export type PartKey = 'side' | 'horizontal' | 'shelf' | 'back' | 'door';

export interface CutPart {
  key: PartKey;
  length: number;
  width: number;
  thickness: number;
  count: number;
}

export function cutList({ width, shelves }: CabinetParams): CutPart[] {
  const inner = width - THICKNESS * 2;
  const parts: CutPart[] = [
    { key: 'side', length: HEIGHT, width: DEPTH, thickness: THICKNESS, count: 2 },
    { key: 'horizontal', length: inner, width: DEPTH, thickness: THICKNESS, count: 2 },
    { key: 'shelf', length: inner, width: DEPTH - SHELF_SETBACK, thickness: THICKNESS, count: shelves },
    { key: 'back', length: HEIGHT - THICKNESS * 2, width: inner, thickness: BACK, count: 1 },
    { key: 'door', length: HEIGHT - DOOR_GAP * 2, width: width / 2 - DOOR_GAP * 1.5, thickness: THICKNESS, count: 2 },
  ];
  return parts.filter((p) => p.count > 0);
}

export const holeHeights = Array.from(
  { length: Math.floor((HEIGHT - FIRST_HOLE * 2) / HOLE_PITCH) + 1 },
  (_, i) => FIRST_HOLE + i * HOLE_PITCH,
);

/** Raflar en yakın Sistem 32 deliğine oturur; değer rafın alt yüzüdür. */
export function shelfHeights(shelves: number) {
  return Array.from({ length: shelves }, (_, i) => {
    const ideal = THICKNESS + ((HEIGHT - THICKNESS * 2) * (i + 1)) / (shelves + 1);
    return holeHeights.reduce((best, h) => (Math.abs(h - ideal) < Math.abs(best - ideal) ? h : best));
  });
}

export const holeCount = holeHeights.length * 2 * 2;
export const shelfWidth = DEPTH - SHELF_SETBACK;
export const doorGap = DOOR_GAP;
