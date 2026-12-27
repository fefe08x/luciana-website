import { ArrowUp } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'
import { profile } from '../data/profile'
import type { Translations } from '../data/translations'
import { BotanicalBranch } from './BotanicalBranch'

interface FooterProps {
  t: Translations
}

const initials = profile.fullName
  .split(/\s+/)
  .map((part) => part.charAt(0))
  .join('')
  .slice(0, 3)
  .toUpperCase()

export function Footer({ t }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <BotanicalBranch className="pointer-events-none absolute -top-10 -right-8 h-72 w-40 rotate-12 text-cream/5" />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-cream/5"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              className="group inline-flex items-center gap-3"
              aria-label={profile.fullName}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 bg-cream/5 font-display text-sm tracking-[0.04em] text-cream transition-colors duration-300 group-hover:bg-cream group-hover:text-ink">
                {initials}
              </span>
              <span className="font-display text-2xl leading-none font-medium tracking-wide text-cream">
                {profile.fullName}
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              {t.hero.role}
            </p>
          </div>

          <nav
            className="md:col-span-4 md:justify-self-center"
            aria-label={t.footer.navLabel}
          >
            <p className="text-[0.68rem] font-semibold tracking-[0.25em] text-sage uppercase">
              {t.footer.navLabel}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <a
                    href={item.href}
                    className="text-sm text-cream/65 transition-colors duration-300 hover:text-cream"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:justify-self-end">
            <a
              href="#inicio"
              className="group inline-flex items-center gap-3 rounded-full border border-cream/15 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-cream/75 uppercase transition-colors duration-300 hover:border-cream/35 hover:text-cream"
            >
              {t.footer.backToTop}
              <ArrowUp
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6">
          <p className="text-xs text-cream/70">
            Â© {new Date().getFullYear()} {profile.fullName}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
