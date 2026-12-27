/** Kare başına değişen, React durumuna girmeyen paylaşımlı değerler. */
export interface HeroStage {
  progress: number;
  readonly labels: (HTMLElement | null)[];
  readonly lines: (SVGLineElement | null)[];
}

export type HeroMode = 'desktop' | 'mobile' | 'static';

export const createStage = (): HeroStage => ({ progress: 0, labels: [], lines: [] });
