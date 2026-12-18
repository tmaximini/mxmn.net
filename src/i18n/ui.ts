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
      'mxmn technology SL. Consultora de ingeniería independiente en Valencia. Sistemas de IA en producción, evaluación automatizada, arquitectura RGPD y plataformas cloud.',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Sistemas de IA en producción e ingeniería de software full-stack.',
    'hero.subtitle':
      'Consultora de ingeniería independiente con sede en Valencia. Diseñamos y desplegamos sistemas de IA de extremo a extremo, evaluación automatizada y plataformas cloud con privacidad desde el diseño.',

    // Focus
    'focus.index': 'Enfoque',
    'focus.item1.title': 'Sistemas de IA en Producción',
    'focus.item1.desc':
      'Flujos agénticos, pipelines RAG, integraciones de voz y servidores MCP — construidos con evaluación automatizada, tests de regresión en CI y aprobación humana (HITL).',
    'focus.item2.title': 'Arquitectura Privada y Regulada',
    'focus.item2.desc':
      'Sistemas de IA y plataformas para RGPD y entornos regulados: inferencia en la UE, enmascaramiento de PII, cifrado con índices ciegos, protección frente a prompt-injection y acceso granular.',
    'focus.item3.title': 'Plataformas Full-Stack y Cloud',
    'focus.item3.desc':
      'Backends de alta concurrencia, arquitectura orientada a eventos en AWS, integraciones ERP y plataformas operativas internas diseñadas de extremo a extremo.',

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
      'mxmn technology SL. Independent software engineering consultancy in Valencia. Production AI systems, automated evaluation, privacy-first GDPR architecture, and cloud platforms.',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Production AI systems and full-stack software engineering.',
    'hero.subtitle':
      'Independent engineering consultancy based in Valencia. We design and ship end-to-end AI systems, automated evaluation pipelines, and privacy-first cloud platforms.',

    // Focus
    'focus.index': 'Focus',
    'focus.item1.title': 'Production AI Systems',
    'focus.item1.desc':
      'Agentic workflows, RAG pipelines, voice integrations, and MCP servers — built with automated eval suites, CI regression gates, and human-in-the-loop controls.',
    'focus.item2.title': 'Privacy-First Architecture',
    'focus.item2.desc':
      'AI and operational systems for GDPR and regulated domains: EU-only inference, PII redaction, blind-index encryption, prompt-injection guards, and scoped access.',
    'focus.item3.title': 'Full-Stack & Cloud Platforms',
    'focus.item3.desc':
      'High-concurrency backends, event-driven cloud infrastructure, ERP integrations, and internal operational platforms architected end to end.',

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
