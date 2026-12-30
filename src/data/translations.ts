export type Language = 'es' | 'en'

export interface Translations {
  meta: {
    title: string
    description: string
    locale: string
  }
  nav: {
    about: string
    education: string
    approach: string
    contact: string
    openMenu: string
    closeMenu: string
    menuLabel: string
    languageLabel: string
    skipToContent: string
  }
  hero: {
    welcome: string
    role: string
    intro: string
    cta: string
    contactCta: string
    photoAlt: string
    photoPending: string
    badge: string
  }
  about: {
    title: string
    lead: string
    pendingTitle: string
    pendingBody: string
    topics: string[]
    experienceTitle: string
    institution: string
    period: string
    responsibilities: string
  }
  education: {
    title: string
    university: string
    degree: string
    status: string
    complementary: string
    universityPending: string
    complementaryPending: string
  }
  approach: {
    title: string
    pendingTitle: string
    pendingBody: string
  }
  contact: {
    title: string
    intro: string
    whatsapp: string
    instagram: string
    email: string
    linkedin: string
    unavailable: string
    pendingTitle: string
    pendingBody: string
  }
  footer: {
    rights: string
    navLabel: string
    backToTop: string
  }
  common: {
    inProgress: string
  }
}

export const translations: Record<Language, Translations> = {
  es: {
    meta: {
      title: 'Luciana Alma Luna | Estudiante avanzada de Psicología',
      description:
        'Sitio profesional de Luciana Alma Luna, estudiante avanzada de Psicología.',
      locale: 'es_AR',
    },
    nav: {
      about: 'Sobre mí',
      education: 'Formación',
      approach: 'Mi enfoque',
      contact: 'Contacto',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      menuLabel: 'Navegación principal',
      languageLabel: 'Idioma',
      skipToContent: 'Saltar al contenido',
    },
    hero: {
      welcome: 'Bienvenido/a',
      role: 'Estudiante avanzada de Psicología',
      intro:
        'Un espacio personal y profesional para conocer mi recorrido y mi mirada dentro de la psicología.',
      cta: 'Conocer más',
      contactCta: 'Contacto',
      photoAlt: 'Fotografía de Luciana Alma Luna',
      photoPending: 'Retrato próximamente',
      badge: 'Formación en Psicología',
    },
    about: {
      title: 'Sobre mí',
      lead: 'Un espacio para conocerme un poco más.',
      pendingTitle: 'Mi historia, muy pronto',
      pendingBody:
        'Estoy preparando este espacio para contarte sobre quién soy, mis intereses y aquello que me inspira dentro de la psicología.',
      topics: ['Quién soy', 'Intereses', 'Motivaciones'],
      experienceTitle: 'Trayectoria',
      institution: 'Institución',
      period: 'Período',
      responsibilities: 'Funciones y responsabilidades',
    },
    education: {
      title: 'Formación académica',
      university: 'Universidad',
      degree: 'Carrera',
      status: 'Estado académico',
      complementary: 'Formación complementaria',
      universityPending: 'La universidad se confirmará próximamente.',
      complementaryPending:
        'La formación complementaria se compartirá próximamente.',
    },
    approach: {
      title: 'Mi enfoque',
      pendingTitle: 'Mi enfoque profesional, en preparación',
      pendingBody:
        'Próximamente voy a compartir aquí la mirada y los principios que acompañan mi camino dentro de la psicología.',
    },
    contact: {
      title: 'Contacto',
      intro: 'Podés comunicarte a través de:',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      email: 'Correo electrónico',
      linkedin: 'LinkedIn',
      unavailable: 'Próximamente',
      pendingTitle: 'Muy pronto podremos estar en contacto',
      pendingBody:
        'Estoy preparando mis canales de contacto. Próximamente vas a encontrar aquí la forma de comunicarte conmigo.',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      navLabel: 'Navegación',
      backToTop: 'Volver arriba',
    },
    common: {
      inProgress: 'En preparación',
    },
  },
  en: {
    meta: {
      title: 'Luciana Alma Luna | Advanced Undergraduate Psychology Student',
      description:
        'Professional website of Luciana Alma Luna, advanced undergraduate Psychology student.',
      locale: 'en_US',
    },
    nav: {
      about: 'About me',
      education: 'Education',
      approach: 'My approach',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      menuLabel: 'Main navigation',
      languageLabel: 'Language',
      skipToContent: 'Skip to content',
    },
    hero: {
      welcome: 'Welcome',
      role: 'Advanced undergraduate Psychology student',
      intro:
        'A personal and professional space to get to know my journey and my perspective within psychology.',
      cta: 'Learn more',
      contactCta: 'Contact',
      photoAlt: 'Photograph of Luciana Alma Luna',
      photoPending: 'Portrait coming soon',
      badge: 'Psychology studies',
    },
    about: {
      title: 'About me',
      lead: 'A space to get to know me a little better.',
      pendingTitle: 'My story, coming soon',
      pendingBody:
        'I am preparing this space to tell you about who I am, my interests and what inspires me within psychology.',
      topics: ['Who I am', 'Interests', 'Motivations'],
      experienceTitle: 'Experience',
      institution: 'Institution',
      period: 'Period',
      responsibilities: 'Responsibilities',
    },
    education: {
      title: 'Academic background',
      university: 'University',
      degree: 'Degree',
      status: 'Academic status',
      complementary: 'Additional training',
      universityPending: 'University details coming soon.',
      complementaryPending: 'Additional training will be shared soon.',
    },
    approach: {
      title: 'My approach',
      pendingTitle: 'My professional approach, in preparation',
      pendingBody:
        'Soon I will share here the perspective and principles that guide my path within psychology.',
    },
    contact: {
      title: 'Contact',
      intro: 'You can reach me through:',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      email: 'Email',
      linkedin: 'LinkedIn',
      unavailable: 'Coming soon',
      pendingTitle: 'We will be able to connect soon',
      pendingBody:
        'I am preparing my contact channels. Soon you will find here how to get in touch with me.',
    },
    footer: {
      rights: 'All rights reserved.',
      navLabel: 'Navigation',
      backToTop: 'Back to top',
    },
    common: {
      inProgress: 'In preparation',
    },
  },
}
