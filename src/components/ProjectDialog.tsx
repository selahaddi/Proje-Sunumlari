import { pdfUrl } from '../data/assets';
import type { Project } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { DeckViewer } from './DeckViewer';
import { RichText } from './RichText';
import { ExternalLink, primaryButton, secondaryButton } from './ui';
import { useModal } from './useModal';

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lang, t } = useLang();
  const { props, close } = useModal(onClose);
  const study = project.caseStudy[lang];

  return (
    <dialog
      {...props}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[92svh] w-[min(64rem,94vw)] overscroll-contain card p-0 text-ink backdrop:bg-black/60"
    >
      <div className="p-5 md:p-10">
        <div className="mb-6 flex items-start justify-between gap-6">
          <div>
            <p className="badge mb-3">{t(project.badge)}</p>
            <h2 id="project-dialog-title" className="text-2xl font-semibold leading-snug md:text-4xl">
              {t(project.title)}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            className="shrink-0 btn btn-soft px-4 py-2"
          >
            {t(ui.close)}
          </button>
        </div>
        <p className="mb-6 max-w-prose text-lg leading-relaxed text-ink-soft">{t(project.summary)}</p>
        {project.deck && <DeckViewer deck={project.deck} name={project.name} />}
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
