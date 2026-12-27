# AutoRaten (CarGallery): 4 Dilli Lüks Dijital Otomobil Showroom'u ve Finansman Platformu

## Proje Özeti
AutoRaten; Almanya merkezli, Avrupa genelindeki müşterilere (**DE · EN · FR · TR**) hitap eden lüks otomobil galerisi ve finansman platformudur. Ziyaretçiler araç koleksiyonunu sinematik bir scroll video ve *Quiet Luxury Atelier* arayüzünde inceler, aylık taksit planını canlı olarak hesaplar ve seçtikleri dilde kapak fotoğraflı PDF finansman teklifi alır.

Önceki prototipin (*Dortmund Fleet Finance*) tamamen yenilenmiş hâlidir: marka kimliği **AutoRaten** olarak güncellenmiş, dil desteği 4 dile çıkarılmış, yönetim paneli Vercel üzerinde ayrı bir giriş noktası (`/panel`) olarak canlıya alınmış ve güvenlik ile yasal uyumluluk katmanları güçlendirilmiştir.

> **Canlı Demo:** https://cargalleryprofi.vercel.app

## Öne Çıkan Özellikler
- **Sinematik Scroll Video Hero (`ScrollVideoTest.jsx`):** 277 yüksek çözünürlüklü showroom karesini kaydırma hareketine bağlı oynatan, seyrek anahtar kare + kademeli arka plan ön yüklemeli (progressive batch loading) ve `prefers-reduced-motion` destekli açılış deneyimi.
- **Quiet Luxury Atelier Tasarımı & Çift Görünüm (`Home.jsx`, `ExhibitionGallery.jsx`):**
  - **Katalog** ve yatay müze yürüyüşü sunan **Sergi (Exhibition)** görünümü arasında tek tıkla geçiş.
  - **Gündüz / Gece Atölye Modu** (`AtelierContext.jsx`) ve gece modunda fareyi yumuşak takip eden müze spot ışığı.
  - **Özel Galeri İmleci** (`GalleryCursor.jsx`) ve **Web Audio API dokunsal ses motoru** (`soundEngine.js` — kadran, anahtar, deklanşör ve oda geçiş efektleri).
- **4 Dilde Yerelleştirme & Otomatik Çeviri (`LanguageContext.jsx`, `translations.js`):** Varsayılan Almanca (`DE`) olmak üzere `EN`, `FR` ve `TR` desteği; `?lang=xx` parametresi, tarayıcı dili algılama, dile duyarlı Euro para/sayı biçimlendirmesi ve `/api/translate` + `translations_cache.json` önbellekli araç açıklaması çevirisi.
- **Canlı Finansman Hesaplayıcı & Lightbox Galeri (`ContentDetail.jsx`):** Peşinat ve vade seçenekleriyle aylık taksit, toplam faiz ve geri ödeme hesabı; yakınlaştırma/sürükleme destekli çoklu görsel Lightbox galeri.
- **Yenilenen Hizmetler Sayfası (`Services.jsx`):** Mimari galeri sahnesi, 3×2 editoryal hizmet ızgarası (birebir atölye randevusu kartı dahil), 5 adımlı süreç ve metrik bölümü.
- **Canlı Yönetim Paneli (`src/panel/`, `/panel`):** Ayrı Vite giriş noktasıyla derlenip Vercel'de `/panel` altında yayınlanan, JWT korumalı panel; araç CRUD işlemleri, `@dnd-kit` sürükle-bırak sıralama, Supabase Storage görsel yükleme ve gelen teklif tablosu. Yerelde Express 5 + SQLite (`better-sqlite3`) ve SSE canlı bildirim desteği de korunur.
- **4 Dilli Kapak Fotoğraflı PDF Teklif (`api/_pdfOffer.js`):** Müşterinin seçtiği dilde (`DE`/`EN`/`FR`/`TR`) `PDFKit` + `Montserrat` fontuyla araç kapak fotoğrafını içeren kurumsal teklif PDF'i oluşturma ve `Nodemailer` ile e-posta gönderimi. SSRF koruması, IP başına hız sınırı ve gizli bot tuzağı (honeypot) içerir.
- **SEO & Yasal Sayfalar:** Dinamik `<title>`, Open Graph, `hreflang` alternatifleri, `schema.org Car` yapılandırılmış verisi, otomatik `sitemap.xml` / `robots.txt` üretimi ve Almanya pazarına yönelik `Impressum` / `Datenschutz` şablonları.
- **Güvenlik Sertleştirmesi:** Yazma uçlarında JWT zorunluluğu, Supabase Row Level Security (RLS), görsel yükleme türü ve boyut doğrulaması (JPG/PNG/WEBP/GIF/AVIF, maks. 15 MB), hız sınırlama ve bot tuzağı.

## Kullanılan Teknolojiler
- **Ön Yüz & Deneyim:** React 19, Vite, Tailwind CSS, Framer Motion, React Router DOM v7, `@dnd-kit`, `react-helmet-async`, Web Audio API
- **Arka Yüz & Veri:** Vercel Serverless Functions (`api/`), Supabase (PostgreSQL, Storage, RLS), Express 5 + SQLite (`better-sqlite3` yerel geliştirme)
- **Belge & Otomasyon:** PDFKit (4 dilli, araç kapak fotoğraflı teklif), Nodemailer, otomatik çeviri önbelleği, n8n iş akışı şablonları
- **SEO & Çoklu Dil:** `DE · EN · FR · TR`, `hreflang`, `schema.org Car`, `sitemap.xml`

## Mimari Yapı
- `src/pages/`: `Home.jsx`, `Services.jsx`, `ContentDetail.jsx`, `Impressum.jsx`, `Datenschutz.jsx`, `Login.jsx`, `NotFound.jsx`
- `src/components/`: `ScrollVideoTest.jsx`, `ExhibitionGallery.jsx`, `ContentCard.jsx`, `GalleryCursor.jsx`, `Navbar.jsx`, `Footer.jsx`, `SeoAlternates.jsx`
- `src/panel/`: Ayrı giriş noktalı yönetim paneli (`PanelApp.jsx`, `PanelDashboard.jsx`, `VehicleFormDrawer.jsx`, `OffersTable.jsx`)
- `api/`: `auth.js`, `contents.js`, `offers.js`, `upload.js`, `translate.js`, `generate-offer.js`, `_pdfOffer.js`, `_rateLimit.js`, `_admin.js`
- `src/utils/soundEngine.js`, `src/AtelierContext.jsx`, `src/LanguageContext.jsx`
