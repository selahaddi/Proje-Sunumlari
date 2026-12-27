import { useState } from 'react';
import { ProjectDialog } from '../components/ProjectDialog';
import { ExternalLink, linkClass } from '../components/ui';
import { slideUrl } from '../data/assets';
import { projects } from '../data/projects';
import type { Project, ProjectCategory } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { categoryLabels, ui } from '../i18n/ui';

type Filter = ProjectCategory | 'all';

const archive = projects.filter((p) => !p.featured);
const inFilter = (filter: Filter) => archive.filter((p) => filter === 'all' || p.category === filter);
const filters: readonly Filter[] = ['all', 'products', 'ai', 'tools'];

/** Kapak ve özet, satırların yanında sabit durur; işaret edilen projeyi gösterir. */
function Preview({ project }: { project: Project }) {
  const { t } = useLang();
  return (
    <div aria-hidden="true" className="card sticky top-28 hidden p-5 self-start lg:block">
      {project.deck && (
        <img
          src={slideUrl(project.deck, 1)}
          alt=""
          width={1920}
          height={1080}
          loading="lazy"
          className="aspect-video w-full rounded-2xl bg-bench object-contain"
        />
      )}
      <p className="badge mt-5">
        {t(project.badge)}
        {project.deck && ` · ${project.deck.slideCount} ${t(ui.slides)}`}
      </p>
      <p className="mt-3 leading-relaxed">{t(project.summary)}</p>
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-ink-soft">
        {project.tags.map((tag) => (
          <span key={tag.en}>{t(tag)}</span>
        ))}
      </p>
    </div>
  );
}

export function ProjectArchive() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>('all');
  const [pointed, setPointed] = useState(archive[0]!);
  const [opened, setOpened] = useState<Project | null>(null);
  const rows = inFilter(filter);
  const preview = rows.includes(pointed) ? pointed : rows[0]!;

  return (
    <section aria-labelledby="archive-title" className="mt-24 md:mt-32">
      <h3 id="archive-title" className="text-2xl font-semibold md:text-4xl">
        {t(ui.allOthers)}
      </h3>
      <div role="group" aria-label={t(ui.categories)} className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            className="chip px-4 py-2.5 text-sm"
          >
            {t(f === 'all' ? ui.all : categoryLabels[f])} <span className="ml-1 font-mono text-sm tabular-nums">{inFilter(f).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {rows.length} {t(ui.showing)}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <ul className="card self-start px-5 md:px-8">
          {rows.map((project) => {
            // Başlıklar "Ad: açıklama" biçimindedir; satırda ad ve açıklama ayrı yazılır.
            const [name, ...rest] = t(project.title).split(': ');
            return (
              <li
                key={project.id}
                id={project.id}
                onPointerEnter={() => setPointed(project)}
                onFocus={() => setPointed(project)}
                className="group flex items-center gap-5 border-b border-line last:border-b-0"
              >
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setOpened(project)}
                  className="flex min-w-0 flex-1 items-center gap-4 py-4 text-left md:py-5"
                >
                  {project.deck && (
                    <img
                      src={slideUrl(project.deck, 1)}
                      alt=""
                      width={1920}
                      height={1080}
                      loading="lazy"
                      className="aspect-video w-24 shrink-0 card object-cover sm:w-36 lg:hidden"
                    />
                  )}
                  <span className="min-w-0">
                    <span
                      className={`block text-xl font-semibold transition-colors md:text-2xl ${project === preview ? 'lg:text-petrol' : ''}`}
                    >
                      {name}
                    </span>
                    <span className="mt-0.5 block leading-snug text-ink-soft">{rest.join(': ')}</span>
                  </span>
                </button>
                {project.liveUrl && (
                  <ExternalLink href={project.liveUrl} className={linkClass} aria-label={`${project.name}: ${t(ui.liveDemo)}`}>
                    {t(ui.liveDemo)}
                  </ExternalLink>
                )}
              </li>
            );
          })}
        </ul>
        <Preview project={preview} />
      </div>
      {opened && <ProjectDialog project={opened} onClose={() => setOpened(null)} />}
    </section>
  );
}
