import { pdfUrl, slideUrl } from '../data/assets';
import type { Project } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { categoryLabels, ui } from '../i18n/ui';
import { RichText } from './RichText';
import { ExternalLink, linkClass } from './ui';

/** Geçici, sade görünüm. FAZ 2 amiral proje sahneleriyle, FAZ 3 arşiv ve <dialog> ile değiştirecek. */
export function ProjectEntry({ project }: { project: Project }) {
  const { lang, t } = useLang();
  const study = project.caseStudy[lang];
  return (
    <article id={project.id} className="min-w-0">
      <img
        src={slideUrl(project, 1)}
        alt={`${project.name} — ${t(ui.slide)} 1`}
        width={1920}
        height={1080}
        loading="lazy"
        className="mb-5 aspect-video w-full rounded-lg border border-line bg-panel object-contain"
      />
      <p className="mb-2 text-sm text-ink-soft">
        <span className="text-brass">{t(project.badge)}</span> · {t(categoryLabels[project.category])} ·{' '}
        {project.slideCount} {t(ui.slides)}
      </p>
      <h3 className="text-xl font-semibold leading-snug md:text-2xl">{t(project.title)}</h3>
      <p className="mt-3 leading-relaxed text-ink-soft">{t(project.summary)}</p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
        {project.tags.map((tag) => (
          <li key={tag.en}>{t(tag)}</li>
        ))}
      </ul>
      <p className="mt-4 flex gap-5">
        {project.liveUrl && (
          <ExternalLink href={project.liveUrl} className={linkClass} aria-label={`${project.name}: ${t(ui.liveDemo)}`}>
            {t(ui.liveDemo)}
          </ExternalLink>
        )}
        <ExternalLink href={pdfUrl(project)} className={linkClass} aria-label={`${project.name}: ${t(ui.openPdf)}`}>
          PDF
        </ExternalLink>
      </p>
      <details className="mt-4 border-t border-line pt-4">
        <summary className="cursor-pointer font-medium">{t(ui.caseStudy)}</summary>
        <div className="mt-4 space-y-5 leading-relaxed">
          <div>
            <h4 className="font-semibold">{t(ui.problem)}</h4>
            <p>
              <RichText text={study.problem} />
            </p>
          </div>
          <div>
            <h4 className="font-semibold">{t(ui.solution)}</h4>
            <p>
              <RichText text={study.solution} />
            </p>
          </div>
          <div>
            <h4 className="font-semibold">{t(ui.highlights)}</h4>
            <ul className="list-disc space-y-1 pl-5">
              {study.highlights.map((h) => (
                <li key={h}>
                  <RichText text={h} />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-panel p-4">
            <h4 className="font-semibold">{t(ui.status)}</h4>
            <p>
              <RichText text={study.status} />
            </p>
          </div>
        </div>
      </details>
    </article>
  );
}
