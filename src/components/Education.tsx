import { GraduationCap, Library, Sparkles } from 'lucide-react'
import { isPending, profile } from '../data/profile'
import type { Language, Translations } from '../data/translations'
import { BotanicalBranch } from './BotanicalBranch'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

interface EducationProps {
  language: Language
  t: Translations
}

export function Education({ language, t }: EducationProps) {
  const { academic } = profile
  const university =
    isPending(academic.university) || academic.university.trim() === ''
      ? null
      : academic.university.trim()
  const complementary = isPending(academic.complementaryTraining)
    ? null
    : academic.complementaryTraining

  return (
    <section
      id="formacion"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage/20"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            title={t.education.title}
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7" delay={100}>
            <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-sage-dark p-8 text-cream shadow-[0_30px_70px_-40px_rgba(82,105,90,0.75)] sm:p-10 lg:p-12">
              <BotanicalBranch
                className="pointer-events-none absolute -top-6 -right-4 h-64 w-36 rotate-12 text-cream/10"
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-cream/10"
                aria-hidden="true"
              />

              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream/10 text-cream">
                  <GraduationCap
                    size={22}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>

                <p className="mt-8 text-[0.68rem] font-semibold tracking-[0.28em] text-cream/90 uppercase">
                  {t.education.degree}
                </p>
                <h3 className="mt-2 font-display text-4xl leading-tight font-medium sm:text-5xl">
                  {academic.degree[language]}
                </h3>

                <div className="mt-8 h-px w-full bg-cream/15" aria-hidden="true" />

                <p className="mt-8 text-[0.68rem] font-semibold tracking-[0.28em] text-cream/90 uppercase">
                  {t.education.status}
                </p>
                <p className="mt-2 text-xl font-medium text-cream sm:text-2xl">
                  {academic.status[language]}
                </p>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={180}>
              <article className="flex h-full flex-col rounded-[2rem] border border-sage-dark/10 bg-cream/60 p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sage-dark">
                  <Library size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="mt-5 text-[0.68rem] font-semibold tracking-[0.26em] text-sage-dark uppercase">
                  {t.education.university}
                </p>
                {university ? (
                  <h3 className="mt-2 font-display text-2xl leading-snug font-medium text-ink sm:text-3xl">
                    {university}
                  </h3>
                ) : (
                  <p className="mt-3 text-base leading-relaxed text-ink/80">
                    {t.education.universityPending}
                  </p>
                )}
              </article>
            </Reveal>

            <Reveal delay={260}>
              <article className="flex h-full flex-col rounded-[2rem] border border-sage-dark/10 bg-cream/60 p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sage-dark">
                  <Sparkles size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="mt-5 text-[0.68rem] font-semibold tracking-[0.26em] text-sage-dark uppercase">
                  {t.education.complementary}
                </p>
                {complementary && complementary.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {complementary.map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-base leading-relaxed text-ink/80"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-dark"
                          aria-hidden="true"
                        />
                        {item[language]}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-base leading-relaxed text-ink/80">
                    {t.education.complementaryPending}
                  </p>
                )}
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
