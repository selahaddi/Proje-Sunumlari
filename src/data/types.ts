export type Lang = 'tr' | 'en';
export type L10n = Readonly<Record<Lang, string>>;

export type ProjectCategory = 'products' | 'ai' | 'tools';

export interface CaseStudy {
  readonly problem: string;
  readonly solution: string;
  readonly highlights: readonly string[];
  readonly status: string;
}

export interface Deck {
  readonly assetKey: string;
  readonly slideCount: number;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly category: ProjectCategory;
  readonly featured: boolean;
  readonly liveUrl?: string;
  /** Slaytlar ve PDF aynı adı paylaşır; sunumu olmayan projede yoktur. */
  readonly deck?: Deck;
  readonly badge: L10n;
  readonly title: L10n;
  readonly summary: L10n;
  readonly tags: readonly L10n[];
  readonly caseStudy: Readonly<Record<Lang, CaseStudy>>;
}
