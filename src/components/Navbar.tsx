import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/navigation'
import { profile } from '../data/profile'
import type { Language, Translations } from '../data/translations'
import { LanguageSwitch } from './LanguageSwitch'

interface NavbarProps {
  language: Language
  onLanguageChange: (language: Language) => void
  t: Translations
}

const initial = profile.fullName.charAt(0).toUpperCase()

export function Navbar({ language, onLanguageChange, t }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label={profile.fullName}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-sage-dark/25 bg-white/60 font-display text-sm tracking-[0.04em] text-sage-dark transition-colors duration-300 group-hover:bg-sage-dark group-hover:text-cream sm:h-10 sm:w-10">
            {initial}
          </span>
          <span className="font-display text-lg leading-none font-medium tracking-wide text-ink sm:text-xl lg:text-[1.35rem]">
            {profile.fullName}
          </span>
        </a>

        <nav
          className="hidden items-center gap-6 md:flex lg:gap-8"
          aria-label={t.nav.menuLabel}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="relative py-1 text-sm font-medium text-ink/80 transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-sage-dark after:transition-transform after:duration-300 hover:text-sage-dark hover:after:scale-x-100"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center md:flex">
          <LanguageSwitch
            language={language}
            onChange={onLanguageChange}
            label={t.nav.languageLabel}
          />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink transition-colors duration-300 hover:border-sage-dark/30 hover:text-sage-dark md:hidden"
        >
          {isOpen ? (
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full mx-4 mt-2 rounded-3xl border border-ink/10 bg-cream p-5 shadow-[0_24px_60px_-30px_rgba(56,59,54,0.35)] md:hidden ${
            isOpen ? 'animate-fade-in block' : 'hidden'
          }`}
        >
          <nav aria-label={t.nav.menuLabel} className="flex flex-col">
            {NAV_ITEMS.map((item, index) => (
              <a
                key={item.key}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-ink/5 py-3.5 font-display text-2xl text-ink transition-colors duration-300 last:border-b-0 hover:text-sage-dark"
              >
                <span>{t.nav[item.key]}</span>
                <span className="font-sans text-xs tracking-[0.2em] text-sage-dark">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-ink/75 uppercase">
              {t.nav.languageLabel}
            </span>
            <LanguageSwitch
              language={language}
              onChange={onLanguageChange}
              label={t.nav.languageLabel}
            />
          </div>
        </div>
      </div>
    </header>
  )
}
