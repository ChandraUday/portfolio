'use client'

import { useRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'

type Props<T extends ElementType> = {
  as?: T
  children: ReactNode
  strength?: number
  className?: string
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>

export default function MagneticButton<T extends ElementType = 'button'>({
  as,
  children,
  strength = 0.35,
  className,
  ...rest
}: Props<T>) {
  const Component = (as || 'button') as ElementType
  const ref = useRef<HTMLElement>(null)

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0px, 0px)'
  }

  return (
    <Component
      ref={ref as never}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor="hover"
      className={className}
      style={{ transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}
      {...rest}
    >
      {children}
    </Component>
  )
}
