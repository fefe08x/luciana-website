import { useEffect, useRef, useState } from 'react'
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
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Navbar({ language, onLanguageChange, t }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }

    desktopQuery.addEventListener('change', handleBreakpointChange)
    return () =>
      desktopQuery.removeEventListener('change', handleBreakpointChange)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const panel = menuPanelRef.current
    const button = menuButtonRef.current
    const previousBodyOverflow = document.body.style.overflow
    const previousBodyPaddingRight = document.body.style.paddingRight
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    const focusElement = (element: HTMLElement) => {
      element.focus({ preventScroll: true })

      if (!panel?.contains(element)) return

      const panelRect = panel.getBoundingClientRect()
      const elementRect = element.getBoundingClientRect()
      if (elementRect.top < panelRect.top) {
        panel.scrollTop -= panelRect.top - elementRect.top
      } else if (elementRect.bottom > panelRect.bottom) {
        panel.scrollTop += elementRect.bottom - panelRect.bottom
      }
    }

    const firstFocusable = panel?.querySelector<HTMLElement>(
      FOCUSABLE_SELECTOR,
    )
    if (firstFocusable) focusElement(firstFocusable)

    const getFocusableElements = () => {
      if (!panel || !button) return []
      return [
        button,
        ...panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ]
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIsOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusableElements()
      if (focusable.length === 0) return

      const currentIndex = focusable.indexOf(
        document.activeElement as HTMLElement,
      )
      let nextIndex: number

      if (event.shiftKey) {
        nextIndex =
          currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1
      } else {
        nextIndex =
          currentIndex === -1 || currentIndex === focusable.length - 1
            ? 0
            : currentIndex + 1
      }

      event.preventDefault()
      focusElement(focusable[nextIndex])
    }

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (button?.contains(target) || panel?.contains(target)) return
      event.preventDefault()
      event.stopPropagation()
      setIsOpen(false)
    }

    let touchStartY = 0

    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0
    }

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 1) return

      const target = event.target
      const touch = event.touches[0]
      if (!(target instanceof Node) || !touch) return

      if (!panel?.contains(target)) {
        event.preventDefault()
        return
      }

      const panelScrollable = panel.scrollHeight > panel.clientHeight
      if (!panelScrollable) {
        event.preventDefault()
        return
      }

      const deltaY = touch.clientY - touchStartY
      const atTop = panel.scrollTop <= 0
      const atBottom =
        panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1

      if ((atTop && deltaY > 0) || (atBottom && deltaY < 0)) {
        event.preventDefault()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleOutsideClick, true)
    document.addEventListener('touchstart', handleTouchStart, { passive: true })
    document.addEventListener('touchmove', handleTouchMove, { passive: false })

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleOutsideClick, true)
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.body.style.overflow = previousBodyOverflow
      document.body.style.paddingRight = previousBodyPaddingRight
    }
  }, [isOpen])

  useEffect(() => {
    if (wasOpenRef.current && !isOpen) {
      menuButtonRef.current?.focus({ preventScroll: true })
    }
    wasOpenRef.current = isOpen
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-mauve/20 bg-warm-white/85 backdrop-blur-md">
      <div className="relative mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label={profile.fullName}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-mauve/35 bg-white/70 font-display text-sm tracking-[0.04em] text-ink transition-colors duration-300 group-hover:border-pastel-rose group-hover:bg-pastel-rose group-hover:text-ink sm:h-10 sm:w-10">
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
              className="relative py-1 text-sm font-medium text-ink/80 transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-mauve after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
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
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mauve/30 bg-white/70 text-ink transition-colors duration-300 hover:border-mauve/60 hover:bg-blush md:hidden"
        >
          {isOpen ? (
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

        <div
          ref={menuPanelRef}
          id="mobile-menu"
          className={`absolute inset-x-0 top-full mx-4 mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-3xl border border-mauve/20 bg-blush p-5 shadow-menu md:hidden ${
            isOpen ? 'animate-fade-in block' : 'hidden'
          }`}
        >
          <nav aria-label={t.nav.menuLabel} className="flex flex-col">
            {NAV_ITEMS.map((item, index) => (
              <a
                key={item.key}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-mauve/15 py-3.5 font-display text-2xl text-ink/85 transition-colors duration-300 last:border-b-0 hover:text-ink"
              >
                <span>{t.nav[item.key]}</span>
                <span className="font-sans text-xs tracking-[0.2em] text-ink/80">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-[0.68rem] font-semibold tracking-[0.2em] text-ink/80 uppercase">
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
