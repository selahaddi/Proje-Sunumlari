import { Art, clamp01, easing, k, partsOf, type FigureDef } from './art';

/**
 * Karede: selfie bir tarağa (vektör) çevrilir, raydaki araba tarağı kişi kümelerinin
 * taraklarıyla tek tek karşılaştırır. Göstergedeki değer bu iki dizinin gerçek kosinüsüdür.
 */
const W = 640;
const H = 400;
const PLATE = { x: -190, y: -62, w: 380, d: 124, r: 9 };
const P = k.fitProjection([...k.boxCorners(PLATE, -17, 0), [160, -40, 66], [-150, 0, 58]], W, H, { pad: 26, azimuth: 60 });

/** Misafir aramasında kullanılan eşik (guest_api.py). */
export const MATCH_THRESHOLD = 0.45;
const TEETH = 12;
const PEOPLE = 5;

/** Örnek vektörler: tekrarlanabilir sözde rastgele, gerçek yüz verisi değil. */
function sampleVectors() {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const people = Array.from({ length: PEOPLE }, () => Array.from({ length: TEETH }, random));
  const selfie = people[3]!.map((v) => Math.max(-1, Math.min(1, v * 0.85 + random() * 0.35)));
  return { people, selfie };
}
export const { people, selfie } = sampleVectors();

export function cosine(a: readonly number[], b: readonly number[]) {
  const dot = (p: readonly number[], q: readonly number[]) => p.reduce((sum, v, i) => sum + v * q[i]!, 0);
  return dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));
}
const scores = people.map((person) => cosine(selfie, person));
const BEST = scores.indexOf(Math.max(...scores));

const RACK_Y = -30;
const slotX = (i: number) => -22 + i * 38;
const COMB_W = 30;
const CARRIAGE_Y = 12;
const SCAN_X = -104;
const PHOTO = { x: -174, y: -22, w: 40, d: 30, r: 1.5 };
const GAUGE = { x: 172, y: 24 };
const GAUGE_H = 52;

function comb(a: Art, x: number, y: number, z: number, values: readonly number[], lit = false) {
  a.slab({ x, y, w: COMB_W, d: 8, r: 1 }, z, 4, { tone: 'hi', lit }, 3);
  values.forEach((v, i) => {
    a.slab({ x: x + 1.6 + i * 2.28, y: y + 2, w: 1.6, d: 4, r: 0.4 }, z + 4, 9 + v * 7, { tone: 'hi', lit, crease: 'none' }, 2);
  });
}

function photo(a: Art, x: number, y: number, z: number, tone: 'hi' | 'mid' = 'mid') {
  a.slab({ x, y, w: PHOTO.w, d: PHOTO.d, r: PHOTO.r }, z, 1.2, { tone }, 3).outline({ x, y, w: PHOTO.w, d: PHOTO.d, r: 1.5 }, 2.5, z + 1.2, 'faint', 3);
}

