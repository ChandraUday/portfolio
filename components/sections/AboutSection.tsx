import SectionWrapper from '@/components/ui/SectionWrapper'
import RevealHeading from '@/components/ui/RevealHeading'

const highlights = [
  {
    icon: 'deployed_code',
    title: 'Type-safe by default',
    body: 'I build efficient applications with TypeScript and Next.js — implementing authentication, role-based access control (RBAC) and dynamic, component-driven interfaces.',
  },
  {
    icon: 'api',
    title: 'Full-stack delivery',
    body: 'From responsive Tailwind UIs to REST APIs with Node.js & Express, managing data across MongoDB, PostgreSQL and Supabase. I own features end to end.',
  },
  {
    icon: 'account_tree',
    title: 'Strong fundamentals',
    body: 'A solid foundation in Data Structures & Algorithms, system design and module-based architecture keeps the apps I ship maintainable and scalable.',
  },
]

export default function AboutSection() {
  return (
    <SectionWrapper id="about" className="relative py-28">
      <div className="max-w-[960px] mx-auto px-6 md:px-8">
        <div className="space-y-4 mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-bold uppercase tracking-widest text-accent-soft">
            <span className="material-symbols-outlined text-[15px]">person</span>
            About
          </span>
          <RevealHeading
            text="The short version"
            className="text-4xl md:text-5xl font-black text-ink tracking-tight font-display"
          />
        </div>

        <div className="space-y-6 text-[17px] leading-[1.85] text-muted">
          <p>
            I&apos;m a <span className="text-ink font-semibold">MERN Stack Developer</span> based in
            Vadodara, India, with hands-on experience building scalable web applications using
            React.js and Next.js. My work centres on writing{' '}
            <span className="text-ink font-semibold">type-safe, efficient code</span> and turning
            real requirements into clean, maintainable products.
          </p>
          <p>
            Most recently I worked as a Full Stack Developer at{' '}
            <span className="text-ink font-semibold">Jashma InfoSoft</span>, developing
            high-performance applications with React, Next.js and Node.js — handling authentication,
            API integration, state management and performance optimisation, backed by PostgreSQL.
          </p>
          <p>
            Along the way I&apos;ve built marketplace SaaS platforms, education apps and multi-role
            admin systems. I care about the details that don&apos;t demo well: solid API layers,
            permission-based access control, and interfaces that stay fast and responsive across
            every device.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {highlights.map((h) => (
            <div key={h.title} className="glass-card rounded-2xl p-6 flex flex-col gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/15 border border-line flex items-center justify-center">
                <span className="material-symbols-outlined text-accent-soft text-[22px]">
                  {h.icon}
                </span>
              </div>
              <h3 className="text-base font-bold text-ink leading-snug font-display">{h.title}</h3>
              <p className="text-[14px] leading-[1.7] text-muted">{h.body}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
