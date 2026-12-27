import { ArrowDown, GitHub, Globe, Mail } from '../../components/icons';
import { RichText } from '../../components/RichText';
import { ExternalLink, primaryButton, secondaryButton } from '../../components/ui';
import { contact, coreStack, profile, stats } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { useLang } from '../../i18n/LangProvider';
import { ui } from '../../i18n/ui';

export function Opening() {
  const { t } = useLang();
  return (
    <section id="hero" className="flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center px-4 pb-14 pt-28 text-center md:pt-32">
      <p className="glass mb-8 inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-xs font-bold tracking-[0.06em] text-petrol sm:text-sm">
        <Globe />
        {t(profile.role)}
      </p>
      <h1 className="mb-7 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
        <span className="font-light opacity-50">{profile.firstName}</span>
        <br />
        <span className="text-petrol">{profile.lastName}</span>
      </h1>
      <p className="mx-auto mb-9 max-w-3xl leading-relaxed text-ink-soft md:text-xl lg:text-2xl lg:leading-relaxed">
        <RichText text={t(profile.intro)} />
      </p>
      <div className="mb-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:mb-14">
        <a href="#projects" className={primaryButton}>
          {t(ui.explore)}
          <ArrowDown />
        </a>
        <a href="#contact" className={secondaryButton}>
          <Mail />
          {t(ui.workTogether)}
        </a>
        <ExternalLink href={contact.github} aria-label="GitHub" title="GitHub" className="btn btn-soft size-11.5">
          <GitHub />
        </ExternalLink>
      </div>
      <dl className="flex justify-center gap-8 sm:gap-14 md:gap-20">
        {stats.map((stat) => (
          <div key={stat.label.en} className="flex flex-col-reverse">
            <dt className="mt-1.5 text-xs font-bold text-ink-soft sm:text-sm">{t(stat.label)}</dt>
            <dd className="text-3xl font-bold tabular-nums text-petrol md:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const dots = ['bg-mist', 'bg-navy', 'bg-petrol'];

/** Akan teknoloji şeridi; üstüne gelince durur, azaltılmış harekette düz liste olur. */
export function TechBand() {
  const still = useReducedMotion();
  const list = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={still ? 'flex flex-wrap justify-center gap-x-10 gap-y-3 px-4' : 'flex shrink-0 gap-14 pr-14'}
    >
      {coreStack.map((item, i) => (
        <li key={item} className="flex items-center gap-4 whitespace-nowrap text-sm font-bold tracking-[0.06em]">
          <span aria-hidden="true" className={`size-3 rounded-full ${dots[i % 3]}`} />
          {item}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-band glass overflow-hidden border-x-0 py-6">
      {still ? (
        list(false)
      ) : (
        <div className="marquee flex w-max">
          {list(false)}
          {list(true)}
        </div>
      )}
    </div>
  );
}
