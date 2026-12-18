export const languages = {
  es: 'ES',
  en: 'EN',
} as const;

export const defaultLang = 'en' as const;

export type Lang = keyof typeof languages;

export const ui = {
  es: {
    // Meta
    'meta.title': 'mxmn technology SL — Sistemas de IA e Ingeniería Full-Stack',
    'meta.description':
      'mxmn technology SL es una consultora de ingeniería independiente en Valencia. Diseñamos y construimos sistemas de IA fiables, arquitectura privada y plataformas cloud.',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Sistemas de IA en producción e ingeniería de software full-stack.',
    'hero.subtitle':
      'mxmn technology es una consultora de ingeniería independiente con sede en Valencia. Diseñamos, construimos y mantenemos sistemas de IA fiables y plataformas de software con privacidad desde el diseño para empresas en Europa y EE. UU.',

    // Focus
    'focus.index': 'Enfoque',
    'focus.item1.title': 'Sistemas de IA en Producción',
    'focus.item1.desc':
      'Construimos sistemas de IA que responden en el día a día operativo. Automatizan soporte, procesos internos y decisiones complejas con precisión medible, pruebas continuas y supervisión humana donde importa.',
    'focus.item2.title': 'Arquitectura Privada y Regulada',
    'focus.item2.desc':
      'Diseñamos sistemas para sectores regulados y requisitos europeos de privacidad. Los datos sensibles de clientes y salud permanecen protegidos mediante cifrado, inferencia en la UE y control de acceso estricto.',
    'focus.item3.title': 'Plataformas Full-Stack y Cloud',
    'focus.item3.desc':
      'Construimos el software operativo y los backends cloud escalables de los que dependen las empresas. Esto incluye plataformas de alta concurrencia, herramientas internas a medida e integraciones ERP pensadas para durar.',

    // Contact
    'contact.index': 'Contacto',
    'contact.line': 'Estamos abiertos a hablar sobre su próximo proyecto.',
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
      'mxmn technology SL is an independent software engineering consultancy in Valencia. We build reliable production AI systems, privacy-first architectures, and cloud platforms.',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Production AI systems and full-stack software engineering.',
    'hero.subtitle':
      'mxmn technology is an independent engineering consultancy based in Valencia. We design, build, and maintain reliable AI systems and privacy-first software platforms for companies across Europe and the US.',

    // Focus
    'focus.index': 'Focus',
    'focus.item1.title': 'Production AI Systems',
    'focus.item1.desc':
      'We build AI systems that hold up in daily operations. They automate support, internal workflows, and complex decisions with measurable accuracy, continuous testing, and human oversight where it matters.',
    'focus.item2.title': 'Privacy-First Architecture',
    'focus.item2.desc':
      'We design systems for regulated industries and strict European privacy standards. Sensitive customer and health data stays protected through encryption, EU-hosted inference, and strict access controls.',
    'focus.item3.title': 'Full-Stack & Cloud Platforms',
    'focus.item3.desc':
      'We build the operational software and scalable cloud backends that businesses rely on. That includes high-concurrency platforms, custom internal tools, and ERP integrations engineered for long-term maintenance.',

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
