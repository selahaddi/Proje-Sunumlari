import { ProjectActions } from '../../components/ProjectActions';
import type { Project } from '../../data/types';
import { useLang } from '../../i18n/LangProvider';

export function FlagshipIntro({ project, split = false }: { project: Project; split?: boolean }) {
  const { t } = useLang();
  return (
    <div className={split ? 'grid gap-x-12 gap-y-5 lg:grid-cols-2' : 'space-y-5'}>
      <div>
        <p className="mb-2 text-sm font-medium text-brass">{t(project.badge)}</p>
        <h3 className="text-balance text-2xl font-semibold leading-tight md:text-4xl">{t(project.title)}</h3>
      </div>
      <div className="space-y-5">
        <p className="max-w-prose leading-relaxed text-ink-soft">{t(project.summary)}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
          {project.tags.map((tag) => (
            <li key={tag.en}>{t(tag)}</li>
          ))}
        </ul>
        <ProjectActions project={project} />
      </div>
    </div>
  );
}
