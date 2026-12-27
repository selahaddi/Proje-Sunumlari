import { useState } from 'react';
import { pdfUrl } from '../data/assets';
import type { Project } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { ProjectDialog } from './ProjectDialog';
import { ExternalLink, primaryButton, secondaryButton } from './ui';

export function ProjectActions({ project }: { project: Project }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        className={primaryButton}
        onClick={() => setOpen(true)}
        aria-label={`${project.name}: ${t(ui.caseStudy)}`}
      >
        {t(ui.caseStudy)}
      </button>
      {project.liveUrl && (
        <ExternalLink href={project.liveUrl} className={secondaryButton} aria-label={`${project.name}: ${t(ui.liveDemo)}`}>
          {t(ui.liveDemo)}
        </ExternalLink>
      )}
      {project.deck && (
        <ExternalLink href={pdfUrl(project.deck)} className={secondaryButton} aria-label={`${project.name}: ${t(ui.openPdf)}`}>
          PDF
        </ExternalLink>
      )}
      {open && <ProjectDialog project={project} onClose={() => setOpen(false)} />}
    </div>
  );
}
