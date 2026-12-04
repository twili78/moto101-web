// Genel bilgiler ve sponsorluk sayfası rakamları.
// Rakamlar YouTube Studio'dan alındı; güncellerken "asOf" tarihini de değiştirin.

export const site = {
  name: 'Moto 101',
  email: 'iletisim@moto101.com.tr',
  youtube: 'https://www.youtube.com/@moto101tv',
  youtubeSubscribe: 'https://www.youtube.com/@moto101tv?sub_confirmation=1',
  instagram: 'https://www.instagram.com/moto101tv/',
  schedule: { tr: 'Her pazar 11:00', en: 'Every Sunday, 11:00 (Istanbul)' },
  controller: 'Rapi Motorlu Taşıtlar San. ve Tic. Ltd. Şti.',
};

export const stats = {
  asOf: '2026-12-04',
  subscribers: 7640,
  totalViews: 1226416,
  // Son 28 gün (6 Kas – 3 Ara 2026)
  views28: 57533,
  watchHours28: 2825,
  avgViewSec28: 361,
  subsGained28: 209,
  // Yeni sezon (1 Eylül 2026'dan bu yana)
  seasonViews: 135333,
  seasonSubs: 830,
  // Kitle (1 Eyl – 4 Ara 2026)
  male: 97,
  age25to54: 90,
  topAge: { range: '35–44', pct: 36 },
  devices: [
    { tr: 'Mobil', en: 'Mobile', pct: 59 },
    { tr: 'Masaüstü', en: 'Desktop', pct: 19 },
    { tr: 'Televizyon', en: 'TV', pct: 18 },
    { tr: 'Tablet', en: 'Tablet', pct: 3 },
  ],
  topCountries: { tr: 'Türkiye, ardından Almanya', en: 'Turkey, then Germany' },
};
