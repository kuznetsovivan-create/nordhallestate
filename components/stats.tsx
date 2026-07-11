'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { company } from '@/lib/company'

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    let raf: number
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="font-serif text-5xl text-foreground lg:text-6xl">
      {display}
      {suffix}
    </span>
  )
}

export function Stats() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
      {company.stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-3">
          <Counter value={stat.value} suffix={stat.suffix} />
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
