import SectionWrapper from '@/components/ui/SectionWrapper'
import RevealHeading from '@/components/ui/RevealHeading'
import MagneticButton from '@/components/ui/MagneticButton'
import GradientMesh from '@/components/ui/GradientMesh'
import { profile } from '@/lib/profile'

export default function ContactSection() {
  const subject = encodeURIComponent('Hello from your portfolio')
  const body = encodeURIComponent(
    `Hi Chandra,\n\nI came across your portfolio and wanted to reach out about\n\n— \n`
  )
  const mailto = `mailto:${profile.email}?subject=${subject}&body=${body}`

  return (
    <SectionWrapper id="contact" className="relative py-28 overflow-hidden">
      <GradientMesh className="opacity-70" />
      <div className="relative max-w-3xl mx-auto px-6 md:px-8">
        <div className="space-y-4 mb-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-xs font-bold uppercase tracking-widest text-accent-soft mx-auto">
            <span className="material-symbols-outlined text-[15px]">mail</span>
            Contact
          </span>
          <RevealHeading
            text="Let's build something"
            className="text-4xl md:text-5xl font-black text-ink tracking-tight font-display"
          />
          <p className="text-muted text-[16px] max-w-[520px] mx-auto leading-[1.75]">
            Open to full-stack and frontend opportunities. Whether you&apos;re hiring or have a
            project in mind, my inbox is always open.
          </p>
        </div>

        <div className="glass-card glow-ring rounded-3xl p-8 md:p-10 text-center space-y-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-faint mb-3">
              Email me directly
            </p>
            <a
              href={mailto}
              data-cursor="hover"
              className="inline-block text-xl md:text-2xl font-black text-gradient tracking-tight hover:opacity-80 transition-opacity break-all"
            >
              {profile.email}
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <MagneticButton
              as="a"
              href={mailto}
              className="inline-flex items-center justify-center gap-2 px-6 h-[50px] bg-gradient-to-r from-accent to-accent-2 text-white text-[15px] font-semibold rounded-xl shadow-glow hover:shadow-glow-cyan"
            >
              <span className="material-symbols-outlined text-[18px]">alternate_email</span>
              Send an email
            </MagneticButton>
            <MagneticButton
              as="a"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 h-[50px] glass text-ink text-[15px] font-semibold rounded-xl hover:border-accent/50"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden>
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
              Connect on LinkedIn
            </MagneticButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-8 border-t border-line">
            <Fact icon="call" label="Phone" value={profile.phone} href={`tel:${profile.phoneHref}`} />
            <Fact icon="location_on" label="Based in" value={profile.location} />
            <Fact icon="public" label="Open to" value="Remote / Hybrid" />
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

function Fact({
  icon,
  label,
  value,
  href,
}: {
  icon: string
  label: string
  value: string
  href?: string
}) {
  const content = (
    <>
      <span className="material-symbols-outlined text-accent-2 text-[18px] mb-1">{icon}</span>
      <p className="text-[10px] font-bold uppercase tracking-widest text-faint">{label}</p>
      <p className="text-[14px] font-bold text-ink">{value}</p>
    </>
  )
  return href ? (
    <a href={href} className="flex flex-col items-center gap-1 hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    <div className="flex flex-col items-center gap-1">{content}</div>
  )
}
