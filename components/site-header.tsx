'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { navigation, company } from '@/lib/company'
import { cn } from '@/lib/utils'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || open
          ? 'bg-background/90 backdrop-blur-md border-b border-border'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="NORDHALL Estate — на главную">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${basePath}/images/brand/nordhall-mark.png`}
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0"
          />
          <span className="font-serif text-2xl font-medium tracking-[0.18em] text-foreground">NORDHALL</span>
          <span className="text-[10px] uppercase tracking-[0.35em] text-primary">Estate</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Основная навигация">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-xs uppercase tracking-[0.2em] transition-colors hover:text-primary',
                pathname.startsWith(item.href) ? 'text-primary' : 'text-foreground/80',
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contacts"
            className="border border-primary/60 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Обсудить проект
          </Link>
        </nav>

        <button
          type="button"
          className="flex size-10 items-center justify-center text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="flex h-[calc(100dvh-5rem)] flex-col justify-between bg-background px-6 pb-10 pt-8 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Мобильная навигация">
            {navigation.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-border py-5 font-serif text-3xl text-foreground transition-colors hover:text-primary"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-4">
            <Link
              href="/contacts"
              className="border border-primary bg-primary px-6 py-4 text-center text-sm uppercase tracking-[0.2em] text-primary-foreground"
            >
              Обсудить проект
            </Link>
            <a href={company.phoneHref} className="text-center text-sm text-muted-foreground">
              {company.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
