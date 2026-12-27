import { Art, clamp01, easing, k, partsOf, type FigureDef, type Point3 } from './art';

/**
 * Rag Python: giyotin belgeyi parçalara keser, kart dolabı en yakın parçaları açar,
 * pres yalnızca tepside kaynak kartı varsa iner ve JSON plakasını basar.
 */
const W = 640;
const H = 400;
const PLATE = { x: -188, y: -62, w: 376, d: 124, r: 9 };
const P = k.fitProjection([...k.boxCorners(PLATE, -17, 0), [-20, -44, 92], [130, -20, 84]], W, H, { pad: 24, azimuth: 55 });

const TABLE = { x: -172, y: -34, w: 78, d: 56, r: 3 };
const TABLE_TOP = 12;
const BLADE_X = -120;
const CASE = { x: -66, y: -50, w: 108, d: 46, r: 2 };
const COLS = 4;
const ROWS = 4;
const CELL_W = 25;
const CELL_H = 18;
const FRONT = CASE.y + CASE.d;
/** Aramada açılan çekmeceler: [sütun, satır]. */
const HITS: readonly (readonly [number, number])[] = [
  [1, 2],
  [2, 1],
  [3, 3],
];
const PRESS = { x: 86, y: -40, w: 76, d: 70, r: 3 };
const TRAY_TOP = 14;

const isHit = (c: number, r: number) => HITS.findIndex(([hc, hr]) => hc === c && hr === r);

function drawer(a: Art, c: number, r: number) {
  const x = CASE.x + 4 + c * CELL_W;
  const z = 6 + r * CELL_H;
  const hit = isHit(c, r);
  const draw = (d: Art) => {
    d.slab({ x, y: FRONT + 0.5, w: CELL_W - 1.5, d: 2.4, r: 0.6 }, z, CELL_H - 2, { tone: hit >= 0 ? 'hi' : 'mid' }, 2);
    d.slab({ x: x + 7, y: FRONT + 2.9, w: 9, d: 2, r: 0.8 }, z + 3.4, 2, { tone: 'hi', crease: 'none' }, 2);
    const holder: Point3[] = [[x + 6, FRONT + 2.9, z + 8.6], [x + 17.5, FRONT + 2.9, z + 8.6], [x + 17.5, FRONT + 2.9, z + 13], [x + 6, FRONT + 2.9, z + 13]];
    d.line(k.pathOf(k.pointsAt(holder, P), true), 'lo');
  };
  if (hit >= 0) a.raw(`<g data-part="tray${hit}"></g>`).part(`drawer${hit}`, draw);
  else draw(a);
}

/** Çekmecenin dolaptan çıkan bölümü; içeride kalan kısım çizilmez. */
function trayBody(hit: number, slide: number) {
  if (slide < 0.6) return '';
  const [c, r] = HITS[hit]!;
  const x = CASE.x + 4 + c * CELL_W;
  const z = 6 + r * CELL_H;
  const d = new Art(P).slab({ x: x + 2, y: FRONT, w: CELL_W - 5, d: slide + 0.4, r: 0.2 }, z + 1, 8, { tone: 'mid' }, 2);
  for (let i = 0; i < 5; i++) {
    const y = FRONT - 17 + i * 3.4 + slide;
    if (y > FRONT) d.slab({ x: x + 4, y, w: CELL_W - 9, d: 1, r: 0.3 }, z + 9, 4 + (i === 2 ? 4 : 0), { tone: 'hi', lit: i === 2 }, 2);
  }
  return d.svg();
}

