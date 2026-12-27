import { lazy, useEffect, useRef, useState } from 'react';
import { research } from '../data/profile';
import type { L10n } from '../data/types';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { useLang } from '../i18n/LangProvider';
import { SceneStage } from '../three/shared/SceneStage';
import { hasWebGL } from '../three/shared/webgl';
import { useVisible } from '../hooks/useVisible';
import { DELAY, EPOCHS, PLANET_PERIOD as P, delayAt, fluxAt, transitTime } from '../three/transit/model';

const TransitScene = lazy(() => import('../three/transit/TransitScene'));

const copy = {
  note: {
    tr: 'Temsili simülasyon: boyutlar, süreler ve gecikme abartılıdır; TESS verisi değildir.',
    en: 'Illustrative simulation: sizes, durations and delay are exaggerated; this is not TESS data.',
  },
  ocTitle: { tr: 'Geçiş zamanı sapması (O−C)', en: 'Transit timing variation (O−C)' },
  ocY: { tr: 'O−C (benzetim sn)', en: 'O−C (sim. s)' },
  ocX: { tr: 'Geçiş numarası', en: 'Transit number' },
  expected: { tr: 'beklenen an', en: 'expected' },
  play: { tr: 'Oynat', en: 'Play' },
  pause: { tr: 'Duraklat', en: 'Pause' },
  time: { tr: 'Zaman', en: 'Time' },
  above: { tr: 'Yukarıdan bak', en: 'View from above' },
  front: { tr: 'Karşıdan bak', en: 'View from the front' },
  explain: {
    tr: 'Gezegen yıldızının önünden geçince ışık azalır. Yıldız da eşiyle birlikte döndüğü için bize yaklaşıp uzaklaşır; geçişler bu yüzden beklenenden biraz erken ya da geç görülür.',
    en: 'Starlight dips when the planet crosses in front. The star also circles its companion, moving nearer and farther, so transits arrive slightly early or late.',
  },
  scene: {
    tr: 'Birbirinin çevresinde dönen iki yıldız ve büyük olanın önünden geçen küçük bir gezegen.',
    en: 'Two stars orbiting each other, with a small planet crossing in front of the larger one.',
  },
} satisfies Record<string, L10n>;

const W = 440;
const H = 210;
const LEFT = 58;
const RIGHT = W - 14;
const TOP = 16;
const BOTTOM = H - 42;
const SPEED = 1.5;
const FLUX_MIN = 0.965;
const FLUX_MAX = 1.005;
const phaseX = (offset: number) => LEFT + (offset / P + 0.5) * (RIGHT - LEFT);
const fluxY = (f: number) => BOTTOM - ((f - FLUX_MIN) / (FLUX_MAX - FLUX_MIN)) * (BOTTOM - TOP);
const epochX = (n: number) => LEFT + 12 + (n / (EPOCHS - 1)) * (RIGHT - LEFT - 24);
const OC_MAX = 0.6;
const ocY = (d: number) => (TOP + BOTTOM) / 2 - (d / OC_MAX) * ((BOTTOM - TOP) / 2);
const transits = Array.from({ length: EPOCHS }, (_, n) => ({ at: transitTime(n), oc: transitTime(n) - n * P }));
const modelCurve = Array.from({ length: 131 }, (_, i) => {
  const n = (i / 130) * (EPOCHS - 1);
  return `${i ? 'L' : 'M'}${epochX(n).toFixed(1)},${ocY(delayAt(n * P)).toFixed(1)}`;
}).join('');
const END = (EPOCHS - 0.5) * P;
const START = -P / 2;

function Axis({ x, y }: { x: string; y: string }) {
  return (
    <>
      <line x1={LEFT} x2={RIGHT} y1={BOTTOM} y2={BOTTOM} className="stroke-line" />
      <text x={(LEFT + RIGHT) / 2} y={H - 6} textAnchor="middle" className="fill-ink-soft text-[13px]">
        {x}
      </text>
      <text x={-(TOP + BOTTOM) / 2} y={13} transform="rotate(-90)" textAnchor="middle" className="fill-ink-soft text-[13px]">
        {y}
      </text>
    </>
  );
}

function Tick({ y, label }: { y: number; label: string }) {
  return (
    <>
      <line x1={LEFT} x2={RIGHT} y1={y} y2={y} className="stroke-line" strokeWidth={0.6} />
      <text x={LEFT - 6} y={y + 4} textAnchor="end" className="fill-ink-soft font-mono text-[12px]">
        {label}
      </text>
    </>
  );
}

