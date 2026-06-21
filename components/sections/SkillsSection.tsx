import SectionWrapper from '@/components/ui/SectionWrapper'
import RevealHeading from '@/components/ui/RevealHeading'

type Category = {
  label: string
  icon: string
  accent: string
  items: string[]
}

const categories: Category[] = [
  {
    label: 'Languages',
    icon: 'data_object',
    accent: 'from-violet-500/25 to-violet-500/5 text-violet-300',
    items: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    label: 'Frontend',
    icon: 'web',
    accent: 'from-cyan-500/25 to-cyan-500/5 text-cyan-300',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'Material UI'],
  },
  {
    label: 'Backend',
    icon: 'dns',
    accent: 'from-emerald-500/25 to-emerald-500/5 text-emerald-300',
    items: ['Node.js', 'Express.js', 'Next.js (API)', 'REST APIs'],
  },
  {
    label: 'Databases',
    icon: 'database',
    accent: 'from-fuchsia-500/25 to-fuchsia-500/5 text-fuchsia-300',
    items: ['MongoDB', 'PostgreSQL', 'Supabase', 'Firebase'],
  },
  {
    label: 'Core Concepts',
    icon: 'account_tree',
    accent: 'from-amber-500/25 to-amber-500/5 text-amber-300',
    items: [
      'Data Structures & Algorithms',
      'JWT Auth & Authorization',
      'RBAC',
      'System Design',
      'Module-Based Architecture',
      'Axios',
    ],
  },
  {
    label: 'Tools & Platforms',
    icon: 'build',
    accent: 'from-sky-500/25 to-sky-500/5 text-sky-300',
    items: ['Git', 'GitHub', 'Postman', 'Netlify'],
  },
]

const marquee = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Supabase',
  'Tailwind CSS',
  'Material UI',
  'REST APIs',
  'JWT',
  'RBAC',
  'Git',
]

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills" className="relative py-28 border-y border-line bg-base-soft/40">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="space-y-4 mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-bold uppercase tracking-widest text-accent-soft">
            <span className="material-symbols-outlined text-[15px]">bolt</span>
            Tech Stack
          </span>
          <RevealHeading
            text="Tools I build with"
            className="text-4xl md:text-5xl font-black text-ink tracking-tight font-display"
          />
          <p className="text-muted text-[15px] leading-[1.7]">
            A full-stack toolkit spanning the modern JavaScript ecosystem — from type-safe React
            frontends to Node.js APIs and relational data.
          </p>
        </div>

        {/* Marquee */}
        <div className="marquee-mask marquee-pause overflow-hidden mb-12">
          <div className="marquee-track gap-3 py-1">
            {[...marquee, ...marquee].map((tech, i) => (
              <span
                key={i}
                className="shrink-0 px-4 py-2 rounded-full glass text-sm font-medium text-muted font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Category grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <div key={cat.label} className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.accent} border border-line flex items-center justify-center`}
                >
                  <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                </div>
                <h3 className="text-[15px] font-bold text-ink font-display">{cat.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-line text-[13px] font-medium text-muted hover:text-ink hover:border-accent/40 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
