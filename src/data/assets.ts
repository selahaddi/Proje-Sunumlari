import type { Deck } from './types';

export const slideUrl = (deck: Deck, page: number) =>
  `/project_slides/${encodeURIComponent(deck.assetKey)}/page_${page}.webp`;

export const pdfUrl = (deck: Deck) =>
  `/${encodeURIComponent('Slaytlar ve açıklamalar')}/${encodeURIComponent(deck.assetKey)}.pdf`;
