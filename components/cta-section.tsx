import Image from 'next/image'
import { company } from '@/lib/company'
import { siteImages } from '@/lib/images'
import { Reveal } from '@/components/reveal'
import { LeadForm } from '@/components/lead-form'

export function CtaSection() {
  return (
    <section id="cta" className="relative overflow-hidden border-t border-border">
      <div className="absolute inset-0">
        <Image
          src={siteImages.facadeDetail}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Первый шаг</p>
            <h2 className="mt-5 font-serif text-4xl leading-tight lg:text-5xl text-balance">
              Обсудим ваш будущий дом
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
              Первая встреча — это разговор об участке, образе жизни и бюджете. Без обязательств:
              вы получите наше видение проекта, ориентир по срокам и стоимости.
            </p>
            <div className="mt-10 flex flex-col gap-3 text-sm">
              <a href={company.phoneHref} className="text-foreground transition-colors hover:text-primary">
                {company.phone}
              </a>
              <a href={company.emailHref} className="text-muted-foreground transition-colors hover:text-primary">
                {company.email}
              </a>
              <p className="text-muted-foreground">{company.address}</p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <LeadForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
