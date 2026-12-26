import feed from './youtube-feed.json';

// Moto 101 bölüm verileri. Yeni bölüm eklemek için listenin başına bir kayıt ekleyin.
// Zamanlar saniye cinsindendir (t). YouTube kimliği: youtube.com/watch?v=<id>

export type L = { tr: string; en: string };

export type TopicKey =
  | 'sehir' | 'teknik' | 'ekipman' | 'secim' | 'seyahat' | 'egitim' | 'fuar';

export type CrashKey = 'kavsak' | 'takip' | 'zemin' | 'sollama' | 'yaya';

export interface Chapter { t: number; tr: string; en: string }

export interface Crash {
  t: number;              // kaza videosunun başladığı saniye
  category: CrashKey;
  situation: L;
  lesson: L;
}

export interface Episode {
  id: string;             // YouTube video kimliği
  no: number | null;      // bölüm numarası; özel bölümlerde null
  slug: string;
  date: string;           // YYYY-MM-DD
  duration: string;       // ISO 8601 (PT22M16S)
  guests: string[];       // guests.ts içindeki slug'lar
  topics: TopicKey[];
  title: L;
  summary: { tr: string[]; en: string[] };
  chapters: Chapter[];
  crash: Crash | null;
  shorts: string[];       // bölümden kesilen Shorts kimlikleri
  auto?: boolean;         // YouTube akışından otomatik eklendi, henüz elle tamamlanmadı
}

export const topicLabels: Record<TopicKey, L> = {
  sehir: { tr: 'Şehir içi sürüş', en: 'City riding' },
  teknik: { tr: 'Sürüş tekniği', en: 'Riding technique' },
  ekipman: { tr: 'Ekipman', en: 'Gear' },
  secim: { tr: 'Motosiklet seçimi', en: 'Choosing a bike' },
  seyahat: { tr: 'Uzun yol ve seyahat', en: 'Touring' },
  egitim: { tr: 'Eğitim ve sürücü zihni', en: 'Training and mindset' },
  fuar: { tr: 'Fuar ve yeni modeller', en: 'Shows and new bikes' },
};

export const crashLabels: Record<CrashKey, L> = {
  kavsak: { tr: 'Kavşak', en: 'Junctions' },
  takip: { tr: 'Takip mesafesi', en: 'Following distance' },
  zemin: { tr: 'Zemin ve tutuş', en: 'Surface and grip' },
  sollama: { tr: 'Sollama ve şerit', en: 'Overtaking and lanes' },
  yaya: { tr: 'Yaya ve filtreleme', en: 'Pedestrians and filtering' },
};

const m = (mm: number, ss: number) => mm * 60 + ss;

