import { Header } from './components/Header';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useLang } from './i18n/LangProvider';
import { ui } from './i18n/ui';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Hero } from './sections/hero/Hero';
import { Projects } from './sections/Projects';
import { Research } from './sections/Research';
import { Showcases } from './sections/Showcases';
import { Skills } from './sections/Skills';

export function App() {
  const { t } = useLang();
  useSmoothScroll();
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-petrol focus:px-4 focus:py-2 focus:text-on-petrol"
      >
        {t(ui.skip)}
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <About />
          <Projects />
          <Showcases />
          <Research />
          <Skills />
          <Contact />
        </div>
      </main>
      <footer className="mx-auto max-w-7xl px-4 py-8 text-sm text-ink-soft md:px-8">© 2026 Selahaddin Serttaş</footer>
    </>
  );
}
