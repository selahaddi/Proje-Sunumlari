import { useEffect, useState } from 'react';
import { showcases } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import { useLang } from '../i18n/LangProvider';
import { navItems, ui } from '../i18n/ui';

const control = 'btn btn-soft h-10 min-w-10 px-3 text-xs';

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
    <header className="fixed inset-x-0 top-3 z-40 mx-auto w-[96%] max-w-7xl md:top-6">
      <nav
        aria-label={t(ui.mainNav)}
        className={`glass flex flex-wrap items-center gap-x-4 rounded-[2rem] px-4 py-2.5 md:px-6 ${open ? 'max-xl:bg-none max-xl:bg-panel' : ''}`}
      >
        <a href="#hero" className="mr-auto whitespace-nowrap font-bold tracking-tighter text-petrol sm:text-lg">
          SELAHADDİN SERTTAŞ
        </a>
        <ul
          id="main-menu"
          className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col pt-3 xl:order-none xl:mr-auto xl:flex xl:w-auto xl:flex-row xl:gap-5 xl:pt-0`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap py-2.5 font-medium text-ink-soft transition-colors hover:text-petrol xl:py-0 xl:text-sm"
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
          <a href="#contact" className="btn btn-solid h-10 px-5 text-sm max-md:hidden">
            {t(ui.getInTouch)}
          </a>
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
