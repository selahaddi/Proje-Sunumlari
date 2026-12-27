import { Section } from '../components/ui';
import { skillGroups } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

const dots = ['bg-petrol', 'bg-navy', 'bg-[#c59b5f]', 'bg-[#38a3a5]', 'bg-[#6d597a]'];

export function Skills() {
  const { t } = useLang();
  return (
    <Section id="skills" eyebrow={t(ui.skillsEyebrow)} title={t(ui.skillsTitle)} centered>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <li key={group.title.en} className="reveal">
            <div className="card card-lift h-full p-6 md:p-8">
              <h3 className="mb-6 border-b border-line pb-4 font-bold text-petrol">{t(group.title)}</h3>
              <ul className="space-y-4 font-semibold text-ink-soft">
                {group.items.map((item, i) => (
                  <li key={item.en} className="flex items-center gap-3.5">
                    <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${dots[i]}`} />
                    {t(item)}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
