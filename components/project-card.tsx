import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/lib/projects'

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col"
      aria-label={`Проект ${project.name}`}
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-card">
        <Image
          src={project.cover || "/placeholder.svg"}
          alt={project.gallery[0]?.alt ?? project.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute right-4 top-4 flex size-10 items-center justify-center border border-foreground/30 bg-background/40 text-foreground opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <h3 className="font-serif text-2xl text-foreground transition-colors group-hover:text-primary">
            {project.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {project.location}{' · '}{project.area}{' · '}{project.year}
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
        {project.shortDescription}
      </p>
    </Link>
  )
}
