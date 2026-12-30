interface SectionHeadingProps {
  index: string
  title: string
  align?: 'left' | 'center'
  tone?: 'default' | 'light'
  className?: string
}

export function SectionHeading({
  index,
  title,
  align = 'left',
  tone = 'default',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'
  const light = tone === 'light'

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} ${className}`}>
      <div
        className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
      >
        <span
          className={`text-xs font-semibold tracking-[0.3em] uppercase ${
            light ? 'text-white/70' : 'text-ink/80'
          }`}
        >
          {index}
        </span>
        <span
          className={`h-px w-10 ${light ? 'bg-white/40' : 'bg-mauve/50'}`}
          aria-hidden="true"
        />
      </div>
      <h2
        className={`mt-5 font-display text-4xl leading-[1.05] font-medium sm:text-5xl lg:text-[3.5rem] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}
