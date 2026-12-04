# Moto 101 web sitesi

Astro ile yapılmış statik site. Türkçe (`/`) ve İngilizce (`/en/`).

## Yeni bölüm eklemek
`src/data/episodes.ts` dosyasında listenin **başına** yeni bir kayıt ekleyin:
YouTube kimliği, numara, tarih, süre, konuklar, konular, TR/EN başlık ve özet,
bölüm başlıkları (saniye cinsinden), kaza analizi kartı ve Shorts kimlikleri.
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
