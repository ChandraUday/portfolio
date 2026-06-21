import SectionWrapper from '@/components/ui/SectionWrapper'
import RevealHeading from '@/components/ui/RevealHeading'

export default function EducationSection() {
  return (
    <SectionWrapper id="education" className="relative py-28">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="space-y-4 mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-bold uppercase tracking-widest text-accent-soft">
            <span className="material-symbols-outlined text-[15px]">school</span>
            Education & Certifications
          </span>
          <RevealHeading
            text="Background"
            className="text-4xl md:text-5xl font-black text-ink tracking-tight font-display"
          />
        </div>

        <div className="grid md:grid-cols-5 gap-6">
          {/* Degree */}
          <div className="md:col-span-3 glass-card rounded-2xl p-7 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/15 border border-line flex items-center justify-center">
                <span className="material-symbols-outlined text-[26px] text-accent-soft">school</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-line text-xs font-bold text-muted font-mono">
                2013 – 2017
              </span>
            </div>
            <div className="space-y-1">
              <h3 className="text-[19px] font-bold text-ink font-display leading-snug">
                B.E. — Electronics &amp; Communication Engineering
              </h3>
              <p className="text-[15px] font-semibold text-gradient">
                Smt. Kashibai Navale College of Engineering
              </p>
              <p className="text-[13px] text-muted">Pune University</p>
            </div>
            <div className="h-px bg-line" />
            <div className="flex items-center gap-2 text-[14px] text-muted">
              <span className="material-symbols-outlined text-[18px] text-accent-2">grade</span>
              Graduated with <span className="font-bold text-ink">66.0%</span>
            </div>
          </div>

          {/* Certification */}
          <div className="md:col-span-2 glass-card rounded-2xl p-7 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-fuchsia-500/25 to-accent/15 border border-line flex items-center justify-center">
              <span className="material-symbols-outlined text-[26px] text-fuchsia-300">
                workspace_premium
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-faint">
                Certification
              </p>
              <h3 className="text-[18px] font-bold text-ink font-display leading-snug">
                Be10x — AI Tools Certification
              </h3>
            </div>
            <p className="text-[13px] text-muted leading-[1.7] mt-auto">
              Hands-on training in modern AI tools and productivity workflows for developers.
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
