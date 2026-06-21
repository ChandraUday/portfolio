'use client'

import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type Props = {
  text: string
  as?: ElementType
  className?: string
  stagger?: number
  duration?: number
  yPercent?: number
  children?: ReactNode
}

export default function RevealHeading({
  text,
  as: Tag = 'h2',
  className,
  stagger = 0.025,
  duration = 0.55,
  yPercent = 110,
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const spans = el.querySelectorAll<HTMLElement>('.reveal-char-inner')
      spans.forEach((s) => (s.style.transform = 'translateY(0)'))
      return
    }

    const spans = el.querySelectorAll<HTMLElement>('.reveal-char-inner')
    gsap.set(spans, { yPercent })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(spans, {
          yPercent: 0,
          duration,
          stagger,
          ease: 'expo.out',
        })
      },
    })

    return () => {
      trigger.kill()
    }
  }, [text, stagger, duration, yPercent])

  const words = text.split(' ')

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block" style={{ whiteSpace: 'nowrap' }}>
          {Array.from(word).map((char, ci) => (
            <span
              key={ci}
              aria-hidden="true"
              className="inline-block overflow-hidden align-baseline"
              style={{ paddingBottom: '0.25em', marginBottom: '-0.25em' }}
            >
              <span className="reveal-char-inner inline-block will-change-transform">{char}</span>
            </span>
          ))}
          {wi < words.length - 1 && <span aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}
