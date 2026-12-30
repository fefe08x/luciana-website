import type { Language } from '../data/translations'

interface LanguageSwitchProps {
  language: Language
  onChange: (language: Language) => void
  label: string
  className?: string
}

const options: { value: Language; label: string; name: string }[] = [
  { value: 'es', label: 'ES', name: 'Español' },
  { value: 'en', label: 'EN', name: 'English' },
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
      className={`inline-flex items-center rounded-full border border-mauve/20 bg-white/75 p-1 ${className}`}
    >
      {options.map((option) => {
        const active = language === option.value

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-label={option.name}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-[0.68rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ${
              active
                ? 'bg-ink text-white'
                : 'text-ink/75 hover:bg-blush/70 hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
