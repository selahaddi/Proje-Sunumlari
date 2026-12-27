import { RichText } from '../components/RichText';
import { Section } from '../components/ui';
import { showcases } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function Showcases() {
  const { t } = useLang();
  return (
    <Section id="showcases" title={t(ui.showcases)} centered>
      <ul className="grid gap-6 md:grid-cols-2">
        {showcases.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              className="group flex h-full flex-col justify-between gap-10 card card-lift p-6 md:p-8"
              {...(s.external && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              <span className="flex items-baseline justify-between gap-4 text-2xl font-semibold group-hover:text-petrol md:text-3xl">
                {t(s.name)}
                <span aria-hidden="true">{s.external ? '↗' : '→'}</span>
              </span>
              <span className="max-w-prose leading-relaxed text-ink-soft">
                <RichText text={t(s.body)} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