export const manualEpisodes: Episode[] = [
  {
    id: 'ELRHfsUe5Ho', no: 17, slug: 'egitim-mi-tecrube-mi-orkun-olgar-ile-motosiklette-risk-ve-ego',
    date: '2026-12-20', duration: 'PT32M47S',
    guests: ['orkun-olgar'], topics: ['egitim'],
    title: {
      tr: 'Eğitim mi, tecrübe mi? Orkun Olgar ile motosiklette risk ve ego',
      en: 'Training or experience? Risk and ego on two wheels with Orkun Olgar',
    },
    summary: {
      tr: [
        'Cesaret nerede biter, aptallık nerede başlar? Orkun Olgar ikinci kez Moto 101\'de. Bölüm, yağmurlu bir günde E-5\'te dar bir aralıktan geçmeye çalışan bir scooter sürücüsünün kazasıyla açılıyor. Ardından konu Orkun\'un Kuzuyayla yolculuğuna ve cesaret ile risk arasındaki gri bölgeye geliyor. Karar anında yolda yalnızsınız; eğitmeniniz yanınızda değil.',
        'Sonra asıl soru: Eğitim mi, tecrübe mi? Orkun 30 yılını, 500 bin kilometresini ve 5 milyon izlenen ilk videosundaki üç kuralı anlatıyor. Sertan Roadcraft\'ın iyi sürücü tanımını, Travis Pastrana ve Ken Block örneklerini konuşuyor. Vardıkları sonuç: ikisi birden.',
      ],
      en: [
        'Where does courage end and recklessness begin? Orkun Olgar is back. The episode opens with a scooter rider on a wet day trying to squeeze through a narrow gap on the E-5. Then Orkun\'s trip to Kuzuyayla and the grey zone between courage and risk: when the moment comes, you are on your own, and your instructor isn\'t there.',
        'Then the real question: training or experience? Orkun talks about 30 years, 500,000 km and the three rules from his first video, which has 5 million views. Sertan explains how Roadcraft defines a good rider, with examples from Travis Pastrana and Ken Block. Their answer: you need both.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Giriş', en: 'Intro' },
      { t: m(0, 31), tr: 'Orkun Olgar yeniden Moto 101\'de', en: 'Orkun Olgar is back' },
      { t: m(0, 53), tr: 'Kaza videosu: yağmurda scooter', en: 'Crash video: a scooter in the rain' },
      { t: m(1, 32), tr: 'Kaza yorumu: dar alan, küçük tekerlek, bozuk zemin', en: 'Analysis: tight gap, small wheel, broken surface' },
      { t: m(4, 0), tr: 'Dibini görmediğiniz çukura girmeyin', en: 'Never ride into a hole you can\'t see the bottom of' },
      { t: m(4, 55), tr: 'E-5 ve emniyet şeridi', en: 'The E-5 and the hard shoulder' },
      { t: m(6, 19), tr: 'Filtreleme yaparken dikkat edilecekler', en: 'What to watch when filtering' },
      { t: m(7, 9), tr: 'Kuzuyayla ve doğada risk', en: 'Kuzuyayla and risk in the wild' },
      { t: m(8, 4), tr: 'Cesaret mi, risk mi?', en: 'Courage or risk?' },
      { t: m(11, 0), tr: 'Motosiklette karar anı', en: 'The moment of decision' },
      { t: m(13, 6), tr: 'Travis Pastrana ve Ken Block örnekleri', en: 'Travis Pastrana and Ken Block' },
      { t: m(14, 27), tr: 'Roadcraft\'a göre iyi sürücü', en: 'A good rider, according to Roadcraft' },
      { t: m(15, 18), tr: 'Teorik bilgi, eğitim ve tecrübe', en: 'Theory, training and experience' },
      { t: m(17, 22), tr: '100 bin kilometre meselesi', en: 'The 100,000 km question' },
      { t: m(17, 32), tr: 'Eğitmen olmayan konuşamaz mı?', en: 'Can only instructors have a say?' },
      { t: m(22, 22), tr: 'Orkun\'un ilk videosu ve üç kuralı', en: 'Orkun\'s first video and his three rules' },
      { t: m(28, 53), tr: 'Eğitmenler kendini neden kabul ettirmeye çalışır?', en: 'Why instructors try to prove themselves' },
      { t: m(31, 18), tr: 'Eğitim ve tecrübe birlikte', en: 'Training and experience together' },
      { t: m(32, 28), tr: 'Kapanış', en: 'Closing' },
    ],
    crash: {
      t: m(0, 53), category: 'zemin',
      situation: {
        tr: 'Yağmurlu bir günde E-5\'te, emniyet şeridi bile olmayan dar bir aralıktan geçmeye çalışan scooter sürücüsünün küçük tekerleği bozuk zemindeki çukura giriyor ve sürücü düşüyor.',
        en: 'On a wet day on the E-5, a scooter rider squeezing through a narrow gap with no hard shoulder drops a small wheel into a pothole and falls.',
      },
      lesson: {
        tr: 'Dibini görmediğiniz bir çukura ya da su birikintisine girmeyin. Gördüğünüze göre davranın, tahmininize göre değil. Küçük tekerlek bozuk zemini çok daha az affeder.',
        en: 'Never ride into a hole or puddle you can\'t see the bottom of. Ride on what you see, not what you guess. Small wheels are far less forgiving of a broken surface.',
      },
    },
    shorts: ['PV_BLw9Iogc', '2xI1W8cGdEo', 'OUvAhfySWsI'],
  },
  {
    id: 'FGHpOB0k27Q', no: 16, slug: 'sehir-icinde-kask-mont-ve-eldiven-yeter-mi',
    date: '2026-12-13', duration: 'PT14M6S',
    guests: [], topics: ['ekipman', 'sehir'],
    title: {
      tr: 'Şehir içinde kask, mont ve eldiven yeter mi?',
      en: 'Are a helmet, jacket and gloves enough in the city?',
    },
    summary: {
      tr: [
        'Uzun yola çıkarken bütün ekipmanı giyiyoruz; peki işe giderken neden bir kısmını evde bırakıyoruz? "Zaten şehir içi", "Çok hızlı gitmiyorum", "Hava 35 derece", "Ben ona göre sürüyorum": Hepimizin duyduğu, bazen kendimize söylediğimiz bahaneler. Bölüm, kırmızı ışıkta duran bir motosikletliye arkadan gelen başka bir motosikletin çarptığı kazayla açılıyor.',
        'Ardından ekipmana geçiyoruz: Sadece kask ve eldiven neden yetmez, 35 derecede tam ekipman mümkün mü, Level 1 ile Level 2 koruma ve A, AA, AAA sınıfları ne anlama gelir, darbe ve sürtünmeye karşı koruma farkı, günlük kıyafet görünümlü ekipmanlar ve scooter kullanırken değişen alışkanlıklar. Dünyanın en iyi ekipmanı da dolapta duruyorsa sizi korumaz.',
      ],
      en: [
        'We wear everything for a long trip, so why leave half of it at home for the commute? "It\'s only the city", "I don\'t go fast", "It\'s 35 degrees", "I ride accordingly": excuses we have all heard, and sometimes told ourselves. It opens with a crash in which a rider waiting at a red light is hit from behind by another motorcycle.',
        'Then the gear: why a helmet and gloves aren\'t enough, whether full gear is realistic at 35°C, Level 1 vs Level 2 armour, what A, AA and AAA ratings mean, impact vs abrasion protection, gear that looks like everyday clothing, and why habits slip on a scooter. The best gear in the world won\'t protect you from the wardrobe.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Öne çıkanlar', en: 'Highlights' },
      { t: m(0, 30), tr: 'Açılış', en: 'Opening' },
      { t: m(0, 51), tr: 'Kaza videosu', en: 'Crash video' },
      { t: m(1, 43), tr: 'Bu kaza nasıl önlenebilirdi?', en: 'How could it have been avoided?' },
      { t: m(2, 19), tr: 'Zemin analizi ve kaygan yüzeyler', en: 'Reading the surface' },
      { t: m(2, 52), tr: 'Kırmızı ışıkta beklerken arkadan gelen tehlike', en: 'The danger from behind at a red light' },
      { t: m(3, 53), tr: 'Ekipman kullanımının önemi', en: 'Why gear matters' },
      { t: m(4, 44), tr: 'Acil servisteki bilek kırıkları', en: 'Broken wrists in A&E' },
      { t: m(5, 12), tr: 'Neden sadece kask ve eldiven yetmez?', en: 'Why a helmet and gloves aren\'t enough' },
      { t: m(6, 9), tr: 'Kasksız sürüşün başkalarına etkisi', en: 'How riding without a helmet affects others' },
      { t: m(7, 8), tr: '35 derece sıcakta tam ekipman', en: 'Full gear at 35°C' },
      { t: m(7, 40), tr: 'Airbag, boyunluk ve korumanın sınırları', en: 'Airbags, neck braces and their limits' },
      { t: m(8, 2), tr: 'Günlük kıyafet görünümlü ekipmanlar', en: 'Gear that looks like everyday clothes' },
      { t: m(8, 28), tr: 'Level 1 ve Level 2 korumalar', en: 'Level 1 vs Level 2 armour' },
      { t: m(9, 17), tr: 'Darbe ve sürtünmeye karşı koruma', en: 'Impact vs abrasion protection' },
      { t: m(9, 44), tr: 'A, AA ve AAA ne anlama geliyor?', en: 'What A, AA and AAA mean' },
      { t: m(10, 43), tr: 'Şehir içinde hangi ekipmanlar gerekli?', en: 'What you need in the city' },
      { t: m(11, 40), tr: '"Ben zaten ona göre sürüyorum!"', en: '"I ride accordingly!"' },
      { t: m(12, 18), tr: 'Dolapta duran ekipman seni korur mu?', en: 'Does gear in the wardrobe protect you?' },
      { t: m(12, 30), tr: 'Terlikle GS ve Vespa kullanmak', en: 'Riding a GS or a Vespa in slippers' },
      { t: m(13, 3), tr: 'Kendi çocuğumuz ekipmansız binse?', en: 'Would we let our own child ride without gear?' },
      { t: m(13, 33), tr: 'Kapanış', en: 'Closing' },
    ],
    crash: {
      t: m(0, 51), category: 'zemin',
      situation: {
        tr: 'Kırmızı ışıkta, zemindeki parlak lekenin (yağ ya da mazot) üzerinde duran motosikletliye, arkadan gelen bir motosiklet aynı lekede duramayıp çarpıyor.',
        en: 'At a red light, a rider waits on a shiny patch of oil or diesel; another motorcycle arriving behind can\'t stop on the same patch and hits him.',
      },
      lesson: {
        tr: 'Işığa yaklaşırken zemini oku ve tekerleği kaygan lekenin üzerinden geçirme. En önde bekliyorsan aynadan arkadan gelenin durabildiğini kontrol et. Aynı ışıkta lekenin kenarına çeken iki sürücü, bunun öngörülebilir olduğunu gösteriyor.',
        en: 'Read the surface as you approach the lights and keep your wheels off the slick patch. If you\'re at the front, use your mirrors to check that whoever is behind can stop. Two riders at the same light pulled aside from the patch: it could be foreseen.',
      },
    },
    shorts: ['fqUFasPvbnc', 'mSlf7BV4Ajo', '2dmXLBU0xDU'],
  },
  {
    id: 'P9bYd7ZowX8', no: 15, slug: 'ilk-6-ayda-neden-dusuyorlar-125-cc-nin-soylenmeyen-tehlikesi',
    date: '2026-12-06', duration: 'PT16M50S',
    guests: [], topics: ['egitim', 'secim'],
    title: {
      tr: 'İlk 6 ayda neden düşüyorlar? 125 cc\'nin söylenmeyen tehlikesi',
      en: 'Why do new riders crash in the first six months? The hidden danger of 125 cc',
    },
    summary: {
      tr: [
        'Öndeki arkadaşın viraja rahatça girdi, sen de peşindesin. O an hızını kendin mi seçiyorsun, yoksa arayı açmamak için onun temposuna mı çıkıyorsun? Bölüm, emniyet şeridinde ilerleyen bir motosikletlinin önüne bir aracın kırdığı kazayla açılıyor; Sertan ve Koray kendi başlarından geçen iki benzer olayı anlatıyor.',
        'Ardından özgüven: Sürüş geliştikçe sınırımızı nasıl algılıyoruz, kamera kayıttayken ya da arkadaş grubuyla sürerken o sınırı neden zorluyoruz? İkarus\'un hikâyesi, kendi motosikletini tanımak ve 125 ya da 250 cc ile başlayan biri için motosikleti büyütmenin zamanı. Bölüm, Honda Gold Wing\'den cross motosikletine uzanan hayal garajıyla kapanıyor.',
      ],
      en: [
        'Your friend sweeps into the corner ahead and you follow. Are you choosing your own speed, or quietly matching theirs so the gap doesn\'t open? It opens with a crash on the hard shoulder where a car cuts across in front of the rider, and Sertan and Koray share two similar moments of their own.',
        'Then confidence: how we sense our limits as we improve, and why we push them when the camera is rolling or the group is ahead. The story of Icarus, knowing your own bike, and when someone who started on 125 or 250 cc should move up. It ends with a dream garage, from a Honda Gold Wing to a motocross bike.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Bölümden kısa anlar', en: 'Highlights' },
      { t: m(0, 42), tr: 'Açılış', en: 'Opening' },
      { t: m(1, 17), tr: 'Emniyet şeridi kazası ve benzer tecrübelerimiz', en: 'A hard-shoulder crash and our own close calls' },
      { t: m(5, 15), tr: 'Sürüş geliştikçe özgüven nasıl değişiyor?', en: 'How confidence changes as you improve' },
      { t: m(5, 44), tr: 'İkarus\'un hikâyesi ve virajda sınırı aşmak', en: 'Icarus, and going past your limit in a corner' },
      { t: m(8, 14), tr: 'Sosyal medya ve kameranın sürüşe etkisi', en: 'How social media and cameras change riding' },
      { t: m(8, 41), tr: 'Grup sürüşünde arkadaşının temposuna kapılmak', en: 'Getting pulled into a friend\'s pace' },
      { t: m(9, 45), tr: 'Kendi sınırını ve motosikletini tanımak', en: 'Knowing your limits and your bike' },
      { t: m(11, 16), tr: 'Motosikleti ne zaman büyütmeli?', en: 'When to move up a size' },
      { t: m(12, 38), tr: 'Hayalimizdeki motosiklet garajı', en: 'Our dream garage' },
      { t: m(13, 40), tr: 'Café racer adı nereden geliyor?', en: 'Where the name café racer comes from' },
      { t: m(14, 42), tr: 'Garaj listesinin devamı', en: 'More of the garage list' },
      { t: m(16, 19), tr: 'Senin garajında neler olurdu?', en: 'What would be in your garage?' },
    ],
    crash: {
      t: m(1, 17), category: 'sollama',
      situation: {
        tr: 'Emniyet şeridinde, çok da hızlı olmayan bir motosikletlinin önüne bir araç aniden sağa kırıyor ve tepki için alan kalmıyor.',
        en: 'On the hard shoulder, a car suddenly swings right in front of a rider who isn\'t going especially fast, leaving no room to react.',
      },
      lesson: {
        tr: 'Emniyet şeridi motosikletlinin alanı değil; arıza ve acil durum için var. Oradan geçmek zorundaysan hızını trafiğe göre düşür ve her an bir aracın önüne girebileceğine hazır sür.',
        en: 'The hard shoulder isn\'t the rider\'s lane; it exists for breakdowns and emergencies. If you have to use it, slow down relative to the traffic and ride ready for a car to pull in at any moment.',
      },
    },
    shorts: ['meO_KVGxpx4', '46kwi-Pqk28'],
  },
  {
    id: 'kunAg2qDxAk', no: 14, slug: 'en-riskli-donem-acemilik-mi-ozguven-mi',
    date: '2026-11-29', duration: 'PT44M11S',
    guests: ['oytun-yazi', 'burak-ipek'], topics: ['egitim', 'teknik'],
    title: {
      tr: 'Motosiklette en riskli dönem hangisi? Acemilik mi, fazla özgüven mi?',
      en: 'When are riders most at risk: as beginners or once they get overconfident?',
    },
    summary: {
      tr: [
        'Oytun Yazı ikinci kez Moto 101 masasında. Kuzeyyolcusu Burak İpek de sohbete katılıyor. Bölümün ana sorusu çok motosikletlinin kendine sorduğu bir soru: Kaza riski en çok yolun başındayken mi yüksek, yoksa birkaç sezon sonra "artık öğrendim" dediğimizde mi?',
        'Burak\'la birlikte yerleşim yerinde art arda sollama yapan bir motosikletlinin kazasını yorumluyoruz. Ardından ABS\'nin farklı zeminlerde fren mesafesine etkisini, kamera kayıttayken sürüşün nasıl değiştiğini ve Yamaha Ténéré 700\'ün 21 inç ön tekerinin asfaltta nasıl hissettirdiğini konuşuyoruz. Bölüm, Oytun\'un 2008 kışında Eskipazar\'da yazlık tulumla buza yakalandığı hikâyeyle kapanıyor.',
      ],
      en: [
        'Oytun Yazı returns to Moto 101, joined by Burak İpek (Kuzeyyolcusu). The core question: are riders most at risk when they are new, or a few seasons in, when they start to feel they have it figured out?',
        'We break down a crash in which a rider overtakes twice in a built-up area near a junction, then talk about how ABS changes stopping distances on different surfaces, how riding changes when the camera is rolling, and what a 21-inch front wheel feels like on tarmac. It ends with Oytun\'s story of waking up to ice in Eskipazar in 2008, wearing summer gear.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Oytun Yazı yeniden Moto 101\'de', en: 'Oytun Yazı is back' },
      { t: m(4, 53), tr: 'Burak İpek\'le kaza görüntüsünü yorumluyoruz', en: 'Crash analysis with Burak İpek' },
      { t: m(11, 26), tr: 'ABS fren mesafesini kısaltır mı?', en: 'Does ABS shorten stopping distance?' },
      { t: m(15, 30), tr: 'Acemilik mi, fazla özgüven mi?', en: 'Inexperience or overconfidence?' },
      { t: m(21, 7), tr: 'Kamera kayıttayken nasıl sürüyoruz?', en: 'How we ride when the camera is on' },
      { t: m(25, 37), tr: 'Yamaha Ténéré 700 ve asfaltta 21 inç ön teker', en: 'Yamaha Ténéré 700 and a 21-inch front wheel on tarmac' },
      { t: m(34, 34), tr: 'Oytun\'un Eskipazar hikâyesi', en: 'Oytun\'s Eskipazar story' },
    ],
    crash: {
      t: m(4, 53), category: 'sollama',
      situation: {
        tr: 'Yerleşim yerinde, kavşağa yaklaşırken art arda iki aracı yüksek hızla sollayan motosikletli, sola dönen bir kamyonetle çarpışıyor.',
        en: 'In a built-up area, a rider overtakes two vehicles at high speed while approaching a junction and collides with a van turning left.',
      },
      lesson: {
        tr: 'Kavşakta sollama yapılmaz, yerleşim yerinde hız düşürülür. Diğer sürücü hata yapsa da yapmasa da, olası her senaryoyu önceden düşünüp önlemini almak motosikletliye düşer.',
        en: 'No overtaking at junctions, and slow right down in built-up areas. Whether or not the other driver is at fault, it is the rider\'s job to think through every scenario in advance.',
      },
    },
    shorts: ['zJ3QvajI4SY', 'N7SCY_t5Bvw', 'Eyf3j8t4KgU'],
  },
  {
    id: 'nK7F0yJd5_M', no: 13, slug: 'alpler-mi-norvec-mi',
    date: '2026-11-22', duration: 'PT27M11S',
    guests: ['burak-ipek'], topics: ['seyahat'],
    title: {
      tr: 'Alpler mi, Norveç mi? Motosikletle hangisi daha zor?',
      en: 'The Alps or Norway: which is harder on a motorcycle?',
    },
    summary: {
      tr: [
        'Kuzeyyolcusu Burak İpek bu kez yurt dışı turlarını anlatıyor. Alpler\'e neden altı kez gittiğini, bir haftalık turun bütçesini nasıl çıkardığını ve motosikleti gemiyle Trieste\'ye göndermenin nasıl işlediğini konuşuyoruz.',
        'North Cape yolculuğunda İskandinavya\'da geçen 6.100 kilometre, yağmur, feribotlar ve artçıyla sürüşün günlük planı nasıl değiştirdiği bölümün ikinci yarısında. Bölüm, görüşü kapatan bir minibüsün yol açtığı kavşak kazasının analiziyle açılıyor.',
      ],
      en: [
        'Burak İpek (Kuzeyyolcusu) talks about riding abroad: why he has been to the Alps six times, how he budgets a one-week tour, and what shipping a bike to Trieste involves.',
        'The second half covers his North Cape trip: 6,100 km through Scandinavia, rain, ferries and how riding two-up changes daily distances. The episode opens with a junction crash where a minibus blocks the rider\'s view.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Açılış', en: 'Opening' },
      { t: m(1, 11), tr: 'Kavşak kazası', en: 'Junction crash' },
      { t: m(1, 47), tr: 'Kaza analizi ve hedefe kilitlenme', en: 'Analysis and target fixation' },
      { t: m(3, 26), tr: 'Acil fren pratiği', en: 'Practising emergency braking' },
      { t: m(5, 32), tr: 'Kuzeyyolcusu adı nasıl doğdu?', en: 'Where the name Kuzeyyolcusu came from' },
      { t: m(7, 18), tr: 'Burak neden Alpler\'e altı kez gitti?', en: 'Why Burak went to the Alps six times' },
      { t: m(7, 48), tr: 'Alpler turu bütçesi', en: 'Budgeting an Alps tour' },
      { t: m(8, 55), tr: 'Motosikleti gemiyle gönderme ve Trieste', en: 'Shipping the bike to Trieste' },
      { t: m(11, 59), tr: 'North Cape ve 25 günlük yolculuk', en: 'North Cape: a 25-day trip' },
      { t: m(13, 20), tr: 'Norveç\'te yağmur, feribotlar ve yol koşulları', en: 'Rain, ferries and roads in Norway' },
      { t: m(15, 56), tr: 'Artçıyla günlük mesafe planı', en: 'Planning daily distance two-up' },
      { t: m(16, 31), tr: 'Alpler ve Norveç karşılaştırması', en: 'Alps vs Norway' },
      { t: m(17, 23), tr: 'Avrupa\'da motosiklet kiralama', en: 'Renting a bike in Europe' },
      { t: m(18, 32), tr: 'Alpler\'de değişen hava ve Grossglockner', en: 'Changing weather and Grossglockner' },
      { t: m(20, 7), tr: 'Norveç\'te konaklama ve yemek', en: 'Accommodation and food in Norway' },
      { t: m(21, 58), tr: 'Norveç\'te Türk plakasıyla karşılaşmalar', en: 'Meeting people with a Turkish plate' },
      { t: m(23, 7), tr: 'Naked motosikletle North Cape planı', en: 'North Cape on a naked bike' },
      { t: m(24, 19), tr: 'Burak\'ın hayalindeki garaj', en: 'Burak\'s dream garage' },
      { t: m(25, 31), tr: 'Kapanış', en: 'Closing' },
    ],
    crash: {
      t: m(1, 11), category: 'kavsak',
      situation: {
        tr: 'Kavşakta duran bir minibüs görüşü kapatıyor ve motosikletli gelişen tehlikeyi son anda fark ediyor.',
        en: 'A minibus at a junction blocks the view, and the rider spots the hazard only at the last moment.',
      },
      lesson: {
        tr: 'Görüş kapalıysa hızı ona göre ayarla, tehlikeye değil kaçış yoluna bak. Acil fren de ihtiyaç anında değil, önceden çalışılarak öğrenilir.',
        en: 'When the view is blocked, adjust your speed, and look at your escape route rather than the hazard. Emergency braking has to be practised before you need it.',
      },
    },
    shorts: ['cbDGRtutnPM', 'G_diG5ZbINU', 'ly1qbz0UhDk', 'o72q_F85Mbw'],
  },
  {
    id: '8wuxh1xRMR0', no: 12, slug: 'su-gecirmez-ekipman-membran',
    date: '2026-11-15', duration: 'PT19M38S',
    guests: [], topics: ['ekipman'],
    title: {
      tr: 'Su geçirmez ekipman neden ıslatır? Membran gerçeği',
      en: 'Why does waterproof gear still get you wet? The truth about membranes',
    },
    summary: {
      tr: [
        'Kusur karşı tarafta olsa bile fiziksel bedeli çoğu zaman motosikletli öder. Bölüm, son anda şerit değiştiren bir araçla yaşanan kazayla açılıyor: hız, takip mesafesi, kaygan yol boyaları ve ekipmansız sürüşün sonucu.',
        'Ardından kış sürüşüne geçiyoruz. Üç katman kuralı, ısıtmalı ekipmanlar, A, AA ve AAA koruma sınıfları, membranların nasıl çalıştığı ve neden zamanla su almaya başladığı, botlar, dizlik ve gövde koruyucular, Pinlock\'un vizörde buğuyu nasıl önlediği. Soğukta kasılmadan ve görüşü kaybetmeden sürmek de güvenliğin bir parçası.',
      ],
      en: [
        'Even when the other driver is at fault, the rider usually pays the physical price. The episode opens with a crash involving a last-second lane change: speed, following distance, slippery road paint and riding without gear.',
        'Then it is all about winter riding: the three-layer rule, heated gear, A/AA/AAA protection ratings, how membranes work and why they start to leak, boots, knee and body armour, and how a Pinlock keeps the visor clear.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Açılış', en: 'Opening' },
      { t: m(1, 22), tr: 'Kaza videosu', en: 'Crash video' },
      { t: m(1, 47), tr: 'Hız, takip mesafesi ve yol boyası', en: 'Speed, following distance and road paint' },
      { t: m(3, 29), tr: 'Kusurlu olan araç, bedeli ödeyen motosikletli', en: 'The car is at fault, the rider pays' },
      { t: m(5, 50), tr: 'Ekipman kazada neyi değiştirir?', en: 'What gear changes in a crash' },
      { t: m(6, 56), tr: 'Kışlık motosiklet ekipmanı', en: 'Winter gear' },
      { t: m(7, 9), tr: 'Üç katman kuralı', en: 'The three-layer rule' },
      { t: m(8, 14), tr: 'Isıtmalı ekipmanlar', en: 'Heated gear' },
      { t: m(8, 43), tr: 'A, AA ve AAA koruma sınıfları', en: 'A, AA and AAA ratings' },
      { t: m(9, 4), tr: 'Soğuk, kasılma ve motosiklet hâkimiyeti', en: 'Cold, tension and control' },
      { t: m(10, 12), tr: 'Membranlar nasıl çalışır?', en: 'How membranes work' },
      { t: m(10, 58), tr: 'Membranlar neden su almaya başlar?', en: 'Why membranes start to leak' },
      { t: m(12, 10), tr: 'Su en çok nereden girer?', en: 'Where water gets in' },
      { t: m(12, 45), tr: 'Zorunlu ekipman ve olası düzenlemeler', en: 'Mandatory gear and possible rules' },
      { t: m(13, 48), tr: 'Yazlık ve kışlık kıyafet farkı', en: 'Summer vs winter gear' },
      { t: m(15, 16), tr: 'Motosiklet botları', en: 'Boots' },
      { t: m(16, 36), tr: 'Harici dizlik ve body armor', en: 'Knee guards and body armour' },
      { t: m(18, 3), tr: 'Pinlock nasıl çalışır?', en: 'How a Pinlock works' },
      { t: m(19, 26), tr: 'Kapanış', en: 'Closing' },
    ],
    crash: {
      t: m(1, 22), category: 'sollama',
      situation: {
        tr: 'Son anda şerit değiştiren bir araç, hızlı gelen ve ekipmansız bir motosikletlinin önüne çıkıyor.',
        en: 'A car changes lanes at the last moment in front of a fast-moving rider with no protective gear.',
      },
      lesson: {
        tr: 'Kusurlu olan karşı taraf olsa da bedeli motosikletli öder. Hız ve takip mesafesi tepki payını belirler. Ekipman kazayı önlemez, ama darbenin vücuttaki etkisini azaltır.',
        en: 'The other driver may be at fault, but the rider pays. Speed and following distance decide how much time you have to react. Gear doesn\'t prevent the crash, but it reduces what the impact does to your body.',
      },
    },
    shorts: ['W5OHMi81r3Q', 'BEalfSdfAfU', '96FOplHhwL0'],
  },
  {
    id: 'biKEr8oHXj4', no: 10, slug: 'yaya-her-zaman-hakli-mi-orkun-olgar',
    date: '2026-11-08', duration: 'PT34M8S',
    guests: ['orkun-olgar'], topics: ['ekipman', 'sehir'],
    title: {
      tr: 'Yaya her zaman haklı mı? Orkun Olgar ile kaza analizi',
      en: 'Is the pedestrian always right? Crash analysis with Orkun Olgar',
    },
    summary: {
      tr: [
        'Konuğumuz Orkun Olgar. Bir yaya ile motosikletlinin karıştığı kazayı inceleyerek başlıyoruz. Araçların arasından ilerlerken görünmeyen yayalar, artçılı sürüş ve trafikte karşılıklı sorumluluk masada.',
        'Bölümün büyük kısmı motosiklet dünyasının bitmeyen tartışmalarından birine ayrılıyor: Beş dakikalık yol için de tam ekipman mı? Orkun kendi deneyimini anlatırken Sertan eğitmen gözüyle riski azaltmanın yollarını konuşuyor. Scooter ve uzun yol motosikletinde ekipman tercihi, sosyal medyada örnek olmanın sorumluluğu ve Orkun\'un Afrika yolculuğunda sıcakla mücadelesi de bu bölümde.',
      ],
      en: [
        'Our guest is Orkun Olgar. We start with a crash between a pedestrian and a rider: hidden pedestrians while filtering, riding two-up and shared responsibility in traffic.',
        'Most of the episode is about a debate that never ends: full gear even for a five-minute ride? Orkun shares his own habits while Sertan explains how an instructor thinks about reducing risk. Also covered: gear on a scooter vs a touring bike, being a role model on social media, and dealing with heat on Orkun\'s Africa trip.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Orkun Olgar ile açılış', en: 'Opening with Orkun Olgar' },
      { t: m(1, 31), tr: 'Kaza analizi: yaya ve motosikletli', en: 'Crash analysis: pedestrian and rider' },
      { t: m(5, 30), tr: 'Filtreleme, görünmeyen yayalar ve artçılı sürüş', en: 'Filtering, hidden pedestrians, riding two-up' },
      { t: m(9, 58), tr: 'Trafikte öncelik, saygı ve sorumluluk', en: 'Priority, respect and responsibility' },
      { t: m(12, 4), tr: 'Kısa mesafede tam ekipman tartışması', en: 'Full gear for short rides?' },
      { t: m(18, 23), tr: 'Tecrübe ve yeni sürücülere örnek olmak', en: 'Experience and setting an example' },
      { t: m(21, 54), tr: 'Ekipmanda koruma ve konfor dengesi', en: 'Balancing protection and comfort' },
      { t: m(25, 29), tr: 'Scooter ve uzun yol motosikletinde ekipman', en: 'Gear on a scooter vs a tourer' },
      { t: m(29, 15), tr: 'Ekipman teknolojisinin geleceği', en: 'The future of gear technology' },
      { t: m(31, 43), tr: 'Afrika yolculuğu: sıcakla mücadele', en: 'Africa trip: dealing with heat' },
      { t: m(33, 38), tr: 'Kapanış', en: 'Closing' },
    ],
    crash: {
      t: m(1, 31), category: 'yaya',
      situation: {
        tr: 'Trafikte araçların arasından ilerleyen bir motosikletli ile bir yaya arasında yaşanan kaza.',
        en: 'A collision between a pedestrian and a rider filtering through traffic.',
      },
      lesson: {
        tr: 'Filtrelerken en büyük tehlike göremediğin yerden çıkan yayadır. Hızı görüş mesafesine göre seç; trafikte haklılık değil karşılıklı sorumluluk korur.',
        en: 'When filtering, the biggest danger is the pedestrian you can\'t see. Match your speed to what you can see. In traffic, shared responsibility protects you, not being in the right.',
      },
    },
    shorts: ['ubXRhGYNqd0', 'gj18j32INos', 'kxDKtC3Zr1M', 'WgSTHOkZeZY'],
  },
  {
    id: 'tM1KtfchV1A', no: null, slug: 'eicma-2026',
    date: '2026-11-04', duration: 'PT17M53S',
    guests: [], topics: ['fuar'],
    title: {
      tr: 'EICMA 2026\'yı birlikte gezelim: motosikletler, detaylar ve ilk izlenimler',
      en: 'Walking EICMA 2026: bikes, details and first impressions',
    },
    summary: {
      tr: [
        'Bu kez stüdyoda değil, Milano\'daki EICMA 2026 fuarındayız. Stantları gezip motosikletlere farklı açılardan yakından bakıyor, dikkat çeken detayları gösteriyoruz.',
        'Anlatılanlar fuardaki gözlemler ve ilk izlenimlerdir; sürüş testi yapılmış bir inceleme değildir.',
      ],
      en: [
        'This time we are out of the studio and on the floor at EICMA 2026 in Milan, getting close to the new bikes and the details that stood out.',
        'These are first impressions from the show, not ride tests.',
      ],
    },
    chapters: [],
    crash: null,
    shorts: ['gk6i0iCUoew'],
  },
  {
    id: 'gY-Xw0-5Ozw', no: 9, slug: 'africa-twin-235000-km',
    date: '2026-11-01', duration: 'PT19M6S',
    guests: [], topics: ['secim'],
    title: {
      tr: 'Africa Twin ile 235.000 km: neyi sevdim, neler sorun çıkardı?',
      en: '235,000 km on an Africa Twin: what I loved and what went wrong',
    },
    summary: {
      tr: [
        'Sertan, eğitimlerde, şehirde, uzun yolda ve arazide kullandığı Honda Africa Twin CRF1000L ile 235.000 kilometrelik deneyimini anlatıyor. Güvenilirlik neden önemli, neler memnun etti, neler etmedi?',
        '217.000 km\'de çıkan egzantrik zinciri sorunu, yedek parça teslim süreleri, buji ve hava filtresine erişim, motosikleti altı ay yatıran ve sonunda CKP sensöründe çıkan arıza, arka teker rulmanı ve süspansiyonda yapılan değişiklikler. Bölüm, öndeki aracın geçeceğini varsayan bir sürücünün kazasıyla açılıyor. Anlatılanlar tek bir motosikletin kullanım deneyimidir; her Africa Twin\'de aynı sorunların yaşanacağı anlamına gelmez.',
      ],
      en: [
        'Sertan talks about 235,000 km on his Honda Africa Twin CRF1000L, used for training, city riding, touring and off-road. Why reliability matters, and what has and hasn\'t impressed him.',
        'Topics include a cam chain tensioner issue at 217,000 km, parts lead times, access to plugs and the air filter, a six-month mystery fault finally traced to the CKP sensor, the rear wheel bearing and suspension changes. This is one owner\'s experience, not a verdict on every Africa Twin.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Açılış', en: 'Opening' },
      { t: m(0, 49), tr: 'Kaza videosu', en: 'Crash video' },
      { t: m(1, 21), tr: 'Kaza analizi: takip mesafesi ve yanlış varsayımlar', en: 'Analysis: following distance and false assumptions' },
      { t: m(2, 49), tr: 'İşler ters giderse B planın var mı?', en: 'Do you have a plan B?' },
      { t: m(4, 9), tr: 'Africa Twin ile 235.000 km', en: '235,000 km on an Africa Twin' },
      { t: m(5, 48), tr: 'Eğitimlerde ve turlarda güvenilirlik', en: 'Reliability for training and touring' },
      { t: m(6, 59), tr: 'Egzantrik zinciri ve yedek parça sorunu', en: 'Cam chain tensioner and parts supply' },
      { t: m(8, 37), tr: 'Buji ve hava filtresine erişim', en: 'Access to plugs and air filter' },
      { t: m(9, 48), tr: 'Altı ay çözülemeyen arıza', en: 'A fault that took six months to fix' },
      { t: m(12, 15), tr: 'CKP sensörü ve arızanın çözümü', en: 'The CKP sensor fix' },
      { t: m(14, 10), tr: 'Africa Twin\'i kullanmaya devam edecek miyim?', en: 'Will I keep riding it?' },
      { t: m(16, 24), tr: 'Arka tekerlek rulmanı', en: 'Rear wheel bearing' },
      { t: m(16, 55), tr: 'Arazi kullanımı ve süspansiyon', en: 'Off-road use and suspension' },
      { t: m(18, 24), tr: 'Sorularınız ve kapanış', en: 'Your questions and closing' },
    ],
    crash: {
      t: m(0, 49), category: 'takip',
      situation: {
        tr: 'Motosikletli, öndeki aracın geçeceğini varsayarak devam ediyor; araç ise beklenmedik şekilde duruyor.',
        en: 'The rider assumes the car ahead will go, but it stops unexpectedly.',
      },
      lesson: {
        tr: 'Diğer sürücünün ne yapacağını varsayma, niyetini oku. Yeterli takip mesafesi ve hazır bir B planı, yanlış varsayımın bedelini sıfırlar.',
        en: 'Don\'t assume what the other driver will do; read their intent. Enough following distance and a ready plan B take the cost out of a wrong assumption.',
      },
    },
    shorts: ['p_QECc1LL3c', 'hz0Jt94VXGU'],
  },
  {
    id: 'T9VCN18v7Jg', no: 8, slug: 'tek-motosiklet-secsek-ne-alirdik',
    date: '2026-10-25', duration: 'PT11M43S',
    guests: [], topics: ['secim'],
    title: {
      tr: 'Hem şehir hem uzun yol: tek motosiklet seçsek ne alırdık?',
      en: 'City and touring: if we could only have one bike, what would it be?',
    },
    summary: {
      tr: [
        'Hayalimizdeki motosiklet gerçekten ihtiyacımız olan motosiklet mi? Sosyal medya ve arkadaş çevresi seçimimizi ne kadar etkiliyor? Bu bölümde konuk yok; Sertan ve Koray farklı senaryolar üzerinden kendi tercihlerini ve gerekçelerini anlatıyor.',
        'İstanbul trafiği, artçılı uzun yol, ilk motosiklet, scooter ya da vitesli, yüksek hacimli DCT modellerle başlamanın zorlukları ve satın almadan önce eğitim alıp farklı modelleri denemenin önemi. Bölüm, "beni gördü" varsayımının yol açtığı bir kavşak kazasıyla açılıyor.',
      ],
      en: [
        'Is the bike you dream about the bike you actually need? How much do social media and friends shape the choice? No guest this time: Sertan and Koray walk through different scenarios and explain their own picks.',
        'Istanbul traffic, touring two-up, a first bike, scooter or geared, the challenges of starting on a big DCT bike, and why training and test rides should come before buying. It opens with a junction crash caused by assuming the other driver had seen the rider.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Açılış', en: 'Opening' },
      { t: m(0, 26), tr: 'Kaza videosu', en: 'Crash video' },
      { t: m(0, 43), tr: 'Kaza analizi: görülmek, bakış ve hazırlıklı olmak', en: 'Analysis: being seen, vision and readiness' },
      { t: m(2, 55), tr: 'Motosiklet seçimindeki en büyük hata', en: 'The biggest mistake when choosing a bike' },
      { t: m(3, 59), tr: 'Sosyal medya ve arkadaş etkisi', en: 'Social media and friends' },
      { t: m(4, 40), tr: 'Kullanım amacı ve kişiye uygun motosiklet', en: 'Matching the bike to the use and the rider' },
      { t: m(5, 31), tr: 'Scooter tercihi', en: 'Choosing a scooter' },
      { t: m(6, 45), tr: 'İstanbul trafiği için motosiklet', en: 'A bike for Istanbul traffic' },
      { t: m(7, 30), tr: 'Artçılı uzun yol tercihi', en: 'Touring two-up' },
      { t: m(7, 55), tr: 'İlk motosiklet seçimi', en: 'Choosing a first bike' },
      { t: m(8, 55), tr: 'Hem şehir hem tur: tek motosiklet', en: 'One bike for city and touring' },
      { t: m(9, 57), tr: 'Başlangıçta zorlayabilecek motosikletler', en: 'Bikes that are hard to start on' },
      { t: m(10, 42), tr: 'Satın almadan önce ne yapmalı?', en: 'What to do before buying' },
      { t: m(11, 20), tr: 'En çok abartılan motosiklet hangisi?', en: 'The most overrated bike?' },
    ],
    crash: {
      t: m(0, 26), category: 'kavsak',
      situation: {
        tr: 'Kavşakta motosikletli, diğer sürücünün kendisini gördüğünü varsayarak durmaya hazır olmadan hızlanıyor.',
        en: 'At a junction, the rider assumes the other driver has seen them and accelerates without being ready to stop.',
      },
      lesson: {
        tr: '"Beni gördü" bir varsayımdır, garanti değil. Hedefe kilitlenmeden kaçış yoluna bak ve kavşağı geçene kadar durmaya hazır ol.',
        en: '"They\'ve seen me" is an assumption, not a guarantee. Don\'t fixate on the hazard, look for the way out, and be ready to stop until you\'re through.',
      },
    },
    shorts: ['6daOQIFA9I8', 'EC1M2LvLVRw'],
  },
  {
    id: '7tFp7HOgn6U', no: 7, slug: 'egitmen-anlattigini-uygulamiyorsa-kuzeyyolcusu',
    date: '2026-10-18', duration: 'PT23M27S',
    guests: ['burak-ipek'], topics: ['egitim'],
    title: {
      tr: 'Eğitmen anlattığını uygulamıyorsa? Kuzeyyolcusu Burak İpek',
      en: 'What if the instructor doesn\'t ride the way they teach? With Burak İpek',
    },
    summary: {
      tr: [
        'İyi motosiklet sürmek iyi eğitmen olmaya yeter mi? Güvenli sürüş anlatan biri kendi sürüşünde anlattıklarını uygulamıyorsa ne olur? Kuzeyyolcusu Burak İpek\'le motosiklet eğitiminde güveni ve eğitmen seçimini konuşuyoruz.',
        'Sohbet Burak\'ın sık motosiklet değiştirmesiyle başlıyor; bir ramak kala videosuna, grup sürüşündeki yetişme baskısına ve "ileri sürüş mü, ileri apaçilik mi?" tartışmasına uzanıyor. Kazaları saklamak yerine ders çıkarmak ve eğitim almak isteyen birinin nelere bakması gerektiği de bölümde.',
      ],
      en: [
        'Is being a good rider enough to be a good instructor? And what if someone who teaches safe riding doesn\'t ride that way? We talk trust and choosing an instructor with Burak İpek (Kuzeyyolcusu).',
        'From Burak\'s habit of changing bikes to a near-miss video, the pressure to keep up in group rides, learning from crashes instead of hiding them, and what to look for when you want training.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Öne çıkanlar', en: 'Highlights' },
      { t: m(0, 47), tr: 'Kuzeyyolcusu Burak İpek\'le tanışın', en: 'Meet Burak İpek' },
      { t: m(2, 8), tr: 'Neden bu kadar sık motosiklet değiştiriyor?', en: 'Why he changes bikes so often' },
      { t: m(3, 16), tr: 'Ramak kala videosu', en: 'Near-miss video' },
      { t: m(4, 2), tr: 'Sollama, öngörü ve gruba yetişme baskısı', en: 'Overtaking, anticipation, group pressure' },
      { t: m(6, 38), tr: 'Sürüş eğitimi ve sistem tartışması', en: 'Riding systems debate' },
      { t: m(9, 21), tr: 'Anlattığını uygulayan eğitmen', en: 'Instructors who practise what they teach' },
      { t: m(11, 23), tr: 'Tavsiye vermek mi, öğretmek mi?', en: 'Giving advice vs teaching' },
      { t: m(13, 0), tr: 'Kazaları saklamak ve ders çıkarmak', en: 'Hiding crashes vs learning from them' },
      { t: m(14, 58), tr: 'Türkiye\'de ve yurt dışında sürüş', en: 'Riding in Turkey and abroad' },
      { t: m(17, 20), tr: 'Motosiklet eğitmeni nasıl seçilir?', en: 'How to choose an instructor' },
      { t: m(22, 42), tr: 'Kapanış', en: 'Closing' },
    ],
    crash: {
      t: m(3, 16), category: 'sollama',
      situation: {
        tr: 'Ramak kala: grup sürüşünde öndekilere yetişmeye çalışırken yapılan bir sollama.',
        en: 'Near miss: an overtake made while trying to keep up with the group.',
      },
      lesson: {
        tr: 'Grup sürüşünde herkes kendi hızında sürer. Yetişme baskısıyla verilen sollama kararı, öngörünün yerini alamaz.',
        en: 'In a group, everyone rides at their own pace. An overtake driven by the urge to keep up is no substitute for anticipation.',
      },
    },
    shorts: ['iROUc1in9Pc', '3ZqN0SdjJhc'],
  },
  {
    id: '2_mr7QYLQ34', no: 6, slug: 'buyuk-motosiklet-daha-mi-guvenli',
    date: '2026-10-11', duration: 'PT17M26S',
    guests: [], topics: ['secim'],
    title: {
      tr: 'Büyük motosiklet daha mı güvenli? Güven hissi yanıltıyor mu?',
      en: 'Is a bigger bike safer, or does it just feel that way?',
    },
    summary: {
      tr: [
        'Büyük motosiklet gerçekten daha mı güvenli, yoksa üzerinde yalnızca daha güvende mi hissediyoruz? Sertan ve Koray güvende hissetmek ile güvenli olmak arasındaki farkı konuşuyor.',
        'Şehir içinde ağırlık ve manevra, yan rüzgâr, artçı ve yükle uzun yol, büyük motosiklete geçmeye hazır olmak, ilk motosiklette hacim ve ergonomi, sıfır mı ikinci el mi. Bölüm, geçiş hakkı motosiklette olduğu hâlde kıl payı atlatılan bir kavşak kazasıyla açılıyor.',
      ],
      en: [
        'Is a big bike actually safer, or do we just feel safer on it? Sertan and Koray on the difference between feeling safe and being safe.',
        'Weight and manoeuvring in the city, crosswinds, touring with a passenger and luggage, when you are ready to move up, and engine size and ergonomics for a first bike, new or used. It opens with a junction near miss where the rider had right of way.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Açılış', en: 'Opening' },
      { t: m(0, 31), tr: 'Kavşakta atlatılan kaza', en: 'A near miss at a junction' },
      { t: m(1, 33), tr: 'Geçiş hakkı ve fark edilmek', en: 'Right of way and being seen' },
      { t: m(2, 28), tr: 'Sürüşte B planı', en: 'Plan B' },
      { t: m(3, 29), tr: 'Büyük motosiklet daha mı güvenli?', en: 'Is a bigger bike safer?' },
      { t: m(5, 26), tr: 'Yan rüzgâr ve denge', en: 'Crosswinds and balance' },
      { t: m(6, 36), tr: 'Ağırlık ve manevra kabiliyeti', en: 'Weight and manoeuvrability' },
      { t: m(7, 20), tr: 'Uzun yol ve artçılı kullanım', en: 'Touring two-up' },
      { t: m(7, 56), tr: 'Güvenli olan motosiklet mi, sürücü mü?', en: 'Is it the bike or the rider that\'s safe?' },
      { t: m(11, 17), tr: 'Büyük motosiklete kim hazır?', en: 'Who is ready for a big bike?' },
      { t: m(13, 33), tr: 'Ailene ilk motosiklet olarak ne alırdın?', en: 'A first bike for family' },
      { t: m(15, 37), tr: 'İlk motosiklet: sıfır mı, ikinci el mi?', en: 'First bike: new or used?' },
      { t: m(16, 41), tr: 'Sorularınız ve kapanış', en: 'Your questions and closing' },
    ],
    crash: {
      t: m(0, 31), category: 'kavsak',
      situation: {
        tr: 'Geçiş hakkı motosiklette olduğu hâlde kavşakta bir araç önüne çıkıyor; kaza son anda atlatılıyor.',
        en: 'The rider has right of way, but a car pulls out at a junction; the crash is avoided at the last moment.',
      },
      lesson: {
        tr: 'Haklı olmak seni korumaz. Fark edilmeye çalış, ama diğer sürücünün hatasına karşı her zaman bir kaçış planın olsun.',
        en: 'Being in the right won\'t protect you. Make yourself seen, and always have an escape plan for the other driver\'s mistake.',
      },
    },
    shorts: [],
  },
  {
    id: 'mN7xwqV7FZA', no: 5, slug: 'en-iyi-motosiklet-iyi-surucu-yosi-mizrahi',
    date: '2026-10-04', duration: 'PT26M55S',
    guests: ['yosi-mizrahi'], topics: ['egitim', 'seyahat'],
    title: {
      tr: 'En iyi motosikleti alınca iyi sürücü oluyor musun? Yosi Mizrahi',
      en: 'Does the best bike make you a better rider? With Yosi Mizrahi',
    },
    summary: {
      tr: [
        'Hızlı sürmek, çok yatırmak ya da en iyi motosiklete sahip olmak: Hangisi bizi gerçekten iyi sürücü yapar? Yosi Mizrahi\'yle motosiklet egosunu, sürüş eğitimini ve kendine yatırım yapmayı konuşuyoruz.',
        'Kask kamerasının sürüşü nasıl değiştirdiği, arkadaş baskısı, tiyatro turneleri ve yol arkadaşlığı, yağmurda değişen planlar ve Yosi\'nin feribota yetişmek için verdiği, bir daha tekrarlamak istemediği karar. Bölüm, öndekine yetişmeye çalışan bir sürücünün kazasıyla açılıyor.',
      ],
      en: [
        'Riding fast, leaning hard or owning the best bike: which one actually makes you a good rider? We talk ego, training and investing in yourself with Yosi Mizrahi.',
        'How a helmet camera changes the way you ride, peer pressure, theatre tours and road friendships, plans that change in the rain, and the decision Yosi made to catch a ferry that he would never repeat.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Açılış ve Yosi Mizrahi', en: 'Opening with Yosi Mizrahi' },
      { t: m(1, 24), tr: 'Kaza videosu', en: 'Crash video' },
      { t: m(1, 37), tr: 'Kaza analizi: takip mesafesi ve yetişme isteği', en: 'Analysis: following distance and catching up' },
      { t: m(3, 33), tr: 'Çok yatırmak iyi sürücülük mü?', en: 'Does leaning more make you better?' },
      { t: m(6, 0), tr: 'Hızlı sürmek mi, iyi sürmek mi?', en: 'Riding fast vs riding well' },
      { t: m(7, 0), tr: 'Motosiklet eğitimi ve kendine yatırım', en: 'Training and investing in yourself' },
      { t: m(10, 39), tr: 'Kask kamerası sürüşümüzü değiştiriyor mu?', en: 'Does a helmet camera change how we ride?' },
      { t: m(14, 25), tr: 'Büyük motosiklet ve ego', en: 'Big bikes and ego' },
      { t: m(16, 46), tr: '"Paran mı yetmedi?": arkadaş baskısı', en: 'Peer pressure' },
      { t: m(18, 51), tr: 'Motosiklet, tiyatro turneleri ve yemek', en: 'Bikes, theatre tours and food' },
      { t: m(20, 30), tr: 'Bir daha tekrarlamayacağı tur hatası', en: 'A touring mistake he won\'t repeat' },
      { t: m(22, 47), tr: 'Yağmurda değişen planlar', en: 'Plans that change in the rain' },
      { t: m(24, 46), tr: 'Alman otobanında gazı kestiği an', en: 'Backing off on the autobahn' },
      { t: m(25, 47), tr: 'Seyahat için para biriktirmek', en: 'Saving for trips' },
    ],
    crash: {
      t: m(1, 24), category: 'takip',
      situation: {
        tr: 'Önündekine yetişmeye çalışan motosikletli, takip mesafesini kapatıyor ve tepki payı kalmıyor.',
        en: 'Trying to catch the rider ahead, the rider closes the gap and runs out of time to react.',
      },
      lesson: {
        tr: 'Yetişme isteği takip mesafesini ve sınırlarını unutturur. Kendi sınırını bilen sürücü, başkasının temposuna göre sürmez.',
        en: 'The urge to catch up makes you forget your following distance and your limits. A rider who knows their limits doesn\'t ride at someone else\'s pace.',
      },
    },
    shorts: ['eVSOxUf4K0Q'],
  },
  {
    id: 'ebcSHE6Ykpo', no: 4, slug: 'aliye-saygi-magadan-yolu',
    date: '2026-09-27', duration: 'PT31M51S',
    guests: ['aliye-saygi'], topics: ['seyahat'],
    title: {
      tr: 'Kazayı hatırlamıyor, 1.500 km kala yola devam etti: Aliye Saygı',
      en: 'She can\'t remember the crash, and rode on for 1,500 km: Aliye Saygı',
    },
    summary: {
      tr: [
        'Aliye Saygı, Magadan yolunda motosikletinin üzerinden uçtu. Kazayı hatırlamıyordu, kaskı delinmişti ve önünde hâlâ 1.500 kilometre vardı. Önce turun bittiğine karar verdi; aldığı bir telefonla fikrini değiştirdi.',
        'Aliye motosikletle kanser tedavisinin ardından tanıştı ve motosiklet almadan önce iki yıl eğitim aldı. Gobi Çölü\'nde bir günde 14 kez düştüğü geçişi, küçük ve hafif motosiklet tercihini, İran ve Rusya\'daki misafirperverliği, yolda çıkan mekanik sorunları, bütçe ve vize hazırlığını anlatıyor. Bölüm, kavşağa viraj gibi giren bir sürücünün kazasıyla açılıyor.',
      ],
      en: [
        'On the road to Magadan, Aliye Saygı was thrown from her bike. She doesn\'t remember the crash, her helmet was pierced, and there were still 1,500 km to go. She decided the trip was over, until a phone call changed her mind.',
        'Aliye came to motorcycling after cancer treatment and trained for two years before buying a bike. She talks about falling 14 times in one day in the Gobi, why she rides a small, light bike, hospitality in Iran and Russia, mechanical problems, budgets and visas.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Giriş ve kaza videosu', en: 'Intro and crash video' },
      { t: m(0, 38), tr: 'Kaza analizi: kavşak mı, viraj mı?', en: 'Analysis: junction or corner?' },
      { t: m(2, 18), tr: 'Aliye Saygı\'nın hikâyesi', en: 'Aliye Saygı\'s story' },
      { t: m(5, 23), tr: 'Motosiklet almadan önce iki yıl eğitim', en: 'Two years of training before buying a bike' },
      { t: m(6, 31), tr: 'Kadın sürücülere gerçekçi tavsiyeler', en: 'Realistic advice for women riders' },
      { t: m(8, 56), tr: 'Neden küçük ve hafif motosiklet?', en: 'Why a small, light bike?' },
      { t: m(10, 17), tr: 'Gobi\'de bir günde 14 kez düşmek', en: 'Falling 14 times in a day in the Gobi' },
      { t: m(12, 59), tr: 'En zorlu rotalar', en: 'The toughest routes' },
      { t: m(16, 48), tr: 'İran ve Rusya\'da misafirperverlik', en: 'Hospitality in Iran and Russia' },
      { t: m(18, 23), tr: 'Magadan yolundaki büyük kaza', en: 'The crash on the road to Magadan' },
      { t: m(23, 18), tr: 'Aliye neden geri dönmedi?', en: 'Why she didn\'t turn back' },
      { t: m(24, 57), tr: 'Kadın motosiklet ekipmanları', en: 'Gear for women riders' },
      { t: m(25, 53), tr: 'Yolda yaşanan mekanik sorunlar', en: 'Mechanical problems on the road' },
      { t: m(28, 0), tr: 'Bütçe, vize ve yol hazırlığı', en: 'Budget, visas and preparation' },
      { t: m(30, 39), tr: 'Yola çıkmak isteyenlere tavsiyeler', en: 'Advice for would-be travellers' },
    ],
    crash: {
      t: 0, category: 'kavsak',
      situation: {
        tr: 'Kavşakta dönüş yapan motosikletli, kavşağa viraj gibi yatarak giriyor.',
        en: 'Turning at a junction, the rider leans in as if it were an open corner.',
      },
      lesson: {
        tr: 'Kavşak viraj değildir. Kavşakta öncelik akıcı bir çizgi değil; görmek, görülmek ve gerekirse durabilmek.',
        en: 'A junction is not a corner. The priority isn\'t a flowing line; it\'s seeing, being seen and being able to stop.',
      },
    },
    shorts: ['qtYey3kPcfE'],
  },
  {
    id: 'dnZUN67AfaI', no: 3, slug: 'izlenmeleri-dusuren-hata-onur-caki',
    date: '2026-09-20', duration: 'PT26M28S',
    guests: ['onur-caki'], topics: ['egitim'],
    title: {
      tr: 'İzlenmeleri düşüren büyük hata: Onur Çakı anlatıyor',
      en: 'The big mistake that kills views: Onur Çakı explains',
    },
    summary: {
      tr: [
        'Kaza ve eğitim videoları izlemek sürüşü geliştirmeye ne kadar yeter? Eğitmen ve içerik üreticisi Onur Çakı\'yla sosyal medyadaki motosiklet tavsiyelerini, takipçi sayısının uzmanlık anlamına gelip gelmediğini ve teker videolarının risk algısına etkisini konuşuyoruz.',
        'Onur, Nekipedia\'nın hikâyesini, eğitici içeriği ilgi çekici yapmanın yollarını ve sponsorlu içeriklerden çıkardığı dersleri anlatıyor. Bölüm, hız seçimi ve öngörünün belirleyici olduğu bir kavşak kazasıyla açılıyor.',
      ],
      en: [
        'How far can watching crash and training videos take your riding? With instructor and creator Onur Çakı we talk about riding advice on social media, whether follower counts mean expertise, and how wheelie videos shape the perception of risk.',
        'Onur also tells the story of Nekipedia, how to make educational content engaging, and what he learned from sponsored work. It opens with a junction crash where speed choice and anticipation make the difference.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Giriş', en: 'Intro' },
      { t: m(0, 27), tr: 'Kavşak kazasını izliyoruz', en: 'Watching the junction crash' },
      { t: m(0, 50), tr: 'Kaza analizi: hız ve öngörü', en: 'Analysis: speed and anticipation' },
      { t: m(3, 18), tr: 'Sosyal medya sürüşü geliştiriyor mu?', en: 'Does social media improve riding?' },
      { t: m(4, 30), tr: 'Takipçi sayısı uzmanlık göstergesi mi?', en: 'Do followers equal expertise?' },
      { t: m(5, 52), tr: 'Videodan öğrenmek ve yolda uygulamak', en: 'Learning from video vs doing it on the road' },
      { t: m(8, 57), tr: 'Teker videoları ve risk algısı', en: 'Wheelie videos and risk perception' },
      { t: m(13, 40), tr: 'Eğitici içerik nasıl ilgi çekici olur?', en: 'Making educational content engaging' },
      { t: m(16, 48), tr: 'Nekipedia\'nın hikâyesi', en: 'The Nekipedia story' },
      { t: m(18, 30), tr: 'Sponsorlu içeriklerden dersler', en: 'Lessons from sponsored content' },
      { t: m(19, 42), tr: 'Algoritma ve izleyici ilişkisi', en: 'The algorithm and the audience' },
      { t: m(22, 20), tr: 'Yeni projeler', en: 'New projects' },
    ],
    crash: {
      t: m(0, 27), category: 'kavsak',
      situation: {
        tr: 'Kavşağa yaklaşan motosikletli, hızı ve bakışı nedeniyle gelişen tehlikeyi zamanında okuyamıyor.',
        en: 'Approaching a junction, the rider\'s speed and vision leave no time to read the developing hazard.',
      },
      lesson: {
        tr: 'Kavşağa yaklaşırken hız, ne kadar uzağı görebildiğine göre seçilir. Öngörü, tehlikeyi o gelişmeden fark etmektir.',
        en: 'Choose your speed into a junction by how far you can see. Anticipation means spotting the hazard before it develops.',
      },
    },
    shorts: [],
  },
  {
    id: 'YmPQMOOuNuw', no: 2, slug: 'tank-slapper-kayma-bike-fit-oytun-yazi',
    date: '2026-09-13', duration: 'PT28M53S',
    guests: ['oytun-yazi'], topics: ['teknik'],
    title: {
      tr: 'Tank slapper, kaymayı yönetmek ve bike fit: Oytun Yazı',
      en: 'Tank slappers, managing a slide and bike fit: with Oytun Yazı',
    },
    summary: {
      tr: [
        'Tank slapper neden olur, başladığında gerçekten yapılabilecek bir şey var mı? Performans sürüşü tecrübesiyle Oytun Yazı konuğumuz. Lastik, balans, zincir ve süspansiyon ayarı, motosiklet geometrisi, rüzgâr, çantalar ve ağırlık dağılımının etkisini, gidon amortisörünün her durumda çözüm olup olmadığını konuşuyoruz.',
        'İkinci yarıda bike fit var: gidon, manetler, vites ve fren pedalı gibi temas noktaları neden sürücüye göre ayarlanmalı, standart motosiklet kime göre üretiliyor? Bölüm, mıcırda kontrolü kaybeden bir sürücünün kazasıyla açılıyor: bakışın düşmesi, hedefe kilitlenme, panik fren ve gevşek zeminde ABS.',
      ],
      en: [
        'Why do tank slappers happen, and is there anything you can do once one starts? Our guest is Oytun Yazı, drawing on his performance riding experience: tyres, balancing, chain and suspension set-up, geometry, wind, luggage and weight distribution, and whether a steering damper is always the answer.',
        'The second half is about bike fit: why the controls you touch should be adjusted to the rider, and who a standard bike is built for. It opens with a crash on loose gravel: dropping your gaze, target fixation, panic braking and ABS on a loose surface.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Giriş', en: 'Intro' },
      { t: m(1, 2), tr: 'Kaza videosu', en: 'Crash video' },
      { t: m(1, 26), tr: 'Mıcır, bakış ve ABS analizi', en: 'Gravel, vision and ABS' },
      { t: m(3, 43), tr: 'Kaymayı yönetmek', en: 'Managing a slide' },
      { t: m(6, 18), tr: 'Hedefe kilitlenme', en: 'Target fixation' },
      { t: m(6, 59), tr: 'Tank slapper neden oluşur?', en: 'What causes a tank slapper?' },
      { t: m(9, 19), tr: 'Düşük ve yüksek hızda gidon salınımı', en: 'Low- and high-speed wobble' },
      { t: m(11, 24), tr: 'Geometri ve yüksek hız stabilitesi', en: 'Geometry and high-speed stability' },
      { t: m(13, 20), tr: 'Oytun Yazı\'nın tank slapper kazası', en: 'Oytun\'s own tank slapper crash' },
      { t: m(15, 27), tr: 'Tank slapper başladığında ne yapılabilir?', en: 'What to do once it starts' },
      { t: m(16, 21), tr: 'Bike fit nedir?', en: 'What is bike fit?' },
      { t: m(17, 52), tr: 'Standart motosiklet kime göre üretiliyor?', en: 'Who is a standard bike built for?' },
      { t: m(20, 56), tr: 'Motosikleti sürücüye göre ayarlamak', en: 'Setting the bike up for the rider' },
      { t: m(22, 36), tr: 'Fren ve debriyaj maneti ayarı', en: 'Brake and clutch lever adjustment' },
    ],
    crash: {
      t: m(1, 2), category: 'zemin',
      situation: {
        tr: 'Mıcırlı zeminde bakışı düşen motosikletli panikle frene asılıyor ve kontrolünü kaybediyor.',
        en: 'On loose gravel, the rider looks down, grabs the brake in panic and loses control.',
      },
      lesson: {
        tr: 'Bakış nereye giderse motosiklet oraya gider. Gevşek zeminde panik fren ABS\'nin de sınırlarını zorlar; kaymayı yönetmek sakin girdiyle başlar.',
        en: 'The bike goes where you look. On a loose surface, panic braking pushes even ABS to its limits; managing a slide starts with calm inputs.',
      },
    },
    shorts: [],
  },
  {
    id: 'Fx85HM6TvxI', no: 1, slug: 'sehirde-en-buyuk-tehlike',
    date: '2026-09-06', duration: 'PT22M16S',
    guests: [], topics: ['sehir'],
    title: {
      tr: 'Şehirde motosiklet kullanırken en büyük tehlike ne?',
      en: 'What is the biggest danger when riding in the city?',
    },
    summary: {
      tr: [
        'Moto 101\'in ilk bölümü. Şehir içinde en büyük tehlike taksiler, minibüsler ve dikkatsiz sürücüler mi, yoksa beklenmedik anlar ve kendi aceleciliğimiz mi? Bölüm, duran bir motosikletliye geri manevra yapan bir aracın neden olduğu kazayla açılıyor.',
        'Ardından şehir içinde güvenli sürüşün temellerini konuşuyoruz: doğru bekleme mesafesi, kaçış alanı ve B planı, iki saniye kuralı, kavşaklar ve kör noktalar, açılan araç kapıları, emniyet şeridi, güvenli filtreleme, mazgal ve kaygan yüzeyler, acelecilik ve zihinsel yorgunluk.',
      ],
      en: [
        'The very first Moto 101. Is the biggest danger in the city taxis, minibuses and careless drivers, or the unexpected moment and our own impatience? It opens with a crash in which a car reverses into a stopped rider.',
        'Then the basics of riding safely in town: how far back to wait, escape space and plan B, the two-second rule, junctions and blind spots, opening car doors, the hard shoulder, safe filtering, drain covers and slippery surfaces, impatience and mental fatigue.',
      ],
    },
    chapters: [
      { t: 0, tr: 'Moto 101\'e giriş', en: 'Welcome to Moto 101' },
      { t: m(0, 26), tr: 'Kaza analizi', en: 'Crash analysis' },
      { t: m(1, 13), tr: 'Doğru bekleme mesafesi', en: 'How far back to wait' },
      { t: m(2, 27), tr: 'Kaçış alanı ve B planı', en: 'Escape space and plan B' },
      { t: m(5, 0), tr: 'Kazalar neden tek bir hatadan oluşmaz?', en: 'Why crashes are never one mistake' },
      { t: m(5, 45), tr: 'Kavşaklardaki tehlikeler', en: 'Junction hazards' },
      { t: m(6, 35), tr: '"Beni gördü" yanılgısı', en: 'The "they saw me" fallacy' },
      { t: m(8, 31), tr: 'İki saniyelik takip mesafesi', en: 'The two-second gap' },
      { t: m(9, 33), tr: 'Açılan araç kapıları', en: 'Opening car doors' },
      { t: m(11, 53), tr: 'Emniyet şeridindeki riskler', en: 'Riding on the hard shoulder' },
      { t: m(14, 2), tr: 'Yayalar ve telefon kullanımı', en: 'Pedestrians on phones' },
      { t: m(16, 51), tr: 'Sürüşe zihinsel olarak hazır mıyız?', en: 'Are we mentally ready to ride?' },
      { t: m(18, 17), tr: 'Güvenli filtreleme', en: 'Safe filtering' },
      { t: m(20, 4), tr: 'Mazgallar ve kaygan yüzeyler', en: 'Drain covers and slippery surfaces' },
      { t: m(21, 36), tr: 'Şehirdeki en büyük tehlike ne?', en: 'The biggest danger in the city' },
    ],
    crash: {
      t: m(0, 26), category: 'takip',
      situation: {
        tr: 'Trafikte duran motosikletliye, önündeki araç geri manevra yaparak çarpıyor.',
        en: 'A car reverses into a rider waiting behind it in traffic.',
      },
      lesson: {
        tr: 'Dururken de mesafe bırak. Önündeki araçla arana her zaman bir kaçış alanı koy; beklerken bile bir B planın olsun.',
        en: 'Leave space even when stopped. Always keep an escape route between you and the vehicle ahead, and have a plan B even while waiting.',
      },
    },
    shorts: [],
  },
];

