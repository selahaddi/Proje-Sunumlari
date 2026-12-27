import { Art, clamp01, easing, k, partsOf, type FigureDef } from './art';

/**
 * Tezgahta: araç kadranı → deterministik motor → üç pimli kilit → CNC köprüsü.
 * Sürgü ancak üç denetim pimi de yukarıdaysa çekilir ve köprü kesime başlar.
 */
const W = 640;
const H = 400;
const PLATE = { x: -186, y: -62, w: 372, d: 124, r: 9 };
const P = k.fitProjection([...k.boxCorners(PLATE, -17, 0), [130, -40, 78], [-130, 0, 40]], W, H, { pad: 26, azimuth: 58 });

const TOOLS = 31;
const DIAL = { x: -132, y: -4, r: 36, top: 18 };
const ENGINE = { x: -78, y: -36, w: 66, d: 60, r: 4 };
const ENGINE_TOP = 28;
const WHEELS = [
  { x: -60, y: -6, r: 15, turns: 1 },
  { x: -31, y: -6, r: 13, turns: -15 / 13 },
];
const LOCK = { x: 12, y: -36, w: 44, d: 60, r: 3 };
const LOCK_TOP = 26;
const PINS = [-24, -6, 12];
const BED = { x: 78, y: -46, w: 96, d: 80, r: 3 };
const BED_TOP = 9;
const PANEL = { x: 88, y: -36, w: 76, d: 60, r: 1 };
const PANEL_TOP = 13;
const BEAM_Y = -52;
const CUT_FROM = 98;
const CUT_TO = 154;
const CUT_Y = -4;

function dial(a: Art) {
  const { x, y, r, top } = DIAL;
  a.round(x, y, r + 4, 0, 5, { tone: 'lo' });
  a.round(x, y, r, 5, top - 5, { tone: 'hi', crease: 'lo' }, 0.8).knurl(x, y, r, top - 5, top, 90);
  a.line(k.sideArc(x, y, r, top - 5, P, 44), 'faint').line(k.ring(x, y, r - 3.4, top, P, 64));
  const ticks = k.radialTicks(x, y, r - 3.4, TOOLS, TOOLS, top, [5, 5], P);
  a.line(ticks.minor, 'mid').line(ticks.major, 'hi').line(k.ring(x, y, r - 8.4, top, P, 64), 'lo');
  a.live('needle', 'lit', 1.6);
  a.round(x, y, 6, top, 5, {}, 0.5).knurl(x, y, 6, top, top + 5, 26).dots([[x, y, top + 5]], 0.7, 'hi');
}

function engine(a: Art) {
  // Kadranı motora bağlayan mil.
  a.slab({ x: DIAL.x + DIAL.r + 1, y: -6, w: ENGINE.x - DIAL.x - DIAL.r - 1, d: 5, r: 2 }, 9, 5, { crease: 'none' });
  const seams = [8, 20].map((z) => k.lineSvg(k.sideSeam(ENGINE, z, P, 4), { tone: z === 8 ? 'lo' : 'faint' })).join('');
  a.slab(ENGINE, 0, ENGINE_TOP, { inner: seams }, 4, 0.8).outline(ENGINE, 3.5, ENGINE_TOP);
  a.dots(k.corners(ENGINE, 6).map(([x, y]) => [x, y, ENGINE_TOP]));
  for (let i = 0; i < 6; i++) {
    a.line(k.planOutline({ x: ENGINE.x + 12 + i * 7.4, y: ENGINE.y + 7, w: 3, d: 9, r: 1.4 }, ENGINE_TOP, P, 3));
  }
  WHEELS.forEach((w, i) => {
    a.round(w.x, w.y, w.r, ENGINE_TOP, 6, { tone: 'hi', crease: 'lo' }, 0.5).knurl(w.x, w.y, w.r, ENGINE_TOP, ENGINE_TOP + 6, 44);
    a.line(k.ring(w.x, w.y, w.r - 3, ENGINE_TOP + 6, P)).live(`wheel${i}`, 'mid', 1);
    a.round(w.x, w.y, 2.6, ENGINE_TOP + 6, 3).dots([[w.x, w.y, ENGINE_TOP + 9]], 0.5, 'hi');
  });
  a.slab({ x: ENGINE.x + ENGINE.w, y: -8, w: LOCK.x - ENGINE.x - ENGINE.w, d: 6, r: 1 }, 8, 7, { crease: 'none' });
}

