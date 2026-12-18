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
    'nav.contact': 'Contacto',
    'nav.theme': 'Cambiar tema',
    'nav.back': 'Inicio',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Ingeniería de software independiente para sistemas en producción.',
    'hero.subtitle':
      'Desde Valencia desde 2016. Diseñamos, construimos y mantenemos plataformas técnicas duraderas e integraciones de IA aplicada para un número reducido de clientes en Europa y América.',
    'hero.status': 'Actualmente enfocados en clientes existentes.',

    // Focus
    'focus.index': '01 / Enfoque',
    'focus.item1.title': 'Sistemas y Arquitectura',
    'focus.item1.desc':
      'Plataformas backend, herramientas internas y APIs construidas con criterio de mantenibilidad y claridad operativa.',
    'focus.item2.title': 'IA Aplicada',
    'focus.item2.desc':
      'Flujos con modelos de lenguaje y automatización integrados directamente en procesos reales en producción.',
    'focus.item3.title': 'Asesoría y Operación',
    'focus.item3.desc':
      'Acompañamiento técnico senior, resolución de cuellos de botella de escalado y evolución continua de sistemas existentes.',

    // Practice
    'practice.index': '02 / Práctica',
    'practice.statement':
      'Pequeños por decisión. Sin intermediarios ni capas comerciales: trabajo directo de ingeniería, desde la arquitectura hasta la operación diaria.',
    'practice.founded.label': 'Fundación',
    'practice.founded.value': '2016',
    'practice.base.label': 'Sede',
    'practice.base.value': 'Valencia, España (CET)',
    'practice.reach.label': 'Ámbito',
    'practice.reach.value': 'Europa y América',
    'practice.availability.label': 'Disponibilidad',
    'practice.availability.value': 'Selectiva, por recomendación',

    // Contact & Entity
    'contact.index': '03 / Contacto',
    'contact.title': 'Contacto directo',
    'contact.note':
      'No utilizamos formularios. Para consultas profesionales o referencias, escriba directamente por correo electrónico.',
    'contact.copy': 'Copiar',
    'contact.copied': 'Copiado',
    'contact.open': 'Abrir correo',
    'contact.entity.title': 'Datos societarios',
    'contact.entity.name': 'Razón social',
    'contact.entity.cif': 'CIF',
    'contact.entity.address': 'Domicilio',
    'contact.entity.map': 'Mapa',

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
    'nav.contact': 'Contact',
    'nav.theme': 'Toggle theme',
    'nav.back': 'Home',

    // Hero
    'hero.entity': 'mxmn technology s.l.',
    'hero.location': 'valencia, es',
    'hero.title': 'Independent software engineering for production systems.',
    'hero.subtitle':
      'Operating from Valencia since 2016. We architect, build, and maintain long-lived software platforms and applied AI systems for select partners across Europe and the Americas.',
    'hero.status': 'Currently focused on existing client engagements.',

    // Focus
    'focus.index': '01 / Focus',
    'focus.item1.title': 'Systems & Architecture',
    'focus.item1.desc':
      'Backend platforms, internal operational tooling, and API ecosystems engineered for clarity and longevity.',
    'focus.item2.title': 'Applied AI',
    'focus.item2.desc':
      'Production LLM workflows and deterministic automation wired directly into existing business operations.',
    'focus.item3.title': 'Advisory & Operations',
    'focus.item3.desc':
      'Hands-on senior technical leadership, scaling architecture, and ongoing stewardship of critical systems.',

    // Practice
    'practice.index': '02 / Practice',
    'practice.statement':
      'Small by design. No account managers or agency layers — direct senior engineering from architecture through daily operations.',
    'practice.founded.label': 'Established',
    'practice.founded.value': '2016',
    'practice.base.label': 'Location',
    'practice.base.value': 'Valencia, Spain (CET)',
    'practice.reach.label': 'Clients',
    'practice.reach.value': 'Europe & Americas',
    'practice.availability.label': 'Availability',
    'practice.availability.value': 'Selective, by referral',

    // Contact & Entity
    'contact.index': '03 / Contact',
    'contact.title': 'Direct inquiries',
    'contact.note':
      'No contact forms. For professional inquiries or referrals, reach out directly by email.',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'contact.open': 'Open mail',
    'contact.entity.title': 'Corporate entity',
    'contact.entity.name': 'Legal name',
    'contact.entity.cif': 'Tax ID (CIF)',
    'contact.entity.address': 'Registered office',
    'contact.entity.map': 'Map',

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
