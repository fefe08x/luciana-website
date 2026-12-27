import { BookOpen, Compass, UserRound } from 'lucide-react'
import { isPending, profile } from '../data/profile'
import type { Language, Translations } from '../data/translations'
import { BotanicalBranch } from './BotanicalBranch'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

interface AboutProps {
  language: Language
  t: Translations
}

const topicIcons = [UserRound, BookOpen, Compass] as const

export function About({ language, t }: AboutProps) {
  const aboutContent = isPending(profile.about) ? null : profile.about

  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-24 -left-24 h-72 w-72 rounded-full bg-sage/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <Reveal>
            <SectionHeading index="01" title={t.about.title} />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-sage-dark italic">
              {t.about.lead}
            </p>
            <BotanicalBranch className="mt-10 hidden h-48 w-28 text-sage-dark/25 lg:block" />
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[2rem] border border-sage-dark/10 bg-white/75 p-8 shadow-[0_30px_70px_-45px_rgba(82,105,90,0.4)] sm:p-10 lg:p-12">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-sage/15 blur-2xl"
                aria-hidden="true"
              />

              {aboutContent && aboutContent.length > 0 ? (
                <div className="relative space-y-5 text-lg leading-relaxed text-ink/75">
                  {aboutContent.map((paragraph, index) => (
                    <p key={index}>{paragraph[language]}</p>
                  ))}
                </div>
              ) : (
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sage/20 px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.22em] text-sage-dark uppercase">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-sage-dark"
                      aria-hidden="true"
                    />
                    {t.common.inProgress}
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-medium text-ink sm:text-4xl">
                    {t.about.pendingTitle}
                  </h3>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/80">
                    {t.about.pendingBody}
                  </p>
                  <div className="mt-9 grid gap-3 sm:grid-cols-3">
                    {t.about.topics.map((topic, index) => {
                      const Icon = topicIcons[index % topicIcons.length]

                      return (
                        <div
                          key={topic}
                          className="flex items-center gap-3 rounded-2xl border border-sage-dark/10 bg-cream/70 px-4 py-4"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sage-dark">
                            <Icon
                              size={17}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="text-sm font-semibold text-ink/80">
                            {topic}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
