import { useEffect, useRef, useState } from 'react';
import { pdfUrl, slideUrl } from '../data/assets';
import type { Deck, Project } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { RichText } from './RichText';
import { ExternalLink, primaryButton, secondaryButton } from './ui';

function Slides({ deck, name }: { deck: Deck; name: string }) {
  const { t } = useLang();
  const [page, setPage] = useState(1);
  const startX = useRef<number | null>(null);
  const step = (by: number) => setPage((p) => ((p - 1 + by + deck.slideCount) % deck.slideCount) + 1);
  const arrow = 'rounded-md border border-line px-4 py-2 font-medium hover:border-petrol';

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      <img
        src={slideUrl(deck, page)}
        alt={`${name} — ${t(ui.slide)} ${page}`}
        width={1920}
        height={1080}
        className="aspect-video w-full rounded-lg border border-line bg-bench object-contain"
        onTouchStart={(e) => (startX.current = e.touches[0]!.clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0]!.clientX - (startX.current ?? 0);
          if (startX.current !== null && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      />
      <div className="mt-3 flex items-center justify-between gap-4">
        <button type="button" className={arrow} onClick={() => step(-1)} aria-label={t(ui.prevSlide)}>
          <span aria-hidden="true">←</span>
        </button>
        <p className="tabular-nums text-ink-soft" aria-live="polite">
          {page} / {deck.slideCount}
        </p>
        <button type="button" className={arrow} onClick={() => step(1)} aria-label={t(ui.nextSlide)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lang, t } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const study = project.caseStudy[lang];

  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-dialog-title"
      data-lenis-prevent
      onClose={(e) => e.target === dialog.current && onClose()}
      onPointerDown={(e) => (pressedBackdrop.current = e.target === dialog.current)}
      onClick={(e) => pressedBackdrop.current && e.target === dialog.current && dialog.current.close()}
      className="m-auto max-h-[92svh] w-[min(64rem,94vw)] overscroll-contain rounded-xl border border-line bg-panel p-0 text-ink backdrop:bg-black/60"
    >
      <div className="p-5 md:p-10">
        <div className="mb-6 flex items-start justify-between gap-6">
          <h2 id="project-dialog-title" className="text-2xl font-semibold leading-snug md:text-4xl">
            {t(project.title)}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="shrink-0 rounded-md border border-line px-4 py-2 font-medium hover:border-petrol"
          >
            {t(ui.close)}
          </button>
        </div>
        {project.deck && <Slides deck={project.deck} name={project.name} />}
        <div className="mt-8 grid gap-10 md:grid-cols-[2fr_1fr]">
          <div className="space-y-7 leading-relaxed">
            <section>
              <h3 className="mb-1 text-xl font-semibold">{t(ui.problem)}</h3>
              <p>
                <RichText text={study.problem} />
              </p>
            </section>
            <section>
              <h3 className="mb-1 text-xl font-semibold">{t(ui.solution)}</h3>
              <p>
                <RichText text={study.solution} />
              </p>
            </section>
            <section>
              <h3 className="mb-1 text-xl font-semibold">{t(ui.highlights)}</h3>
              <ul className="list-disc space-y-2 pl-5">
                {study.highlights.map((h) => (
                  <li key={h}>
                    <RichText text={h} />
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-lg bg-bench p-5">
              <h3 className="mb-1 text-xl font-semibold">{t(ui.status)}</h3>
              <p>
                <RichText text={study.status} />
              </p>
            </section>
          </div>
          <aside className="space-y-6">
            <ul className="space-y-1.5 font-mono text-sm">
              {project.tags.map((tag) => (
                <li key={tag.en}>{t(tag)}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <ExternalLink href={project.liveUrl} className={primaryButton}>
                  {t(ui.liveDemo)}
                </ExternalLink>
              )}
              {project.deck && (
                <ExternalLink href={pdfUrl(project.deck)} className={secondaryButton}>
                  {t(ui.openPdf)}
                </ExternalLink>
              )}
            </div>
          </aside>
        </div>
      </div>
    </dialog>
  );
}
