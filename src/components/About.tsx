import { BookOpen, Briefcase, Compass, UserRound } from 'lucide-react'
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
  const experiences = isPending(profile.experience) ? [] : profile.experience

  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-24 -left-24 h-72 w-72 rounded-full bg-pastel-rose/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-4">
          <Reveal>
            <SectionHeading index="01" title={t.about.title} />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-ink/80 italic">
              {t.about.lead}
            </p>
            <BotanicalBranch className="mt-10 hidden h-48 w-28 text-mauve/30 lg:block" />
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={100}>
            <div className="relative overflow-hidden rounded-[2rem] border border-mauve/20 bg-white/80 p-8 shadow-soft sm:p-10 lg:p-12">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-pastel-rose/20 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                {aboutContent && aboutContent.length > 0 ? (
                  <div className="space-y-5 text-lg leading-relaxed text-ink/80">
                    {aboutContent.map((paragraph, index) => (
                      <p key={index}>{paragraph[language]}</p>
                    ))}
                  </div>
                ) : (
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-pastel-rose/35 px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.22em] text-ink uppercase">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-mauve"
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
                            className="flex items-center gap-3 rounded-2xl border border-mauve/15 bg-blush/70 px-4 py-4"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink">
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

                {experiences.length > 0 ? (
                  <div className="mt-10 border-t border-mauve/20 pt-8">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pastel-rose/35 text-ink">
                        <Briefcase
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <h3 className="font-display text-2xl font-medium text-ink sm:text-3xl">
                        {t.about.experienceTitle}
                      </h3>
                    </div>

                    <div className="mt-5 space-y-4">
                      {experiences.map((experience, index) => {
                        const institution = isPending(experience.institution)
                          ? null
                          : experience.institution
                        const period = isPending(experience.period)
                          ? null
                          : experience.period
                        const responsibilities = isPending(
                          experience.responsibilities,
                        )
                          ? []
                          : experience.responsibilities
                        const hasDetails = Boolean(
                          institution || period || responsibilities.length > 0,
                        )

                        return (
                          <article
                            key={index}
                            className="rounded-2xl border border-mauve/15 bg-blush/70 p-6"
                          >
                            <p className="text-[0.68rem] font-semibold tracking-[0.22em] text-ink/75 uppercase">
                              {experience.role[language]}
                            </p>
                            <p className="mt-2 font-display text-2xl leading-snug font-medium text-ink sm:text-3xl">
                              {experience.setting[language]}
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-ink/80">
                              {experience.location[language]}
                            </p>

                            {hasDetails ? (
                              <dl className="mt-5 grid gap-4 border-t border-mauve/20 pt-5 text-sm sm:grid-cols-2">
                                {institution ? (
                                  <div>
                                    <dt className="font-semibold text-ink/75">
                                      {t.about.institution}
                                    </dt>
                                    <dd className="mt-1 leading-relaxed text-ink/75">
                                      {institution[language]}
                                    </dd>
                                  </div>
                                ) : null}
                                {period ? (
                                  <div>
                                    <dt className="font-semibold text-ink/75">
                                      {t.about.period}
                                    </dt>
                                    <dd className="mt-1 leading-relaxed text-ink/75">
                                      {period[language]}
                                    </dd>
                                  </div>
                                ) : null}
                                {responsibilities.length > 0 ? (
                                  <div className="sm:col-span-2">
                                    <dt className="font-semibold text-ink/75">
                                      {t.about.responsibilities}
                                    </dt>
                                    <dd className="mt-1">
                                      <ul className="space-y-1.5">
                                        {responsibilities.map(
                                          (item, itemIndex) => (
                                            <li
                                              key={itemIndex}
                                              className="flex gap-2.5 leading-relaxed text-ink/75"
                                            >
                                              <span
                                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mauve"
                                                aria-hidden="true"
                                              />
                                              <span>{item[language]}</span>
                                            </li>
                                          ),
                                        )}
                                      </ul>
                                    </dd>
                                  </div>
                                ) : null}
                              </dl>
                            ) : null}
                          </article>
                        )
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
