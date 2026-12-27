import { useState } from 'react';
import { screenUrl, type Screen } from '../data/screens';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { useModal } from './useModal';

function Enlarged({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  const { t } = useLang();
  const { props, close } = useModal(onClose);
  return (
    <dialog {...props} aria-label={title} className="m-auto w-[min(120rem,96vw)] max-w-none card p-0 text-ink backdrop:bg-black/70">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <p className="text-lg font-semibold">{title}</p>
        <button type="button" onClick={close} className="btn btn-soft px-4 py-2">
          {t(ui.close)}
        </button>
      </div>
      {/* Telefonda ekran okunur boyda kalır ve yana kaydırılır. */}
      <div className="max-h-[82svh] overflow-auto overscroll-contain">
        <img src={src} alt={title} width={1920} height={1200} className="h-auto w-full min-w-[60rem]" />
      </div>
    </dialog>
  );
}

interface ScreenTourProps {
  project: string;
  name: string;
  screens: readonly Screen[];
  sizes: string;
  /** Masaüstünde sekmeleri görüntünün yanına alır. */
  beside?: boolean;
}

export function ScreenTour({ project, name, screens, sizes, beside = false }: ScreenTourProps) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const screen = screens[index]!;
  const title = `${name}: ${t(screen.title)}`;

  return (
    <div className={`min-w-0 ${beside ? 'lg:grid lg:grid-cols-[1fr_17rem] lg:gap-8' : ''}`}>
      <button
        type="button"
        onClick={() => setEnlarged(true)}
        aria-label={`${title}. ${t(ui.enlarge)}`}
        className="group relative block w-full cursor-zoom-in overflow-hidden card"
      >
        <img
          src={screenUrl(project, screen.file, 1920)}
          srcSet={`${screenUrl(project, screen.file, 960)} 960w, ${screenUrl(project, screen.file, 1920)} 1920w`}
          sizes={sizes}
          alt=""
          width={1920}
          height={1200}
          loading="lazy"
          className="aspect-[8/5] w-full"
        />
        <span aria-hidden="true" className="absolute bottom-3 right-3 rounded-full bg-ink px-3 py-1.5 text-sm font-medium text-bench lg:opacity-0 lg:transition-opacity lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
          {t(ui.enlarge)}
        </span>
      </button>
      <div>
        <div role="group" aria-label={`${name}: ${t(ui.screens)}`} className={`mt-4 flex flex-wrap gap-2 ${beside ? 'lg:mt-0 lg:flex-col' : ''}`}>
          {screens.map((s, i) => (
            <button
              key={s.file}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="chip px-3.5 py-2 text-left text-sm"
            >
              {t(s.title)}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-4 min-h-[3.25rem] max-w-prose leading-relaxed">
          {t(screen.body)}
        </p>
      </div>
      {enlarged && <Enlarged src={screenUrl(project, screen.file, 1920)} title={title} onClose={() => setEnlarged(false)} />}
    </div>
  );
}
