import { lazy, useRef, useState } from 'react';
import { slideUrl } from '../../data/assets';
import type { Deck, L10n } from '../../data/types';
import { useReducedMotion } from '../../hooks/useMediaQuery';
import { useTheme } from '../../hooks/useTheme';
import { useLang } from '../../i18n/LangProvider';
import { ui } from '../../i18n/ui';
import { SceneStage } from '../../three/shared/SceneStage';

const GalleryScene = lazy(() => import('../../three/gallery/GalleryScene'));

/** AutoRaten'in PDF teklifinde kullandığı yerel ayarlar (api/_pdfOffer.js). */
const locales = [
  { code: 'de', locale: 'de-DE', offer: 'Angebotsnummer' },
  { code: 'en', locale: 'en-IE', offer: 'Offer reference' },
  { code: 'fr', locale: 'fr-FR', offer: "Référence de l'offre" },
  { code: 'tr', locale: 'tr-TR', offer: 'Teklif referansı' },
] as const;
const SAMPLE_PRICE = 48900;

const copy = {
  language: { tr: 'Ziyaretçinin dili', en: 'Visitor language' },
  urlTitle: { tr: 'Adres dili seçer', en: 'The URL picks the language' },
  priceTitle: { tr: 'Fiyat dile göre yazılır', en: 'The price follows the locale' },
  sample: { tr: 'örnek fiyat', en: 'sample price' },
  pdfTitle: { tr: 'PDF teklif aynı dilde çıkar', en: 'The PDF quote matches' },
  pdfBody: { tr: 'kapak fotoğrafı ile', en: 'with the cover photo' },
  panelTitle: { tr: 'Ekip /panel üzerinden yönetir', en: 'The team runs it from /panel' },
  panelBody: { tr: 'JWT, RLS ve sürükleyerek sıralama', en: 'JWT, RLS and drag ordering' },
} satisfies Record<string, L10n>;

export function ShowroomGallery({ deck, name }: { deck: Deck; name: string }) {
  const { t } = useLang();
  const { dark } = useTheme();
  const still = useReducedMotion();
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const urls = useRef(Array.from({ length: deck.slideCount }, (_, i) => slideUrl(deck, i + 1))).current;
  const step = (by: number) => setIndex((i) => Math.min(deck.slideCount - 1, Math.max(0, i + by)));
  const arrow = 'rounded-md border border-line bg-panel px-4 py-2 font-medium hover:border-petrol disabled:opacity-40';

  return (
    <div>
      <div
        role="img"
        aria-label={`${name}, ${t(ui.slide)} ${index + 1}`}
        className="touch-pan-y overflow-hidden rounded-xl border border-line"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          const dx = e.clientX - (startX.current ?? e.clientX);
          startX.current = null;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        }}
      >
        <SceneStage
          className="aspect-[4/3] sm:aspect-[2/1] lg:aspect-[2.4/1]"
          fallback={<img src={urls[index]} alt="" className="size-full object-contain" />}
        >
          {() => <GalleryScene urls={urls} index={index} dark={dark} still={still} />}
        </SceneStage>
      </div>
      <div className="mt-3 flex items-center justify-center gap-5">
        <button type="button" className={arrow} disabled={index === 0} onClick={() => step(-1)} aria-label={t(ui.prevSlide)}>
          <span aria-hidden="true">←</span>
        </button>
        <p className="tabular-nums text-ink-soft" aria-live="polite">
          {index + 1} / {deck.slideCount}
        </p>
        <button type="button" className={arrow} disabled={index === deck.slideCount - 1} onClick={() => step(1)} aria-label={t(ui.nextSlide)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

export function QuoteFlow() {
  const { t } = useLang();
  const [selected, setSelected] = useState(0);
  const { code, locale, offer } = locales[selected]!;
  const price = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 }).format(SAMPLE_PRICE);
  const steps = [
    { title: copy.urlTitle, value: `?lang=${code}`, note: null },
    { title: copy.priceTitle, value: price, note: copy.sample },
    { title: copy.pdfTitle, value: offer, note: copy.pdfBody },
    { title: copy.panelTitle, value: '/panel', note: copy.panelBody },
  ];
  return (
    <div>
      <div role="group" aria-label={t(copy.language)} className="flex flex-wrap items-center gap-2">
        <span className="mr-2 font-medium">{t(copy.language)}</span>
        {locales.map((l, i) => (
          <button
            key={l.code}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className="rounded-md border border-line px-3 py-2 font-mono text-sm uppercase hover:border-petrol aria-pressed:border-petrol aria-pressed:bg-petrol aria-pressed:text-on-petrol"
          >
            {l.code}
          </button>
        ))}
      </div>
      <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.title.en} className="relative border-t-2 border-petrol pt-4">
            <span aria-hidden="true" className="absolute -top-[7px] left-0 size-3 rounded-full bg-petrol" />
            <p className="font-medium">{t(s.title)}</p>
            <p lang={code} className="mt-2 font-mono text-lg">
              {s.value}
            </p>
            {s.note && <p className="text-sm text-ink-soft">{t(s.note)}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
