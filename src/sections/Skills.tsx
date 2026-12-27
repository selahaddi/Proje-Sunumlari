import { Section } from '../components/ui';
import { skillGroups } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

export function Skills() {
  const { t } = useLang();
  return (
    <Section id="skills" title={t(ui.skillsTitle)}>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.title.en}>
            <h3 className="mb-3 text-xl font-semibold">{t(group.title)}</h3>
            <ul className="space-y-2 text-ink-soft">
              {group.items.map((item) => (
                <li key={item.en}>{t(item)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
