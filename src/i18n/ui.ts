export const languages = {
  es: 'ES',
  en: 'EN',
} as const;

export const defaultLang = 'es' as const;

export type Lang = keyof typeof languages;

export const ui = {
  es: {
    // Meta
    'meta.title': 'mxmn technology SL — Sistemas de IA e Ingeniería Full-Stack',
    'meta.description':
      'mxmn technology SL. Consultora de ingeniería independiente en Valencia. Sistemas de IA fiables, arquitectura con privacidad desde el diseño y plataformas cloud.',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Sistemas de IA en producción e ingeniería de software full-stack.',
    'hero.subtitle':
      'Consultora de ingeniería independiente con sede en Valencia. Diseñamos, construimos y mantenemos sistemas de IA fiables y plataformas de software con privacidad desde el diseño para empresas en Europa y EE. UU.',

    // Focus
    'focus.index': 'Enfoque',
    'focus.item1.title': 'Sistemas de IA en Producción',
    'focus.item1.desc':
      'IA que responde en el día a día operativo — automatizando soporte, procesos internos y flujos complejos con precisión medible, pruebas continuas y supervisión humana donde importa.',
    'focus.item2.title': 'Arquitectura Privada y Regulada',
    'focus.item2.desc':
      'Pensada para sectores regulados y requisitos europeos de privacidad. Los datos sensibles de clientes y salud permanecen protegidos mediante cifrado, inferencia en la UE y control de acceso estricto.',
    'focus.item3.title': 'Plataformas Full-Stack y Cloud',
    'focus.item3.desc':
      'El software operativo y los backends cloud escalables sobre los que funcionan las empresas — desde plataformas de alta concurrencia hasta herramientas internas e integraciones ERP hechas para durar.',

    // Contact
    'contact.index': 'Contacto',
    'contact.line': 'Abiertos a hablar sobre su próximo proyecto.',
    'contact.copy': 'Copiar',
    'contact.copied': 'Copiado',

    // Footer
    'footer.legal.notice': 'Aviso legal',
    'footer.legal.privacy': 'Privacidad',
    'footer.legal.cookies': 'Cookies',
    'footer.copyright': '© 2026 mxmn technology SL',
  },
  en: {
    // Meta
    'meta.title': 'mxmn technology SL — AI Systems & Full-Stack Engineering',
    'meta.description':
      'mxmn technology SL. Independent software engineering consultancy in Valencia. Reliable production AI systems, privacy-first architecture, and cloud platforms.',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Production AI systems and full-stack software engineering.',
    'hero.subtitle':
      'Independent engineering consultancy based in Valencia. We design, build, and maintain reliable AI systems and privacy-first software platforms for companies across Europe and the US.',

    // Focus
    'focus.index': 'Focus',
    'focus.item1.title': 'Production AI Systems',
    'focus.item1.desc':
      'AI that holds up in daily operations — automating support, internal workflows, and complex processes with measurable accuracy, continuous testing, and human oversight where it matters.',
    'focus.item2.title': 'Privacy-First Architecture',
    'focus.item2.desc':
      'Built for regulated industries and strict European privacy requirements. Sensitive customer and health data stays protected through encryption, EU-hosted inference, and strict access controls.',
    'focus.item3.title': 'Full-Stack & Cloud Platforms',
    'focus.item3.desc':
      'The operational software and scalable cloud backends businesses run on — from high-concurrency platforms to custom internal tools and ERP integrations built to last.',

    // Contact
    'contact.index': 'Contact',
    'contact.line': "We're open to discussing your next project.",
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',

    // Footer
    'footer.legal.notice': 'Legal notice',
    'footer.legal.privacy': 'Privacy',
    'footer.legal.cookies': 'Cookies',
    'footer.copyright': '© 2026 mxmn technology SL',
  },
} as const;
