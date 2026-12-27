import { useRef, useState } from 'react';
import { slideUrl } from '../data/assets';
import type { Deck } from '../data/types';
import { useLang } from '../i18n/LangProvider';
import { ui } from '../i18n/ui';

/** PDF sunumunun sayfaları; ok tuşları ve kaydırma ile gezilir. */
export function DeckViewer({ deck, name }: { deck: Deck; name: string }) {
  const { t } = useLang();
  const [page, setPage] = useState(1);
  const startX = useRef<number | null>(null);
  const step = (by: number) => setPage((p) => ((p - 1 + by + deck.slideCount) % deck.slideCount) + 1);
  const arrow = 'btn btn-soft px-4 py-2';

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      <img
        src={slideUrl(deck, page)}
        alt={`${name} — ${t(ui.slide)} ${page}`}
        width={1920}
        height={1080}
        className="aspect-video w-full rounded-lg border border-line bg-bench object-contain"
        onTouchStart={(e) => (startX.current = e.touches[0]!.clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0]!.clientX - (startX.current ?? 0);
          if (startX.current !== null && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      />
      <div className="mt-3 flex items-center justify-between gap-4">
        <button type="button" className={arrow} onClick={() => step(-1)} aria-label={t(ui.prevSlide)}>
          <span aria-hidden="true">←</span>
        </button>
        <p className="tabular-nums text-ink-soft" aria-live="polite">
          {page} / {deck.slideCount}
        </p>
        <button type="button" className={arrow} onClick={() => step(1)} aria-label={t(ui.nextSlide)}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
