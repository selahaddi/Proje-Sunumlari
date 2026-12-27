import type { L10n } from './types';

export interface Screen {
  /** public/ekranlar/<proje>/<file>-{960,1920}.webp */
  readonly file: string;
  readonly title: L10n;
  readonly body: L10n;
}

export const screenUrl = (project: string, file: string, width: 960 | 1920) => `/ekranlar/${project}/${file}-${width}.webp`;

/** Uygulamaların kendi arayüzlerinden alınmış ekran görüntüleri. */
export const tezgahtaScreens: readonly Screen[] = [
  {
    file: 'tasarim',
    title: { tr: 'Tasarla', en: 'Design' },
    body: {
      tr: 'Asistana yazılan istek 3B modele dönüşür; ölçüler ve modüller sağdaki panelden değişir.',
      en: 'A request typed to the assistant becomes a 3D model; sizes and modules change in the right-hand panel.',
    },
  },
  {
    file: 'rontgen',
    title: { tr: 'Röntgen', en: 'X-ray' },
    body: {
      tr: 'Gövdenin içindeki bağlantı, menteşe, raf ve ray delikleri türüne göre renklenir.',
      en: 'Joinery, hinge, shelf and runner holes inside the body are coloured by type.',
    },
  },
  {
    file: 'kontrol',
    title: { tr: 'Kontrol et', en: 'Check' },
    body: {
      tr: 'Üretime geçmeden önce ölçü, birleşim, sehim ve çekmece yolu denetlenir.',
      en: 'Dimensions, joints, sag and drawer travel are checked before production.',
    },
  },
  {
    file: 'kesim',
    title: { tr: 'Kesim planı', en: 'Nesting' },
    body: {
      tr: 'Parçalar plakalara yerleştirilir; verim ve fire oranı plaka plaka görünür.',
      en: 'Parts are laid out on sheets, with yield and waste shown for each one.',
    },
  },
  {
    file: 'terminal',
    title: { tr: 'Atölye terminali', en: 'Workshop terminal' },
    body: {
      tr: 'Etiketi okutulan parçanın ölçüsü, bant kenarları ve makine dosyaları tek ekranda açılır.',
      en: 'Scan a label to open that part’s size, banded edges and machine files on one screen.',
    },
  },
  {
    file: 'teklif',
    title: { tr: 'Teklif', en: 'Quote' },
    body: {
      tr: 'Malzeme, hırdavat, işçilik ve kâr aynı modelden hesaplanıp teklife yazılır.',
      en: 'Material, hardware, labour and margin are computed from the same model into a quote.',
    },
  },
];

export const autoratenScreens: readonly Screen[] = [
  {
    file: 'acilis',
    title: { tr: 'Açılış', en: 'Opening' },
    body: {
      tr: 'Sayfa kaydırıldıkça 277 karelik galeri turu ilerler.',
      en: 'A 277-frame gallery tour advances as the page scrolls.',
    },
  },
  {
    file: 'sergi',
    title: { tr: 'Sergi', en: 'Exhibition' },
    body: {
      tr: 'Araçlar bir müze duvarında yürür gibi yatay gezilir.',
      en: 'Cars are viewed sideways, like walking along a museum wall.',
    },
  },
  {
    file: 'katalog',
    title: { tr: 'Katalog', en: 'Catalog' },
    body: {
      tr: 'Aynı koleksiyon kategori, arama ve sıralamayla taranır.',
      en: 'The same collection can be browsed by category, search and sorting.',
    },
  },
  {
    file: 'teklif',
    title: { tr: 'Finansman', en: 'Financing' },
    body: {
      tr: 'Peşinat ve vade seçildikçe aylık taksit yeniden hesaplanır, ardından kişisel teklif istenir.',
      en: 'The monthly rate updates with the down payment and term, followed by a personal quote request.',
    },
  },
  {
    file: 'gece',
    title: { tr: 'Gece modu', en: 'Night mode' },
    body: {
      tr: 'Vitrin tek dokunuşla karanlık atölye ışığına geçer.',
      en: 'One tap turns the showroom to dark atelier lighting.',
    },
  },
];
