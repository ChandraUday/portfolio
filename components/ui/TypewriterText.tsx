'use client'

import { useEffect, useRef, useState } from 'react'

type Props = { strings: string[]; className?: string }

export default function TypewriterText({ strings, className }: Props) {
  const [displayText, setDisplayText] = useState('')
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const current = strings[index % strings.length]

    const tick = () => {
      if (!isDeleting) {
        if (displayText.length < current.length) {
          setDisplayText(current.slice(0, displayText.length + 1))
          timer.current = setTimeout(tick, 80)
        } else {
          timer.current = setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(current.slice(0, displayText.length - 1))
          timer.current = setTimeout(tick, 40)
        } else {
          setIsDeleting(false)
          setIndex((i) => i + 1)
        }
      }
    }

    timer.current = setTimeout(tick, 80)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [displayText, isDeleting, index, strings])

  return (
    <span>
      <span className={className}>{displayText}</span>
      <span className="text-accent-2 animate-blink ml-0.5">|</span>
    </span>
  )
}
