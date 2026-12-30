import {
  Briefcase,
  Camera,
  Mail,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react'
import { isPending, profile } from '../data/profile'
import type { Translations } from '../data/translations'
import { BotanicalBranch } from './BotanicalBranch'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

interface ContactProps {
  t: Translations
}

interface ContactChannel {
  id: string
  label: string
  href: string
  Icon: LucideIcon
  external: boolean
}

function getContactChannels(t: Translations): ContactChannel[] {
  const channels: ContactChannel[] = []
  const { whatsapp, instagram, email, linkedin } = profile.contact

  if (!isPending(whatsapp)) {
    const digits = whatsapp.replace(/\D/g, '')
    if (digits.length > 0) {
      channels.push({
        id: 'whatsapp',
        label: t.contact.whatsapp,
        href: `https://wa.me/${digits}`,
        Icon: MessageCircle,
        external: true,
      })
    }
  }

  if (!isPending(instagram)) {
    const username = instagram.trim().replace(/^@+/, '')
    if (username.length > 0) {
      channels.push({
        id: 'instagram',
        label: t.contact.instagram,
        href: `https://instagram.com/${encodeURIComponent(username)}`,
        Icon: Camera,
        external: true,
      })
    }
  }

  if (!isPending(email)) {
    const address = email.trim()
    if (address.length > 0) {
      channels.push({
        id: 'email',
        label: t.contact.email,
        href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`,
        Icon: Mail,
        external: true,
      })
    }
  }

  if (!isPending(linkedin)) {
    const url = linkedin.trim()
    if (/^https?:\/\//i.test(url)) {
      channels.push({
        id: 'linkedin',
        label: t.contact.linkedin,
        href: url,
        Icon: Briefcase,
        external: true,
      })
    }
  }

  return channels
}

function getChannelGridClass(count: number): string {
  if (count <= 1) return 'max-w-xs grid-cols-1'
  if (count === 2) return 'max-w-md grid-cols-1 sm:grid-cols-2'
  if (count === 3) return 'max-w-2xl grid-cols-1 sm:grid-cols-3'
  return 'max-w-3xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
}

export function Contact({ t }: ContactProps) {
  const channels = getContactChannels(t)
  const channelGridClass = getChannelGridClass(channels.length)

  return (
    <section
      id="contacto"
      className="relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-pastel-rose/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-mauve/20 bg-white/85 px-7 py-14 text-center shadow-soft sm:px-12 sm:py-16 lg:px-20">
            <BotanicalBranch
              className="pointer-events-none absolute top-6 left-6 h-28 w-16 -rotate-12 text-mauve/25 sm:h-36 sm:w-20"
            />
            <BotanicalBranch
              className="pointer-events-none absolute right-6 bottom-6 h-28 w-16 rotate-[168deg] text-mauve/25 sm:h-36 sm:w-20"
            />

            <SectionHeading
              index="04"
              title={t.contact.title}
              align="center"
            />

            {channels.length > 0 ? (
              <div className="relative">
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/80 sm:text-lg">
                  {t.contact.intro}
                </p>
                <div
                  className={`mx-auto mt-10 grid gap-4 ${channelGridClass}`}
                >
                  {channels.map(({ id, label, href, Icon, external }) => (
                    <a
                      key={id}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                      className="group flex flex-col items-center gap-3 rounded-2xl border border-mauve/20 bg-blush/70 px-5 py-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-mauve/45 hover:bg-white hover:shadow-hover"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-pastel-rose group-hover:text-ink">
                        <Icon
                          size={20}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-sm font-semibold text-ink/80">
                        {label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative mx-auto mt-8 max-w-xl">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-pastel-rose/35 text-ink">
                  <Mail size={22} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-3xl font-medium text-ink sm:text-4xl">
                  {t.contact.pendingTitle}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
                  {t.contact.pendingBody}
                </p>
                <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-mauve/20 bg-blush/70 px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.22em] text-ink uppercase">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-mauve"
                    aria-hidden="true"
                  />
                  {t.contact.unavailable}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
