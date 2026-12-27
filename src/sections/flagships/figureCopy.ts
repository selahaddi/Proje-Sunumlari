import type { FigureCopy } from '../../diagrams/AnatomyFigure';

export const toolLockCopy: FigureCopy = {
  title: { tr: 'Yapay zekâ seçer, motor hesaplar', en: 'AI picks, the engine computes' },
  label: {
    tr: '31 konumlu araç kadranı, dişli hesap motoru, üç pimli denetim kilidi ve küçük bir CNC köprüsünden oluşan düzenek.',
    en: 'A bench rig with a 31-position tool dial, a geared engine, a three-pin audit lock and a small CNC gantry.',
  },
  steps: [
    {
      title: { tr: 'Araç seçimi', en: 'Tool call' },
      body: {
        tr: 'Yapay zekâ isteği anlar ve 31 araçtan birini çağırır. Ölçü uydurmaz, yalnızca kadranı çevirir.',
        en: 'The AI reads the request and calls one of 31 tools. It never invents dimensions, it only turns the dial.',
      },
    },
    {
      title: { tr: 'Hesap', en: 'Compute' },
      body: {
        tr: 'Deterministik motor ölçüleri, bant düşümünü ve delikleri hesaplar. Aynı girdi her zaman aynı sonucu verir.',
        en: 'The deterministic engine works out sizes, banding deductions and holes. The same input always gives the same result.',
      },
    },
    {
      title: { tr: 'Denetim', en: 'Audit' },
      body: {
        tr: 'Birleşimler, kapak açılması ve çekmece yolu ayrı ayrı denetlenir. Geçen her denetim bir pimi kaldırır.',
        en: 'Joints, door swing and drawer path are checked separately. Each pass lifts one pin.',
      },
      altBody: {
        tr: 'Çekmece yolu denetimden geçmedi. Üçüncü pim aşağıda kaldığı için sürgü yerinden oynamaz.',
        en: 'The drawer path failed its check. The third pin stays down, so the bolt cannot move.',
      },
    },
    {
      title: { tr: 'CNC çıktısı', en: 'CNC output' },
      body: {
        tr: 'Sürgü çekilince dört biçimde CNC dosyası hazırlanır. Gerçek tezgâhta deneme kesimi henüz yapılmadı.',
        en: 'With the bolt drawn, CNC files are written in four formats. A trial cut on a real machine has not been done yet.',
      },
      altBody: {
        tr: 'Kırmızı engel sürerken CNC çıktısı kilitlidir ve köprü kıpırdamaz.',
        en: 'While a blocking error remains, CNC output is locked and the gantry stays still.',
      },
    },
  ],
  alt: { tr: 'Hatalı bir tasarım gönder', en: 'Send a faulty design' },
};

export const faceCombCopy: FigureCopy = {
  title: { tr: 'Bir yüz, 512 sayı', en: 'One face, 512 numbers' },
  label: {
    tr: 'Selfie tepsisi, tarayıcı kemer, beş kişilik küme rafı, raylı karşılaştırma arabası ve benzerlik göstergesi.',
    en: 'A selfie tray, a scanning arch, a rack of five people, a comparison carriage on rails and a similarity gauge.',
  },
  steps: [
    {
      title: { tr: 'Selfie', en: 'Selfie' },
      body: {
        tr: 'Misafir tek bir selfie yükler. Karede birden fazla yüz varsa tekli aramada en büyüğü kullanılır.',
        en: 'The guest uploads one selfie. If it holds several faces, a single search uses the largest one.',
      },
    },
    {
      title: { tr: 'Vektör', en: 'Vector' },
      body: {
        tr: 'InsightFace yüzü 512 sayıya çevirir. Şemadaki tarağın 12 dişi bu sayıların küçük bir örneğidir.',
        en: 'InsightFace turns the face into 512 numbers. The 12 teeth on the comb stand in for them.',
      },
    },
    {
      title: { tr: 'Karşılaştırma', en: 'Compare' },
      body: {
        tr: 'Tarak, kişilere göre kümelenmiş yüzlerle karşılaştırılır. Gösterge iki tarağın kosinüs benzerliğini yazar.',
        en: 'The comb is compared with faces already grouped by person. The gauge shows the cosine similarity of the two combs.',
      },
      altBody: {
        tr: 'Bu kişi etkinlikte yok. Hiçbir küme 0,45 eşiğine ulaşamıyor.',
        en: 'This person was not at the event. No cluster reaches the 0.45 threshold.',
      },
    },
    {
      title: { tr: 'Sonuç', en: 'Result' },
      body: {
        tr: 'Eşiği geçen kişinin kareleri öne çıkar ve misafire gösterilir.',
        en: 'The matching person’s frames rise from the rack and go to the guest.',
      },
      altBody: {
        tr: 'Eşik geçilmediği için raftan hiçbir fotoğraf çıkmaz.',
        en: 'With no match above the threshold, no photo leaves the rack.',
      },
    },
  ],
  alt: { tr: 'Etkinlikte olmayan birini ara', en: 'Search for someone who was not there' },
};

export const sourcePressCopy: FigureCopy = {
  title: { tr: 'Kaynak yoksa yanıt yok', en: 'No source, no answer' },
  label: {
    tr: 'Belge kesen giyotin, on altı çekmeceli kart dolabı ve kaynak kartı olmadan inmeyen bir pres.',
    en: 'A guillotine that cuts documents, a sixteen-drawer card cabinet and a press that will not close without source cards.',
  },
  steps: [
    {
      title: { tr: 'Parçalama', en: 'Chunking' },
      body: {
        tr: 'Uzun PDF ve kılavuzlar, anlamı bozulmayacak küçük parçalara ayrılır.',
        en: 'Long PDFs and manuals are cut into small pieces that still make sense on their own.',
      },
    },
    {
      title: { tr: 'İndeksleme', en: 'Indexing' },
      body: {
        tr: 'Her parça vektörüyle birlikte veritabanına girer. Dolaptaki her çekmece anlamca yakın parçaları tutar.',
        en: 'Each piece is stored with its vector. A drawer in the cabinet holds pieces that are close in meaning.',
      },
    },
    {
      title: { tr: 'Arama', en: 'Search' },
      body: {
        tr: 'Soru da vektöre çevrilir ve en yakın parçalar bulunur. Kelimeler farklı olsa da anlam eşleşebilir.',
        en: 'The question becomes a vector too, and the nearest pieces are pulled. Meaning can match even when words differ.',
      },
      altBody: {
        tr: 'Soruya yakın parça bulunamadı, çekmeceler kapalı kalır.',
        en: 'Nothing close to the question was found, so the drawers stay shut.',
      },
    },
    {
      title: { tr: 'Yanıt', en: 'Answer' },
      body: {
        tr: 'Kaynak kartları yerine oturunca ajan yalnızca bu bağlamdan yapılandırılmış JSON üretir.',
        en: 'Once source cards are in place, the agent writes structured JSON from that context alone.',
      },
      altBody: {
        tr: 'Kaynak kartı olmadığı için kilit çubuğu yerinde durur ve pres inmez.',
        en: 'With no source card, the locking bar stays in place and the press never closes.',
      },
    },
  ],
  alt: { tr: 'Belgelerde olmayan bir şey sor', en: 'Ask something the documents do not cover' },
};
