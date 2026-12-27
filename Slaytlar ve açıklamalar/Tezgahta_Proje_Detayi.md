# Tezgahta (eski adı: Marangoz): Yapay Zekâ Destekli Parametrik Mobilya CAD/CAM ve CNC Platformu

## Proje Özeti
Tezgahta; ölçü girişinden, doğal Türkçe komuttan ya da el çiziminden başlayarak 3B mobilya tasarımı yapan, kesim listesi (BOM), plaka yerleşimi (nesting), maliyet/teklif ve **4 endüstriyel CNC dosya biçimi** (`.nc`, `.dxf`, `.mpr`, `.cix`) üreten **web ve Windows masaüstü** tabanlı parametrik bir CAD/CAM platformudur.

Temel mühendislik ilkesi **deterministik çekirdek + yapay zekâ orkestrasyonudur**: yapay zekâ yalnızca dili ve eskizi anlamlandırıp araç çağırır; parça ölçüleri, PVC bant düşümleri, Sistem 32 delik koordinatları, sehim ve G-Code çıktıları asla dil modeline bırakılmaz.

> **Canlı Demo:** https://marangoz-theta.vercel.app
> **Durum Notu (Beta):** 210 şablon ve 24.956 makine dosyası otomatik geri okuma ve sınır testlerinden geçmiştir; **henüz gerçek CNC tezgâhında deneme kesimi yapılmamıştır.** Üretim öncesinde mutlaka deneme kesimi ve usta kontrolü önerilir.

## Öne Çıkan Özellikler
- **Deterministik Mühendislik Motoru & Rust/WASM CNC Çekirdeği:** Dört makine dosyası üreticisi (`ISO G-Code .nc`, `DXF R2010`, `Homag WoodWOP .mpr`, `Biesse .cix`) tek kaynak olarak Rust (`cnc-core`) içinde gerçeklenir; masaüstünde yerel ikili, web/Node tarafında WebAssembly (`marangoz_cnc.wasm`) olarak çalışır.
- **210 Hazır Şablon & 8 Kategori:** Mutfak, yatak odası ve gardırop, banyo ve çamaşır, salon, antre, ofis, çocuk ve genç odası (ranza, karyola, podyum, çalışma masası) ile özel mimari çözümler. 2 duvarlı L ve 3 duvarlı U oda planları ile kapı/pencere/petek/priz açıklıkları desteklenir.
- **31 Araçlı AI Asistan & Eskiz Okuma:** `contract.json` sözleşmeli 31 araç, argüman şema denetimi, zorunlu alan motoru (`requiredFields`), atomik yama ve geri alma (`patch_design`, `undo_design`), çoklu parça/modül seçimi ve eskiz fotoğrafından parametrik kurulum. Web'de kendi API anahtarınla veya anahtarsız çevrimdışı kural motoruyla çalışır.
- **3B Etkileşimli Sahne & CNC Röntgen Görünümü:** React Three Fiber üzerinde canlı kapak/çekmece animasyonu, sağ tıkla parça teknik kartı (kesim ölçüsü hesabı ve X/Y/çap/derinlik delik tablosu), renk kodlu delik/kanal röntgeni ve `.glb` dışa aktarma.
- **İç İçe Göz Ağacı & Serbest 2B Konturlar:** `LayoutNode` ile 4 kat derinliğe kadar iç bölme düzenleme, boydan sürgülü kapak, grup kapağı/iç çekmece, lambri panel, taç, evye/lavabo altı ve oval/kemer/yay/serbest kontur işlemleri.
- **Bağımsız Birleşim ve Çarpma Denetimi (Üretim Kilidi):** `jointAudit.ts` karşılıksız delik ve liste farklarını, doğrulayıcı ise kapak açılma açısı, çekmece yolu, raf sehimi, menteşe tası taşması ve dar geçişleri denetler; kırmızı engel varken CNC ve PDF çıktısı kilitlenir.
- **Giyotin Nesting, Atölye Çıktıları ve Teklif:** Kerf ve temizlik paylı plaka yerleşimi, artık plaka deposu, QR kodlu parça etiketleri, barkod okuyucu uyumlu Atölye Terminali, adım adım resimli montaj kitapçığı (`TASK-070`), gerçek parçalardan ön görünüş/yan kesit (`TASK-074`) ve iç maliyeti gizleyen müşteri teklifi.
- **Windows Masaüstü (Tauri) & Lisans Mimarisi:** Masaüstü sürümü doğrudan klasöre CNC dosyası yazar; Neon Postgres imzalı kira belgesi (2 cihaz, 30 gün çevrimdışı üretim) ve kredi bazlı AI sunucu geçidiyle çalışır.

## Kullanılan Teknolojiler
- **Ön Yüz & 3B:** React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber
- **CNC Çekirdeği & Masaüstü:** Rust (`cnc-core`), WebAssembly (WASM), Tauri (Windows)
- **Yapay Zekâ Katmanı:** Google Gemini API + OpenAI uyumlu uçlar (Ollama / vLLM / OpenRouter), 31 araçlı sözleşme ve şema doğrulama, çevrimdışı Türkçe kural motoru
- **Sunucu & Veri:** Vercel Serverless Functions, Neon Postgres (lisans ve kredi defteri)
- **Kalite & Doğrulama:** 692/692 JS/TS birim ve özellik testi, 8/8 Rust testi, 210 şablon / 24.956 CNC dosyası geri okuma denetimi

## Doğrulanan Güncel Metrikler
- **Şablon Sayısı:** 210 (8 kategori)
- **Asistan Araçları:** 31 (`contract.json`)
- **Kataloglar:** 132 malzeme kalemi · 55 hırdavat kalemi (Blum, Häfele, Samet ve standart)
- **Test & CNC Doğrulaması:** 692/692 web testi · 8/8 Rust testi · 24.956 CNC makine dosyası (geri okuma testi)

## Sistem Akışı
1. **Girdi:** Kullanıcı hazır bir şablon seçer, sağ panelden ölçü girer, doğal Türkçe komut yazar veya el çizimi yükler.
2. **Yapay Zekâ Ayrıştırma:** Asistan isteği araç çağrılarına çevirir; eksik ölçü (ör. derinlik) varsa kullanıcıya sorar.
3. **Deterministik Hesap ve Denetim:** Motor parçaları, bant düşümlerini, birleşim deliklerini ve çakışmaları hesaplar. Engel varsa üretim kilitlenir.
4. **Üretim ve Teklif:** Kesim planı, QR etiketler, resimli montaj kitapçığı, 4 CNC biçimi ve müşteri teklifi tek tasarımdan üretilir.
