import { ExternalLink, Section, linkClass } from '../components/ui';
import { paperUrl, research } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';
import { TransitLab } from './TransitLab';

export function Research() {
  const { t } = useLang();
  return (
    <Section id="research" title={t(research.title)}>
      <TransitLab />
      <div className="mt-16 grid gap-12 lg:grid-cols-[3fr_2fr]">
        <p className="max-w-prose text-lg leading-relaxed">{t(research.body)}</p>
        <div>
          <h3 className="text-xl font-semibold">{t(research.paperTitle)}</h3>
          <p className="mt-1 text-sm text-brass">{t(research.paperMeta)}</p>
          <p className="my-4 leading-relaxed text-ink-soft">{t(research.paperBody)}</p>
          <ExternalLink href={paperUrl} className={linkClass}>
            {t(ui.readPaper)}
          </ExternalLink>
        </div>
      </div>
    </Section>
  );
}
