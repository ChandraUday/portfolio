'use client'

import { motion } from 'framer-motion'
import SectionWrapper from '@/components/ui/SectionWrapper'
import RevealHeading from '@/components/ui/RevealHeading'

type Role = {
  role: string
  company: string
  location: string
  period: string
  kind: 'Full-time' | 'Internship'
  current?: boolean
  bullets: string[]
  stack?: string[]
}

const roles: Role[] = [
  {
    role: 'Full Stack Developer',
    company: 'Jashma InfoSoft Pvt Ltd',
    location: 'Vadodara, India',
    period: 'May 2025 – Feb 2026',
    kind: 'Full-time',
    current: true,
    bullets: [
      'Developed responsive, high-performance web applications using React.js and Next.js — implementing authentication, API integration and optimised UI/UX for a seamless user experience.',
      'Designed and integrated scalable backend systems using Next.js, Node.js and Express.js, managing relational data with PostgreSQL.',
      'Worked on API integration, state management, authentication and performance optimisation to deliver maintainable solutions.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
  {
    role: 'IT Technical Recruiter',
    company: 'Vinspired Consultants',
    location: 'Vadodara, India',
    period: 'Feb 2022 – Apr 2025',
    kind: 'Full-time',
    bullets: [
      'Handled technical sourcing, candidate screening and interview coordination for IT roles.',
      'Collaborated with hiring managers to understand technical requirements and streamline the hiring process — improving candidate quality and turnaround time.',
    ],
  },
  {
    role: 'MERN Stack Developer Intern',
    company: 'NullClass (Virtual)',
    location: 'Remote',
    period: 'Apr 2024 – Jun 2024',
    kind: 'Internship',
    bullets: [
      'Built and deployed real-world web applications, including a StackOverflow-style Q&A platform and a full-featured e-commerce platform.',
    ],
    stack: ['MERN', 'React.js', 'Node.js', 'MongoDB'],
  },
  {
    role: 'Full Stack Developer — Training',
    company: 'Newton School (Virtual)',
    location: 'Remote',
    period: 'Aug 2023 – Apr 2024',
    kind: 'Internship',
    bullets: [
      'Developed multiple full-stack web apps — e-commerce, professional networking, social media and video streaming platforms — implementing authentication, APIs and responsive UIs.',
      'Worked with React.js, Next.js, Node.js, Express.js, Supabase and PostgreSQL with a focus on clean code and performance optimisation.',
    ],
    stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Supabase', 'PostgreSQL'],
  },
]

function RoleCard({ role, index }: { role: Role; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="relative pl-10 md:pl-14 pb-12 last:pb-0"
    >
      {/* node */}
      <span className="absolute left-0 top-1.5 flex items-center justify-center">
        <span
          className={`w-4 h-4 rounded-full border-2 ${
            role.current
              ? 'border-accent-2 bg-accent-2/30 shadow-glow-cyan'
              : 'border-accent/60 bg-base'
          }`}
        />
        {role.current && (
          <span className="absolute w-4 h-4 rounded-full bg-accent-2/40 animate-ping" />
        )}
      </span>

      <div className="glass-card rounded-2xl p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
          <span
            className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${
              role.kind === 'Internship'
                ? 'bg-cyan-500/15 text-cyan-300'
                : 'bg-violet-500/15 text-violet-300'
            }`}
          >
            {role.kind}
          </span>
          {role.current && (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest bg-emerald-500/15 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Latest
            </span>
          )}
          <span className="ml-auto text-[12px] font-mono text-faint">{role.period}</span>
        </div>

        <h3 className="text-xl font-bold text-ink font-display">{role.role}</h3>
        <p className="text-[15px] font-semibold text-gradient mt-0.5">{role.company}</p>
        <p className="text-[13px] text-muted mt-1 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[15px]">location_on</span>
          {role.location}
        </p>

        <ul className="mt-4 space-y-2.5">
          {role.bullets.map((b, i) => (
            <li key={i} className="flex gap-2.5 text-[14px] text-muted leading-[1.7]">
              <span className="material-symbols-outlined text-accent-2 text-[18px] shrink-0 mt-0.5">
                arrow_right
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {role.stack && (
          <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-line">
            {role.stack.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-line text-[11px] font-medium text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience" className="relative py-28">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <div className="space-y-4 mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-bold uppercase tracking-widest text-accent-soft">
            <span className="material-symbols-outlined text-[15px]">work_history</span>
            Experience
          </span>
          <RevealHeading
            text="Where I've worked"
            className="text-4xl md:text-5xl font-black text-ink tracking-tight font-display"
          />
        </div>

        <div className="relative">
          {/* vertical line */}
          <span
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-accent-2/30 to-transparent"
            aria-hidden
          />
          {roles.map((role, i) => (
            <RoleCard key={role.company} role={role} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
