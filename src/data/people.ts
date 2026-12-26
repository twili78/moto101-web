import type { L } from './episodes';

export interface Person {
  slug: string;
  name: string;
  note?: L;               // kısa unvan
  bio: L;
  photoFrom: string;      // fotoğraf olarak kullanılacak bölüm kapağı (YouTube kimliği)
  links?: { label: string; href: string }[];
}

export const hosts: Person[] = [
  {
    slug: 'sertan-karamollaoglu',
    name: 'Sertan Karamollaoğlu',
    note: { tr: 'Sunucu · İleri sürüş eğitmeni', en: 'Co-host · Advanced riding instructor' },
    bio: {
      tr: '2014\'ten bu yana ileri sürüş eğitmeni. RoSPA Master Trainer ve Examiner, MC Level 3 eğitmen; MEB güvenli ve ileri sürüş öğreticisi. Kaza analizlerini eğitmen gözüyle yapıyor: Ne oldu, nerede kaçırıldı, nasıl önlenirdi?',
      en: 'Advanced riding instructor since 2014. RoSPA Master Trainer and Examiner, MC Level 3 instructor, and certified by the Turkish Ministry of Education in safe and advanced riding. He breaks down each crash the way an instructor would: what happened, what was missed, and how it could have been avoided.',
    },
    photoFrom: 'gY-Xw0-5Ozw',
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/sertankaramollaoglu/' }],
  },
  {
    slug: 'koray-aydogmus',
    name: 'Koray Aydoğmuş',
    note: { tr: 'Sunucu', en: 'Co-host' },
    bio: {
      tr: 'Moto 101\'in sunucusu. Her bölümde sohbeti yönetiyor ve izleyicinin aklındaki soruları masaya getiriyor.',
      en: 'Co-host of Moto 101. He steers each conversation and puts the audience\'s questions on the table.',
    },
    photoFrom: 'T9VCN18v7Jg',
    links: [{ label: 'Instagram', href: 'https://www.instagram.com/korayaydogmus/' }],
  },
];

export const guests: Person[] = [
  {
    slug: 'oytun-yazi', name: 'Oytun Yazı',
    note: { tr: 'Korku Travma Merkezi', en: 'Korku Travma Merkezi' },
    bio: {
      tr: 'Performans sürüşü ve motosiklet tekniğindeki tecrübesiyle iki kez konuğumuz oldu. Tank slapper, kaymayı yönetmek, bike fit, ABS ve fren mesafesi gibi teknik konuları konuştuk; Eskipazar\'da buza yakalandığı hikâyesini anlattı.',
      en: 'Twice our guest, bringing his performance riding experience to technical topics: tank slappers, managing a slide, bike fit, ABS and stopping distances, plus the story of waking up to ice in Eskipazar.',
    },
    photoFrom: 'YmPQMOOuNuw',
  },
  {
    slug: 'burak-ipek', name: 'Burak İpek',
    note: { tr: 'Kuzeyyolcusu', en: 'Kuzeyyolcusu' },
    bio: {
      tr: 'Kuzeyyolcusu adıyla tanınan Burak, Alpler\'e altı kez gitti, North Cape\'e uzanan 25 günlük bir yolculuk yaptı. Eğitmen seçimini, grup sürüşünü ve Avrupa turlarının bütçesini konuştuk.',
      en: 'Known as Kuzeyyolcusu, Burak has ridden the Alps six times and made a 25-day trip to North Cape. We talked about choosing an instructor, group riding and budgeting a European tour.',
    },
    photoFrom: 'nK7F0yJd5_M',
  },
  {
    slug: 'orkun-olgar', name: 'Orkun Olgar',
    bio: {
      tr: '30 yıl ve 500 bin kilometrelik sürüş tecrübesiyle iki kez konuğumuz oldu. Kısa mesafede tam ekipman tartışmasını, Afrika yolculuğunda sıcakla mücadeleyi, cesaret ile risk arasındaki çizgiyi ve eğitim mi tecrübe mi sorusunu konuştuk.',
      en: 'Twice our guest, with 30 years and 500,000 km of riding behind him. We debated full gear for short rides, dealing with heat in Africa, the line between courage and risk, and whether training or experience matters more.',
    },
    photoFrom: 'biKEr8oHXj4',
  },
  {
    slug: 'yosi-mizrahi', name: 'Yosi Mizrahi',
    bio: {
      tr: 'Motosiklet egosunu, sürüş eğitimini, tiyatro turnelerini ve feribota yetişmek için verdiği, bir daha tekrarlamayacağı kararı anlattı.',
      en: 'Talked about ego on two wheels, training, theatre tours and the decision he made to catch a ferry that he would never repeat.',
    },
    photoFrom: 'mN7xwqV7FZA',
  },
  {
    slug: 'aliye-saygi', name: 'Aliye Saygı',
    bio: {
      tr: 'Gobi Çölü\'nden Magadan yoluna, İran\'dan Orta Asya\'ya uzanan yolculuklarını, Magadan yolundaki kazayı ve küçük, hafif motosiklet tercihini anlattı.',
      en: 'Told us about her journeys from the Gobi to the Road of Bones, Iran and Central Asia, her crash on the way to Magadan and why she rides a small, light bike.',
    },
    photoFrom: 'ebcSHE6Ykpo',
  },
  {
    slug: 'onur-caki', name: 'Onur Çakı',
    note: { tr: 'Eğitmen · İçerik üreticisi', en: 'Instructor · Creator' },
    bio: {
      tr: 'Sosyal medyadaki motosiklet tavsiyelerini, takipçi sayısı ile uzmanlık arasındaki farkı ve Nekipedia\'nın hikâyesini konuştuk.',
      en: 'We talked about riding advice on social media, followers versus expertise, and the story of Nekipedia.',
    },
    photoFrom: 'dnZUN67AfaI',
  },
];

export const allPeople = [...hosts, ...guests];
export const personBySlug = (s: string) => allPeople.find((p) => p.slug === s);
