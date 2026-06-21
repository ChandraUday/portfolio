'use client'

import { motion } from 'framer-motion'

const lines: { tokens: { t: string; c?: string }[] }[] = [
  { tokens: [{ t: 'const', c: 'text-fuchsia-400' }, { t: ' developer', c: 'text-cyan-300' }, { t: ' = {' }] },
  {
    tokens: [
      { t: '  name', c: 'text-violet-300' },
      { t: ': ' },
      { t: "'Chandra Uday Mishra'", c: 'text-emerald-300' },
      { t: ',' },
    ],
  },
  {
    tokens: [
      { t: '  role', c: 'text-violet-300' },
      { t: ': ' },
      { t: "'MERN Stack Developer'", c: 'text-emerald-300' },
      { t: ',' },
    ],
  },
  {
    tokens: [
      { t: '  stack', c: 'text-violet-300' },
      { t: ': [' },
      { t: "'React'", c: 'text-emerald-300' },
      { t: ', ' },
      { t: "'Next.js'", c: 'text-emerald-300' },
      { t: ', ' },
      { t: "'Node'", c: 'text-emerald-300' },
      { t: '],' },
    ],
  },
  {
    tokens: [
      { t: '  db', c: 'text-violet-300' },
      { t: ': [' },
      { t: "'PostgreSQL'", c: 'text-emerald-300' },
      { t: ', ' },
      { t: "'MongoDB'", c: 'text-emerald-300' },
      { t: '],' },
    ],
  },
  {
    tokens: [
      { t: '  focus', c: 'text-violet-300' },
      { t: ': ' },
      { t: "'type-safe, scalable apps'", c: 'text-emerald-300' },
      { t: ',' },
    ],
  },
  {
    tokens: [
      { t: '  available', c: 'text-violet-300' },
      { t: ': ' },
      { t: 'true', c: 'text-orange-300' },
      { t: ',' },
    ],
  },
  { tokens: [{ t: '}' }] },
]

export default function HeroPanel() {
  return (
    <div className="glass-card glow-ring rounded-2xl overflow-hidden shadow-glass">
      {/* Title bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-line bg-white/[0.02]">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-400/80" />
          <span className="w-3 h-3 rounded-full bg-amber-400/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-2 ml-2 text-[12px] text-muted font-mono">
          <span className="material-symbols-outlined text-[14px] text-accent-2">code</span>
          developer.ts
        </div>
        <span className="ml-auto text-[10px] font-mono text-faint">TypeScript</span>
      </div>

      {/* Code body */}
      <div className="p-5 font-mono text-[12.5px] sm:text-[13.5px] leading-[1.75] bg-base-soft/40">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.4 + i * 0.12, ease: 'easeOut' }}
            className="flex gap-4 whitespace-pre"
          >
            <span className="text-faint/70 select-none w-4 text-right">{i + 1}</span>
            <span>
              {line.tokens.map((tok, j) => (
                <span key={j} className={tok.c ?? 'text-slate-300'}>
                  {tok.t}
                </span>
              ))}
              {i === lines.length - 1 && (
                <span className="code-caret text-accent-2">▋</span>
              )}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-4 px-4 py-2 border-t border-line bg-gradient-to-r from-accent/15 to-accent-2/10 text-[11px] font-mono text-muted">
        <span className="flex items-center gap-1.5 text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          open to work
        </span>
        <span className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[13px]">location_on</span>
          Vadodara, IN
        </span>
        <span className="ml-auto">UTF-8</span>
      </div>
    </div>
  )
}
