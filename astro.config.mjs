import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Map English (default) paths to their Spanish equivalents for hreflang
const localeMap = {
  '/': '/es/',
  '/legal/privacy/': '/es/legal/privacidad/',
  '/legal/cookies/': '/es/legal/cookies/',
  '/legal/legal-notice/': '/es/legal/aviso-legal/',
};

// Build reverse map (es → en)
const reverseMap = Object.fromEntries(
  Object.entries(localeMap).map(([en, es]) => [es, en]),
);

export default defineConfig({
  site: 'https://mxmn.net',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.5,
      lastmod: new Date(),
      serialize(item) {
        const path = item.url.replace('https://mxmn.net', '');

        if (localeMap[path]) {
          item.links = [
            { lang: 'en', url: `https://mxmn.net${path}` },
            { lang: 'es', url: `https://mxmn.net${localeMap[path]}` },
            { lang: 'x-default', url: `https://mxmn.net${path}` },
          ];
        } else if (reverseMap[path]) {
          item.links = [
            { lang: 'en', url: `https://mxmn.net${reverseMap[path]}` },
            { lang: 'es', url: `https://mxmn.net${path}` },
            { lang: 'x-default', url: `https://mxmn.net${reverseMap[path]}` },
          ];
        }

        if (path === '/' || path === '/es/') item.priority = 1.0;
        else if (path.includes('legal')) item.priority = 0.3;

        return item;
      },
    }),
  ],
});
