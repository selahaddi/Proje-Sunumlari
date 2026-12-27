import { Suspense, lazy, useState } from 'react';
import { SceneBoundary } from '../../components/SceneBoundary';
import { heroLayers } from '../../data/heroLayers';
import { useTheme } from '../../hooks/useTheme';
import { useLang } from '../../i18n/LangProvider';
import { createStage } from '../../three/hero/stage';
import { Intro } from './Intro';

const HeroScene = lazy(() => import('../../three/hero/HeroScene'));

/** Azaltılmış harekette veya WebGL yokken: açık küp sabit durur, dört açıklama düz liste olur. */
export function StaticHero({ webgl, onFail }: { webgl: boolean; onFail: () => void }) {
  const { t } = useLang();
  const { dark } = useTheme();
  const [stage] = useState(createStage);
  return (
    <section id="hero" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-24">
      <Intro />
      <div className={`mt-16 grid items-center gap-10 ${webgl ? 'lg:grid-cols-2' : ''}`}>
        <ol className="space-y-8">
          {heroLayers.map((layer) => (
            <li key={layer.title.en} className="max-w-prose">
              <h2 className="text-2xl font-semibold">{t(layer.title)}</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{t(layer.body)}</p>
              <p className="mt-2 font-mono text-sm">{t(layer.stack)}</p>
            </li>
          ))}
        </ol>
        {webgl && (
          <div className="h-[32rem] lg:h-[40rem]">
            <SceneBoundary onFail={onFail}>
              <Suspense fallback={null}>
                <HeroScene stage={stage} mode="static" dark={dark} visible />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
      </div>
    </section>
  );
}
