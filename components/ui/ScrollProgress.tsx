'use client'

import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY
      const total = document.body.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-white/[0.06] z-[60]">
      <div
        className="h-full bg-gradient-to-r from-accent via-accent-3 to-accent-2 transition-all duration-150 shadow-glow"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
