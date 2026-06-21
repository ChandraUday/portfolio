'use client'

import { motion } from 'framer-motion'
import SectionWrapper from '@/components/ui/SectionWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import MagneticButton from '@/components/ui/MagneticButton'
import TiltCard from '@/components/ui/TiltCard'

/* ───────────────────────── Visual mockups ───────────────────────── */

function AinopsMock() {
  return (
    <div className="glass-card glow-ring rounded-2xl overflow-hidden shadow-glass">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-line bg-white/[0.02]">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <span className="flex-1 text-center text-[11px] font-mono text-faint truncate">ainops.de</span>
      </div>
      <div className="p-5 space-y-3">
        <div className="flex gap-2">
          {['Rentals', 'Buy / Sell', 'Events'].map((t, i) => (
            <span
              key={t}
              className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${
                i === 0 ? 'bg-accent/25 text-accent-soft' : 'bg-white/[0.05] text-muted'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg bg-white/[0.04] border border-line p-2.5">
              <div className="h-10 rounded bg-gradient-to-br from-accent/30 to-accent-2/15 mb-2" />
              <div className="h-1.5 w-3/4 rounded bg-white/10 mb-1" />
              <div className="h-1.5 w-1/2 rounded bg-white/10" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] border border-line p-2.5">
          <span className="material-symbols-outlined text-accent-2 text-[16px]">admin_panel_settings</span>
          <span className="text-[11px] text-muted font-medium">Admin · users · listings · events</span>
          <span className="ml-auto text-[10px] font-mono text-emerald-300">RBAC</span>
        </div>
      </div>
    </div>
  )
}

function GenericMock({ icon, label, chips }: { icon: string; label: string; chips: string[] }) {
  return (
    <div className="relative h-40 rounded-xl overflow-hidden border border-line bg-gradient-to-br from-base-elevated to-base-soft flex flex-col items-center justify-center gap-3">
      <div className="absolute inset-0 dot-bg opacity-30" aria-hidden />
      <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/30 to-accent-2/20 border border-line flex items-center justify-center shadow-glow">
        <span className="material-symbols-outlined text-[28px] text-ink">{icon}</span>
      </div>
      <p className="relative text-[13px] font-semibold text-ink font-display">{label}</p>
      <div className="relative flex gap-1.5">
        {chips.map((c) => (
          <span key={c} className="px-2 py-0.5 rounded text-[9px] font-bold bg-white/[0.06] text-muted">
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ───────────────────────── Project data ───────────────────────── */

const featured = {
  title: 'Ainops',
  tagline: 'Marketplace SaaS Platform',
  period: 'Jun 2025',
  description:
    'A full-stack marketplace SaaS supporting rental listings, buy/sell products and event listings — built end to end with the Next.js App Router and TypeScript for scalable, type-safe development.',
  features: [
    'Role-based authentication & authorization for Users, Admin and service workflows',
    'Dynamic form modules for listing submissions with validation and database integration',
    'Comprehensive Admin Panel to manage users, listings, events and platform data',
    'REST APIs and backend services powered by Supabase (PostgreSQL)',
  ],
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'REST APIs'],
  liveUrl: 'https://ainops.de',
}

const others = [
  {
    title: 'Kids Learning & Gaming Platform',
    tagline: 'Interactive Education App',
    icon: 'sports_esports',
    chips: ['React', 'Next.js', 'Tailwind'],
    description:
      'An interactive education platform for children combining learning materials, practice exercises and educational games.',
    features: [
      'Multiple modules: educational games, learning content and practice exercises',
      'Performance and responsiveness optimised for a smooth experience on every device',
    ],
    stack: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Multi-Role SaaS Platform',
    tagline: 'User · Admin · Service Modules',
    icon: 'hub',
    chips: ['Next.js', 'TS', 'Node'],
    description:
      'A SaaS web application with a complete frontend and backend architecture and separate panels for each role.',
    features: [
      'Separate User Panel, Admin Panel and Service Modules with role-based access control',
      'Secure authentication, data handling and API communication across multi-role workflows',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs'],
  },
]

/* ───────────────────────── Section ───────────────────────── */

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects" className="relative py-28 border-y border-line bg-base-soft/40">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-bold uppercase tracking-widest text-accent-soft">
              <span className="material-symbols-outlined text-[15px]">folder_open</span>
              Projects
            </span>
            <RevealHeading
              text="Things I've shipped"
              className="text-4xl md:text-5xl font-black text-ink tracking-tight font-display"
            />
          </div>
          <p className="text-muted max-w-sm md:text-right text-[15px] leading-[1.7]">
            Full-stack products spanning marketplaces, education and multi-role SaaS.
          </p>
        </div>

        {/* Featured: Ainops */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-16"
        >
          <div className="space-y-5 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-accent-2">
                Featured Project
              </span>
              <span className="h-px flex-1 bg-line" />
              <span className="text-[12px] font-mono text-faint">{featured.period}</span>
            </div>
            <div>
              <h3 className="text-3xl font-black text-ink font-display tracking-tight">
                {featured.title}
              </h3>
              <p className="text-lg font-semibold text-gradient">{featured.tagline}</p>
            </div>
            <p className="text-[15px] text-muted leading-[1.8]">{featured.description}</p>
            <ul className="space-y-2.5">
              {featured.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[14px] text-muted leading-[1.65]">
                  <span className="material-symbols-outlined text-emerald-300 text-[19px] shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {featured.stack.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-line text-[11px] font-medium text-muted"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <MagneticButton
                as="a"
                href={featured.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-[46px] bg-gradient-to-r from-accent to-accent-2 text-white text-[14px] font-semibold rounded-xl shadow-glow hover:shadow-glow-cyan"
              >
                Visit Live Site
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              </MagneticButton>
            </div>
          </div>

          <TiltCard className="order-1 lg:order-2" maxTilt={5} scale={1.01}>
            <AinopsMock />
          </TiltCard>
        </motion.div>

        {/* Secondary projects */}
        <div className="grid md:grid-cols-2 gap-6">
          {others.map((p, idx) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 flex flex-col"
            >
              <GenericMock icon={p.icon} label={p.title} chips={p.chips} />
              <div className="mt-5 space-y-3 flex-1 flex flex-col">
                <div>
                  <h3 className="text-xl font-bold text-ink font-display">{p.title}</h3>
                  <p className="text-[14px] font-semibold text-gradient">{p.tagline}</p>
                </div>
                <p className="text-[14px] text-muted leading-[1.7]">{p.description}</p>
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-muted leading-[1.6]">
                      <span className="material-symbols-outlined text-emerald-300 text-[17px] shrink-0 mt-0.5">
                        check
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-line">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-line text-[11px] font-medium text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
