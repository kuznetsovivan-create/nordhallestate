import type { Metadata } from 'next'
import Image from 'next/image'
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { LeadForm } from '@/components/lead-form'
import { company } from '@/lib/company'
import { siteImages } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Контакты',
  description:
    'Свяжитесь с NORDHALL Estate: телефон, почта, мессенджеры и офис в Москва-Сити. Первая консультация по вашему участку — бесплатно.',
}

const contacts = [
  { icon: Phone, label: 'Телефон', value: company.phone, href: company.phoneHref },
  { icon: Mail, label: 'Почта', value: company.email, href: company.emailHref },
  { icon: MessageCircle, label: 'WhatsApp', value: company.whatsapp, href: company.whatsappHref },
  { icon: Send, label: 'Telegram', value: company.telegram, href: company.telegramHref },
  { icon: MapPin, label: 'Офис', value: company.address, href: undefined },
]

export default function ContactsPage() {
  return (
    <>
      <section className="pb-24 pt-36 lg:pb-32 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Контакты</p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] lg:text-6xl text-balance">
              Начнём с разговора о вашем участке
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
              Расскажите об участке и задаче — в течение рабочего дня с вами свяжется
              архитектор, а не менеджер по продажам. Первая консультация бесплатна.
            </p>
          </Reveal>

          <div className="mt-20 grid gap-16 lg:grid-cols-2">
            <Reveal>
              <ul className="flex flex-col gap-px border border-border bg-border">
                {contacts.map((item) => {
                  const Icon = item.icon
                  const inner = (
                    <span className="flex items-center gap-5 bg-background px-6 py-5 transition-colors group-hover:bg-card">
                      <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="flex flex-col gap-1">
                        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                          {item.label}
                        </span>
                        <span className="text-base text-foreground">{item.value}</span>
                      </span>
                    </span>
                  )
                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="group block"
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {inner}
                        </a>
                      ) : (
                        <div>{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
              <div className="mt-10">
                <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Работаем на направлениях
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {company.geography.map((place) => (
                    <li
                      key={place}
                      className="border border-border px-4 py-2 text-xs uppercase tracking-wider text-foreground/80"
                    >
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative mt-10 aspect-[16/10] overflow-hidden bg-card">
                <Image
                  src={siteImages.contacts}
                  alt="Гостиная частной резиденции с панорамным остеклением"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <LeadForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
