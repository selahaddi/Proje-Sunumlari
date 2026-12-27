import type { L10n } from './types';

export const layersCopy = {
  title: { tr: 'Bir ürünün *dört katmanı*', en: 'The *four layers* of a product' },
  body: {
    tr: 'Geliştirdiğim ürünler arayüzden veriye kadar aynı düzeni izler. Kaydırdıkça küp katmanlarına ayrılır.',
    en: 'The products I build follow the same structure, from interface to data. Scroll to take the cube apart.',
  },
} satisfies Record<string, L10n>;

/** Üstten alta küpün dört katmanı. */
export const heroLayers: readonly { title: L10n; body: L10n; stack: L10n }[] = [
  {
    title: { tr: 'Arayüz & 3B', en: 'Interface & 3D' },
    body: {
      tr: 'Kullanıcının dokunduğu yüzey: web ve masaüstü arayüzleri, tarayıcıda çalışan 3B modeller.',
      en: 'The surface people touch: web and desktop interfaces, with 3D models running in the browser.',
    },
    stack: { tr: 'React, TypeScript, Three.js, Tauri', en: 'React, TypeScript, Three.js, Tauri' },
  },
  {
    title: { tr: 'Yapay Zekâ Orkestrasyonu', en: 'AI Orchestration' },
    body: {
      tr: 'Model dili ve görseli anlar, işi 31 araçlı sözleşme üzerinden çağırır. Ölçüyü kendisi uydurmaz.',
      en: 'The model reads language and images, then calls work through a 31-tool contract. It never invents a measurement.',
    },
    stack: { tr: '31 araçlı sözleşme, LLM, Vision AI, RAG', en: '31-tool contract, LLM, Vision AI, RAG' },
  },
  {
    title: { tr: 'Deterministik Çekirdek', en: 'Deterministic Core' },
    body: {
      tr: 'Hesap burada yapılır: aynı girdi hep aynı sonucu verir, doğrulamadan geçmeyen çıktı kilitlenir.',
      en: 'The math happens here: the same input always gives the same result, and output that fails validation stays locked.',
    },
    stack: {
      tr: 'Rust/WASM, CAD/CAM geometrisi, doğrulama kilitleri',
      en: 'Rust/WASM, CAD/CAM geometry, validation locks',
    },
  },
  {
    title: { tr: 'Veri & Otonom İş Akışı', en: 'Data & Autonomous Workflows' },
    body: {
      tr: 'Kayıtları saklar, belgeleri okur ve tekrar eden işleri kendi kendine yürütür.',
      en: 'Stores the records, reads the documents, and runs repetitive work on its own.',
    },
    stack: {
      tr: 'n8n, Supabase/PostgreSQL, PDF ve OCR hatları',
      en: 'n8n, Supabase/PostgreSQL, PDF and OCR pipelines',
    },
  },
];
