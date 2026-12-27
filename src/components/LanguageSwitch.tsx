import type { Language } from '../data/translations'

interface LanguageSwitchProps {
  language: Language
  onChange: (language: Language) => void
  label: string
  className?: string
}

const options: { value: Language; label: string }[] = [
  { value: 'es', label: 'ES' },
  { value: 'en', label: 'EN' },
]

export function LanguageSwitch({
  language,
  onChange,
  label,
  className = '',
}: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex items-center rounded-full border border-ink/10 bg-white/70 p-1 ${className}`}
    >
      {options.map((option) => {
        const active = language === option.value

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
              active
                ? 'bg-sage-dark text-cream'
                : 'text-ink/75 hover:text-sage-dark'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
