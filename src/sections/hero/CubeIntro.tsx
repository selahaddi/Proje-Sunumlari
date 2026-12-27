import { Accent } from '../../components/ui';
import { layersCopy } from '../../data/heroLayers';
import { useLang } from '../../i18n/LangProvider';

export function CubeIntro() {
  const { t } = useLang();
  return (
    <div className="max-w-md">
      <h2 id="layers-title" className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
        <Accent text={t(layersCopy.title)} />
      </h2>
      <p className="mt-4 leading-relaxed text-ink-soft md:text-lg">{t(layersCopy.body)}</p>
    </div>
  );
}
