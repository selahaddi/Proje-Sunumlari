import { Cube, Flow, Insight } from '../components/icons';
import { Accent, Eyebrow } from '../components/ui';
import { about, certificates, languages, services } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

const serviceIcons = [Cube, Flow, Insight];

export function About() {
  const { t } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className="py-14 md:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="reveal">
          <Eyebrow>{t(ui.aboutEyebrow)}</Eyebrow>
          <h2 id="about-title" className="mb-8 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            <Accent text={t(about.title)} />
          </h2>
          <div className="space-y-5 leading-relaxed text-ink-soft md:text-lg md:leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p.en}>{t(p)}</p>
            ))}
          </div>
        </div>
        <div className="card reveal p-6 md:p-10">
          <h3 className="mb-7 text-2xl font-bold">{t(ui.certificates)}</h3>
          <ul className="space-y-5">
            {certificates.map((c) => (
              <li key={c.title.en} className="flex items-start gap-5 border-b border-line pb-5">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-mist/40 text-xl">
                  {c.icon}
                </span>
                <div>
                  <p className="font-bold">{t(c.title)}</p>
                  <p className="mt-0.5 text-sm font-medium text-ink-soft">{t(c.detail)}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-ink-soft">
            {languages.map((l) => (
              <li key={l.en} className="rounded-full bg-mist/40 px-3.5 py-1.5">
                {t(l)}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {services.map((s, i) => {
          const Icon = serviceIcons[i]!;
          return (
            <li key={s.title.en} className="reveal">
              <div className="card card-lift h-full p-6 md:p-8">
                <span className="mb-4 block text-petrol">
                  <Icon />
                </span>
                <h3 className="mb-2 text-lg font-bold">{t(s.title)}</h3>
                <p className="leading-relaxed text-ink-soft">{t(s.body)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
