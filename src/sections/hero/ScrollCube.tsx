import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Suspense, lazy, useRef, useState } from 'react';
import { SceneBoundary } from '../../components/SceneBoundary';
import { heroLayers } from '../../data/heroLayers';
import { useTheme } from '../../hooks/useTheme';
import { useLang } from '../../i18n/LangProvider';
import { createStage } from '../../three/hero/stage';
import { useSceneSlot } from '../../three/shared/useSceneSlot';
import { activeLayerAt, introOpacityAt, labelOpacityAt } from '../../three/hero/timeline';
import { CubeIntro } from './CubeIntro';

const HeroScene = lazy(() => import('../../three/hero/HeroScene'));

/** `inert` gizlenen metnin klavye ve ekran okuyucuda kalmasını önler. */
function fade(element: HTMLElement | SVGElement | null, opacity: number) {
  if (!element) return;
  element.style.opacity = opacity.toFixed(3);
  element.toggleAttribute('inert', opacity < 0.05);
}

export function ScrollCube({ desktop, onFail }: { desktop: boolean; onFail: () => void }) {
  const { t } = useLang();
  const { dark } = useTheme();
  const section = useRef<HTMLElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const labels = useRef<HTMLOListElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const [stage] = useState(createStage);
  const [active, setActive] = useState(-1);
  const { near, active: drawing } = useSceneSlot(section);

  useGSAP(
    () => {
      const apply = (progress: number) => {
        stage.progress = progress;
        const introOpacity = introOpacityAt(progress);
        fade(intro.current, introOpacity);
        if (intro.current) intro.current.style.transform = `translateY(${(introOpacity - 1) * 40}px)`;
        // Etiketler ekran okuyucuya her zaman açık kalır; yalnızca görünürlükleri değişir.
        const labelOpacity = labelOpacityAt(progress).toFixed(3);
        if (labels.current) labels.current.style.opacity = labelOpacity;
        if (lines.current) lines.current.style.opacity = labelOpacity;
        setActive(activeLayerAt(progress));
      };
      const trigger = ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
      apply(trigger.progress);
    },
    { scope: section },
  );

  return (
    <section ref={section} id="layers" aria-labelledby="layers-title" className={desktop ? 'h-[360svh]' : 'h-[300svh]'}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0">
          <SceneBoundary onFail={onFail}>
            <Suspense fallback={null}>
              {near && <HeroScene stage={stage} mode={desktop ? 'desktop' : 'mobile'} dark={dark} visible={drawing} />}
            </Suspense>
          </SceneBoundary>
        </div>
        {desktop && (
          <svg ref={lines} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
            {heroLayers.map((layer, i) => (
              <line
                key={layer.title.en}
                ref={(line) => void (stage.lines[i] = line)}
                className={`transition-[stroke] duration-300 ${i === active ? 'stroke-petrol' : 'stroke-line'}`}
                strokeWidth={i === active ? 2 : 1}
              />
            ))}
          </svg>
        )}
        <div className="relative mx-auto h-full max-w-7xl px-4 md:px-8">
          <div ref={intro} className="absolute inset-x-4 top-24 md:inset-x-8 lg:bottom-0 lg:right-auto lg:top-16 lg:flex lg:items-center">
            <CubeIntro />
          </div>
          <ol
            ref={labels}
            className="pointer-events-none absolute inset-x-4 bottom-4 h-[11.5rem] md:inset-x-8 lg:inset-y-0 lg:h-auto lg:w-[21rem] xl:w-[25rem]"
          >
            {heroLayers.map((layer, i) => (
              <li
                key={layer.title.en}
                ref={(label) => void (stage.labels[i] = label)}
                aria-current={i === active ? 'step' : undefined}
                className={
                  desktop
                    ? 'absolute inset-x-0 top-0'
                    : `absolute inset-x-0 top-0 transition-opacity duration-300 ${i === Math.max(active, 0) ? 'opacity-100' : 'opacity-0'}`
                }
              >
                <h3
                  className={`text-2xl font-semibold transition-colors duration-300 ${!desktop || i === active ? 'text-ink' : 'text-ink-soft lg:text-xl'}`}
                >
                  {t(layer.title)}
                </h3>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ${!desktop || i === active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <p className="overflow-hidden pt-1 leading-relaxed">{t(layer.body)}</p>
                </div>
                <p className="mt-1.5 font-mono text-sm text-ink-soft">{t(layer.stack)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
