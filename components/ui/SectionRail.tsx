'use client'

import { useEffect, useState } from 'react'
import { scrollToId } from '@/lib/scroll'

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function SectionRail() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(id)
          }),
        { rootMargin: '-45% 0px -55% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <nav
      aria-label="Section navigation"
      className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3"
    >
      {SECTIONS.map(({ id, label }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToId(id)}
            aria-label={`Jump to ${label}`}
            data-cursor="hover"
            className="group flex items-center gap-3 justify-end"
          >
            <span
              className={`order-1 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-widest
                glass text-muted
                transition-all duration-300
                ${
                  isActive
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-3 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0'
                }`}
            >
              {label}
            </span>
            <span
              className={`order-2 inline-block transition-all duration-300 rounded-full
                ${
                  isActive
                    ? 'w-2.5 h-2.5 bg-gradient-to-br from-accent to-accent-2 shadow-glow'
                    : 'w-2 h-2 bg-white/20 group-hover:bg-accent/70'
                }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
