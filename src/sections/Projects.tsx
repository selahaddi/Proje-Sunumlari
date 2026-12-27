import { DeckViewer } from '../components/DeckViewer';
import { ScreenTour } from '../components/ScreenTour';
import { Section } from '../components/ui';
import { projects } from '../data/projects';
import { autoratenScreens, tezgahtaScreens } from '../data/screens';
import { AnatomyFigure } from '../diagrams/AnatomyFigure';
import { faceComb } from '../diagrams/faceComb';
import { sourcePress } from '../diagrams/sourcePress';
import { toolLock } from '../diagrams/toolLock';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { ProjectArchive } from './ProjectArchive';
import { FlagshipIntro } from './flagships/FlagshipIntro';
import { faceCombCopy, sourcePressCopy, toolLockCopy } from './flagships/figureCopy';

const byId = (id: string) => projects.find((p) => p.id === id)!;
const tezgahta = byId('tezgahta');
const karede = byId('karede');
const rag = byId('rag-python');
const autoraten = byId('autoraten');

export function Projects() {
  const { t } = useLang();
  return (
    <Section id="projects" eyebrow={t(ui.projectsEyebrow)} title={t(ui.projectsTitle)} lead={t(ui.projectsLead)} centered>
      <div className="space-y-24 md:space-y-36">
        <article id={tezgahta.id} className="space-y-10">
          <FlagshipIntro project={tezgahta} split />
          <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr] lg:gap-8">
            <ScreenTour project="tezgahta" name={tezgahta.name} screens={tezgahtaScreens} sizes="(min-width: 1024px) 800px, 100vw" />
            <AnatomyFigure figure={toolLock} copy={toolLockCopy} />
          </div>
        </article>

        <article id={karede.id} className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div className="min-w-0 max-lg:order-last">
            <AnatomyFigure figure={faceComb} copy={faceCombCopy} />
          </div>
          <FlagshipIntro project={karede} />
        </article>

        <article id={rag.id} className="space-y-10">
          <FlagshipIntro project={rag} split />
          <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr] lg:gap-8">
            <DeckViewer deck={rag.deck!} name={rag.name} />
            <AnatomyFigure figure={sourcePress} copy={sourcePressCopy} />
          </div>
        </article>

        <article id={autoraten.id} className="space-y-10">
          <FlagshipIntro project={autoraten} split />
          <ScreenTour project="autoraten" name={autoraten.name} screens={autoratenScreens} sizes="(min-width: 1024px) 912px, 100vw" beside />
        </article>
      </div>

      <ProjectArchive />
    </Section>
  );
}
