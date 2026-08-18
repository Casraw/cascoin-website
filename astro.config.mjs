import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          de: 'de',
          es: 'es',
          fr: 'fr',
          zh: 'zh',
          ja: 'ja',
          ko: 'ko',
          pt: 'pt'
        }
      },
      filter: (page) => !page.includes('/404')
    })
  ],
  site: 'https://cascoin.net',
  output: 'static',
  build: {
    assets: 'assets'
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'es', 'fr', 'zh', 'ja', 'ko', 'pt'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false
    }
  },
  vite: {
    css: {
      preprocessorOptions: {}
    }
  }
});
