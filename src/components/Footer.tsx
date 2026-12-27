import { contact, paperUrl, profile, showcases } from '../data/profile';
import { useLang } from '../i18n/LangProvider';
import { navItems, ui } from '../i18n/ui';
import { ExternalLink } from './ui';

export function Footer() {
  const { t } = useLang();
  const link = 'inline-block py-1.5 hover:text-petrol';
  return (
    <footer className="mx-auto max-w-7xl border-t border-line px-4 pb-10 pt-12 md:px-8">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-md:col-span-2">
          <p className="text-xl font-semibold">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="mt-1 max-w-xs text-ink-soft">{t(profile.role)}</p>
        </div>
        <nav aria-label={t(ui.footerNav)}>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={link}>
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          {[
            { href: contact.linkedin, label: 'LinkedIn' },
            { href: contact.github, label: 'GitHub' },
            { href: paperUrl, label: t(ui.paper) },
          ].map((l) => (
            <li key={l.href}>
              <ExternalLink href={l.href} className={link}>
                {l.label}
              </ExternalLink>
            </li>
          ))}
          {showcases.map((s) => (
            <li key={s.href}>
              <a href={s.href} className={link} {...(s.external && { target: '_blank', rel: 'noopener noreferrer' })}>
                {t(s.name)}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-ink-soft">
        <p>© 2026 Selahaddin Serttaş</p>
        <a href="#hero" className="hover:text-petrol">
          {t(ui.backToTop)}
        </a>
      </div>
    </footer>
  );
}
