'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const SESSION_KEY = 'preloader-shown-v1'

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(SESSION_KEY)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sessionStorage.setItem(SESSION_KEY, '1')
      return
    }
    setShow(true)
    sessionStorage.setItem(SESSION_KEY, '1')
    document.body.style.overflow = 'hidden'
  }, [])

  useEffect(() => {
    if (!show) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => {
          document.body.style.overflow = ''
          setShow(false)
        },
      })
      tl.to('.preload-char', {
        yPercent: 0,
        duration: 0.35,
        stagger: 0.04,
      })
        .to(
          '.preload-progress-fill',
          {
            scaleX: 1,
            duration: 0.7,
            ease: 'power2.out',
          },
          '<0.1'
        )
        .to(
          '.preload-char',
          {
            yPercent: -110,
            duration: 0.35,
            stagger: 0.025,
          },
          '+=0.25'
        )
        .to(
          '.preload-curtain',
          {
            yPercent: -100,
            duration: 0.65,
            ease: 'expo.inOut',
          },
          '-=0.2'
        )
    }, ref)

    return () => ctx.revert()
  }, [show])

  if (!show) return null

  const letters = ['C', 'H', 'A', 'N', 'D', 'R', 'A']

  return (
    <div ref={ref} className="fixed inset-0 z-[10000] pointer-events-none">
      <div className="preload-curtain absolute inset-0 bg-base flex flex-col items-center justify-center">
        <div className="aurora opacity-50">
          <div className="aurora-blob aurora-1" />
          <div className="aurora-blob aurora-2" />
        </div>
        <div className="relative flex overflow-hidden">
          {letters.map((l, i) => (
            <span
              key={i}
              className="preload-char inline-block text-gradient font-display font-black text-[14vw] md:text-[10vw] leading-none tracking-tighter will-change-transform"
              style={{ transform: 'translateY(110%)' }}
            >
              {l}
            </span>
          ))}
        </div>
        <div className="relative mt-6 w-40 h-[2px] bg-white/15 overflow-hidden rounded-full">
          <div
            className="preload-progress-fill h-full bg-gradient-to-r from-accent to-accent-2 origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  )
}
