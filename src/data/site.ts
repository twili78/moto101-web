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
  // Kanalın tüm geçmişi (31 Ağustos 2017'den bu yana; KONTRA Online dönemi dahil)
  since: 2017,
  lifetimeViews: 1255083,
  lifetimeWatchHours: 102146,
  lifetimeLikes: 20499,
  lifetimeComments: 2299,
  lifetimeShares: 4694,
  videoCount: 144,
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

// KONTRA Online döneminden en çok izlenen videolar (izlenmeler 4 Aralık 2026)
export const archiveTop = [
  { id: 'S6JU3UF1kDk', title: 'Yamaha TMAX 560 Test Sürüşü ve İnceleme', views: 171194, year: 2021 },
  { id: '5mOj5D1qglQ', title: 'Hero X-Pulse 200 T | Test ve İnceleme', views: 85592, year: 2019 },
  { id: '2oUHBznKYGs', title: 'Benelli TRK 251 / TRK 502 İnceleme ve Test Sürüşü', views: 85591, year: 2019 },
  { id: 'a-BEtCP1A1E', title: 'Brixton BX 125 X Test', views: 54213, year: 2018 },
  { id: 'Ge1gIDbQ7sY', title: 'Motosiklet Lastiği Nasıl Sökülür?', views: 52693, year: 2018 },
  { id: 'mtIDs0KXQX4', title: 'Hakimiyet Eğitimi Nedir?', views: 36844, year: 2018 },
];
