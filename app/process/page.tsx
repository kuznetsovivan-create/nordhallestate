import type { Metadata } from 'next'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { ProcessSteps } from '@/components/process-steps'
import { CtaSection } from '@/components/cta-section'
import { siteImages } from '@/lib/images'

export const metadata: Metadata = {
  title: 'Процесс',
  description:
    'Как NORDHALL Estate строит частные резиденции: шесть этапов от знакомства с участком до передачи ключей и сервисного сопровождения.',
}

const guarantees = [
  {
    title: 'Фиксированная смета',
    description:
      'Стоимость фиксируется в договоре до выхода на площадку. Любое изменение — только по вашему письменному согласованию.',
  },
  {
    title: 'График с ответственностью',
    description:
      'За срыв сроков по нашей вине договором предусмотрены штрафные санкции. 96% объектов сданы в срок или раньше.',
  },
  {
    title: 'Еженедельная отчётность',
    description:
      'Каждую неделю — фото- и видеоотчёт, статус по графику и смете в личном кабинете. Стройку видно из любой точки мира.',
  },
  {
    title: 'Гарантия 5 лет',
    description:
      'Гарантия на конструктив и инженерные системы. После гарантии — сервисный договор на обслуживание дома.',
  },
]

export default function ProcessPage() {
  return (
    <>
      <section className="pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Процесс</p>
              <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] lg:text-6xl text-balance">
                Понятный путь от идеи до ключей
              </h1>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
                Строительство дома — проект на полтора-два года. Мы сделали его прозрачным:
                шесть этапов, у каждого — понятный результат, сроки и стоимость.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden bg-card">
                <Image
                  src={siteImages.processHero}
                  alt="Архитекторы и строители обсуждают рабочую документацию на объекте"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
          <div className="mt-20 border border-border">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <section className="mt-24 lg:mt-32">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-8 px-6 py-20 lg:order-1 lg:px-16 lg:py-28">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Гарантии</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight lg:text-5xl text-balance">
                Обязательства, зафиксированные договором
              </h2>
            </Reveal>
            <div className="flex flex-col gap-8">
              {guarantees.map((g, i) => (
                <Reveal key={g.title} delay={i * 0.08}>
                  <div className="border-l-2 border-primary/60 pl-6">
                    <h3 className="font-serif text-xl">{g.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                      {g.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="relative aspect-[3/2] lg:aspect-auto">
            <Image
              src={siteImages.processSite}
              alt="Строительная команда работает на площадке частной резиденции"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
