import type { L10n, ProjectCategory } from '../data/types';

export const ui = {
  skip: { tr: 'İçeriğe geç', en: 'Skip to main content' },
  mainNav: { tr: 'Ana menü', en: 'Main menu' },
  menu: { tr: 'Menü', en: 'Menu' },
  close: { tr: 'Kapat', en: 'Close' },
  toLight: { tr: 'Açık tema', en: 'Light theme' },
  toDark: { tr: 'Koyu tema', en: 'Dark theme' },
  switchLang: { tr: 'Dili İngilizceye çevir', en: 'Switch language to Turkish' },
  explore: { tr: 'Projeleri İncele', en: 'Explore Projects' },
  workTogether: { tr: 'Birlikte Çalışalım', en: 'Work Together' },
  projectsTitle: { tr: 'Canlı ürünler ve AI sistemleri', en: 'Shipped products & AI builds' },
  flagships: { tr: 'Öne Çıkan', en: 'Featured' },
  allOthers: { tr: 'Diğer projeler', en: 'More projects' },
  caseStudy: { tr: 'Detayları İncele', en: 'View Case Study' },
  problem: { tr: 'Problem & Bağlam', en: 'Problem & Context' },
  solution: { tr: 'Çözüm & Mimari', en: 'Solution & Architecture' },
  highlights: { tr: 'Öne Çıkan Özellikler', en: 'Key Highlights' },
  status: { tr: 'Durum & Doğrulama', en: 'Status & Verification' },
  liveDemo: { tr: 'Canlı Demo', en: 'Live Demo' },
  openPdf: { tr: 'PDF sunumunu aç', en: 'Open PDF deck' },
  slide: { tr: 'Slayt', en: 'Slide' },
  prevSlide: { tr: 'Önceki slayt', en: 'Previous slide' },
  nextSlide: { tr: 'Sonraki slayt', en: 'Next slide' },
  slides: { tr: 'Slayt', en: 'Slides' },
  certificates: { tr: 'Sertifikalar & Diller', en: 'Certifications & Languages' },
  readPaper: { tr: 'Yayını Oku', en: 'Read Publication' },
  paper: { tr: 'TJAA Yayını', en: 'TJAA Paper' },
  skillsTitle: { tr: 'Güncel teknoloji yığını', en: 'Current technical stack' },
  showcases: { tr: 'Ek Vitrinler & Arşiv', en: 'Side Showcases & Archive' },
} satisfies Record<string, L10n>;

export const navItems: readonly { id: string; label: L10n }[] = [
  { id: 'about', label: { tr: 'Hakkımda', en: 'About' } },
  { id: 'projects', label: { tr: 'Projeler', en: 'Projects' } },
  { id: 'research', label: { tr: 'Araştırma', en: 'Research' } },
  { id: 'skills', label: { tr: 'Yetenekler', en: 'Skills' } },
  { id: 'contact', label: { tr: 'İletişim', en: 'Contact' } },
];

export const categoryLabels: Record<ProjectCategory, L10n> = {
  products: { tr: 'Ürün & Platformlar', en: 'Products & Platforms' },
  ai: { tr: 'AI & Otomasyon', en: 'AI & Automation' },
  tools: { tr: 'Araçlar & Masaüstü', en: 'Tools & Desktop' },
};
