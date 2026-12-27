import * as k from './kit/iso-kit';
import type { Flat, LineTone, Plan, Plane, Point3, Projection, SolidStyle, Tone } from './kit/iso-kit';

/** Kit çağrılarını tek projeksiyonla toplar; parçalar eklenme sırasıyla (arkadan öne) çizilir. */
export class Art {
  private out: string[] = [];
  constructor(readonly P: Projection) {}

  raw(svg: string) {
    this.out.push(svg);
    return this;
  }
  slab(plan: Plan, z: number, h: number, style: SolidStyle = {}, steps = 4, bevel = 0) {
    return this.raw(k.solidSvg(k.slabOf(plan, z, h, this.P, steps, bevel), { tone: 'mid', ...style }));
  }
  round(x: number, y: number, r: number, z: number, h: number, style: SolidStyle = {}, bevel = 0) {
    const steps = r > 20 ? 64 : r > 8 ? 40 : 22;
    return this.raw(k.solidSvg(k.cylinder(x, y, r, z, h, this.P, steps, bevel), { tone: 'mid', ...style }));
  }
  line(d: string, tone: LineTone = 'lo', free = false) {
    return this.raw(k.lineSvg(d, { tone, free }));
  }
  dots(points: Point3[], size = 0.5, tone: Tone = 'mid') {
    return this.raw(k.dotsSvg(k.pointsAt(points, this.P), { size, tone }));
  }
  outline(plan: Plan, by: number, z: number, tone: LineTone = 'faint', steps = 4) {
    return this.line(k.planOutline(k.insetPlan(plan, by), z, this.P, steps), tone);
  }
  knurl(x: number, y: number, r: number, z0: number, z1: number, count: number) {
    return this.line(k.knurl(x, y, r, z0, z1, count, this.P), 'lo');
  }
  /** Canlı parça: `data-part` ile bulunur, kare başına yalnızca transform değişir. */
  part(name: string, build: (art: Art) => void) {
    const child = new Art(this.P);
    build(child);
    return this.raw(`<g data-part="${name}">${child.svg()}</g>`);
  }
  /** Kare başına `d` değeri yazılan çizgi. */
  live(name: string, tone: LineTone = 'lit', width = 1.2) {
    return this.raw(`<path data-part="${name}" class="iso-line" data-tone="${tone}" data-free="" style="stroke-width:${width}"/>`);
  }

  /** Ayaklı taban plakası: kanal, köşe vidaları, ön cetvel ve etiket plakası. */
  base(plan: Plan, h = 12) {
    const { P } = this;
    this.raw(`<path class="iso-halo" d="${k.haloOf(plan, -h - 5, h, P)}"/>`);
    const near = (a: Plane, b: Plane) => k.depthOf([...a, 0], P) - k.depthOf([...b, 0], P);
    for (const [x, y] of k.corners(plan, 20).sort(near)) {
      this.round(x, y, 7, -h - 5, 1.6, { tone: 'lo' }).round(x, y, 5.4, -h - 3.4, 3.4);
    }
    const seam = k.lineSvg(k.sideSeam(plan, -h + 3, P, 8), { tone: 'faint' });
    this.slab(plan, -h, h, { inner: seam }, 8, 1.6).outline(plan, 5, 0, 'lo', 8);
    for (const [x, y] of k.corners(plan, 11)) this.line(k.ring(x, y, 2.4, 0, P, 16)).dots([[x, y, 0]]);
    const strip = { x: plan.x + 24, y: plan.y + plan.d - 14, w: plan.w - 96, d: 6, r: 1 };
    this.slab(strip, 0, 0.6, { tone: 'lo', crease: 'none' });
    const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 5, 5, strip.y + 0.6, 0.6, [2, 3.6], P);
    this.line(ticks.minor).line(ticks.major, 'mid');
    const label = { x: plan.x + plan.w - 62, y: plan.y + plan.d - 18, w: 38, d: 12, r: 1.5 };
    this.slab(label, 0, 0.8, { tone: 'lo' }).outline(label, 1.4, 0.8);
    [22, 28, 16].forEach((w, i) =>
      this.line(k.lineOnTop([label.x + 5, label.y + 3.4 + i * 2.6], [label.x + 5 + w, label.y + 3.4 + i * 2.6], 0.8, P), 'lo', true),
    );
    return this;
  }

  svg() {
    return this.out.join('');
  }
}

export interface FigureState {
  /** Etkin adım. */
  step: number;
  /** Şemanın ikinci durumu (hatalı ölçü, kaynak yok…). */
  alt: boolean;
  /** Etkin adımda geçen süre, saniye. */
  time: number;
}

export interface FigureDef {
  readonly width: number;
  readonly height: number;
  readonly body: string;
  /** Kare işlevini döndürür; işlev kartın sağ altındaki değeri verir. */
  readonly mount: (svg: SVGSVGElement) => (state: FigureState, dt: number, calm: boolean) => string;
}

export function partsOf(svg: SVGSVGElement, P: Projection) {
  const cache = new Map<string, SVGGraphicsElement>();
  const find = (name: string) => {
    let element = cache.get(name);
    if (!element) {
      element = svg.querySelector<SVGGraphicsElement>(`[data-part="${name}"]`)!;
      cache.set(name, element);
    }
    return element;
  };
  return {
    move: (name: string, by: Point3) => find(name).setAttribute('transform', k.translateAlong(P, by)),
    path: (name: string, d: string) => find(name).setAttribute('d', d),
    /** Biçimi değişen parça; anahtar belirgin değişmedikçe yeniden yazılmaz. */
    fill: (name: string, svgText: string, key: number) => {
      const element = find(name);
      if (Math.abs(Number(element.dataset.key ?? NaN) - key) < 0.02) return;
      element.dataset.key = String(key);
      element.innerHTML = svgText;
    },
    show: (name: string, opacity: number) => (find(name).style.opacity = opacity.toFixed(3)),
    lit: (name: string, on: boolean) => {
      for (const solid of find(name).querySelectorAll('.iso-solid')) solid.toggleAttribute('data-lit', on);
    },
  };
}

/** Hedefe üstel yaklaşan sayı kümesi; azaltılmış harekette doğrudan hedefe gider. */
export function easing() {
  const values = new Map<string, number>();
  return (name: string, target: number, dt: number, seconds: number, calm: boolean) => {
    const current = values.get(name) ?? target;
    const next = calm ? target : current + (target - current) * (1 - Math.exp(-dt / seconds));
    values.set(name, next);
    return next;
  };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export type { Flat, Plan, Point3 };
export { k };
