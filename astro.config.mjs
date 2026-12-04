import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adı bağlanana kadar Vercel adresi kullanılabilir: PUBLIC_SITE_URL ortam değişkeni.
const site = process.env.PUBLIC_SITE_URL || 'https://moto101.com.tr';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-GB' } },
    }),
  ],
});
