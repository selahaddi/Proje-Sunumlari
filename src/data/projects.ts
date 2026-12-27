import type { Project } from './types';

/**
 * Metinlerde yalnızca iki satır içi işaret kullanılır: `kod` ve **kalın** (bkz. components/RichText).
 * deck.assetKey, public/project_slides klasörünün ve PDF dosyasının adıdır; yayındaki adresler buna bağlıdır.
 */
export const projects: readonly Project[] = [
  {
    id: 'tezgahta',
    name: 'Tezgahta',
    category: 'products',
    featured: true,
    liveUrl: 'https://marangoz-theta.vercel.app',
    deck: { assetKey: 'Tezgahta_Proje_Detayi', slideCount: 8 },
    badge: { tr: 'Beta · Canlı Demo', en: 'Beta · Live Demo' },
    title: {
      tr: 'Tezgahta: Yapay Zekâ Destekli Mobilya CAD/CAM ve CNC Platformu',
      en: 'Tezgahta: AI-Assisted Parametric Furniture CAD/CAM & CNC Platform',
    },
    summary: {
      tr: 'Doğal Türkçe veya el çiziminden 3B mobilya tasarlayan; kesim listesi, plaka yerleşimi (nesting), teklif ve 4 endüstriyel CNC biçimini (.nc, .dxf, .mpr, .cix) deterministik motorla üreten web ve Windows masaüstü platformu.',
      en: 'A web and Windows desktop platform that turns Turkish prompts or hand sketches into 3D furniture models, cut lists, guillotine nesting plans, client quotes, and 4 industrial CNC formats (.nc, .dxf, .mpr, .cix) via a deterministic engine.',
    },
    tags: [
      { tr: 'React & TypeScript', en: 'React & TypeScript' },
      { tr: 'Three.js / R3F', en: 'Three.js / R3F' },
      { tr: 'Rust / WASM & Tauri', en: 'Rust / WASM & Tauri' },
      { tr: '4 CNC Biçimi', en: '4 CNC Formats' },
      { tr: '31 Araçlı AI', en: '31-Tool AI' },
    ],
    caseStudy: {
      tr: {
        problem: 'Özel ölçü çalışan mobilya atölyelerinde müşteri ölçüsü her değiştiğinde kesim listesi, kenar bandı düşümü, delik hesabı ve fiyat teklifi baştan hazırlanıyor; genel amaçlı dil modelleri ise milimetre ve G-Code üretiminde güvenilmez sonuçlar veriyor.',
        solution: 'Yapay zekâ yalnızca dili ve el çizimini anlayıp 31 araçlı sözleşme üzerinden işlem çağırıyor. Tüm parça ölçüleri, PVC bant düşümleri, Sistem 32 delikleri, sehim hesabı ve CNC çıktıları deterministik TypeScript motoru ile tek kaynak Rust/WASM (`cnc-core`) çekirdeğinde üretiliyor.',
        highlights: [
          '8 kategoride 210 hazır şablon; 2 duvarlı L ve 3 duvarlı U oda planları, kapı/pencere/petek/priz açıklıkları.',
          'İç içe göz ağacı (`LayoutNode`), serbest 2B konturlar (oval, kemer, yay), boydan sürgü, lambri ve evye altı modülleri.',
          'Bağımsız birleşim denetimi (`jointAudit.ts`), kapak açılma ve çekmece yolu kontrolleri; kırmızı engel varken CNC çıktısı kilitlenir.',
          'Giyotin plaka yerleşimi, QR kodlu parça etiketleri, barkod uyumlu Atölye Terminali, adım adım resimli montaj kitapçığı ve maliyeti gizleyen müşteri teklifi.',
          'Tauri ile Windows masaüstü uygulaması, Neon Postgres imzalı lisans (2 cihaz, 30 gün çevrimdışı) ve anahtarsız çevrimdışı kural motoru.',
        ],
        status: '692/692 web testi ve 8/8 Rust testi geçiyor; 210 şablon / 24.956 CNC dosyası otomatik geri okuma ve sınır testinden geçti. **Not:** Gerçek CNC tezgâhında deneme kesimi henüz yapılmadı; üretim öncesi deneme kesimi için arayüzde beta uyarısı gösterilir.',
      },
      en: {
        problem: 'In custom furniture workshops, every dimension change forces staff to redo cut lists, edge-banding deductions, drill holes, and quotes manually—while raw LLMs cannot be trusted to invent millimeter-accurate coordinates or G-Code.',
        solution: 'The AI layer acts strictly as a semantic orchestrator over a 31-tool contract. Every panel dimension, PVC banding deduction, System 32 drill coordinate, shelf sag calculation, and CNC file is computed deterministically by TypeScript and a single-source Rust/WASM core (`cnc-core`).',
        highlights: [
          '210 ready templates across 8 categories, supporting L/U multi-wall room layouts with door, window, radiator, and socket openings.',
          'Nested cell trees (`LayoutNode`), freeform 2D contours (oval, arch, arc), full-height sliding doors, slat wall panels, and sink bases.',
          'Independent joint audit (`jointAudit.ts`), door swing and drawer pull collision checks; blocking errors lock CNC and PDF exports.',
          'Guillotine sheet nesting, QR part labels, barcode-ready workshop terminal, step-by-step illustrated assembly manual, and cost-hidden client quotes.',
          'Tauri Windows desktop app, Neon Postgres signed lease licensing (2 devices, 30-day offline), plus a keyless offline Turkish rule engine.',
        ],
        status: '692/692 web tests and 8/8 Rust tests pass; 210 templates / 24,956 CNC files pass automated read-back and bounds checks. **Note:** Real CNC machine trial cuts have not yet been performed; the app displays a beta notice prior to cutting.',
      },
    },
  },
  {
    id: 'karede',
    name: 'Karede',
    category: 'ai',
    featured: true,
    badge: { tr: 'Yüz Tanıma SaaS', en: 'Face Recognition SaaS' },
    title: {
      tr: 'Karede: Etkinlik Fotoğraflarında Selfie ile Arama Platformu',
      en: 'Karede: Selfie Search for Event Photos',
    },
    summary: {
      tr: 'Düğün ve etkinlik fotoğrafçıları için yüz tanıma platformu. Misafir bir selfie yükler, sistem etkinliğin bütün fotoğrafları arasından onun bulunduğu kareleri getirir; stüdyo galeriyi, filigranı ve siparişleri tek panelden yönetir.',
      en: 'A face recognition platform for wedding and event photographers. A guest uploads a selfie and gets back every frame they appear in, while the studio manages the gallery, watermarks, and orders from one panel.',
    },
    tags: [
      { tr: 'Python & FastAPI', en: 'Python & FastAPI' },
      { tr: 'InsightFace / ONNX', en: 'InsightFace / ONNX' },
      { tr: 'pgvector & Supabase', en: 'pgvector & Supabase' },
      { tr: 'DBSCAN Kümeleme', en: 'DBSCAN Clustering' },
      { tr: 'Google Cloud Run', en: 'Google Cloud Run' },
    ],
    caseStudy: {
      tr: {
        problem: 'Bir etkinlikten yüzlerce fotoğraf çıkıyor; misafirler kendi karelerini tek tek arıyor, stüdyolar da kimin hangi fotoğrafı istediğini mesajlarla takip ediyor.',
        solution: 'Arka plandaki işçi her yüzü InsightFace (`buffalo_s`) ile 512 boyutlu bir vektöre çevirip kişilere göre kümeliyor. Misafirin selfie\'si aynı uzaya taşınıyor ve FastAPI servisi eşleşmeleri `pgvector` üzerinde kosinüs benzerliğiyle buluyor.',
        highlights: [
          'Kademeli kümeleme: yeni yüzler önce mevcut kişilerin küme merkezleriyle karşılaştırılıyor, eşleşmeyenler `DBSCAN` ile yeni kişilere ayrılıyor; bütün etkinlik baştan işlenmiyor.',
          'Üç arama biçimi: yalnızca ben, gruptan herhangi biri veya herkesin birlikte olduğu kareler.',
          'Küçük, belirsiz ve bulanık yüzler kümelemeye girmeden eleniyor (en az 50 piksel, 0,70 tespit skoru).',
          'Fotoğraflar tarayıcıda 1920 piksele küçültülerek yükleniyor; filigran orijinal dosyaya işlenmeden, görüntüleme sırasında ekleniyor.',
          'Stüdyo paneli: etkinlik yönetimi, QR ile paylaşım, sepet ve sipariş takibi; 30 günü geçen etkinlikler için temizlik betiği.',
        ],
        status: 'Misafir uygulaması ve stüdyo paneli Vercel\'de yayında, yapay zekâ servisleri Google Cloud Run üzerinde çalışacak şekilde kurulu. Misafir tarafı stüdyonun paylaştığı etkinlik bağlantısıyla açılıyor.',
      },
      en: {
        problem: 'A single event produces hundreds of photos. Guests scroll through all of them to find their own, and studios track who wants which photo over chat messages.',
        solution: 'A background worker turns every face into a 512-dimensional vector with InsightFace (`buffalo_s`) and clusters them by person. The guest\'s selfie is mapped into the same space, and a FastAPI service finds matches by cosine similarity in `pgvector`.',
        highlights: [
          'Incremental clustering: new faces are compared with existing cluster centers first, and only the leftovers go through `DBSCAN`, so the whole event is never reprocessed.',
          'Three search modes: just me, anyone in the group, or only frames with everyone together.',
          'Small, uncertain, and blurry faces are filtered out before clustering (at least 50 pixels, 0.70 detection score).',
          'Photos are downscaled to 1920 pixels in the browser before upload, and watermarks are applied at display time without touching the original file.',
          'Studio panel with event management, QR sharing, cart and order tracking, plus a cleanup script for events older than 30 days.',
        ],
        status: 'The guest app and studio panel are live on Vercel, with the AI services set up to run on Google Cloud Run. The guest side opens through an event link shared by the studio.',
      },
    },
  },
  {
    id: 'rag-python',
    name: 'Rag Python',
    category: 'ai',
    featured: true,
    deck: { assetKey: 'Rag_Python_Proje_Detayi', slideCount: 10 },
    badge: { tr: 'AI Altyapısı', en: 'AI Infrastructure' },
    title: {
      tr: 'Rag Python: Kurumsal Doküman Arama ve RAG Asistan Altyapısı',
      en: 'Rag Python: Enterprise Document Search & RAG Assistant Infrastructure',
    },
    summary: {
      tr: 'İK, hukuk, teknik destek ve yönetim ekiplerinin özel PDF ve kılavuzlarını vektör veritabanına indeksleyerek n8n üzerindeki yapay zekâ ajanlarıyla kaynak dokümanlara dayalı, yapılandırılmış JSON yanıtlar üreten modüler RAG altyapısı.',
      en: 'A modular RAG pipeline that indexes private corporate PDFs and manuals into vector databases so n8n-orchestrated AI agents can deliver source-grounded answers in structured JSON for HR, legal, support, and leadership teams.',
    },
    tags: [
      { tr: 'Python', en: 'Python' },
      { tr: 'Vektör Veritabanı', en: 'Vector Database' },
      { tr: 'n8n Orkestrasyon', en: 'n8n Orchestration' },
      { tr: 'Semantic Search', en: 'Semantic Search' },
      { tr: 'Structured JSON', en: 'Structured JSON' },
    ],
    caseStudy: {
      tr: {
        problem: 'Kurum içi politika, sözleşme ve teknik kılavuzlar dağınık PDF\'lerde durduğu için ekipler aradığı bilgiye geç ulaşıyor; genel sohbet botları ise kurum verisini bilmediğinden uydurma yanıtlar verebiliyor.',
        solution: 'Dokümanları akıllı parçalama (chunking) ile vektör veritabanına kaydeden Python hattı ile rol tabanlı n8n yapay zekâ ajanları birleştirildi. Ajanlar yalnızca eşleşen kaynak bağlamını kullanarak yanıt üretiyor.',
        highlights: [
          'Departmana göre uyarlanabilen akıllı metin parçalama ve sürekli veri yükleme hattı.',
          'Kelime eşleşmesi yerine anlamsal (semantic) arama ile farklı ifadelerle sorulan soruları yakalama.',
          'Rol tabanlı LLM istemleri ve entegrasyona hazır yapılandırılmış JSON çıktısı.',
          'Kaynak doküman sınırına bağlı yanıt üretimiyle halüsinasyon riskini belirgin biçimde azaltma.',
        ],
        status: 'Farklı departman senaryolarında (İK, hukuk, teknik destek) tek altyapı üzerinden uyarlanabilir mimari.',
      },
      en: {
        problem: 'Company policies, legal documents, and technical manuals live in scattered PDFs, slowing teams down—while generic chatbots lack private context and can fabricate answers.',
        solution: 'Paired a Python ingestion and smart chunking pipeline into vector storage with role-based AI agents orchestrated in n8n, grounding responses strictly in retrieved document context.',
        highlights: [
          'Department-agnostic ingestion pipeline with semantic chunking.',
          'Vector-based semantic search that handles paraphrased employee questions.',
          'Role-specific LLM prompts returning structured JSON ready for downstream integrations.',
          'Context-grounded retrieval designed to substantially curb hallucination risk.',
        ],
        status: 'Reusable architecture adaptable across HR, legal, technical support, and management knowledge bases.',
      },
    },
  },
  {
    id: 'autoraten',
    name: 'AutoRaten',
    category: 'products',
    featured: true,
    liveUrl: 'https://cargalleryprofi.vercel.app',
    deck: { assetKey: 'CarGallery_Proje_Detayi', slideCount: 8 },
    badge: { tr: 'Güncellendi · Canlı', en: 'Updated · Live' },
    title: {
      tr: 'AutoRaten (CarGallery): 4 Dilli Lüks Dijital Otomobil Showroom\'u ve Finansman Platformu',
      en: 'AutoRaten (CarGallery): 4-Language Luxury Digital Car Showroom & Financing Platform',
    },
    summary: {
      tr: 'Almanya merkezli, Avrupa geneline hitap eden 4 dilli (DE · EN · FR · TR) dijital showroom: 277 karelik scroll video açılışı, Quiet Luxury Atelier tasarımı, Sergi/Katalog görünümü, canlı /panel yönetimi ve kapak fotoğraflı PDF teklif otomasyonu.',
      en: 'A Germany-based, Europe-facing 4-language (DE · EN · FR · TR) luxury showroom featuring a 277-frame scroll-video hero, Quiet Luxury Atelier design, Exhibition/Catalog views, live /panel management, and cover-photo PDF quote delivery.',
    },
    tags: [
      { tr: 'React & Vite', en: 'React & Vite' },
      { tr: 'Supabase & Vercel', en: 'Supabase & Vercel' },
      { tr: 'DE · EN · FR · TR', en: 'DE · EN · FR · TR' },
      { tr: 'PDF Otomasyonu', en: 'PDF Automation' },
      { tr: 'Canlı /panel', en: 'Live /panel' },
    ],
    caseStudy: {
      tr: {
        problem: 'İlk prototip (Dortmund Fleet Finance) yalnızca statik galeri hissi veriyor, 3 dille sınırlı kalıyor ve canlı ortamda güvenli bir yönetim paneli ile Avrupa pazarına uygun yasal/SEO altyapısı sunmuyordu.',
        solution: 'Marka kimliği AutoRaten olarak yenilendi; arayüz Quiet Luxury Atelier diline taşındı. Vitrin ve yönetim paneli (/panel) ayrı Vite giriş noktalarıyla derlenerek Supabase + Vercel üzerinde yayına alındı ve 4 dilli önbellekli çeviri ile kurumsal PDF motoru kuruldu.',
        highlights: [
          '277 karelik kademeli ön yüklemeli (progressive batch loading) scroll video açılışı ve `prefers-reduced-motion` desteği.',
          'Katalog ile yatay müze yürüyüşü sunan Sergi (Exhibition) görünümü; Gündüz/Gece atölye modu, müze spot ışığı, özel imleç ve Web Audio API ses motoru.',
          'Varsayılan Almanca olmak üzere DE · EN · FR · TR desteği, `?lang=xx` URL seçimi, dile duyarlı Euro biçimlendirmesi ve önbellekli otomatik çeviri.',
          'Ayrı `/panel` yönetim uygulaması (JWT, RLS, `@dnd-kit` sıralama, Supabase Storage); yerelde Express 5 + SQLite ve SSE canlı bildirim.',
          '4 dilli araç kapak fotoğraflı PDF teklif (`PDFKit` + SSRF koruması + hız sınırı + bot tuzağı), `hreflang`, `schema.org Car` ve Impressum/Datenschutz sayfaları.',
        ],
        status: 'Önceki prototipe göre marka, 4 dil, canlı /panel dağıtımı, ses/spot atmosferi, Services sayfası ve güvenlik/SEO katmanları baştan yenilendi.',
      },
      en: {
        problem: 'The earlier prototype (Dortmund Fleet Finance) felt generic, supported only 3 languages, and lacked a live secured admin app along with European SEO and legal structure.',
        solution: 'Rebranded as AutoRaten and redesigned around a Quiet Luxury Atelier aesthetic. The storefront and admin panel (/panel) compile as separate Vite entry points deployed on Vercel + Supabase, backed by a 4-language cached translation pipeline and cover-photo PDF generator.',
        highlights: [
          '277-frame progressive-loading scroll-video hero with sparse keyframe preloading and `prefers-reduced-motion` fallback.',
          'Toggle between Catalog and horizontal museum-walk Exhibition view; Day/Night atelier lighting with cursor spotlight, custom cursor, and Web Audio API sound engine.',
          'German-default DE · EN · FR · TR localization with `?lang=xx` routing, locale-aware Euro formatting, and cached auto-translation.',
          'Standalone `/panel` admin app (JWT, RLS, `@dnd-kit` ordering, Supabase Storage) alongside local Express 5 + SQLite + SSE realtime mode.',
          '4-language cover-photo PDF quotes (`PDFKit`, SSRF protection, rate limiting, honeypot), `hreflang`, `schema.org Car`, and Impressum/Datenschutz pages.',
        ],
        status: 'Full evolution over the original prototype across branding, 4-language support, live /panel deployment, interactive atmosphere, Services page, and security/SEO hardening.',
      },
    },
  },
  {
    id: 'davetiye',
    name: 'Davetiye',
    category: 'products',
    featured: false,
    deck: { assetKey: 'Davetiye_Proje_Detayi', slideCount: 8 },
    badge: { tr: 'SaaS Platformu', en: 'SaaS Platform' },
    title: {
      tr: 'Davetiye: Çok Kiracılı (Multi-Tenant) Dijital Düğün Davetiye Platformu',
      en: 'Davetiye: Multi-Tenant Digital Wedding Invitation Platform',
    },
    summary: {
      tr: 'Tek Next.js + Supabase altyapısından alt alan adı veya URL yoluyla 7 tema × 4 varyant (28 şablon) sunan; canlı LCV, Spotify şarkı isteği, QR fotoğraf duvarı ve dijital takı modüllerini barındıran SaaS platformu.',
      en: 'A multi-tenant SaaS serving 7 themes × 4 variants (28 templates) from a single Next.js + Supabase deployment via subdomains or path URLs, with live RSVP, Spotify song requests, QR photo walls, and digital gift lists.',
    },
    tags: [
      { tr: 'Next.js App Router', en: 'Next.js App Router' },
      { tr: 'Edge Middleware', en: 'Edge Middleware' },
      { tr: 'Supabase PostgreSQL', en: 'Supabase PostgreSQL' },
      { tr: '7 Tema · 28 Şablon', en: '7 Themes · 28 Templates' },
    ],
    caseStudy: {
      tr: {
        problem: 'Her çift için ayrı web sitesi kurup yayınlamak hem bakım maliyetini yükseltiyor hem de tema/paket yönetimini yavaşlatıyordu.',
        solution: 'Next.js Edge Middleware (`NextResponse.rewrite`) ile ziyaretçinin URL\'sini değiştirmeden Supabase `couples` kaydına göre doğru tema ve özellik paketini sunan merkezi bir multi-tenant mimari kuruldu.',
        highlights: [
          'Earth & Air, Coastal Serenity, Neo-Urban Kinetic, Terracotta & Olive, Midnight & Gild ve Bohemian Rhapsody dâhil 7 özgün tasarım teması (28 hazır şablon).',
          '3 kademeli paket yapısı: Başlangıç (Takvim `.ics` & harita), Orta (Canlı LCV, WhatsApp, Spotify şarkı isteği) ve İleri (QR fotoğraf duvarı, stüdyo galeri, IBAN kopyalama & hediye listesi).',
          'Şifre korumalı yönetici panelinden Türkçe karakterleri ASCII\'ye çeviren URL oluşturma ve tek tıkla yayına alma.',
        ],
        status: 'Tek kod tabanında 28 şablon-paket kombinasyonu Vercel wildcard hosting üzerinde dinamik olarak yönlendiriliyor.',
      },
      en: {
        problem: 'Spinning up and maintaining a separate deployment for every couple created unnecessary operational overhead and slowed template updates.',
        solution: 'Built a centralized multi-tenant architecture using Next.js Edge Middleware (`NextResponse.rewrite`) to transparently serve the right theme and feature tier from Supabase `couples` records without altering the guest\'s URL.',
        highlights: [
          '7 distinct themes across 4 variants (28 templates), including Earth & Air, Coastal Serenity, Neo-Urban Kinetic, Terracotta & Olive, Midnight & Gild, and Bohemian Rhapsody.',
          '3 modular tiers: Starter (`.ics` calendar & maps), Standard (live RSVP, WhatsApp, Spotify song requests), and Premium (QR photo wall, studio gallery, IBAN copy & gift registry).',
          'Password-protected admin panel with automatic Turkish-to-ASCII slug conversion and instant publishing.',
        ],
        status: 'All 28 theme-tier combinations run dynamically from a single Vercel codebase using wildcard subdomain and path routing.',
      },
    },
  },
  {
    id: 'flystory',
    name: 'FlyStory',
    category: 'products',
    featured: false,
    deck: { assetKey: 'FlyStory_Proje_Detayi', slideCount: 10 },
    badge: { tr: 'Full-Stack Web', en: 'Full-Stack Web' },
    title: {
      tr: 'FlyStory: Havacılık Keşif ve Telemetri Platformu',
      en: 'FlyStory: Aviation Discovery & Telemetry Platform',
    },
    summary: {
      tr: 'Uçak modellerini, teknik özellikleri ve canlı telemetri simülasyonunu Go (Golang) arka yüzü ile React + Tailwind CSS v4 ön yüzünde buluşturan görsel odaklı havacılık platformu.',
      en: 'A visually driven aviation platform pairing a high-performance Go (Golang) backend with a React and Tailwind CSS v4 frontend to explore aircraft specs and real-time telemetry simulations.',
    },
    tags: [
      { tr: 'Go / Golang', en: 'Go / Golang' },
      { tr: 'React & Vite', en: 'React & Vite' },
      { tr: 'Tailwind CSS v4', en: 'Tailwind CSS v4' },
      { tr: 'Framer Motion', en: 'Framer Motion' },
      { tr: 'Command Palette', en: 'Command Palette' },
    ],
    caseStudy: {
      tr: {
        problem: 'Havacılık meraklıları için uçak teknik verileri ve uçuş bağlamı çoğu zaman eski, ağır ve dağınık kaynaklarda sunuluyor.',
        solution: 'Hızlı veri servisi için Go tabanlı bir arka yüz ve komut paletli (Command Palette), akıcı animasyonlu modern bir React arayüzü tasarlandı.',
        highlights: [
          'İrtifa, hız ve koordinat bilgilerini gösteren gerçek zamanlı telemetri simülasyonu.',
          'Uçuş numaralarından uçak modelini tahmin eden akıllı arama ve dış API entegrasyonu.',
          'Hızlı gezinme için klavye odaklı komut paleti ve akıcı arayüz geçişleri.',
        ],
        status: 'Go API ve modern React/Tailwind v4 ön yüzü uçtan uca entegre edildi.',
      },
      en: {
        problem: 'Aircraft specifications and flight context are often scattered across dated, cluttered aviation websites.',
        solution: 'Engineered a fast Go backend paired with a crisp React and Tailwind CSS v4 interface centered around quick discovery and visual storytelling.',
        highlights: [
          'Real-time simulation of altitude, speed, and coordinate telemetry.',
          'Smart search predicting aircraft models from flight numbers with external API integration.',
          'Keyboard-first command palette and fluid Framer Motion transitions.',
        ],
        status: 'End-to-end integration of Go API services with a responsive React + Vite client.',
      },
    },
  },
  {
    id: 'ai-urun',
    name: 'AI Ürün',
    category: 'products',
    featured: false,
    deck: { assetKey: 'AiÜrün_Proje_Detayi', slideCount: 8 },
    badge: { tr: 'Full-Stack Web + AI', en: 'Full-Stack Web + AI' },
    title: {
      tr: 'AI Ürün: Yapay Zekâ Destekli Reklam Görseli Platformu',
      en: 'AI Ürün: AI-Powered Product Photography & Ad Visual Studio',
    },
    summary: {
      tr: 'Sıradan ürün fotoğraflarını Google Gemini görsel analizi, n8n iş akışı ve DALL-E 3 üretimiyle stüdyo kalitesinde reklam görsellerine dönüştüren Next.js + Supabase web uygulaması.',
      en: 'A Next.js and Supabase web app that transforms everyday product snapshots into studio-style ad visuals by chaining Google Gemini visual analysis, n8n webhooks, and DALL-E 3 generation.',
    },
    tags: [
      { tr: 'Next.js', en: 'Next.js' },
      { tr: 'Supabase', en: 'Supabase' },
      { tr: 'n8n Webhook', en: 'n8n Webhook' },
      { tr: 'Gemini Vision', en: 'Gemini Vision' },
      { tr: 'DALL-E 3', en: 'DALL-E 3' },
    ],
    caseStudy: {
      tr: {
        problem: 'E-ticaret satıcıları ve küçük markalar için profesyonel stüdyo ürün çekimleri yüksek bütçe ve uzun teslim süreleri gerektiriyor.',
        solution: 'Yüklenen fotoğrafı önce Gemini Vision ile analiz edip sahne/ışık istemine dönüştüren, ardından n8n webhook üzerinden DALL-E 3 ile yeni reklam görseli üretip Supabase\'e kaydeden uçtan uca bir akış kuruldu.',
        highlights: [
          'Gemini 2.0 ile otomatik ürün/sahne analizi ve hedefli prompt oluşturma.',
          'DALL-E 3 ile yüksek çözünürlüklü reklam görseli üretimi.',
          'Supabase depolama ve n8n webhook orkestrasyonuyla otomatik işlem takibi.',
          'Next.js ve Tailwind CSS ile hızlı yükleme ve sonuç galerisi.',
        ],
        status: 'Görsel yüklemeden çıktı teslimine kadar tüm zincir tek panelden çalışıyor.',
      },
      en: {
        problem: 'Professional product photo shoots are expensive and slow for small brands and e-commerce sellers.',
        solution: 'Built an end-to-end web pipeline that analyzes uploaded photos via Gemini Vision, drafts tailored scene prompts, triggers DALL-E 3 through n8n webhooks, and stores outputs in Supabase.',
        highlights: [
          'Automated visual analysis and prompt engineering using Gemini 2.0.',
          'High-resolution ad creative generation with DALL-E 3.',
          'Supabase storage paired with n8n webhook automation.',
          'Responsive Next.js + Tailwind CSS upload and preview interface.',
        ],
        status: 'Single-flow pipeline connecting upload, AI orchestration, storage, and gallery preview.',
      },
    },
  },
  {
    id: 'n8n-satis-danismani',
    name: 'n8n Satış Danışmanı',
    category: 'ai',
    featured: false,
    deck: { assetKey: 'N8N_SatışDanışmanı_Proje_Detayi', slideCount: 9 },
    badge: { tr: 'B2B Otomasyon', en: 'B2B Automation' },
    title: {
      tr: 'n8n Satış Danışmanı: B2B Teklif Üretimi ve Takip Otomasyonu',
      en: 'n8n Sales Advisor: B2B Quote Generation & Follow-up Automation',
    },
    summary: {
      tr: 'Web formlarından gelen B2B fiyat taleplerini hesaplayıp Python ile kurumsal PDF teklifine dönüştüren, müşteriye e-postayla ileten ve yanıtsız tekliflerde Telegram\'dan satış ekibini uyaran iş akışı.',
      en: 'An automated B2B workflow that calculates incoming web quote requests, generates branded PDF proposals in Python, emails clients, and pings sales reps on Telegram for unanswered follow-ups.',
    },
    tags: [
      { tr: 'n8n', en: 'n8n' },
      { tr: 'Python PDF', en: 'Python PDF' },
      { tr: 'E-Posta Otomasyonu', en: 'Email Automation' },
      { tr: 'Telegram Bot', en: 'Telegram Bot' },
      { tr: 'Zamanlanmış Takip', en: 'Scheduled Follow-up' },
    ],
    caseStudy: {
      tr: {
        problem: 'B2B firmalarında teklif hazırlamak ve dönüş yapmayan müşterileri düzenli takip etmek satış ekibinin zamanını tüketiyor, gecikmeler fırsat kaybına yol açıyor.',
        solution: 'Form verisini anında işleyen, Python servisiyle kurumsal PDF oluşturan ve belirlenen süre sonunda (ör. 3 gün) satış temsilcisine Telegram uyarısı gönderen n8n akışı kuruldu.',
        highlights: [
          'Web formundan gelen taleplerin otomatik doğrulanması ve veritabanına kaydı.',
          'Python arka plan servisiyle dinamik hesaplamalı kurumsal PDF teklifi.',
          'Otomatik e-posta gönderimi ve teklif durumu takibi.',
          'Zamanlanmış görevlerle Telegram üzerinden satış kapatma hatırlatmaları.',
        ],
        status: 'Teklif oluşturmadan hatırlatma döngüsüne kadar tüm B2B süreç otomatikleşti.',
      },
      en: {
        problem: 'Manually preparing B2B quotes and tracking unanswered leads slows sales teams down and causes avoidable deal leakage.',
        solution: 'Designed an n8n workflow that validates incoming requests, builds custom PDF proposals via Python, delivers emails automatically, and alerts reps via Telegram after a configurable delay (e.g., 3 days).',
        highlights: [
          'Instant capture, validation, and database logging of web quote forms.',
          'Dynamic pricing calculations rendered into branded PDF quotes in Python.',
          'Automated client email delivery and status updates.',
          'Scheduled Telegram follow-up reminders for stalled opportunities.',
        ],
        status: 'Covers the full loop from inbound form submission to post-quote follow-up.',
      },
    },
  },
  {
    id: 'n8n-muhasebe',
    name: 'n8n Muhasebe',
    category: 'ai',
    featured: false,
    deck: { assetKey: 'N8N_Muhasebe_Proje_Detayi', slideCount: 8 },
    badge: { tr: 'OCR Otomasyonu', en: 'OCR Automation' },
    title: {
      tr: 'n8n Muhasebe: Fatura ve Gider Aktarım Otomasyonu (OCR)',
      en: 'n8n Accounting: Invoice & Expense Capture Automation (OCR)',
    },
    summary: {
      tr: 'E-postaya düşen PDF ve görsel faturaları yakalayıp OCR + LLM ile fatura no, tarih, KDV ve tutar alanlarını ayrıştıran ve Google Sheets\'e düzenli şekilde aktaran otomasyon hattı.',
      en: 'An automation pipeline that catches PDF and image invoices from email, extracts invoice number, date, VAT, and totals via OCR + LLM, and logs structured rows into Google Sheets.',
    },
    tags: [
      { tr: 'n8n', en: 'n8n' },
      { tr: 'OCR', en: 'OCR' },
      { tr: 'LLM Veri Çıkarma', en: 'LLM Extraction' },
      { tr: 'Google Sheets', en: 'Google Sheets' },
      { tr: 'E-Posta Tetikleyici', en: 'Email Trigger' },
    ],
    caseStudy: {
      tr: {
        problem: 'Mali müşavirlik ve KOBİ ekiplerinde gelen faturaların tek tek açılıp tablolara elle girilmesi zaman alıyor ve yazım hatalarına açık.',
        solution: 'E-posta eklentilerini otomatik dinleyen, belgeleri OCR ile metne çeviren ve LLM ile yapılandırılmış muhasebe alanlarına dönüştüren bir n8n iş akışı oluşturuldu.',
        highlights: [
          'PDF ve görsel fatura eklentilerini saniyeler içinde otomatik yakalama.',
          'OCR + LLM zinciriyle Fatura No, Tarih, KDV ve Toplam Tutar alanlarını ayıklama ve tutarlılık kontrolü.',
          'Çıktıların Google Sheets veya ERP uyumlu tablo yapısına doğrudan aktarımı.',
        ],
        status: 'Manuel veri girişini azaltıp insan kontrolü için düzenli bir gider tablosu oluşturur.',
      },
      en: {
        problem: 'Accountants and SMB staff spend repetitive hours opening invoice attachments and re-keying totals into spreadsheets.',
        solution: 'Built an n8n workflow that monitors incoming email attachments, converts files to text via OCR, and uses an LLM step to parse structured accounting fields directly into Google Sheets.',
        highlights: [
          'Automatic capture of PDF and image invoice attachments from email.',
          'Structured extraction and sanity checking for Invoice No, Date, VAT, and Totals.',
          'Clean tabular output ready for Google Sheets or downstream ERP import.',
        ],
        status: 'Reduces manual bookkeeping while keeping structured rows easy for human review.',
      },
    },
  },
  {
    id: 'n8n-stok',
    name: 'n8n Stok',
    category: 'ai',
    featured: false,
    deck: { assetKey: 'N8N_Stok_Proje_Detayi', slideCount: 7 },
    badge: { tr: 'Veri Otomasyonu', en: 'Data Automation' },
    title: {
      tr: 'n8n Stok: Perakende Stok Analiz ve Sipariş Öneri Otomasyonu',
      en: 'n8n Stock: Retail Inventory Analysis & Reorder Automation',
    },
    summary: {
      tr: 'Google Drive\'a yüklenen güncel stok tablolarını toplu (batch) işleme ile OpenAI\'a analiz ettirip hangi üründen kaç adet sipariş edilmesi gerektiğini gösteren Excel raporu üreten n8n sistemi.',
      en: 'An n8n system triggered by Google Drive uploads that analyzes inventory sheets in batches with OpenAI and generates an actionable Excel reorder report.',
    },
    tags: [
      { tr: 'n8n', en: 'n8n' },
      { tr: 'Google Drive', en: 'Google Drive' },
      { tr: 'Batch / Loop', en: 'Batch / Loop' },
      { tr: 'OpenAI API', en: 'OpenAI API' },
      { tr: 'Excel Rapor', en: 'Excel Report' },
    ],
    caseStudy: {
      tr: {
        problem: 'Süpermarket ve perakende ekiplerinde yüzlerce ürünün stok devir hızını izleyip doğru sipariş miktarını elle hesaplamak kritik stok veya fazla stok riski yaratıyor.',
        solution: 'Bulut klasörüne dosya yüklendiğinde tetiklenen, büyük listeleri batch/loop mantığıyla parçalayan ve yapay zekâ önerileriyle yeni Excel raporu üreten n8n akışı kuruldu.',
        highlights: [
          'Google Drive\'a dosya yüklendiğinde otomatik tetiklenme.',
          'Büyük ürün tablolarını token sınırına takılmadan işleyen toplu (batch) döngü.',
          'Satış hızı ve stok eşiklerine dayalı sipariş adedi önerileri.',
          'Mağaza yöneticilerinin hemen açabileceği biçimlendirilmiş Excel çıktısı.',
        ],
        status: 'Çok satırlı perakende envanter dosyalarını otomatik sipariş listesine çeviriyor.',
      },
      en: {
        problem: 'Tracking sales velocity across hundreds of SKUs manually exposes retail teams to stockouts or excess inventory.',
        solution: 'Created a Drive-triggered n8n pipeline that splits large stock sheets into safe batches, evaluates thresholds with OpenAI, and outputs a ready-to-use Excel reorder sheet.',
        highlights: [
          'Hands-off execution triggered when a new stock sheet lands in Google Drive.',
          'Batch/loop chunking to handle large inventories reliably within model limits.',
          'Reorder quantity suggestions driven by sales velocity and minimum stock rules.',
          'Store-ready Excel report delivered back to the shared folder.',
        ],
        status: 'Converts multi-row inventory exports into structured reorder recommendations.',
      },
    },
  },
  {
    id: 'n8n-magaza',
    name: 'n8n Mağaza',
    category: 'ai',
    featured: false,
    deck: { assetKey: 'N8N_Mağaza_Proje_Detayi', slideCount: 9 },
    badge: { tr: 'E-Ticaret Otomasyonu', en: 'E-Commerce Automation' },
    title: {
      tr: 'n8n Mağaza: Kişiselleştirilmiş E-Ticaret E-Posta Ajanı',
      en: 'n8n Store: Personalized E-Commerce Email Optimization Agent',
    },
    summary: {
      tr: 'Sepette bırakılan ürünleri ve gezilen kategorileri analiz ederek müşteri niyetine ve bütçesine uygun, kişiselleştirilmiş hatırlatma ve tamamlayıcı ürün (cross-sell) e-postaları üreten n8n ajanı.',
      en: 'An n8n agent that reads cart abandonment and browsing signals to draft tailored follow-up and cross-sell emails matched to each shopper\'s intent and budget.',
    },
    tags: [
      { tr: 'n8n', en: 'n8n' },
      { tr: 'LLM Zinciri', en: 'LLM Chaining' },
      { tr: 'JavaScript', en: 'JavaScript' },
      { tr: 'Veri Ayrıştırma', en: 'Data Parsing' },
      { tr: 'Cross-Sell', en: 'Cross-Sell' },
    ],
    caseStudy: {
      tr: {
        problem: 'Genel şablonlu \'sepetinizde ürün unuttunuz\' e-postaları kişiselleşmediği için dönüşüm oranları düşük kalıyor.',
        solution: 'Müşterinin incelediği kategori ve sepet geçmişini JavaScript düğümleriyle özetleyip LLM zinciriyle uygun dilde ve bağlamda mesaj üreten bir e-ticaret otomasyonu tasarlandı.',
        highlights: [
          'Satın alma yolculuğundaki aşamaya göre (ilgi, değerlendirme, sepet) otomatik sınıflandırma.',
          'Terk edilen sepetler için ürün bağlamına uygun hatırlatma metinleri.',
          'Bütçe ve kategori uyumuna dayalı tamamlayıcı ürün (cross-sell) önerileri.',
        ],
        status: 'Statik şablonlar yerine müşteri davranışına duyarlı e-posta metinleri üretir.',
      },
      en: {
        problem: 'Generic cart-reminder blasts ignore shopper context and routinely underperform on conversion.',
        solution: 'Built an n8n workflow that parses browsing history and abandoned carts in JavaScript, then feeds structured intent signals into an LLM chain to compose relevant follow-up emails.',
        highlights: [
          'Automated funnel-stage classification based on customer behavior.',
          'Context-aware cart recovery messages instead of generic templates.',
          'Budget- and category-aligned cross-sell recommendations.',
        ],
        status: 'Replaces static e-commerce drip copy with behavior-driven drafts.',
      },
    },
  },
  {
    id: 'n8n-borsa',
    name: 'n8n Borsa',
    category: 'ai',
    featured: false,
    deck: { assetKey: 'N8N_Borsa_Proje_Detayi', slideCount: 10 },
    badge: { tr: 'Finans Otomasyonu', en: 'Finance Automation' },
    title: {
      tr: 'n8n Borsa: AI Destekli Hisse Takip ve Analiz Platformu',
      en: 'n8n Markets: AI-Assisted Equity Tracking & Analysis Platform',
    },
    summary: {
      tr: '31 hisse senedi için RSI/MACD gibi teknik göstergeleri haber akışlarıyla birleştirip Google Gemini yorumu, QuickChart grafiği ve otomatik e-posta raporu sunan Next.js + n8n platformu.',
      en: 'A Next.js and n8n platform that combines technical indicators (RSI, MACD) and NewsAPI headlines for 31 equities, adding Google Gemini summaries, QuickChart visuals, and scheduled email digests.',
    },
    tags: [
      { tr: 'Next.js', en: 'Next.js' },
      { tr: 'n8n', en: 'n8n' },
      { tr: 'Gemini API', en: 'Gemini API' },
      { tr: 'NewsAPI', en: 'NewsAPI' },
      { tr: 'QuickChart', en: 'QuickChart' },
    ],
    caseStudy: {
      tr: {
        problem: 'Teknik göstergelerle güncel piyasa haberlerini her hisse için ayrı kaynaklardan takip edip yorumlamak günlük olarak ciddi zaman gerektiriyor.',
        solution: 'Piyasa verilerini, teknik göstergeleri ve haber özetlerini n8n ile periyodik toplayan, Gemini ile sadeleştiren ve sonuçları hem Next.js panelinde hem e-posta bülteninde sunan bir sistem kuruldu.',
        highlights: [
          '31 hisse senedi için otomatik teknik gösterge (RSI, MACD vb.) takibi.',
          'Sayısal verileri güncel NewsAPI başlıklarıyla birlikte değerlendiren Gemini yorum katmanı.',
          'QuickChart ile e-postaya gömülebilen grafik üretimi ve zamanlanmış rapor gönderimi.',
        ],
        status: 'Veri toplama, grafikleme ve özetleme zinciri tek otomasyon hattında çalışıyor.',
      },
      en: {
        problem: 'Correlating technical indicators with breaking news across dozens of tickers every day is tedious and fragmented.',
        solution: 'Built a scheduled n8n pipeline that gathers market metrics and news feeds, summarizes signals via Gemini, renders QuickChart visuals, and publishes to both a Next.js dashboard and email digests.',
        highlights: [
          'Automated RSI, MACD, and market tracking across 31 equities.',
          'Gemini summaries blending numerical indicators with live NewsAPI context.',
          'Visual charts generated through QuickChart for email-ready briefings.',
        ],
        status: 'Unifies market polling, chart generation, and executive digest delivery.',
      },
    },
  },
  {
    id: 'ocr-tarayici',
    name: 'OCR Tarayıcı',
    category: 'tools',
    featured: false,
    deck: { assetKey: 'ocr_tarayici_Proje_Detayi', slideCount: 8 },
    badge: { tr: 'Masaüstü Araç', en: 'Desktop Tool' },
    title: { tr: 'OCR Tarayıcı: Yapay Zekâ Destekli Not Derleyici', en: 'OCR Scanner: AI-Assisted Note Compiler' },
    summary: {
      tr: 'Telefonla çekilen el yazısı notları ve taranmış PDF\'leri düzenlenebilir Markdown/PDF belgelerine dönüştüren masaüstü aracı. Karmaşık yazılarda Gemini AI, çevrimdışı kullanımda Tesseract motorunu seçebilir.',
      en: 'A desktop tool that converts phone photos of handwritten notes and scanned PDFs into clean Markdown and PDF documents—offering Gemini AI for complex handwriting or Tesseract OCR for free offline use.',
    },
    tags: [
      { tr: 'Python', en: 'Python' },
      { tr: 'Gemini AI', en: 'Gemini AI' },
      { tr: 'Tesseract OCR', en: 'Tesseract OCR' },
      { tr: 'Pillow', en: 'Pillow' },
      { tr: 'PyMuPDF', en: 'PyMuPDF' },
    ],
    caseStudy: {
      tr: {
        problem: 'Dağınık ders notlarını ve taranmış belgeleri aranabilir, düzenli dijital dokümanlara çevirmek elle uzun sürüyor; yalnızca bulut API\'sine bağlı araçlar ise internetsiz kullanılamıyor.',
        solution: 'Çift motorlu (Gemini AI ve çevrimdışı Tesseract) asenkron bir masaüstü uygulaması geliştirildi. Toplu görsel taramaları tek bir düzenli PDF veya Markdown dosyasında birleştiriliyor.',
        highlights: [
          'Karmaşık el yazısında Gemini Flash, ücretsiz çevrimdışı taramada Tesseract OCR seçimi.',
          'Çoklu fotoğraf ve PDF\'leri tek raporda birleştiren toplu işlem akışı.',
          'Türkçe karakterlerde sık görülen okuma hataları için düzeltme filtresi.',
          'Arayüzü dondurmayan asenkron arka plan işleme (threading).',
        ],
        status: 'Hem çevrimiçi hem çevrimdışı senaryolarda masaüstünde kullanılabilir.',
      },
      en: {
        problem: 'Turning messy lecture photos and scanned PDFs into searchable notes is slow—and cloud-only OCR tools stop working offline.',
        solution: 'Built a dual-engine desktop compiler pairing Gemini AI for difficult handwriting with local Tesseract OCR for offline privacy, exporting unified Markdown or PDF output.',
        highlights: [
          'Switchable Gemini Flash cloud mode or offline Tesseract OCR engine.',
          'Batch scanning that compiles multiple pages into one structured PDF report.',
          'Post-processing filter targeting common Turkish character OCR errors.',
          'Asynchronous worker threading to keep the desktop UI responsive.',
        ],
        status: 'Works seamlessly for both quick offline scans and complex handwritten pages.',
      },
    },
  },
  {
    id: 'piper-tts',
    name: 'Piper TTS',
    category: 'tools',
    featured: false,
    deck: { assetKey: 'TTS_Proje_Detayi', slideCount: 9 },
    badge: { tr: 'Çevrimdışı Araç', en: 'Offline Tool' },
    title: {
      tr: 'Piper TTS: Yerel ve Çevrimdışı Seslendirme Stüdyosu',
      en: 'Piper TTS: Local & Offline Voice-Over Studio',
    },
    summary: {
      tr: 'Metinleri buluta veri göndermeden ve API maliyeti olmadan yerel bilgisayarda doğal sese dönüştüren masaüstü uygulaması. Dahili ONNX model yöneticisi ve koyu/açık temalı customtkinter arayüzü içerir.',
      en: 'A local desktop app that converts text into natural speech completely offline with zero API fees, powered by Piper TTS with a built-in ONNX voice manager and dark/light customtkinter UI.',
    },
    tags: [
      { tr: 'Python', en: 'Python' },
      { tr: 'Piper TTS', en: 'Piper TTS' },
      { tr: 'ONNX Runtime', en: 'ONNX Runtime' },
      { tr: 'customtkinter', en: 'customtkinter' },
      { tr: 'Çevrimdışı', en: 'Offline' },
    ],
    caseStudy: {
      tr: {
        problem: 'Bulut tabanlı seslendirme araçları hem API maliyeti çıkarıyor hem de hassas metinleri üçüncü taraf sunuculara gönderiyor.',
        solution: 'Hızlı ve düşük donanım gerektiren açık kaynak Piper TTS motoru üzerine modern, asenkron çalışan bir masaüstü seslendirme arayüzü geliştirildi.',
        highlights: [
          'İnternet bağlantısı olmadan %100 yerel ve gizlilik odaklı ses sentezi.',
          'Yeni ONNX ses modellerini tek tıkla indiren dahili model yöneticisi.',
          'Arayüzü kilitlemeden arka planda ses üretimi ve anında ön dinleme.',
        ],
        status: 'Sıfır API maliyetiyle video ve sunum seslendirmelerinde yerel olarak kullanılıyor.',
      },
      en: {
        problem: 'Cloud TTS services introduce recurring API fees and require sending private scripts to third-party servers.',
        solution: 'Wrapped the lightweight, open-source Piper TTS engine in a modern desktop studio with asynchronous audio rendering and one-click model management.',
        highlights: [
          'Fully offline, privacy-preserving speech synthesis with zero API cost.',
          'Built-in model manager for downloading ONNX voice packs.',
          'Non-blocking background rendering with instant in-app playback.',
        ],
        status: 'Used locally for narration and presentation audio with no cloud dependency.',
      },
    },
  },
  {
    id: '2kyap',
    name: '2kyap',
    category: 'tools',
    featured: false,
    deck: { assetKey: '2kyap_Proje_Detayi', slideCount: 9 },
    badge: { tr: 'Masaüstü Araç', en: 'Desktop Tool' },
    title: {
      tr: '2kyap: AI Destekli Görüntü Büyütme ve Yüz İyileştirme',
      en: '2kyap: AI Image Upscaler & Face Restoration',
    },
    summary: {
      tr: 'Düşük çözünürlüklü görselleri RealESRGAN ile 4 kata kadar büyüten ve GFPGAN entegrasyonuyla bulanık yüzleri netleştiren, GPU/FP16 destekli modern Python masaüstü uygulaması.',
      en: 'A GPU-accelerated Python desktop app that upscales low-resolution images up to 4x with RealESRGAN and restores blurred faces via GFPGAN, tuned with tiling and FP16 support.',
    },
    tags: [
      { tr: 'Python', en: 'Python' },
      { tr: 'RealESRGAN', en: 'RealESRGAN' },
      { tr: 'GFPGAN', en: 'GFPGAN' },
      { tr: 'GPU / FP16', en: 'GPU / FP16' },
      { tr: 'customtkinter', en: 'customtkinter' },
    ],
    caseStudy: {
      tr: {
        problem: 'Eski veya düşük çözünürlüklü görseller standart büyütmeyle bulanıklaşıyor; bulut servisleri ise toplu işlemde kota ve gizlilik sınırı koyuyor.',
        solution: 'RealESRGAN ve GFPGAN modellerini yerel GPU üzerinde çalıştıran, düşük VRAM\'li sistemlerde kare parçalama (tile) ve FP16 optimizasyonu kullanan customtkinter masaüstü aracı yazıldı.',
        highlights: [
          'Tekli ve toplu (batch) görüntü büyütme desteği (4x\'e kadar).',
          'Gerçek fotoğraf ve çizim/anime için ayrı optimize edilmiş modeller.',
          'GFPGAN ile bulanık yüz detaylarını iyileştirme.',
          'Düşük VRAM için tile parçalama ve FP16 bellek optimizasyonu.',
        ],
        status: 'Space Wall gibi görsel projelerde yerel çözünürlük artırma aracı olarak geliştirildi.',
      },
      en: {
        problem: 'Standard resizing softens low-resolution assets, while cloud upscalers impose batch quotas and privacy constraints.',
        solution: 'Built a local customtkinter desktop app running RealESRGAN and GFPGAN on GPU with tiling and FP16 optimizations for modest VRAM budgets.',
        highlights: [
          'Single and batch image upscaling up to 4x.',
          'Dedicated models for photography and illustrations/anime.',
          'GFPGAN integration for facial detail restoration.',
          'Tile splitting and FP16 tuning to prevent out-of-memory errors.',
        ],
        status: 'Built as a practical local asset-preparation tool for visual projects.',
      },
    },
  },
  {
    id: 'sablon-olusturma',
    name: 'Şablon Oluşturma',
    category: 'tools',
    featured: false,
    deck: { assetKey: 'Şablon_Oluşturma_Proje_Detayi', slideCount: 10 },
    badge: { tr: 'Otomasyon Botu', en: 'Automation Bot' },
    title: {
      tr: 'Şablon Oluşturma: Duvar Kağıdı Mockup ve Yayın Botu',
      en: 'Template Creator: Wallpaper Mockup & Publishing Bot',
    },
    summary: {
      tr: 'Yüzlerce duvar kağıdını Python Pillow ile otomatik sunum şablonuna (mockup) ve ZIP teslim paketine dönüştüren, ardından Playwright ile Buy Me a Coffee\'ye insan onaylı yükleyen otomasyon aracı.',
      en: 'A two-stage automation that wraps hundreds of wallpapers into mockup templates and ZIP delivery packs using Python Pillow, then stages listings on Buy Me a Coffee via Playwright with human-in-the-loop approval.',
    },
    tags: [
      { tr: 'Python Pillow', en: 'Python Pillow' },
      { tr: 'Playwright', en: 'Playwright' },
      { tr: 'CSV Otomasyonu', en: 'CSV Automation' },
      { tr: 'ZIP Paketleme', en: 'ZIP Packaging' },
      { tr: 'İnsan Onaylı', en: 'Human-in-the-Loop' },
    ],
    caseStudy: {
      tr: {
        problem: 'Dijital duvar kağıdı paketlerini tek tek mockup\'a yerleştirmek, ZIP dosyası hazırlamak ve mağazaya başlık/fiyat/etiket girmek saatler süren tekrarlı bir iş.',
        solution: 'Görüntü işleme (Pillow) ile tarayıcı otomasyonunu (Playwright) birleştiren çift aşamalı bir hat kuruldu; yayın öncesinde kontrolü kaybetmemek için insan onayı adımı bırakıldı.',
        highlights: [
          'Ham görsellerden bulanık arka planlı ve çerçeveli toplu sunum şablonu üretimi.',
          'Kapak görselleri ve indirilebilir ZIP paketlerinin otomatik hazırlanması.',
          'CSV verilerinden başlık, fiyat, açıklama ve etiketleri Playwright ile otomatik doldurma.',
          'Yayın öncesi \'İnsan Onayı\' bekleyen güvenli akış.',
        ],
        status: 'Saatler süren manuel ürün yükleme sürecini dakikalara indiriyor.',
      },
      en: {
        problem: 'Preparing mockups, ZIP bundles, titles, prices, and tags for dozens of digital wallpaper packs is repetitive and time-consuming.',
        solution: 'Combined Python Pillow batch rendering with Playwright browser automation, keeping a final human-approval gate before anything goes live.',
        highlights: [
          'Batch mockup generation with framed layouts and blurred backgrounds.',
          'Automatic creation of cover graphics and downloadable ZIP bundles.',
          'CSV-driven form filling for titles, pricing, descriptions, and tags via Playwright.',
          'Safe human-in-the-loop pause prior to final publishing.',
        ],
        status: 'Turns hours of manual digital-product staging into a repeatable minutes-long workflow.',
      },
    },
  },
];
