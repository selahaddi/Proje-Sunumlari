import { RichText } from '../components/RichText';
import { Section, linkClass } from '../components/ui';
import { showcases } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function Showcases() {
  const { t } = useLang();
  return (
    <Section id="showcases" title={t(ui.showcases)}>
      <ul className="grid gap-8 md:grid-cols-2">
        {showcases.map((s) => (
          <li key={s.href}>
            <p className="mb-3 max-w-prose leading-relaxed">
              <RichText text={t(s.body)} />
            </p>
            <a href={s.href} className={linkClass} {...(s.external && { target: '_blank', rel: 'noopener noreferrer' })}>
              {t(s.name)}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
