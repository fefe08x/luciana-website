import { ArrowDown, ArrowUpRight, GraduationCap } from 'lucide-react'
import { isPending, profile } from '../data/profile'
import type { Translations } from '../data/translations'
import { BotanicalBranch } from './BotanicalBranch'

interface HeroProps {
  t: Translations
}

function resolvePhotoSource(photo: string): string {
  if (/^(https?:)?\/\//.test(photo) || photo.startsWith('data:')) return photo
  return `${import.meta.env.BASE_URL}${photo.replace(/^\//, '')}`
}

const nameParts = profile.fullName.split(/\s+/)
const firstName = nameParts[0] ?? profile.fullName
const restOfName = nameParts.slice(1).join(' ')
const initials = nameParts
  .map((part) => part.charAt(0))
  .join('')
  .slice(0, 3)
  .toUpperCase()

export function Hero({ t }: HeroProps) {
  const photoSource = isPending(profile.photo)
    ? null
    : resolvePhotoSource(profile.photo)

  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute -top-28 -right-32 h-[30rem] w-[30rem] rounded-full bg-pastel-rose/35 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-white/70 blur-3xl" />
        <div className="absolute top-1/4 left-1/3 h-64 w-64 rounded-full bg-pastel-rose/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pt-14 pb-24 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-24 lg:pb-32">
        <div className="lg:col-span-7">
          <p
            className="animate-fade-up inline-flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-ink/75 uppercase"
            style={{ animationDelay: '60ms' }}
          >
            <span className="h-px w-8 bg-mauve/60" aria-hidden="true" />
            {t.hero.welcome}
          </p>

          <h1
            className="animate-fade-up mt-6 font-display text-[3.4rem] leading-[0.95] font-medium tracking-[-0.015em] text-ink sm:text-7xl lg:text-[5.25rem]"
            style={{ animationDelay: '140ms' }}
          >
            <span className="block">{firstName}</span>
            {restOfName ? (
              <span className="mt-1 block text-ink/80 italic">
                {restOfName}
              </span>
            ) : null}
          </h1>

          <p
            className="animate-fade-up mt-6 font-display text-2xl text-ink/75 italic sm:text-[1.75rem]"
            style={{ animationDelay: '220ms' }}
          >
            {t.hero.role}
          </p>

          <p
            className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg"
            style={{ animationDelay: '300ms' }}
          >
            {t.hero.intro}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '380ms' }}
          >
            <a
              href="#sobre-mi"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-ink/90 hover:shadow-cta"
            >
              {t.hero.cta}
              <ArrowDown
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-mauve/40 px-7 py-3.5 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:border-mauve/70 hover:bg-blush/70"
            >
              {t.hero.contactCta}
              <ArrowUpRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div
          className="animate-fade-up relative mx-auto w-full max-w-[22rem] lg:col-span-5 lg:max-w-[24rem]"
          style={{ animationDelay: '260ms' }}
        >
          <BotanicalBranch className="pointer-events-none absolute -top-10 -right-8 h-56 w-32 rotate-12 text-mauve/30 sm:-right-12 sm:h-64" />
          <div
            className="pointer-events-none absolute bottom-12 -left-6 -z-10 h-52 w-52 rounded-full border border-mauve/20 sm:-left-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-16 -right-4 -z-10 h-24 w-24 rounded-full bg-pastel-rose/40 blur-xl"
            aria-hidden="true"
          />

          <div className="relative rounded-t-[10rem] rounded-b-[2.25rem] border border-mauve/25 bg-gradient-to-b from-white via-white/80 to-pastel-rose/35 p-2 shadow-hero">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-[9.25rem] rounded-b-[1.75rem] bg-gradient-to-b from-blush to-pastel-rose/35">
              {photoSource ? (
                <img
                  src={photoSource}
                  alt={t.hero.photoAlt}
                  width={1200}
                  height={1600}
                  decoding="async"
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full origin-[32%_47%] scale-[2.2] object-cover object-center"
                />
              ) : (
                <div className="relative flex w-full flex-col items-center justify-center px-8 text-center">
                  <div
                    className="absolute -top-6 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-white/45 blur-2xl"
                    aria-hidden="true"
                  />
                  <BotanicalBranch
                    className="pointer-events-none absolute -right-2 -bottom-4 h-44 w-24 -rotate-12 text-mauve/25"
                  />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-mauve/30 bg-white/70 font-display text-3xl tracking-[0.04em] text-ink shadow-float">
                    {initials}
                  </div>
                  <p className="relative mt-6 font-display text-3xl font-medium text-ink">
                    {firstName}
                  </p>
                  {restOfName ? (
                    <p className="relative mt-1 font-display text-2xl text-ink/75 italic">
                      {restOfName}
                    </p>
                  ) : null}
                  <p className="relative mt-6 inline-flex items-center gap-2 rounded-full border border-mauve/20 bg-white/70 px-4 py-1.5 text-[0.65rem] font-semibold tracking-[0.2em] text-ink/75 uppercase">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-mauve"
                      aria-hidden="true"
                    />
                    {t.hero.photoPending}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-mauve/15 bg-white/90 px-5 py-3 whitespace-nowrap shadow-float backdrop-blur-sm sm:right-0 sm:left-auto sm:translate-x-0 lg:-right-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pastel-rose/35 text-ink">
              <GraduationCap size={16} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-[0.68rem] font-semibold tracking-[0.16em] text-ink/75 uppercase">
              {t.hero.badge}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
