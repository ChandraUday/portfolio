'use client'

import { useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
}

export default function TiltCard({ children, className, maxTilt = 8, scale = 1.02 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateY = (x - 0.5) * 2 * maxTilt
    const rotateX = (0.5 - y) * 2 * maxTilt
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`
    })
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(rafRef.current)
    el.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)`
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{ transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)', transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      {children}
    </div>
  )
}
