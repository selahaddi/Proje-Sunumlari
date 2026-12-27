import { ProjectEntry } from '../components/ProjectEntry';
import { Section } from '../components/ui';
import { projects } from '../data/projects';
import { AnatomyFigure } from '../diagrams/AnatomyFigure';
import { faceComb } from '../diagrams/faceComb';
import { sourcePress } from '../diagrams/sourcePress';
import { toolLock } from '../diagrams/toolLock';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { CabinetStudio } from './flagships/CabinetStudio';
import { FlagshipIntro } from './flagships/FlagshipIntro';
import { QuoteFlow, ShowroomGallery } from './flagships/Showroom';
import { faceCombCopy, sourcePressCopy, toolLockCopy } from './flagships/figureCopy';

const byId = (id: string) => projects.find((p) => p.id === id)!;
const tezgahta = byId('tezgahta');
const karede = byId('karede');
const rag = byId('rag-python');
const autoraten = byId('autoraten');
const others = projects.filter((p) => !p.featured);

export function Projects() {
  const { t } = useLang();
  return (
    <Section id="projects" title={t(ui.projectsTitle)}>
      <div className="space-y-24 md:space-y-36">
        <article id={tezgahta.id} className="space-y-10">
          <FlagshipIntro project={tezgahta} split />
          <CabinetStudio />
          <div className="mx-auto max-w-4xl">
            <AnatomyFigure figure={toolLock} copy={toolLockCopy} />
          </div>
        </article>

        <article id={karede.id} className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div className="min-w-0 max-lg:order-last">
            <AnatomyFigure figure={faceComb} copy={faceCombCopy} />
          </div>
          <FlagshipIntro project={karede} />
        </article>

        <article id={rag.id} className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <FlagshipIntro project={rag} />
          <div className="min-w-0">
            <AnatomyFigure figure={sourcePress} copy={sourcePressCopy} />
          </div>
        </article>

        <article id={autoraten.id} className="space-y-10">
          <FlagshipIntro project={autoraten} split />
          <ShowroomGallery deck={autoraten.deck!} name={autoraten.name} />
          <QuoteFlow />
        </article>
      </div>

      <h3 className="mb-8 mt-28 text-2xl font-semibold md:text-3xl">{t(ui.allOthers)}</h3>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {others.map((p) => (
          <ProjectEntry key={p.id} project={p} />
        ))}
      </div>
    </Section>
  );
}
