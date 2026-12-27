import { Compass } from 'lucide-react'
import { isPending, profile } from '../data/profile'
import type { Language, Translations } from '../data/translations'
import { BotanicalBranch } from './BotanicalBranch'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

interface ApproachProps {
  language: Language
  t: Translations
}

export function Approach({ language, t }: ApproachProps) {
  const approach = isPending(profile.approach) ? null : profile.approach

  return (
    <section
      id="enfoque"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage-dark/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage-dark/10"
        aria-hidden="true"
      />
      <div
        className="animate-soft-pulse pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            title={t.approach.title}
            align="center"
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto mt-12 max-w-3xl">
            <BotanicalBranch
              className="pointer-events-none absolute top-0 -left-10 hidden h-48 w-28 -rotate-12 text-sage-dark/25 sm:block"
            />
            <BotanicalBranch
              className="pointer-events-none absolute -right-10 bottom-0 hidden h-48 w-28 rotate-[168deg] text-sage-dark/25 sm:block"
            />

            <div className="relative rounded-[2.5rem] border border-sage-dark/10 bg-white/75 px-8 py-12 shadow-[0_30px_70px_-45px_rgba(82,105,90,0.4)] sm:px-12 sm:py-14">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage/20 text-sage-dark">
                <Compass size={22} strokeWidth={1.5} aria-hidden="true" />
              </span>

              {approach ? (
                <p className="mt-6 font-display text-3xl leading-snug text-ink sm:text-[2.1rem]">
                  {approach[language]}
                </p>
              ) : (
                <>
                  <h3 className="mt-6 font-display text-3xl font-medium text-ink sm:text-4xl">
                    {t.approach.pendingTitle}
                  </h3>
                  <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
                    {t.approach.pendingBody}
                  </p>
                  <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-sage-dark/15 bg-cream/80 px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.22em] text-sage-dark uppercase">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-sage-dark"
                      aria-hidden="true"
                    />
                    {t.common.inProgress}
                  </p>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
