import type { Metadata } from 'next'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { Stats } from '@/components/stats'
import { CtaSection } from '@/components/cta-section'
import { company } from '@/lib/company'
import { siteImages } from '@/lib/images'

export const metadata: Metadata = {
  title: 'О компании',
  description:
    'NORDHALL Estate — архитектурно-строительная компания полного цикла. 14 лет практики, 47 построенных резиденций в Москве и Подмосковье.',
}

const values = [
  {
    title: 'Полный цикл под одной крышей',
    description:
      'Архитекторы, конструкторы, инженеры, строители, дизайнеры интерьера и ландшафта работают в одной команде. Один договор, одна ответственность, один результат.',
  },
  {
    title: 'Открытая смета',
    description:
      'Вы видите стоимость каждой позиции до начала работ и все закупки в процессе. Изменения бюджета возможны только по вашему письменному согласованию.',
  },
  {
    title: 'Собственные строительные команды',
    description:
      'Мы не передаём объекты субподрядчикам «под ключ». Ключевые этапы выполняют штатные бригады, которые строят с нами от пяти лет и дольше.',
  },
  {
    title: 'Дом, который стареет красиво',
    description:
      'Проектируем с горизонтом 50 лет: натуральные материалы, ремонтопригодная инженерия, документация, по которой дом можно обслуживать десятилетиями.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">О компании</p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] lg:text-6xl text-balance">
              Архитектура и строительство полного цикла
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
              {company.description}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mt-20 lg:mt-28">
        <div className="relative aspect-[21/9] min-h-[320px] w-full overflow-hidden">
          <Image
            src={siteImages.studio}
            alt="Мастерская NORDHALL Estate: архитектурный макет дома и образцы материалов"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="font-serif text-4xl leading-tight lg:text-5xl text-balance">
                14 лет мы строим дома, в которые возвращаются
              </h2>
            </Reveal>
            <div className="flex flex-col gap-8 lg:col-span-7">
              <Reveal>
                <p className="text-base leading-relaxed text-foreground/85 text-pretty">
                  {company.shortName} основана в 2012 году архитекторами и инженерами, которые
                  устали от разрыва между «красивым проектом» и «реальной стройкой». Мы собрали
                  компанию, где за архитектуру и реализацию отвечают одни и те же люди — поэтому
                  построенный дом совпадает с визуализацией, сметой и графиком.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                  Сегодня в наших командах более 320 специалистов: архитектурное бюро,
                  конструкторский отдел, собственные строительные бригады, студия интерьера
                  и ландшафтная мастерская. Мы ведём не более двенадцати объектов одновременно —
                  чтобы на каждом объекте главный архитектор и руководитель проекта были
                  доступны заказчику лично.
                </p>
              </Reveal>
            </div>
          </div>
          <Reveal delay={0.15}>
            <div className="mt-24 border-t border-border pt-16">
              <Stats />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Принципы</p>
            <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-balance">На чём мы стоим</h2>
          </Reveal>
          <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08} className="bg-background">
                <div className="flex h-full flex-col gap-4 p-8 lg:p-12">
                  <h3 className="font-serif text-2xl">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
