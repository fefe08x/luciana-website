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

export interface ContactInfo {
  /** Número completo con código de país, solo dígitos. Ej.: 549XXXXXXXXXX */
  whatsapp: ProfileValue<string>
  /** Nombre de usuario de Instagram, sin @. */
  instagram: ProfileValue<string>
  email: ProfileValue<string>
}

export interface Profile {
  fullName: string
  /** Ruta de la fotografía dentro de /public/images o URL. */
  photo: ProfileValue<string>
  about: ProfileValue<LocalizedText[]>
  approach: ProfileValue<LocalizedText>
  academic: AcademicInfo
  contact: ContactInfo
}

export const profile: Profile = {
  fullName: 'Luciana Alma Luna',
  photo: PENDING,
  about: PENDING,
  approach: PENDING,
  academic: {
    university: PENDING,
    degree: {
      es: 'Psicología',
      en: 'Psychology',
    },
    status: {
      es: 'Estudiante avanzada de Psicología',
      en: 'Advanced undergraduate Psychology student',
    },
    complementaryTraining: PENDING,
  },
  contact: {
    whatsapp: PENDING,
    instagram: PENDING,
    email: PENDING,
  },
}
