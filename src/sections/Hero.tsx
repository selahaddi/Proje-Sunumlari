import { RichText } from '../components/RichText';
import { primaryButton, secondaryButton } from '../components/ui';
import { coreStack, profile, stats } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function Hero() {
  const { t } = useLang();
  return (
    <section id="hero" className="py-16 md:py-28">
      <p className="mb-6 text-ink-soft">{t(profile.role)}</p>
      <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl md:text-8xl">
        {profile.firstName} {profile.lastName}
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">
        <RichText text={t(profile.intro)} />
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#projects" className={primaryButton}>
          {t(ui.explore)}
        </a>
        <a href="#contact" className={secondaryButton}>
          {t(ui.workTogether)}
        </a>
      </div>
      <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
        {stats.map((stat) => (
          <div key={stat.label.en} className="flex flex-col-reverse">
            <dt className="text-sm text-ink-soft">{t(stat.label)}</dt>
            <dd className="font-display text-4xl font-semibold tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-ink-soft">
        {coreStack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
