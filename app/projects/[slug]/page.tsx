import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { Gallery } from '@/components/gallery'
import { CtaSection } from '@/components/cta-section'
import { getProject, projects } from '@/lib/projects'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.name,
    description: project.shortDescription,
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]

  const specs = [
    { label: 'Локация', value: project.location },
    { label: 'Площадь', value: project.area },
    { label: 'Год', value: project.year },
    { label: 'Этажность', value: project.floors },
    { label: 'Спальни', value: String(project.bedrooms) },
    { label: 'Санузлы', value: String(project.bathrooms) },
  ]

  return (
    <>
      {/* Hero image */}
      <section className="relative flex min-h-[70svh] items-end overflow-hidden">
        <Image
          src={project.cover || "/placeholder.svg"}
          alt={project.gallery[0]?.alt ?? project.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-background/30" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-48 lg:px-10 lg:pb-20">
          <Reveal>
            <Link
              href="/projects"
              className="group mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Все проекты
            </Link>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">{project.style}</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] lg:text-7xl text-balance">
              {project.name}
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Specs + description */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <dl className="grid grid-cols-2 gap-px border border-border bg-border">
                  {specs.map((spec) => (
                    <div key={spec.label} className="bg-background p-5">
                      <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        {spec.label}
                      </dt>
                      <dd className="mt-2 font-serif text-xl text-foreground">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-10">
                  <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Материалы</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.materials.map((m) => (
                      <li
                        key={m}
                        className="border border-border px-4 py-2 text-xs uppercase tracking-wider text-foreground/80"
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="max-w-2xl text-lg leading-relaxed text-foreground/90 text-pretty">
                  {project.description}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-12">
                  <h2 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Особенности проекта
                  </h2>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="border-l-2 border-primary/60 pl-4 text-sm leading-relaxed text-foreground/80"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Галерея</p>
            <h2 className="mt-5 font-serif text-4xl text-balance">Фотографии объекта</h2>
          </Reveal>
          <div className="mt-12">
            <Gallery images={project.gallery} />
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="border-t border-border">
        <Link href={`/projects/${next.slug}`} className="group block">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-16 lg:px-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Следующий проект
              </p>
              <p className="mt-3 font-serif text-3xl text-foreground transition-colors group-hover:text-primary lg:text-4xl">
                {next.name}
              </p>
            </div>
            <ArrowRight className="size-8 text-muted-foreground transition-all group-hover:translate-x-2 group-hover:text-primary" />
          </div>
        </Link>
      </section>

      <CtaSection />
    </>
  )
}
