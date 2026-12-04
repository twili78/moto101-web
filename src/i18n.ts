export type Lang = 'tr' | 'en';

export const routes = {
  home: { tr: '/', en: '/en/' },
  episodes: { tr: '/bolumler/', en: '/en/episodes/' },
  crashes: { tr: '/kaza-analizleri/', en: '/en/crash-analysis/' },
  guests: { tr: '/konuklar/', en: '/en/guests/' },
  sponsor: { tr: '/sponsorluk/', en: '/en/sponsorship/' },
  about: { tr: '/hakkimizda/', en: '/en/about/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
  privacy: { tr: '/kvkk/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

export const episodePath = (slug: string, lang: Lang) =>
  `${routes.episodes[lang]}${slug}/`;

export const ui = {
  tr: {
    nav: { episodes: 'Bölümler', crashes: 'Kaza Analizleri', guests: 'Konuklar', sponsor: 'Sponsorluk', about: 'Hakkımızda', contact: 'İletişim' },
    tagline: 'Kaza analizi ve motosiklet sohbetleri',
    heroLead: 'Her bölüm gerçek bir kaza görüntüsüyle açılıyor: Ne oldu, nerede kaçırıldı, nasıl önlenirdi? Sonra masada konuklarımızla motosiklet dünyasının tartışmalı konuları.',
    latest: 'Son bölüm',
    watch: 'İzle',
    watchOnYt: 'YouTube\'da izle',
    subscribe: 'Abone ol',
    allEpisodes: 'Tüm bölümler',
    episode: 'Bölüm',
    special: 'Özel bölüm',
    chapters: 'Bölüm içeriği',
    chaptersHint: 'Bir başlığa tıklayın, video o andan başlasın.',
    crashCard: 'Bu bölümün kaza analizi',
    whatHappened: 'Ne oldu?',
    lesson: 'Ders',
    jumpToCrash: 'Kazaya git',
    guests: 'Konuklar',
    guest: 'Konuk',
    hostsOnly: 'Sertan ve Koray',
    shorts: 'Bu bölümden kısa videolar',
    filterAll: 'Tümü',
    search: 'Bölümlerde ara',
    noResults: 'Bu aramaya uyan bölüm yok.',
    crashIntro: 'Her Moto 101 bölümü gerçek bir kaza ya da ramak kala görüntüsünün analiziyle başlıyor. Burada hepsini kaza türüne göre topladık. Kartlardaki "Kazaya git" bağlantısı, videoyu analizin başladığı saniyeden açar.',
    episodesIntro: 'Bütün bölümler, konular ve konuklarla birlikte. Konuya göre filtreleyin ya da arayın.',
    guestsIntro: 'Moto 101 masasına oturan konuklar ve konuştuğumuz konular.',
    appearedIn: 'Katıldığı bölümler',
    newEvery: 'Yeni bölüm',
    related: 'Diğer bölümler',
    prev: 'Önceki bölüm',
    next: 'Sonraki bölüm',
    home: 'Ana sayfa',
    published: 'Yayın tarihi',
    duration: 'Süre',
    sponsorCta: 'Markanız için Moto 101',
    sponsorCtaText: 'Motosikleti ciddiye alan, ekipmana ve eğitime yatırım yapan bir kitleye ulaşın.',
    contactUs: 'İletişime geçin',
    privacy: 'KVKK ve gizlilik',
    rights: 'Tüm hakları saklıdır.',
    loadVideo: 'Videoyu oynat',
    videoNote: 'Video, oynat düğmesine bastığınızda YouTube\'dan yüklenir.',
    lang: 'English',
    crashLibrary: 'Kaza analizi kütüphanesi',
    crashesCount: 'analiz',
    menu: 'Menü',
  },
  en: {
    nav: { episodes: 'Episodes', crashes: 'Crash Analysis', guests: 'Guests', sponsor: 'Sponsorship', about: 'About', contact: 'Contact' },
    tagline: 'Crash analysis and motorcycle talk',
    heroLead: 'Every episode opens with a real crash: what happened, what was missed, and how it could have been avoided. Then our guests join us for the debates riders never settle. The show is in Turkish.',
    latest: 'Latest episode',
    watch: 'Watch',
    watchOnYt: 'Watch on YouTube',
    subscribe: 'Subscribe',
    allEpisodes: 'All episodes',
    episode: 'Episode',
    special: 'Special',
    chapters: 'Chapters',
    chaptersHint: 'Click a chapter to start the video from there.',
    crashCard: 'This episode\'s crash analysis',
    whatHappened: 'What happened',
    lesson: 'Lesson',
    jumpToCrash: 'Go to the crash',
    guests: 'Guests',
    guest: 'Guest',
    hostsOnly: 'Sertan and Koray',
    shorts: 'Shorts from this episode',
    filterAll: 'All',
    search: 'Search episodes',
    noResults: 'No episodes match this search.',
    crashIntro: 'Every Moto 101 episode starts by breaking down a real crash or near miss. Here they are, grouped by type. "Go to the crash" opens the video at the moment the analysis starts. Episodes are in Turkish.',
    episodesIntro: 'Every episode, with topics and guests. Filter by topic or search. Episodes are in Turkish.',
    guestsIntro: 'The people who have joined us at the Moto 101 table, and what we talked about.',
    appearedIn: 'Episodes',
    newEvery: 'New episode',
    related: 'More episodes',
    prev: 'Previous episode',
    next: 'Next episode',
    home: 'Home',
    published: 'Published',
    duration: 'Length',
    sponsorCta: 'Moto 101 for brands',
    sponsorCtaText: 'Reach riders who take motorcycling seriously and invest in gear and training.',
    contactUs: 'Get in touch',
    privacy: 'Privacy notice',
    rights: 'All rights reserved.',
    loadVideo: 'Play video',
    videoNote: 'The video loads from YouTube when you press play.',
    lang: 'Türkçe',
    crashLibrary: 'Crash analysis library',
    crashesCount: 'analyses',
    menu: 'Menu',
  },
} as const;

export const fmtDate = (iso: string, lang: Lang) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

export const fmtNum = (n: number, lang: Lang) => n.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-GB');

// Kısa rakam biçimi: 1,25 Mn / 102 bin (TR), 1.25M / 102K (EN)
export const fmtCompact = (n: number, lang: Lang, digits = 0) => {
  const [v, u] = n >= 1e6 ? [Math.floor(n / 1e4) / 100, lang === 'tr' ? ' Mn' : 'M'] : n >= 1e4 ? [Math.floor(n / 1e3), lang === 'tr' ? ' bin' : 'K'] : [n, ''];
  const d = n >= 1e6 ? 2 : digits;
  return v.toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-GB', { maximumFractionDigits: d, minimumFractionDigits: n >= 1e6 ? 2 : 0 }) + u;
};
