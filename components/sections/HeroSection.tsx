'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import TypewriterText from '@/components/ui/TypewriterText'
import MagneticButton from '@/components/ui/MagneticButton'
import GradientMesh from '@/components/ui/GradientMesh'
import HeroPanel from '@/components/ui/HeroPanel'
import TiltCard from '@/components/ui/TiltCard'
import { profile } from '@/lib/profile'
import { scrollToId } from '@/lib/scroll'

const STATS = [
  { target: 8, suffix: '+', label: 'Projects Built' },
  { target: 15, suffix: '+', label: 'Technologies' },
  { target: 3, suffix: '+', label: 'Years Coding' },
]

function useCountUp(target: number, start: boolean) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    const duration = 1400
    const startTime = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, start])
  return Math.round(value)
}

function StatItem({ target, suffix, label }: (typeof STATS)[number]) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.4 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  const display = useCountUp(target, visible)
  return (
    <div ref={ref}>
      <p className="text-3xl font-black text-gradient font-display">
        {display}
        {suffix}
      </p>
      <p className="text-[11px] font-semibold text-muted uppercase tracking-widest mt-1">{label}</p>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen pt-24 flex items-center overflow-hidden"
    >
      <GradientMesh />
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid lg:grid-cols-2 gap-14 items-center py-16 relative z-10">
        <motion.div
          className="space-y-7"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 glass rounded-full">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[13px] font-medium text-muted tracking-wide">
              Open to opportunities
            </span>
          </div>

          <div className="space-y-5">
            <h1 className="text-[42px] md:text-[52px] lg:text-[60px] font-black tracking-tight text-ink leading-[1.05] font-display">
              Hi, I&apos;m {profile.name.split(' ').slice(0, 2).join(' ')}.
              <br />
              <span className="text-gradient">I build </span>
              <TypewriterText
                strings={[
                  'scalable web apps.',
                  'type-safe React + Next.js.',
                  'REST APIs with Node.js.',
                  'role-based access control.',
                ]}
                className="text-gradient-2 font-black"
              />
            </h1>
            <p className="text-[17px] text-muted max-w-[540px] leading-[1.75]">
              {profile.longTitle} with a strong foundation in Data Structures &amp; Algorithms and
              hands-on experience shipping production web apps with React, Next.js, TypeScript,
              Node.js and PostgreSQL.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <MagneticButton
              as="a"
              href="#projects"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault()
                scrollToId('projects')
              }}
              className="inline-flex items-center justify-center px-6 h-[50px] bg-gradient-to-r from-accent to-accent-2 text-white text-[15px] font-semibold rounded-xl shadow-glow hover:shadow-glow-cyan gap-2"
            >
              View My Work
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </MagneticButton>
            <MagneticButton
              as="a"
              href={profile.resume}
              download
              className="inline-flex items-center justify-center px-6 h-[50px] glass text-ink text-[15px] font-semibold rounded-xl hover:border-accent/50 gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">download</span> Resume
            </MagneticButton>
          </div>

          <div className="flex gap-10 pt-6">
            {STATS.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="absolute -inset-8 bg-accent/15 rounded-[3rem] blur-3xl" aria-hidden />
          <TiltCard maxTilt={5} scale={1.01} className="relative">
            <div className="animate-float-soft">
              <HeroPanel />
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-faint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-widest">Scroll</span>
        <span className="w-5 h-8 rounded-full border border-line flex items-start justify-center p-1">
          <motion.span
            className="w-1 h-1.5 rounded-full bg-accent-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  )
}
