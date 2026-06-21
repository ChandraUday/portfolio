'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { profile, navLinks } from '@/lib/profile'
import { scrollToId, scrollToTop } from '@/lib/scroll'

export default function Navbar() {
  const [active, setActive] = useState<string>('about')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const ids = [...navLinks.map((n) => n.id), 'contact']
    const observers: IntersectionObserver[] = []
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(id)),
        { rootMargin: '-40% 0px -60% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [isHome])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setOpen(false)
    if (isHome) scrollToId(id)
    else router.push(`/#${id}`)
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'glass-strong shadow-glass' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 md:px-8 h-[72px]">
        <a
          href={isHome ? '#top' : '/'}
          onClick={(e) => {
            if (isHome) {
              e.preventDefault()
              scrollToTop()
            }
          }}
          className="flex items-center gap-3 group"
          data-cursor="hover"
        >
          <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 shadow-glow">
            <span className="text-white text-[13px] font-bold font-display tracking-tight">
              {profile.initials}
            </span>
          </div>
          <span className="text-[15px] font-semibold text-ink whitespace-nowrap font-display">
            {profile.name}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleClick(e, link.id)}
                data-cursor="hover"
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-lg bg-white/[0.06] border border-line"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => handleClick(e, 'contact')}
            data-cursor="hover"
            className="hidden lg:inline-block text-sm text-muted hover:text-ink font-medium transition-colors px-2"
          >
            Contact
          </a>
          <a
            href={profile.resume}
            download
            data-cursor="hover"
            className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent-2 text-white px-4 py-2.5 rounded-xl font-semibold shadow-glow hover:shadow-glow-cyan transition-shadow text-sm"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            Resume
          </a>
          <button
            aria-label="Toggle menu"
            className="md:hidden w-10 h-10 flex items-center justify-center text-ink rounded-lg glass"
            onClick={() => setOpen((s) => !s)}
          >
            <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass-strong overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleClick(e, link.id)}
                  className="h-12 flex items-center text-ink font-medium px-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleClick(e, 'contact')}
                className="h-12 flex items-center text-ink font-medium px-2"
              >
                Contact
              </a>
              <a
                href={profile.resume}
                download
                className="mt-2 text-center py-3 bg-gradient-to-r from-accent to-accent-2 text-white rounded-xl font-semibold"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