function build() {
  const a = new Art(P).base(PLATE);
  // Giyotin
  const seam = k.lineSvg(k.sideSeam(TABLE, 5, P, 4), { tone: 'faint' });
  a.slab({ x: BLADE_X - 4, y: -50, w: 9, d: 9, r: 1.5 }, 0, 58);
  a.slab(TABLE, 0, TABLE_TOP, { inner: seam }, 4, 0.8);
  const ticks = k.topTicks(TABLE.x + 4, BLADE_X - 6, 4, 5, TABLE.y + 1, TABLE_TOP, [2, 3.6], P);
  a.line(ticks.minor).line(ticks.major, 'mid');
  a.part('paper', (p) => {
    for (let i = 0; i < 4; i++) p.slab({ x: TABLE.x + 6, y: -24, w: 44, d: 36, r: 0.8 }, TABLE_TOP + i * 1.5, 1.5, { tone: 'hi' }, 2);
    for (let i = 0; i < 6; i++) p.line(k.lineOnTop([TABLE.x + 11, -18 + i * 5], [TABLE.x + (i === 5 ? 30 : 44), -18 + i * 5], TABLE_TOP + 6, P), 'lo', true);
  });
  for (let i = 0; i < 3; i++) {
    a.part(`chunk${i}`, (p) => {
      p.slab({ x: BLADE_X + 6, y: -24 + i * 12.5, w: 18, d: 11, r: 0.8 }, TABLE_TOP, 2, { tone: 'hi', lit: true }, 2);
      p.line(k.lineOnTop([BLADE_X + 9, -20 + i * 12.5], [BLADE_X + 20, -20 + i * 12.5], TABLE_TOP + 2, P), 'mid', true);
      p.line(k.lineOnTop([BLADE_X + 9, -17 + i * 12.5], [BLADE_X + 17, -17 + i * 12.5], TABLE_TOP + 2, P), 'mid', true);
    });
  }
  a.part('blade', (b) => {
    b.slab({ x: BLADE_X - 1, y: -40, w: 2.4, d: 66, r: 0.6 }, 28, 18, { tone: 'hi' }, 2);
    b.slab({ x: BLADE_X - 4, y: -42, w: 9, d: 70, r: 1.5 }, 46, 6, {}, 3, 0.4);
    b.dots([[BLADE_X, -30, 52], [BLADE_X, -7, 52], [BLADE_X, 16, 52]]);
  });
  a.slab({ x: BLADE_X - 4, y: 28, w: 9, d: 9, r: 1.5 }, 0, 58).dots([[BLADE_X, 32.5, 58]], 0.7);

  // Kart dolabı
  const height = ROWS * CELL_H + 10;
  a.slab(CASE, 0, height, { tone: 'hi' }, 3, 0.8).outline(CASE, 4, height).dots(k.corners(CASE, 7).map(([x, y]) => [x, y, height]));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (isHit(c, r) < 0) drawer(a, c, r);
  // Açılan çekmeceler komşularının önüne çıkar: aşağıdakiler önce.
  [...HITS].sort((p, q) => p[1] - q[1] || p[0] - q[0]).forEach(([c, r]) => drawer(a, c, r));

  // Kaynak presi
  a.slab(PRESS, 0, 8, {}, 4, 0.8).dots(k.corners(PRESS, 6).map(([x, y]) => [x, y, 8]));
  a.round(PRESS.x + 12, PRESS.y + 14, 4, 8, 66, { crease: 'none' }).round(PRESS.x + PRESS.w - 12, PRESS.y + 14, 4, 8, 66, { crease: 'none' });
  const tray = { x: PRESS.x + 14, y: PRESS.y + 24, w: 48, d: 36, r: 2 };
  a.slab(tray, 8, TRAY_TOP - 8, {}, 3, 0.5).outline(tray, 2.4, TRAY_TOP, 'lo', 3);
  for (let i = 0; i < 3; i++) {
    a.part(`source${i}`, (s) => s.slab({ x: tray.x + 5 + i * 13, y: tray.y + 6, w: 11, d: 24, r: 0.8 }, TRAY_TOP, 1.6, { tone: 'hi', lit: true }, 2));
  }
  a.part('json', (j) => {
    const plate = { x: tray.x + 4, y: tray.y + 4, w: 40, d: 28, r: 1.5 };
    j.slab(plate, TRAY_TOP + 1.6, 2.4, { tone: 'hi', lit: true }, 3);
    j.raw(k.faceTextSvg(k.topMatrix([plate.x + 20, plate.y + 19], TRAY_TOP + 4, P, 'x'), '{ json }', { size: 8, tone: 'hi', anchor: 'middle' }));
  });
  a.part('head', (h) => {
    h.slab({ x: PRESS.x + 4, y: PRESS.y + 6, w: PRESS.w - 8, d: 16, r: 2 }, 50, 9, {}, 3, 0.5);
    h.slab({ x: tray.x + 4, y: PRESS.y + 14, w: 40, d: 44, r: 2 }, 44, 7, { tone: 'hi' }, 3, 0.5);
    h.round(tray.x + 24, PRESS.y + 38, 5, 51, 16, {}, 0.4).knurl(tray.x + 24, PRESS.y + 38, 5, 60, 67, 22);
    h.dots([[tray.x + 9, PRESS.y + 52, 51], [tray.x + 39, PRESS.y + 52, 51]]);
  });
  a.slab({ x: PRESS.x + 2, y: PRESS.y + 6, w: PRESS.w - 4, d: 16, r: 2 }, 74, 8, { tone: 'hi' }, 3, 0.6);
  a.dots([[PRESS.x + 12, PRESS.y + 14, 82], [PRESS.x + PRESS.w - 12, PRESS.y + 14, 82]], 0.7);
  // Kilit çubuğu: kaynak yoksa başlığın altına girer.
  a.slab({ x: PRESS.x + PRESS.w - 9, y: PRESS.y + 44, w: 8, d: 16, r: 1.5 }, 8, 34);
  a.part('bar', (b) => b.slab({ x: PRESS.x + PRESS.w - 32, y: PRESS.y + 48, w: 40, d: 6, r: 1.5 }, 37, 5, { lit: true }, 3));
  return a.svg();
}

