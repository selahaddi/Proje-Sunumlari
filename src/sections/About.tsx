import { Section } from '../components/ui';
import { about, certificates, languages, services } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function About() {
  const { t } = useLang();
  return (
    <Section id="about" title={t(about.title)}>
      <div className="grid gap-12 lg:grid-cols-[3fr_2fr]">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p.en}>{t(p)}</p>
          ))}
        </div>
        <div>
          <h3 className="mb-4 text-xl font-semibold">{t(ui.certificates)}</h3>
          <ul className="divide-y divide-line">
            {certificates.map((c) => (
              <li key={c.title.en} className="py-3">
                <p className="font-medium">{t(c.title)}</p>
                <p className="text-sm text-ink-soft">{t(c.detail)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-6 text-sm">
            {languages.map((l) => (
              <span key={l.en}>{t(l)}</span>
            ))}
          </p>
        </div>
      </div>
      <ul className="mt-14 grid gap-8 md:grid-cols-3">
        {services.map((s) => (
          <li key={s.title.en}>
            <h3 className="mb-2 text-xl font-semibold">{t(s.title)}</h3>
            <p className="leading-relaxed text-ink-soft">{t(s.body)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
