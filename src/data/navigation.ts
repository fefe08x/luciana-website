export const NAV_ITEMS = [
  { key: 'about', href: '#sobre-mi' },
  { key: 'education', href: '#formacion' },
  { key: 'approach', href: '#enfoque' },
  { key: 'contact', href: '#contacto' },
] as const

export type NavItemKey = (typeof NAV_ITEMS)[number]['key']
