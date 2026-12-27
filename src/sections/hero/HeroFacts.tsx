import { coreStack, stats } from '../../data/profile';
import { useLang } from '../../i18n/LangProvider';

export function HeroFacts() {
  const { t } = useLang();
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-8 lg:grid-cols-[2fr_3fr] lg:items-end">
      <dl className="flex flex-wrap gap-x-12 gap-y-6">
        {stats.map((stat) => (
          <div key={stat.label.en} className="flex flex-col-reverse">
            <dt className="text-sm text-ink-soft">{t(stat.label)}</dt>
            <dd className="font-display text-4xl font-semibold tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-ink-soft">
        {coreStack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