function build() {
  const a = new Art(P).base(PLATE);
  // Fotoğraf tepsisi
  const tray = k.insetPlan(PHOTO, -5);
  a.slab(tray, 0, 5, { tone: 'mid' }, 4, 0.6).dots(k.corners(tray, 2.6).map(([x, y]) => [x, y, 5]), 0.45);
  for (let i = 0; i < 5; i++) photo(a, PHOTO.x + (i % 2) * 0.9, PHOTO.y - (i % 3) * 0.7, 5 + i * 1.2);
  a.part('selfie', (s) => {
    photo(s, PHOTO.x, PHOTO.y, 11, 'hi');
    const cx = PHOTO.x + 20;
    const cy = PHOTO.y + 15;
    s.line(k.ring(cx, cy - 3, 6, 12.2, P, 28), 'lit');
    const shoulder = Array.from({ length: 17 }, (_, i) => {
      const t = Math.PI * (i / 16);
      return [cx - Math.cos(t) * 10, cy + 12.5 - Math.sin(t) * 8] as [number, number];
    });
    s.line(k.onTop(shoulder, 12.2, P, true), 'lit');
  });
  // Tarayıcı kemeri
  a.slab({ x: SCAN_X, y: -44, w: 16, d: 9, r: 2 }, 0, 44);
  a.slab({ x: SCAN_X - 26, y: -34, w: 70, d: 54, r: 2 }, 0, 4, { tone: 'lo' }).outline({ x: SCAN_X - 26, y: -34, w: 70, d: 54, r: 2 }, 3, 4);
  a.live('beam', 'lit', 1.6);
  a.part('scanned', (s) => comb(s, SCAN_X + 3, -10, 4, selfie, true));
  a.slab({ x: SCAN_X, y: 21, w: 16, d: 9, r: 2 }, 0, 44);
  a.slab({ x: SCAN_X - 2, y: -46, w: 20, d: 78, r: 3 }, 44, 10, { tone: 'hi' }, 4, 0.8);
  a.round(SCAN_X + 8, -7, 7, 54, 5, {}, 0.5).knurl(SCAN_X + 8, -7, 7, 54, 59, 28).dots([[SCAN_X + 8, -7, 59]], 0.7, 'hi');
  a.dots([[SCAN_X + 8, -40, 54], [SCAN_X + 8, 26, 54]]);

  // Küme rafı: her gözde bir kişi, arkasında o kişinin fotoğrafları
  const rack = { x: slotX(0) - 6, y: RACK_Y - 18, w: 38 * PEOPLE + 4, d: 34, r: 2 };
  a.slab(rack, 0, 6, {}, 4, 0.6);
  people.forEach((person, i) => {
    const x = slotX(i);
    a.part(`photos${i}`, (s) => {
      const count = 2 + ((i * 2) % 3);
      for (let n = 0; n < count; n++) s.slab({ x: x + 2, y: RACK_Y - 14 + n * 2.6, w: 26, d: 1.2, r: 0.4 }, 6, 22 + n, { tone: 'mid' }, 2);
    });
    a.part(`comb${i}`, (s) => comb(s, x, RACK_Y, 6, person));
    a.dots([[x + 15, RACK_Y + 12, 6]], 1);
  });
  for (let i = 1; i < PEOPLE; i++) a.line(k.lineOnTop([slotX(i) - 4, rack.y], [slotX(i) - 4, rack.y + rack.d], 6, P), 'faint');

  // Karşılaştırma rayı ve arabası
  for (const y of [CARRIAGE_Y, CARRIAGE_Y + 15]) a.slab({ x: -44, y, w: 200, d: 3.4, r: 1 }, 0, 4, {}, 3, 0.4);
  for (const x of [-49, 156]) a.slab({ x, y: CARRIAGE_Y - 3, w: 5, d: 25, r: 1.2 }, 0, 8).dots([[x + 2.5, CARRIAGE_Y + 9, 8]]);
  a.part('carriage', (s) => {
    s.slab({ x: slotX(0) - 4, y: CARRIAGE_Y - 3, w: COMB_W + 8, d: 24, r: 2 }, 4, 5, {}, 4, 0.5);
    s.dots(k.corners({ x: slotX(0) - 4, y: CARRIAGE_Y - 3, w: COMB_W + 8, d: 24, r: 2 }, 3).map(([x, y]) => [x, y, 9]));
    comb(s, slotX(0), CARRIAGE_Y + 5, 9, selfie, true);
  });

  // Benzerlik göstergesi
  a.round(GAUGE.x, GAUGE.y, 9, 0, 4).round(GAUGE.x, GAUGE.y, 4.2, 4, GAUGE_H, { tone: 'hi', crease: 'none' });
  const mark = (v: number) => 6 + v * (GAUGE_H - 6);
  for (let v = 0; v <= 10; v++) a.line(k.sideArc(GAUGE.x, GAUGE.y, 4.2, mark(v / 10), P, 14), v % 5 ? 'faint' : 'mid');
  a.round(GAUGE.x, GAUGE.y, 5.6, mark(MATCH_THRESHOLD) - 0.8, 1.6, { tone: 'hi' });
  a.part('needle', (s) => s.round(GAUGE.x, GAUGE.y, 7.4, 4, 3.2, { lit: true }));
  a.round(GAUGE.x, GAUGE.y, 5, 4 + GAUGE_H, 3);
  return a.svg();
}

export const faceComb = (): FigureDef => ({
  width: W,
  height: H,
  body: build(),
  mount(svg) {
    const parts = partsOf(svg, P);
    const ease = easing();
    return ({ step, alt, time }, dt, calm) => {
      const inScan = step === 0 ? (calm ? 0 : clamp01((time - 0.6) / 1.6)) : 1;
      const slide = ease('selfie', inScan * 58, dt, 0.12, calm);
      parts.move('selfie', [slide, 0, 0]);
      parts.show('selfie', ease('selfieShow', step === 0 ? 1 : 0, dt, 0.18, calm));
      parts.show('scanned', ease('scanned', step === 1 ? 1 : 0, dt, 0.25, calm));
      const sweep = step === 1 && !calm ? ((time * 0.7) % 1) * 46 - 28 : -40;
      parts.path('beam', step === 1 && !calm ? k.lineOnTop([SCAN_X - 24, sweep], [SCAN_X + 42, sweep], 4.2, P) : '');

      const searching = step >= 2;
      // Sırayla bütün kümeleri gezer, sonra en yakınında durur.
      const walk = step === 2 && !calm ? Math.floor(time / 0.75) : PEOPLE;
      const slot = searching ? (walk < PEOPLE ? walk : BEST) : 0;
      const x = ease('carriage', slotX(slot) - slotX(0), dt, 0.14, calm);
      parts.move('carriage', [x, 0, 0]);
      parts.show('carriage', ease('carriageShow', searching ? 1 : 0, dt, 0.2, calm));

      // "alt": etkinlikte bulunmayan biri. Vektörü ters çevrilir, hiçbir küme eşiği aşamaz.
      const score = alt ? Math.min(...scores.map(Math.abs)) * 0.9 : scores[slot]!;
      const shown = ease('score', searching ? Math.max(0, score) : 0, dt, 0.14, calm);
      parts.move('needle', [0, 0, 2 + shown * (GAUGE_H - 6) - 1.6]);
      const matched = !alt && step === 3;
      people.forEach((_, i) => {
        const up = matched && i === BEST;
        parts.move(`photos${i}`, [0, 0, ease(`photos${i}`, up ? 20 : 0, dt, 0.25, calm)]);
        parts.lit(`photos${i}`, up);
        parts.lit(`comb${i}`, up);
      });

      if (step === 0) return '1 selfie';
      if (step === 1) return '512-d';
      return `cos ${shown.toFixed(2)} ${shown >= MATCH_THRESHOLD ? '≥' : '<'} ${MATCH_THRESHOLD.toFixed(2)}`;
    };
  },
});
