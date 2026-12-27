import type { L10n } from './types';

const same = (text: string): L10n => ({ tr: text, en: text });

export const profile = {
  firstName: 'Selahaddin',
  lastName: 'Serttaş',
  role: {
    tr: 'Yapay Zekâ & Ürün Mühendisi · Astronom — Türkiye',
    en: 'AI & Product Engineer · Astronomer — Turkey',
  },
  documentTitle: {
    tr: 'Selahaddin Serttaş — Yapay Zekâ & Ürün Mühendisi | Astronom',
    en: 'Selahaddin Serttaş — AI & Product Engineer | Astronomer',
  },
  intro: {
    tr: 'Deterministik mühendislik ile yapay zekâyı birleştirerek **uçtan uca web, masaüstü ve otonom iş akışı** ürünleri geliştiriyorum.',
    en: 'I combine deterministic engineering with AI to ship **end-to-end web, desktop, and autonomous workflow** products.',
  },
} as const;

export const contact = {
  email: 'serttas2001@gmail.com',
  phone: '+90 545 234 05 02',
  phoneHref: 'tel:+905452340502',
  linkedin: 'https://www.linkedin.com/in/selahaddin-sertta%C5%9F-14a99a1aa/',
  github: 'https://github.com/selahaddi',
} as const;

export const contactCopy = {
  title: { tr: 'Birlikte *çalışan* bir ürün inşa edelim.', en: "Let's build something *useful.*" },
  body: {
    tr: 'Yapay zekâ otomasyon projeleri, web/masaüstü ürün geliştirme, Tezgahta pilot atölye denemeleri ve iş birlikleri için ulaşabilirsiniz.',
    en: 'Available for AI automation projects, web/desktop product builds, Tezgahta workshop pilots, and technical collaborations.',
  },
} satisfies Record<string, L10n>;

export const stats: readonly { value: number; label: L10n }[] = [
  { value: 16, label: { tr: 'Proje', en: 'Projects' } },
  { value: 4, label: { tr: 'Sertifika', en: 'Certifications' } },
  { value: 1, label: { tr: 'Hakemli Yayın', en: 'Peer-Reviewed Paper' } },
];

export const coreStack: readonly string[] = [
  'Python',
  'TypeScript',
  'React & Next.js',
  'Three.js / R3F',
  'Rust / WASM',
  'Tauri',
  'Go / Golang',
  'Supabase & PostgreSQL',
  'n8n Automation',
  'Vision AI & RAG',
  'Astronomical Data',
];

export const about = {
  title: { tr: 'Analiz, Mühendislik ve *Ürün Disiplini*', en: 'Analysis, Engineering & *Product Craft*' },
  paragraphs: [
    {
      tr: 'Astronomi ve Uzay Bilimleri geçmişimden gelen yüksek hassasiyetli veri analizi disiplinini yazılım ve yapay zekâ ürünü geliştirmeye taşıyorum. React, TypeScript, Next.js, Python ve Rust/WASM ile fikirden canlıya çıkan web ve masaüstü uygulamalar geliştiriyor; büyük dil modellerini deterministik doğrulama kurallarıyla güvenilir hâle getiriyorum.',
      en: 'I bring the precision data-analysis discipline of my Astronomy and Space Sciences background into building software and AI products. Using React, TypeScript, Next.js, Python, and Rust/WASM, I ship end-to-end web and desktop apps—pairing LLMs with deterministic validation so outputs stay trustworthy.',
    },
    {
      tr: 'Odak noktam gerçek iş süreçlerini sadeleştiren araçlar: mobilya atölyeleri için parametrik CAD/CAM, Avrupa pazarına dönük çok dilli dijital vitrinler, multi-tenant SaaS yapıları ve n8n tabanlı otonom operasyon akışları.',
      en: 'I focus on tools that simplify real operations: parametric CAD/CAM for furniture workshops, multilingual digital storefronts for European markets, multi-tenant SaaS platforms, and autonomous n8n workflows.',
    },
  ],
} satisfies { title: L10n; paragraphs: readonly L10n[] };

export const services: readonly { title: L10n; body: L10n }[] = [
  {
    title: { tr: 'Uçtan Uca Ürün Geliştirme', en: 'End-to-End Product Engineering' },
    body: {
      tr: 'Arayüz, veritabanı, yönetim paneli, lisanslama ve masaüstü dağıtımı dâhil canlıya çıkan web/Tauri uygulamaları.',
      en: 'Production web and Tauri desktop applications covering UI, databases, admin panels, licensing, and deployment.',
    },
  },
  {
    title: { tr: 'AI & İş Akışı Otomasyonu', en: 'AI & Workflow Automation' },
    body: {
      tr: 'n8n, webhook, PDF üretimi, e-posta/Telegram takibi ve LLM araç çağırma ile tekrar eden süreçleri otomatize etme.',
      en: 'Automating repetitive workflows with n8n, webhooks, PDF generation, email/Telegram alerts, and tool-calling LLMs.',
    },
  },
  {
    title: { tr: 'Veri, RAG & Doküman Sistemleri', en: 'Data, RAG & Document Systems' },
    body: {
      tr: 'Özel kurumsal doküman arama (RAG), OCR veri çıkarma, bilimsel zaman serisi analizi ve çevrimdışı Python araçları.',
      en: 'Private document search (RAG), OCR extraction pipelines, scientific time-series analysis, and offline Python utilities.',
    },
  },
];

