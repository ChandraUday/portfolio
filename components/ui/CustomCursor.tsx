'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!hasFinePointer) return
    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const dotPos = { x: target.x, y: target.y }
    const ringPos = { x: target.x, y: target.y }

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
    }

    let raf = 0
    const tick = () => {
      dotPos.x += (target.x - dotPos.x) * 0.6
      dotPos.y += (target.y - dotPos.y) * 0.6
      ringPos.x += (target.x - ringPos.x) * 0.18
      ringPos.y += (target.y - ringPos.y) * 0.18
      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const isInteractive = (el: Element | null): boolean => {
      while (el && el !== document.body) {
        const tag = el.tagName
        if (tag === 'A' || tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'LABEL') return true
        if ((el as HTMLElement).dataset?.cursor === 'hover') return true
        el = el.parentElement
      }
      return false
    }

    const onOver = (e: MouseEvent) => {
      setHovering(isInteractive(e.target as Element))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 ease-out mix-blend-difference ${
          hovering
            ? 'w-12 h-12 border-white/80 bg-white/10'
            : 'w-8 h-8 border-white/50 bg-transparent'
        }`}
      />
      <div
        ref={dotRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-white mix-blend-difference transition-[width,height,opacity] duration-150 ease-out ${
          hovering ? 'w-1.5 h-1.5 opacity-0' : 'w-1.5 h-1.5 opacity-100'
        }`}
      />
    </>
  )
}