export function TransitLab() {
  const { t, lang } = useLang();
  const still = useReducedMotion();
  const [playing, setPlaying] = useState(!still);
  const [above, setAbove] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = useVisible(root);
  // Hareketsiz sürüm bir geçişin ortasında, noktaların yarısı ölçülmüş hâlde durur.
  const clock = useRef(still ? transits[8]!.at : START);
  const trace = useRef<SVGPathElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const points = useRef<(SVGCircleElement | null)[]>([]);
  const slider = useRef<HTMLInputElement>(null);
  const [, redraw] = useState(0);

  const draw = () => {
    const now = clock.current;
    const epoch = Math.floor(now / P + 0.5);
    const start = (epoch - 0.5) * P;
    let d = '';
    for (let s = start; s < now; s += 0.03) d += `${d ? 'L' : 'M'}${phaseX(s - epoch * P).toFixed(1)},${fluxY(fluxAt(s)).toFixed(1)}`;
    const x = phaseX(now - epoch * P).toFixed(1);
    const y = fluxY(fluxAt(now)).toFixed(1);
    trace.current?.setAttribute('d', `${d}${d ? 'L' : 'M'}${x},${y}`);
    head.current?.setAttribute('cx', x);
    head.current?.setAttribute('cy', y);
    points.current.forEach((point, n) => point && (point.style.opacity = transits[n]!.at <= now ? '1' : '0'));
    if (slider.current) slider.current.value = String(now);
  };

  useEffect(draw);

  useEffect(() => {
    if (!visible || !playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function loop(now) {
      clock.current += Math.max(0, Math.min((now - last) / 1000, 0.05)) * SPEED;
      if (clock.current > END) clock.current = START;
      last = now;
      draw();
      frame = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(frame);
  }, [visible, playing]);

  const number = (v: number, digits: number) =>
    new Intl.NumberFormat(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  const button = 'rounded-md border border-line bg-panel px-4 py-2 font-medium hover:border-petrol';

  return (
    <div ref={root}>
      <div role="img" aria-label={t(copy.scene)} className="overflow-hidden rounded-xl bg-[#081114]">
        <SceneStage
          className="h-56 sm:h-72 lg:h-80"
          fallback={<p className="grid h-full place-items-center p-8 text-center text-[#a9c0c8]">{t(copy.scene)}</p>}
        >
          {(on) => <TransitScene clock={clock} moment={clock.current} above={above} active={on} still={still} />}
        </SceneStage>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!still && (
          <button type="button" className={button} onClick={() => setPlaying(!playing)}>
            {t(playing ? copy.pause : copy.play)}
          </button>
        )}
        {hasWebGL() && (
          <button type="button" className={button} onClick={() => setAbove(!above)}>
            {t(above ? copy.front : copy.above)}
          </button>
        )}
        <label className="flex min-w-52 flex-1 items-center gap-3">
          <span className="font-medium">{t(copy.time)}</span>
          <input
            ref={slider}
            type="range"
            min={START}
            max={END}
            step={0.05}
            defaultValue={clock.current}
            onChange={(e) => {
              setPlaying(false);
              clock.current = Number(e.target.value);
              redraw((n) => n + 1);
            }}
            className="h-6 w-full accent-[var(--petrol)]"
          />
        </label>
      </div>
      <p className="mt-3 text-sm font-medium text-brass">{t(copy.note)}</p>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <figure className="min-w-0">
          <figcaption className="mb-2 font-display text-lg font-semibold">{t(research.chartTitle)}</figcaption>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t(research.chartTitle)}>
            {[1, 0.99, 0.98, 0.97].map((f) => (
              <Tick key={f} y={fluxY(f)} label={number(f, 2)} />
            ))}
            <Axis x={t(research.chartX)} y={t(research.chartY)} />
            <line x1={phaseX(0)} x2={phaseX(0)} y1={TOP} y2={BOTTOM} className="stroke-ink-soft" strokeDasharray="3 4" />
            <text x={phaseX(0) + 7} y={BOTTOM - 8} className="fill-ink-soft text-[12px]">
              {t(copy.expected)}
            </text>
            <path ref={trace} fill="none" className="stroke-petrol" strokeWidth={2} strokeLinejoin="round" />
            <circle ref={head} r={4.5} className="fill-petrol stroke-bench" strokeWidth={2} />
          </svg>
        </figure>
        <figure className="min-w-0">
          <figcaption className="mb-2 font-display text-lg font-semibold">{t(copy.ocTitle)}</figcaption>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={t(copy.ocTitle)}>
            {[DELAY, 0, -DELAY].map((v) => (
              <Tick key={v} y={ocY(v)} label={`${v > 0 ? '+' : ''}${number(v, 1)}`} />
            ))}
            {[0, 6, 13].map((n) => (
              <text key={n} x={epochX(n)} y={BOTTOM + 16} textAnchor="middle" className="fill-ink-soft font-mono text-[12px]">
                {n + 1}
              </text>
            ))}
            <Axis x={t(copy.ocX)} y={t(copy.ocY)} />
            <path d={modelCurve} fill="none" className="stroke-ink-soft" strokeWidth={1} opacity={0.6} />
            {transits.map(({ oc }, n) => (
              <circle key={n} ref={(c) => void (points.current[n] = c)} cx={epochX(n)} cy={ocY(oc)} r={4.5} className="fill-petrol stroke-bench" strokeWidth={2}>
                <title>{`${n + 1}: ${number(oc, 2)}`}</title>
              </circle>
            ))}
          </svg>
        </figure>
      </div>
      <p className="mt-6 max-w-prose leading-relaxed">{t(copy.explain)}</p>
    </div>
  );
}
