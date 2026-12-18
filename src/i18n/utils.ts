import { ui, defaultLang, type Lang } from './ui';

export const esToEnRoutes: Record<string, string> = {
  '/': '/en/',
  '/legal/aviso-legal/': '/en/legal/legal-notice/',
  '/legal/privacidad/': '/en/legal/privacy/',
  '/legal/cookies/': '/en/legal/cookies/',
};

export const enToEsRoutes: Record<string, string> = Object.fromEntries(
  Object.entries(esToEnRoutes).map(([es, en]) => [en, es]),
);

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return (ui[lang] as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
  };
}

export function getLocalePath(lang: Lang, path: string = '/'): string {
  const normalized = normalizePath(path);
  if (lang === defaultLang) return normalized;
  if (normalized === '/') return `/${lang}/`;
  return `/${lang}${normalized}`;
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

export function getLocalizedPair(currentPath: string): { es: string; en: string } {
  const normalized = normalizePath(currentPath);
  if (esToEnRoutes[normalized]) {
    return { es: normalized, en: esToEnRoutes[normalized] };
  }
  if (enToEsRoutes[normalized]) {
    return { es: enToEsRoutes[normalized], en: normalized };
  }
  return { es: '/', en: '/en/' };
}

export function getAlternatePath(currentPath: string, currentLang: Lang): string {
  const pair = getLocalizedPair(currentPath);
  return currentLang === 'es' ? pair.en : pair.es;
}