export const sourcePress = (): FigureDef => ({
  width: W,
  height: H,
  body: build(),
  mount(svg) {
    const parts = partsOf(svg, P);
    const ease = easing();
    return ({ step, alt, time }, dt, calm) => {
      const cuts = step === 0 ? (calm ? 3 : Math.min(3, Math.floor(time / 0.9))) : 3;
      const stroke = step === 0 && !calm && cuts < 3 ? Math.max(0, Math.sin((time / 0.9) * Math.PI * 2 - Math.PI / 2)) : 0;
      parts.move('blade', [0, 0, -ease('blade', stroke * 15, dt, 0.04, calm)]);
      for (let i = 0; i < 3; i++) {
        parts.show(`chunk${i}`, ease(`chunk${i}`, i < cuts && step === 0 ? 1 : step === 1 ? 1 - clamp01(time / 0.8) : 0, dt, 0.1, calm));
        const open = step >= 2 && !alt && (step > 2 || calm || time > 0.4 + i * 0.45);
        const slide = ease(`drawer${i}`, open ? 17 : 0, dt, 0.22, calm);
        parts.move(`drawer${i}`, [0, slide, 0]);
        parts.fill(`tray${i}`, trayBody(i, slide), slide);
        const placed = step === 3 && !alt && (calm || time > 0.3 + i * 0.35);
        parts.show(`source${i}`, ease(`source${i}`, placed ? 1 : 0, dt, 0.12, calm));
      }
      const unlocked = step === 3 && !alt && (calm || time > 1.5);
      parts.move('bar', [ease('bar', unlocked ? 24 : 0, dt, 0.18, calm), 0, 0]);
      const pressed = unlocked && !calm && time > 2 && time < 2.9;
      parts.move('head', [0, 0, -ease('head', pressed ? 26 : 0, dt, 0.1, calm)]);
      parts.show('json', ease('json', unlocked && (calm || time > 2.5) ? 1 : 0, dt, 0.08, calm));

      if (step === 0) return `${cuts} / 3`;
      if (step === 1) return `${COLS * ROWS}`;
      const found = alt ? 0 : step === 2 && !calm ? HITS.filter((_, i) => time > 0.4 + i * 0.45).length : 3;
      return `top-k ${found}`;
    };
  },
});
