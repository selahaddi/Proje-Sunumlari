import './kit/iso.css';
import './figures.css';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { L10n } from '../data/types';
import { useReducedMotion } from '../hooks/useMediaQuery';
import { useVisible } from '../hooks/useVisible';
import { useLang } from '../i18n/LangProvider';
import type { FigureDef, FigureState } from './art';

export interface FigureCopy {
  title: L10n;
  /** Ekran okuyucu için nesnenin tarifi. */
  label: L10n;
  steps: readonly { title: L10n; body: L10n; altBody?: L10n }[];
  /** İkinci durum anahtarı, ör. "Hatalı ölçü gönder". */
  alt: L10n;
}

const STEP_SECONDS = 5.2;
const RESUME_AFTER_MS = 14000;

export function AnatomyFigure({ figure, copy }: { figure: () => FigureDef; copy: FigureCopy }) {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const readout = useRef<HTMLParagraphElement>(null);
  const def = useMemo(figure, [figure]);
  const visible = useVisible(root);
  const [step, setStep] = useState(0);
  const [alt, setAlt] = useState(false);
  const [touring, setTouring] = useState(true);
  const state = useRef<FigureState>({ step: 0, alt: false, time: 0 });
  const tick = useRef<ReturnType<FigureDef['mount']> | null>(null);

  if (state.current.step !== step || state.current.alt !== alt) state.current = { step, alt, time: 0 };

  const draw = (dt: number) => {
    if (!svg.current) return;
    tick.current ??= def.mount(svg.current);
    const text = tick.current(state.current, dt, reduced);
    if (readout.current && readout.current.textContent !== text) readout.current.textContent = text;
  };

  // Hareketsiz sürümde her durum tek kare çizilir.
  useEffect(() => {
    if (reduced) draw(0);
  });

  useEffect(() => {
    if (!visible || reduced) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function loop(now) {
      // İlk karenin zamanı `last` değerinden eski olabilir.
      const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
      last = now;
      state.current.time += dt;
      draw(dt);
      if (touring && state.current.time > STEP_SECONDS) setStep((s) => (s + 1) % copy.steps.length);
      frame = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(frame);
  }, [visible, reduced, touring, def]);

  useEffect(() => {
    if (touring) return;
    const timer = setTimeout(() => setTouring(true), RESUME_AFTER_MS);
    return () => clearTimeout(timer);
  }, [touring, step, alt]);

  const current = copy.steps[step]!;
  return (
    <figure ref={root} className="iso iso-site rounded-xl border border-line bg-panel" aria-labelledby={`${id}-title`}>
      <div className="flex items-baseline justify-between gap-4 px-5 pt-4 md:px-7 md:pt-6">
        <h4 id={`${id}-title`} className="font-display text-lg font-semibold">
          {t(copy.title)}
        </h4>
        <p ref={readout} aria-hidden="true" className="shrink-0 font-mono text-sm tabular-nums text-petrol" />
      </div>
      <div className="overflow-hidden px-1 md:px-4">
        <svg
          ref={svg}
          viewBox={`0 0 ${def.width} ${def.height}`}
          role="img"
          aria-label={t(copy.label)}
          className="iso-svg max-sm:-mx-[3%] max-sm:!w-[106%]"
          dangerouslySetInnerHTML={{ __html: def.body }}
        />
      </div>
      <figcaption className="border-t border-line px-5 py-5 md:px-7">
        <div className="flex flex-wrap gap-2">
          {copy.steps.map((s, i) => (
            <button
              key={s.title.en}
              type="button"
              aria-pressed={i === step}
              onClick={() => {
                setTouring(false);
                setStep(i);
              }}
              className="rounded-md border border-line px-3 py-2 text-sm font-medium hover:border-petrol aria-pressed:border-petrol aria-pressed:bg-petrol aria-pressed:text-on-petrol"
            >
              {t(s.title)}
            </button>
          ))}
        </div>
        <p className="mt-4 min-h-[6.5rem] max-w-prose leading-relaxed sm:min-h-[4.5rem]">
          {t((alt && current.altBody) || current.body)}
        </p>
        <label className="mt-3 flex cursor-pointer items-center gap-3 font-medium">
          <input
            type="checkbox"
            checked={alt}
            onChange={(e) => {
              setTouring(false);
              setAlt(e.target.checked);
              setStep(2);
            }}
            className="size-5 shrink-0 accent-[var(--petrol)]"
          />
          {t(copy.alt)}
        </label>
      </figcaption>
    </figure>
  );
}