// YouTube akışından otomatik gelen bölümler (scripts/fetch-youtube.mjs yazar).
// Aynı video elle eklenmişse elle yazılan kayıt kullanılır.
const manualIds = new Set(manualEpisodes.map((e) => e.id));
const autoEpisodes = (feed as Episode[]).filter((e) => !manualIds.has(e.id));
const slugs = new Set(manualEpisodes.map((e) => e.slug));
for (const e of autoEpisodes) { if (slugs.has(e.slug)) e.slug = `${e.slug}-${e.id.toLowerCase()}`; slugs.add(e.slug); }

export const episodes: Episode[] = [...autoEpisodes, ...manualEpisodes].sort((a, b) => b.date.localeCompare(a.date));

export const numbered = (e: Episode) => (e.no ? `#${e.no}` : '');
export const ytThumb = (id: string, q: 'maxresdefault' | 'hqdefault' | 'mqdefault' = 'maxresdefault') =>
  `https://i.ytimg.com/vi/${id}/${q}.jpg`;
export const ytWatch = (id: string, t = 0) =>
  `https://www.youtube.com/watch?v=${id}${t ? `&t=${t}s` : ''}`;
export const fmtTime = (s: number) => {
  const mm = Math.floor(s / 60), ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
};
export const fmtDuration = (iso: string, lang: 'tr' | 'en' = 'tr') => {
  if (!iso) return '';
  const h = /(\d+)H/.exec(iso)?.[1], mm = /(\d+)M/.exec(iso)?.[1] ?? '0';
  const [hu, mu] = lang === 'tr' ? ['sa', 'dk'] : ['h', 'min'];
  return h ? `${h} ${hu} ${mm} ${mu}` : `${mm} ${mu}`;
};