function lock(a: Art) {
  const seam = k.lineSvg(k.sideSeam(LOCK, 7, P, 4), { tone: 'lo' });
  a.slab(LOCK, 0, LOCK_TOP, { tone: 'hi', inner: seam }, 4, 0.8).outline(LOCK, 3, LOCK_TOP);
  a.dots(k.corners(LOCK, 5.5).map(([x, y]) => [x, y, LOCK_TOP]));
  PINS.forEach((y, i) => {
    const x = LOCK.x + 22;
    a.line(k.ring(x, y, 7, LOCK_TOP, P, 24), 'mid');
    a.part(`pin${i}`, (p) => {
      p.round(x, y, 4.6, LOCK_TOP, 12, { tone: 'hi' }).line(k.sideArc(x, y, 4.6, LOCK_TOP + 9, P, 16));
    });
    a.dots([[LOCK.x + 9, y, LOCK_TOP]], 1.1, 'lo');
  });
}

function bridge(a: Art) {
  const post = (x: number) => {
    a.slab({ x, y: BEAM_Y - 4, w: 9, d: 12, r: 1.5 }, 0, 56).dots([[x + 4.5, BEAM_Y + 2, 56]], 0.6);
  };
  post(BED.x);
  post(BED.x + BED.w - 9);
  const beam = { x: BED.x - 3, y: BEAM_Y - 3, w: BED.w + 6, d: 10, r: 1.5 };
  a.slab(beam, 56, 10, { tone: 'hi' }, 4, 0.6);
  const ticks = k.sideTicks(beam.x + 6, beam.x + beam.w - 6, 4, 5, beam.y + beam.d, 66, [2.2, 4], P);
  a.line(ticks.minor).line(ticks.major, 'mid');
}

function bed(a: Art) {
  const seam = k.lineSvg(k.sideSeam(BED, 4.5, P, 4), { tone: 'faint' });
  a.slab(BED, 0, BED_TOP, { inner: seam }, 4, 0.8);
  for (const y of [-40, -8, 24]) a.line(k.lineOnTop([BED.x, y + 1], [BED.x + BED.w, y + 1], BED_TOP, P), 'faint');
  a.slab(PANEL, BED_TOP, PANEL_TOP - BED_TOP, { tone: 'hi', crease: 'lo' }, 3);
  // Panelde Sistem 32 delik sırası.
  a.dots(Array.from({ length: 9 }, (_, i) => [PANEL.x + 6 + i * 8, PANEL.y + PANEL.d - 6, PANEL_TOP] as [number, number, number]), 0.9);
  for (const [x, y] of k.corners(PANEL, -4)) a.round(x, y, 3, BED_TOP, 6).dots([[x, y, BED_TOP + 6]], 0.5);
  a.live('cut', 'lit', 1.8);
  a.part('spindle', (s) => {
    const x = CUT_FROM;
    s.slab({ x: x - 8, y: BEAM_Y + 7, w: 16, d: 7, r: 1.5 }, 50, 20, {}, 3, 0.4);
    s.slab({ x: x - 5, y: BEAM_Y + 14, w: 10, d: CUT_Y - BEAM_Y - 18, r: 1 }, 54, 7, {}, 3);
    s.round(x, CUT_Y, 1.4, PANEL_TOP, 10, { tone: 'hi', crease: 'none' });
    s.round(x, CUT_Y, 4, PANEL_TOP + 10, 6).round(x, CUT_Y, 8, PANEL_TOP + 16, 30, { tone: 'hi' }, 0.5);
    s.line(k.sideArc(x, CUT_Y, 8, PANEL_TOP + 22, P)).line(k.sideArc(x, CUT_Y, 8, PANEL_TOP + 38, P)).knurl(x, CUT_Y, 8, PANEL_TOP + 38, PANEL_TOP + 46, 28);
    s.dots([[x, CUT_Y, PANEL_TOP + 46]], 0.8, 'hi');
  });
}