export const certificates: readonly { icon: string; title: L10n; detail: L10n }[] = [
  { icon: '🏆', title: same('Microsoft Certified Software Developer'), detail: same('C# · SQL · ASP.NET · 2021') },
  {
    icon: '🧠',
    title: same('Machine Learning Workshop'),
    detail: { tr: 'BTK Akademi — 48 saat — 2023', en: 'BTK Akademi — 48 hours — 2023' },
  },
  { icon: '🐍', title: same('Python Programming Certificate'), detail: same('MEB Vektörel Group — 2021') },
  {
    icon: '📜',
    title: { tr: '.NET Yazılım Uzmanlığı', en: '.NET Software Expertise' },
    detail: { tr: 'THK University — 200 saat — 2021', en: 'THK University — 200 hours — 2021' },
  },
];

export const languages: readonly L10n[] = [
  { tr: 'Türkçe · Ana Dil', en: 'Turkish · Native' },
  { tr: 'İngilizce · B1', en: 'English · B1' },
];

export const research = {
  title: { tr: 'Yeni *dünyalar* keşfediyorum', en: 'Hunting *worlds*' },
  body: {
    tr: "TÜBİTAK tarafından desteklenen araştırmamda NASA'nın TESS uydusundan elde edilen verileri işleyerek 33 aday ötegezegenin yörünge dinamiklerini inceledim. Python ile MCMC (Markov Chain Monte Carlo) optimizasyonu ve istatistiksel frekans analizleri uygulayarak geçiş zamanı sapmalarını (O-C) modelledim. Bu çalışma, büyük veri işleme ve matematiksel doğrulama yaklaşımımın temelini oluşturuyor.",
    en: 'In my TÜBİTAK-supported research, I processed NASA TESS satellite observations to investigate the orbital dynamics of 33 exoplanet candidates. Using Python MCMC (Markov Chain Monte Carlo) optimization and statistical frequency analysis, I modeled transit timing variations (O-C). That rigor underpins how I approach data systems and software verification today.',
  },
  paperTitle: { tr: 'Çift Yıldızlarda Ötegezegen O-C Analizi', en: 'Exoplanet O-C Analysis in Binary Stars' },
  paperMeta: same('TÜBİTAK 2209-A · 2023–2024 · TJAA Journal'),
  paperBody: {
    tr: 'Çift yıldız sistemlerindeki 33 aday ötegezegenin ışık eğrileri üzerinde gerçekleştirilen analiz.',
    en: 'Light-curve analysis of 33 candidate exoplanets in binary star systems.',
  },
  /** FAZ 2'deki ışık eğrisi sahnesinin eksen metinleri. */
  chartTitle: { tr: 'Geçiş Zamanı (Transit) Işık Eğrisi', en: 'Transit Light Curve' },
  chartX: { tr: 'Zaman / Evre', en: 'Time / Phase' },
  chartY: { tr: 'Göreceli Akı', en: 'Relative Flux' },
} satisfies Record<string, L10n>;

export const paperUrl = 'https://dergipark.org.tr/tr/pub/tjaa/article/1592945';

export const skillGroups: readonly { title: L10n; items: readonly L10n[] }[] = [
  {
    title: { tr: 'Diller', en: 'Languages' },
    items: ['TypeScript & JavaScript', 'Python', 'Rust (WASM)', 'Go / Golang', 'C# · SQL'].map(same),
  },
  {
    title: { tr: 'Arayüz & Masaüstü', en: 'Frontend & Desktop' },
    items: ['React & Next.js', 'Tailwind CSS', 'Three.js / React Three Fiber', 'Tauri (Windows)', 'Vite & Framer Motion'].map(same),
  },
  {
    title: { tr: 'AI & Otomasyon', en: 'AI & Automation' },
    items: [
      same('Gemini & OpenAI API'),
      { tr: 'n8n İş Akışları', en: 'n8n Workflows' },
      { tr: 'RAG & Vektör Veritabanı', en: 'RAG & Vector Databases' },
      same('OCR & Vision AI'),
      same('Playwright & Piper TTS'),
    ],
  },
  {
    title: { tr: 'Veri, Sunucu & Bilim', en: 'Backend, Data & Science' },
    items: [
      same('Supabase / PostgreSQL'),
      same('Neon Postgres & SQLite'),
      same('Express & Vercel Serverless'),
      { tr: 'TESS & O-C Analizi', en: 'TESS & O-C Analysis' },
      { tr: 'MCMC Modelleme', en: 'MCMC Modeling' },
    ],
  },
];

export const showcases: readonly { name: L10n; body: L10n; href: string; external: boolean }[] = [
  {
    name: same('Space Wall'),
    body: {
      tr: '**Space Wall** (uzay ve masaüstü duvar kağıdı vitrini) canlı yayındadır.',
      en: '**Space Wall** (space and desktop wallpaper showcase) is live.',
    },
    href: 'https://wwallspacee.vercel.app/',
    external: true,
  },
  {
    name: { tr: 'AI Bülten Arşivi', en: 'AI News Archive' },
    body: {
      tr: "**AI Bülten** ise Temmuz 2026'ya kadar otomatik derlenmiş yapay zekâ haber arşividir.",
      en: '**AI News** preserves an automated AI news archive up through July 2026.',
    },
    href: '/ai-bulten.html',
    external: false,
  },
];
