import { useEffect, useState } from 'react';
import { showcases } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import { useLang } from '../i18n/LangProvider';
import { navItems, ui } from '../i18n/ui';

const control = 'rounded-md border border-line px-3 py-2 text-sm font-medium hover:border-petrol';

export function Header() {
  const { lang, t, toggle: toggleLang } = useLang();
  const { dark, toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    ...navItems.map((item) => ({ href: `#${item.id}`, label: t(item.label), external: false })),
    ...showcases.map((s) => ({ href: s.href, label: t(s.name), external: s.external })),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bench">
      <nav aria-label={t(ui.mainNav)} className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 py-3 md:px-8">
        <a href="#hero" className="mr-auto font-display text-lg font-semibold tracking-tight">
          Selahaddin Serttaş
        </a>
        <ul
          id="main-menu"
          className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col pt-3 xl:order-none xl:flex xl:w-auto xl:flex-row xl:gap-5 xl:pt-0`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-ink-soft hover:text-petrol xl:py-0 xl:text-sm"
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <button type="button" onClick={toggleTheme} className={control} aria-label={t(dark ? ui.toLight : ui.toDark)}>
            <span aria-hidden="true">{dark ? '☀︎' : '☾'}</span>
          </button>
          <button type="button" onClick={toggleLang} className={control} aria-label={t(ui.switchLang)}>
            {lang === 'tr' ? 'EN' : 'TR'}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`${control} xl:hidden`}
            aria-expanded={open}
            aria-controls="main-menu"
          >
            {t(open ? ui.close : ui.menu)}
          </button>
        </div>
      </nav>
    </header>
  );
}