function build() {
  const a = new Art(P).base(PLATE);
  dial(a);
  engine(a);
  lock(a);
  bridge(a);
  bed(a);
  // Sürgü, kilitten tablanın önündeki yuvaya girer: hareketi yalnızca x yönünde.
  a.part('bolt', (b) => {
    b.slab({ x: LOCK.x + LOCK.w - 6, y: 30, w: 44, d: 9, r: 1.5 }, 3, 9, { lit: true }, 3, 0.5);
    b.round(LOCK.x + LOCK.w + 2, 34.5, 3, 12, 6, { lit: true }).dots([[LOCK.x + LOCK.w + 2, 34.5, 18]], 0.6, 'hi');
  });
  a.slab({ x: LOCK.x + 6, y: 27, w: 28, d: 15, r: 2 }, 0, 16, { tone: 'hi' }, 3, 0.5);
  a.dots([[LOCK.x + 11, 34.5, 16], [LOCK.x + 29, 34.5, 16]]);
  a.slab({ x: BED.x + 2, y: 36, w: 24, d: 3, r: 0.8 }, 0, 14).slab({ x: BED.x + 2, y: 40, w: 24, d: 3, r: 0.8 }, 0, 14);
  return a.svg();
}

/** Kadranın gezdiği örnek araç numaraları. */
const CALLS = [4, 11, 19, 27];

export const toolLock = (): FigureDef => ({
  width: W,
  height: H,
  body: build(),
  mount(svg) {
    const parts = partsOf(svg, P);
    const ease = easing();
    let spin = 0;
    let shownTool = CALLS[0]!;
    return ({ step, alt, time }, dt, calm) => {
      if (step === 0) shownTool = CALLS[Math.floor(time / 1.1) % CALLS.length]!;
      const angle = ease('needle', (shownTool / TOOLS) * Math.PI * 2, dt, 0.22, calm);
      const s = Math.sin(angle);
      const c = -Math.cos(angle);
      parts.path('needle', k.lineOnTop([DIAL.x + s * 5, DIAL.y + c * 5], [DIAL.x + s * (DIAL.r - 5), DIAL.y + c * (DIAL.r - 5)], DIAL.top + 0.3, P));

      if (!calm) spin += dt * ease('rate', step === 1 ? 2.4 : 0, dt, 0.4, calm);
      WHEELS.forEach((w, i) => {
        const spokes = [0, 1, 2, 3].map((n) => {
          const at = spin * w.turns + (n * Math.PI) / 2;
          return k.lineOnTop([w.x + Math.cos(at) * 3, w.y + Math.sin(at) * 3], [w.x + Math.cos(at) * (w.r - 3), w.y + Math.sin(at) * (w.r - 3)], ENGINE_TOP + 6, P);
        });
        parts.path(`wheel${i}`, spokes.join(''));
      });

      // Üç denetim sırayla geçer; hatalı ölçüde üçüncü pim kalkmaz.
      const passed = step < 2 ? 0 : step === 2 && !calm ? Math.min(3, Math.floor(time / 0.7)) : 3;
      const good = alt ? Math.min(passed, 2) : passed;
      PINS.forEach((_, i) => {
        parts.move(`pin${i}`, [0, 0, ease(`pin${i}`, i < good ? 0 : -9, dt, 0.16, calm)]);
        parts.lit(`pin${i}`, i < good);
      });
      const open = good === 3 && step >= 2;
      parts.move('bolt', [ease('bolt', open ? -26 : 0, dt, 0.25, calm), 0, 0]);

      const cutting = open && step === 3;
      const progress = cutting ? (calm ? 1 : clamp01((time - 0.4) / 3)) : 0;
      const x = ease('spindle', CUT_FROM + (CUT_TO - CUT_FROM) * progress, dt, 0.08, calm);
      parts.move('spindle', [x - CUT_FROM, 0, ease('lift', cutting ? 0 : 12, dt, 0.2, calm)]);
      parts.path('cut', cutting ? k.lineOnTop([CUT_FROM, CUT_Y], [Math.max(CUT_FROM + 0.1, x), CUT_Y], PANEL_TOP + 0.1, P) : '');

      if (step === 0) return `${shownTool} / ${TOOLS}`;
      if (step === 1) return '= f(x)';
      if (step === 2) return `${good} / 3`;
      return open ? '.nc .dxf .mpr .cix' : '2 / 3';
    };
  },
});
