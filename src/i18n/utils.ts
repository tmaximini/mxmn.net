import { ui, defaultLang, type Lang } from './ui';

export const enToEsRoutes: Record<string, string> = {
  '/': '/es/',
  '/legal/legal-notice/': '/es/legal/aviso-legal/',
  '/legal/privacy/': '/es/legal/privacidad/',
  '/legal/cookies/': '/es/legal/cookies/',
};

export const esToEnRoutes: Record<string, string> = Object.fromEntries(
  Object.entries(enToEsRoutes).map(([en, es]) => [es, en]),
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
  return lang === 'en' ? 'es' : 'en';
}

export function getLocalizedPair(currentPath: string): { en: string; es: string } {
  const normalized = normalizePath(currentPath);
  if (enToEsRoutes[normalized]) {
    return { en: normalized, es: enToEsRoutes[normalized] };
  }
  if (esToEnRoutes[normalized]) {
    return { en: esToEnRoutes[normalized], es: normalized };
  }
  return { en: '/', es: '/es/' };
}

export function getAlternatePath(currentPath: string, currentLang: Lang): string {
  const pair = getLocalizedPair(currentPath);
  return currentLang === 'en' ? pair.es : pair.en;
}
