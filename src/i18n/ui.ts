export const languages = {
  es: 'ES',
  en: 'EN',
} as const;

export const defaultLang = 'es' as const;

export type Lang = keyof typeof languages;

export const ui = {
  es: {
    // Meta
    'meta.title': 'mxmn technology SL — Ingeniería de Software',
    'meta.description':
      'mxmn technology SL. Ingeniería de software independiente desde Valencia. Arquitectura de sistemas, IA aplicada y operación a largo plazo.',

    // Nav
    'nav.theme': 'Cambiar tema',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Ingeniería de software independiente para sistemas en producción.',
    'hero.subtitle':
      'Desde Valencia desde 2016. Diseñamos, construimos y mantenemos plataformas técnicas duraderas e integraciones de IA aplicada para un número reducido de clientes en Europa y América.',

    // Focus
    'focus.index': 'Enfoque',
    'focus.item1.title': 'Sistemas y Arquitectura',
    'focus.item1.desc':
      'Plataformas backend, herramientas internas y APIs construidas con criterio de mantenibilidad y claridad operativa.',
    'focus.item2.title': 'IA Aplicada',
    'focus.item2.desc':
      'Flujos con modelos de lenguaje y automatización integrados directamente en procesos reales en producción.',
    'focus.item3.title': 'Asesoría y Operación',
    'focus.item3.desc':
      'Acompañamiento técnico senior, resolución de cuellos de botella de escalado y evolución continua de sistemas existentes.',

    // Footer
    'footer.tools': 'Proyectos',
    'footer.tools.invoice': 'generar-factura.com',
    'footer.tools.morningpages': 'morningpages.today',
    'footer.legal.notice': 'Aviso legal',
    'footer.legal.privacy': 'Privacidad',
    'footer.legal.cookies': 'Cookies',
    'footer.copyright': '© 2026 mxmn technology SL',
  },
  en: {
    // Meta
    'meta.title': 'mxmn technology SL — Software Engineering',
    'meta.description':
      'mxmn technology SL. Independent software engineering practice in Valencia. Production systems, applied AI, and long-term technical operations.',

    // Nav
    'nav.theme': 'Toggle theme',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Independent software engineering for production systems.',
    'hero.subtitle':
      'Operating from Valencia since 2016. We architect, build, and maintain long-lived software platforms and applied AI systems for select partners across Europe and the Americas.',

    // Focus
    'focus.index': 'Focus',
    'focus.item1.title': 'Systems & Architecture',
    'focus.item1.desc':
      'Backend platforms, internal operational tooling, and API ecosystems engineered for clarity and longevity.',
    'focus.item2.title': 'Applied AI',
    'focus.item2.desc':
      'Production LLM workflows and deterministic automation wired directly into existing business operations.',
    'focus.item3.title': 'Advisory & Operations',
    'focus.item3.desc':
      'Hands-on senior technical leadership, scaling architecture, and ongoing stewardship of critical systems.',

    // Footer
    'footer.tools': 'Projects',
    'footer.tools.invoice': 'generar-factura.com',
    'footer.tools.morningpages': 'morningpages.today',
    'footer.legal.notice': 'Legal notice',
    'footer.legal.privacy': 'Privacy',
    'footer.legal.cookies': 'Cookies',
    'footer.copyright': '© 2026 mxmn technology SL',
  },
} as const;
