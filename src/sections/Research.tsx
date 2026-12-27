import { ExternalLink, Section, secondaryButton } from '../components/ui';
import { paperUrl, research } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { TransitLab } from './TransitLab';

export function Research() {
  const { t } = useLang();
  return (
    <Section id="research" eyebrow={t(ui.researchEyebrow)} title={t(research.title)}>
      <div className="card p-4 sm:p-6 md:p-10">
        <TransitLab />
      </div>
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
        <p className="max-w-prose text-lg leading-relaxed">{t(research.body)}</p>
        <div className="card p-6 md:p-8">
          <h3 className="text-xl font-semibold">{t(research.paperTitle)}</h3>
          <p className="mt-1 text-sm font-semibold text-petrol">{t(research.paperMeta)}</p>
          <p className="my-4 leading-relaxed text-ink-soft">{t(research.paperBody)}</p>
          <ExternalLink href={paperUrl} className={secondaryButton}>
            {t(ui.readPaper)}
          </ExternalLink>
        </div>
      </div>
    </Section>
  );
}
