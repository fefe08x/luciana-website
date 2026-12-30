export const PENDING = 'PENDING' as const

export type Pending = typeof PENDING

export type ProfileValue<T> = T | Pending

export function isPending<T>(value: ProfileValue<T>): value is Pending {
  return value === PENDING
}

export interface LocalizedText {
  es: string
  en: string
}

export interface AcademicInfo {
  university: ProfileValue<string>
  degree: LocalizedText
  status: LocalizedText
  complementaryTraining: ProfileValue<LocalizedText[]>
}

export interface ExperienceEntry {
  role: LocalizedText
  setting: LocalizedText
  location: LocalizedText
  institution: ProfileValue<LocalizedText>
  period: ProfileValue<LocalizedText>
  responsibilities: ProfileValue<LocalizedText[]>
}

export interface ContactInfo {
  /** Número completo con código de país, solo dígitos. Ej.: 549XXXXXXXXXX */
  whatsapp: ProfileValue<string>
  /** Nombre de usuario de Instagram, sin @. */
  instagram: ProfileValue<string>
  email: ProfileValue<string>
  linkedin: ProfileValue<string>
}

export interface Profile {
  fullName: string
  /** Ruta de la fotografía dentro de /public/images o URL. */
  photo: ProfileValue<string>
  about: ProfileValue<LocalizedText[]>
  experience: ProfileValue<ExperienceEntry[]>
  approach: ProfileValue<LocalizedText>
  academic: AcademicInfo
  contact: ContactInfo
}

export const profile: Profile = {
  fullName: 'Luciana Alma Luna',
  photo: '/images/luciana2.jpeg',
  about: PENDING,
  experience: [
    {
      role: {
        es: 'Acompañante terapéutica',
        en: 'Therapeutic Support Worker',
      },
      setting: {
        es: 'Escuela primaria',
        en: 'Primary school',
      },
      location: {
        es: 'Caballito, Ciudad Autónoma de Buenos Aires',
        en: 'Caballito, Buenos Aires City, Argentina',
      },
      institution: PENDING,
      period: PENDING,
      responsibilities: PENDING,
    },
  ],
  approach: PENDING,
  academic: {
    university: 'Universidad de Buenos Aires (UBA)',
    degree: {
      es: 'Licenciatura en Psicología',
      en: 'Psychology (undergraduate degree)',
    },
    status: {
      es: 'Estudiante avanzada de Psicología',
      en: 'Advanced undergraduate Psychology student',
    },
    complementaryTraining: PENDING,
  },
  contact: {
    whatsapp: '5491158707933',
    instagram: PENDING,
    email: 'lucyluna2261@gmail.com',
    linkedin: 'https://www.linkedin.com/in/luciana-luna-6baa862b0/',
  },
}
