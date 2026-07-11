import type { Metadata } from 'next'
import { Reveal } from '@/components/reveal'
import { ProjectCard } from '@/components/project-card'
import { CtaSection } from '@/components/cta-section'
import { projects } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Проекты',
  description:
    'Построенные частные дома и резиденции NORDHALL Estate: современные виллы, барнхаусы, дома у воды и семейные резиденции в Подмосковье.',
}

export default function ProjectsPage() {
  return (
    <>
      <section className="pt-36 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Портфолио</p>
            <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] lg:text-6xl text-balance">
              Построенные резиденции
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
              Каждый проект — реализованный дом, в котором живут наши заказчики.
              Все фотографии сделаны на построенных объектах.
            </p>
          </Reveal>
          <div className="mt-20 grid gap-x-8 gap-y-16 pb-24 md:grid-cols-2 lg:pb-32">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 0.1}>
                <ProjectCard project={project} priority={i < 2} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  )
}
