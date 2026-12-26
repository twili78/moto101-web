# Moto 101 web sitesi

Astro ile yapılmış statik site. Türkçe (`/`) ve İngilizce (`/en/`).

## Yeni bölümler kendiliğinden gelir
GitHub Actions her gün 12:17'de (İstanbul) kanalın YouTube akışını okur
(`.github/workflows/youtube.yml`, `scripts/fetch-youtube.mjs`). Yeni bir uzun video
bulursa başlığı, tarihi, açıklamadan özeti ve bölüm başlıklarıyla
`src/data/youtube-feed.json` dosyasına ekler; Vercel siteyi yeniden yayınlar.
Shorts ve Eylül 2026 öncesi videolar alınmaz. Elle çalıştırmak için GitHub'da
Actions → "YouTube bölümlerini güncelle" → Run workflow.

## Bölümü tamamlamak (İngilizce, kaza kartı, konuk)
Otomatik gelen bölüm sadece YouTube'daki bilgilerle görünür. Tamamlamak için
`src/data/episodes.ts` dosyasında listenin **başına** yeni bir kayıt ekleyin:
YouTube kimliği, numara, tarih, süre, konuklar, konular, TR/EN başlık ve özet,
bölüm başlıkları (saniye cinsinden), kaza analizi kartı ve Shorts kimlikleri.
Elle eklenen kayıt, aynı videonun otomatik kaydının yerini alır.
GitHub'a gönderdiğinizde Vercel siteyi kendiliğinden günceller.

- Konuklar: `src/data/people.ts`
- Sponsorluk sayfası rakamları: `src/data/site.ts` (güncellerken `asOf` tarihini değiştirin)

## Komutlar
```
npm install
npm run dev      # yerel önizleme: http://localhost:4321
npm run build    # dist/ klasörüne derler
```

## Alan adı
Varsayılan adres `https://moto101.com.tr`. Alan adı bağlanana kadar Vercel'de
`PUBLIC_SITE_URL` ortam değişkenine Vercel adresini yazabilirsiniz.
