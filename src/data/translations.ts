import { PENDING, type ProfileValue } from './profile'

export type Language = 'es' | 'en'

export interface Translations {
  meta: {
    title: string
    description: string
  }
  nav: {
    about: string
    education: string
    approach: string
    contact: string
    openMenu: string
    closeMenu: string
    languageLabel: string
  }
  hero: {
    welcome: string
    role: string
    cta: string
    photoAlt: string
  }
  about: {
    title: string
    body: ProfileValue<string>
  }
  education: {
    title: string
    university: string
    degree: string
    status: string
    complementary: string
  }
  approach: {
    title: string
    body: ProfileValue<string>
  }
  contact: {
    title: string
    intro: string
    whatsapp: string
    instagram: string
    email: string
    unavailable: string
  }
  footer: {
    rights: string
  }
}

export const translations: Record<Language, Translations> = {
  es: {
    meta: {
      title: 'Luciana Alma Luna | Estudiante avanzada de Psicología',
      description:
        'Sitio profesional de Luciana Alma Luna, estudiante avanzada de Psicología.',
    },
    nav: {
      about: 'Sobre mí',
      education: 'Formación',
      approach: 'Mi enfoque',
      contact: 'Contacto',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageLabel: 'Cambiar idioma',
    },
    hero: {
      welcome: 'Bienvenido/a',
      role: 'Estudiante avanzada de Psicología',
      cta: 'Conocer más',
      photoAlt: 'Fotografía de Luciana Alma Luna',
    },
    about: {
      title: 'Sobre mí',
      body: PENDING,
    },
    education: {
      title: 'Formación académica',
      university: 'Universidad',
      degree: 'Carrera',
      status: 'Estado académico',
      complementary: 'Formación complementaria',
    },
    approach: {
      title: 'Mi enfoque',
      body: PENDING,
    },
    contact: {
      title: 'Contacto',
      intro: 'Podés comunicarte a través de:',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      email: 'Correo electrónico',
      unavailable: 'Próximamente',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    meta: {
      title: 'Luciana Alma Luna | Advanced Undergraduate Psychology Student',
      description:
        'Professional website of Luciana Alma Luna, advanced undergraduate Psychology student.',
    },
    nav: {
      about: 'About me',
      education: 'Education',
      approach: 'My approach',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Change language',
    },
    hero: {
      welcome: 'Welcome',
      role: 'Advanced undergraduate Psychology student',
      cta: 'Learn more',
      photoAlt: 'Photograph of Luciana Alma Luna',
    },
    about: {
      title: 'About me',
      body: PENDING,
    },
    education: {
      title: 'Academic background',
      university: 'University',
      degree: 'Degree',
      status: 'Academic status',
      complementary: 'Additional training',
    },
    approach: {
      title: 'My approach',
      body: PENDING,
    },
    contact: {
      title: 'Contact',
      intro: 'You can reach me through:',
      whatsapp: 'WhatsApp',
      instagram: 'Instagram',
      email: 'Email',
      unavailable: 'Coming soon',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
}
