import { slideUrl } from '../data/assets';
import type { Project } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { categoryLabels, ui } from '../i18n/ui';
import { ProjectActions } from './ProjectActions';

/** Geçici, sade görünüm. FAZ 3 kompakt arşivle değiştirecek. */
export function ProjectEntry({ project }: { project: Project }) {
  const { t } = useLang();
  return (
    <article id={project.id} className="min-w-0">
      {project.deck && (
        <img
          src={slideUrl(project.deck, 1)}
          alt={`${project.name} — ${t(ui.slide)} 1`}
          width={1920}
          height={1080}
          loading="lazy"
          className="mb-5 aspect-video w-full rounded-lg border border-line bg-panel object-contain"
        />
      )}
      <p className="mb-2 text-sm text-ink-soft">
        <span className="text-brass">{t(project.badge)}</span> · {t(categoryLabels[project.category])}
        {project.deck && ` · ${project.deck.slideCount} ${t(ui.slides)}`}
      </p>
      <h3 className="text-xl font-semibold leading-snug md:text-2xl">{t(project.title)}</h3>
      <p className="mt-3 leading-relaxed text-ink-soft">{t(project.summary)}</p>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
        {project.tags.map((tag) => (
          <li key={tag.en}>{t(tag)}</li>
        ))}
      </ul>
      <div className="mt-5">
        <ProjectActions project={project} />
      </div>
    </article>
  );
}
