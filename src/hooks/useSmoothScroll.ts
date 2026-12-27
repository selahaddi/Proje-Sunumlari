import 'lenis/dist/lenis.css';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { useReducedMotion } from './useMediaQuery';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Lenis ile ScrollTrigger'ı aynı saatte (gsap.ticker) çalıştırır. */
export function useSmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    // Üst menü payını CSS'teki scroll-padding-top verir.
    const lenis = new Lenis({ anchors: true });
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [reduced]);
}
