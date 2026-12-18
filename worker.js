const SPANISH_COUNTRIES = new Set([
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ',
]);

const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|linkedinbot|twitterbot|whatsapp|slackbot|discordbot|applebot/i;

const LEGACY_REDIRECTS = {
  '/sitemap.xml': '/sitemap-index.xml',
  '/en': '/',
  '/en/': '/',
  '/en/legal/legal-notice': '/legal/legal-notice/',
  '/en/legal/legal-notice/': '/legal/legal-notice/',
  '/en/legal/privacy': '/legal/privacy/',
  '/en/legal/privacy/': '/legal/privacy/',
  '/en/legal/cookies': '/legal/cookies/',
  '/en/legal/cookies/': '/legal/cookies/',
  '/legal/aviso-legal': '/es/legal/aviso-legal/',
  '/legal/aviso-legal/': '/es/legal/aviso-legal/',
  '/legal/privacidad': '/es/legal/privacidad/',
  '/legal/privacidad/': '/es/legal/privacidad/',
  '/soluciones': '/es/',
  '/soluciones/': '/es/',
  '/en/solutions': '/',
  '/en/solutions/': '/',
};

function getCookie(header, name) {
  if (!header) return null;
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=');
  }
  return null;
}

function prefersSpanish(acceptLanguage) {
  if (!acceptLanguage) return false;
  const entries = acceptLanguage
    .split(',')
    .map((raw) => {
      const [tagPart, ...params] = raw.trim().split(';');
      const tag = tagPart.toLowerCase();
      let q = 1;
      for (const param of params) {
        const [k, val] = param.trim().split('=');
        if (k === 'q' && val) {
          const parsed = Number.parseFloat(val);
          if (!Number.isNaN(parsed)) q = parsed;
        }
      }
      return { tag, q };
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q);

  if (entries.length === 0) return false;
  return entries[0].tag === 'es' || entries[0].tag.startsWith('es-');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 301 redirects for sitemap & legacy routes
    const legacyTarget = LEGACY_REDIRECTS[url.pathname];
    if (legacyTarget) {
      return Response.redirect(`${url.origin}${legacyTarget}`, 301);
    }

    // Explicit language switch via ?lang=en or ?lang=es
    const langParam = url.searchParams.get('lang');
    if (langParam === 'en' || langParam === 'es') {
      url.searchParams.delete('lang');
      const secure = url.protocol === 'https:' ? '; Secure' : '';
      return new Response(null, {
        status: 302,
        headers: {
          Location: url.toString(),
          'Set-Cookie': `mxmn_lang=${langParam}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`,
        },
      });
    }

    // Auto-route Spanish visitors from / to /es/ (English is default)
    if (url.pathname === '/' && (request.method === 'GET' || request.method === 'HEAD')) {
      const ua = request.headers.get('User-Agent') || '';
      if (!BOT_UA.test(ua)) {
        const savedLang = getCookie(request.headers.get('Cookie'), 'mxmn_lang');
        if (savedLang === 'es') {
          return Response.redirect(`${url.origin}/es/`, 302);
        }
        if (savedLang !== 'en') {
          const country = request.cf?.country || request.headers.get('CF-IPCountry') || '';
          const isSpanishVisitor =
            SPANISH_COUNTRIES.has(country.toUpperCase()) ||
            prefersSpanish(request.headers.get('Accept-Language'));

          if (isSpanishVisitor) {
            return new Response(null, {
              status: 302,
              headers: {
                Location: `${url.origin}/es/`,
                Vary: 'Accept-Language, CF-IPCountry',
              },
            });
          }
        }
      }
    }

    return env.ASSETS.fetch(request);
  },
};
