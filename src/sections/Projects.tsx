import { ProjectEntry } from '../components/ProjectEntry';
import { Section } from '../components/ui';
import { projects } from '../data/projects';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

const flagships = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

export function Projects() {
  const { t } = useLang();
  return (
    <Section id="projects" title={t(ui.projectsTitle)}>
      <p className="mb-6 font-medium">{t(ui.flagships)}</p>
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {flagships.map((p) => (
          <ProjectEntry key={p.id} project={p} />
        ))}
      </div>
      <p className="mb-6 mt-20 font-medium">{t(ui.allOthers)}</p>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {others.map((p) => (
          <ProjectEntry key={p.id} project={p} />
        ))}
      </div>
    </Section>
  );
}
