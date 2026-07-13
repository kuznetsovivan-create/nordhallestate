'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function Hero({ videoSrc }: { videoSrc?: string }) {
  const shouldReduceMotion = useReducedMotion()
  const [videoLoaded, setVideoLoaded] = useState(false)

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div className="absolute inset-0 bg-black">
        {videoSrc && (
          <video
            className={`size-full object-cover transition-opacity duration-500 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedData={() => setVideoLoaded(true)}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}
        {!videoLoaded && (
          <div className="absolute inset-0 flex items-center justify-center" role="status" aria-label="Загрузка видео">
            <div className="size-9 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/20" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs uppercase tracking-[0.3em] text-primary"
        >
          Москва и Подмосковье
        </motion.p>
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl text-balance"
        >
          Строим не дома. Строим частные резиденции.
        </motion.h1>
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-base leading-relaxed text-foreground/80 text-pretty"
        >
          Архитектура, строительство, инженерия, интерьер и ландшафт — под ключ,
          от первой идеи до дома, в который заносят вещи.
        </motion.p>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/contacts"
            className="bg-primary px-8 py-4 text-center text-sm uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Обсудить проект дома
          </Link>
          <Link
            href="/projects"
            className="border border-foreground/30 px-8 py-4 text-center text-sm uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Смотреть проекты
          </Link>
        </motion.div>
      </div>

      {!shouldReduceMotion && <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <ArrowDown className="size-5 animate-bounce text-muted-foreground" />
      </motion.div>}
    </section>
  )
}
