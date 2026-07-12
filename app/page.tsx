import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Hero } from '@/components/hero'
import { Reveal } from '@/components/reveal'
import { Stats } from '@/components/stats'
import { ProjectCard } from '@/components/project-card'
import { ProcessSteps } from '@/components/process-steps'
import { CtaSection } from '@/components/cta-section'
import { featuredProjects } from '@/lib/projects'
import { company } from '@/lib/company'
import { siteImages } from '@/lib/images'

export default function HomePage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

  return (
    <>
      <Hero videoSrc={`${basePath}/videos/hero-motion.mp4`} />

      {/* Manifesto */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="text-xs uppercase tracking-[0.3em] text-primary">О компании</p>
              <div className="relative mt-10 aspect-[4/5] overflow-hidden bg-card lg:mt-16">
                <Image
                  src={siteImages.aboutTeam}
                  alt="Рабочая встреча архитекторов NORDHALL Estate над проектом частной резиденции"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
              </div>
            </Reveal>
            <div className="lg:col-span-8">
              <Reveal>
                <h2 className="font-serif text-3xl leading-snug lg:text-4xl text-balance">
                  {company.shortName} — архитектурно-строительная компания полного цикла.
                  Мы проектируем и строим частные резиденции, в которых архитектура,
                  инженерия, интерьер и ландшафт задуманы как единое целое.
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-16">
                  <Stats />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Избранные проекты</p>
                <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-balance">
                  Дома, которые мы построили
                </h2>
              </div>
              <Link
                href="/projects"
                className="group flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
              >
                Все проекты
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1}>
                <ProjectCard project={project} priority={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Materials band */}
      <section className="border-t border-border">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[3/2] lg:aspect-auto">
            <Image
              src={siteImages.materials}
              alt="Образцы материалов: камень, дуб, бронза и архитектурный бетон"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-8 px-6 py-20 lg:px-16 lg:py-28">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-primary">Материалы</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight lg:text-5xl text-balance">
                Камень, дерево, стекло и бронза
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
                Мы работаем только с натуральными материалами, которые красиво стареют:
                известняк и травертин, термодерево и дуб, архитектурный бетон и бронза.
                Каждый образец согласовывается вживую — на макетах и стендах, а не по каталогу.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="grid grid-cols-2 gap-4 text-sm text-foreground/80">
                {['Натуральный камень', 'Термодерево и дуб', 'Архитектурный бетон', 'Бронза и латунь'].map(
                  (item) => (
                    <li key={item} className="border-l-2 border-primary/60 pl-4">
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Как мы работаем</p>
                <h2 className="mt-5 font-serif text-4xl lg:text-5xl text-balance">
                  От первой встречи до ключей
                </h2>
              </div>
              <Link
                href="/process"
                className="group flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
              >
                Подробнее о процессе
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-16 border border-border">
            <ProcessSteps />
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
