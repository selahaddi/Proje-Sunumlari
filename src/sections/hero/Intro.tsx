import { RichText } from '../../components/RichText';
import { primaryButton, secondaryButton } from '../../components/ui';
import { profile } from '../../data/profile';
import { useLang } from '../../i18n/LangProvider';
import { ui } from '../../i18n/ui';

export function Intro() {
  const { t } = useLang();
  return (
    <div className="max-w-xl">
      <p className="mb-3 text-sm text-ink-soft md:mb-6 md:text-base">{t(profile.role)}</p>
      <h1 className="text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl xl:text-8xl">
        {profile.firstName}
        <br />
        {profile.lastName}
      </h1>
      <p className="mt-4 leading-relaxed md:mt-8 md:text-xl md:leading-relaxed">
        <RichText text={t(profile.intro)} />
      </p>
      <div className="mt-5 flex flex-wrap gap-3 md:mt-10">
        <a href="#projects" className={primaryButton}>
          {t(ui.explore)}
        </a>
        <a href="#contact" className={secondaryButton}>
          {t(ui.workTogether)}
        </a>
      </div>
    </div>
  );
}
