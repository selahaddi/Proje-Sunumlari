import { useEffect, useRef, useState, type RefObject } from 'react';

/** Görünen piksel yüksekliği en büyük olan sahne çizilir; diğerleri bekler. */
const visibleHeights = new Map<symbol, number>();
const listeners = new Set<() => void>();
let winner: symbol | null = null;

function report(id: symbol, height: number) {
  if (height > 0) visibleHeights.set(id, height);
  else visibleHeights.delete(id);
  let best: symbol | null = null;
  for (const [key, value] of visibleHeights) if (!best || value > visibleHeights.get(best)!) best = key;
  if (best === winner) return;
  winner = best;
  listeners.forEach((listener) => listener());
}

const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

/**
 * near: sahne yaklaşınca kurulur, iyice uzaklaşınca sökülür ve GPU belleği boşalır.
 * active: aynı anda yalnızca bir sahnede doğrudur.
 */
export function useSceneSlot(ref: RefObject<Element | null>) {
  const id = useRef(Symbol('scene'));
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const key = id.current;
    const update = () => setActive(winner === key);
    listeners.add(update);
    const watch = (rootMargin: string, onChange: (entry: IntersectionObserverEntry) => void, threshold: number[] = [0]) => {
      const observer = new IntersectionObserver((entries) => onChange(entries.at(-1)!), { rootMargin, threshold });
      observer.observe(element);
      return observer;
    };
    const observers = [
      watch('0px', (e) => report(key, e.isIntersecting ? e.intersectionRect.height : 0), THRESHOLDS),
      watch('50% 0px', (e) => e.isIntersecting && setNear(true)),
      watch('150% 0px', (e) => !e.isIntersecting && setNear(false)),
    ];
    return () => {
      observers.forEach((observer) => observer.disconnect());
      listeners.delete(update);
      report(key, 0);
    };
  }, [ref]);

  return { near, active };
}
