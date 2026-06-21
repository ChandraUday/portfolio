import { profile } from '@/lib/profile'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative w-full pt-16 pb-8 border-t border-line overflow-hidden">
      <div className="aurora opacity-40">
        <div className="aurora-blob aurora-2" />
      </div>
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 shadow-glow">
              <span className="text-white text-[13px] font-bold font-display">{profile.initials}</span>
            </div>
            <span className="text-[16px] font-semibold text-ink font-display">{profile.name}</span>
          </div>
          <p className="text-muted text-sm max-w-sm leading-relaxed">
            {profile.longTitle} building scalable, type-safe web applications with React, Next.js,
            Node.js and PostgreSQL.
          </p>
          <div className="flex gap-3 pt-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-cursor="hover"
              className="w-10 h-10 rounded-xl glass hover:border-accent/50 text-ink flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              data-cursor="hover"
              className="w-10 h-10 rounded-xl glass hover:border-accent/50 text-ink flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-base">alternate_email</span>
            </a>
          </div>
        </div>

        <div className="md:text-right space-y-2 text-sm text-muted">
          <p className="text-ink font-semibold">Get in touch</p>
          <p>
            <a href={`mailto:${profile.email}`} className="hover:text-accent-soft transition-colors">
              {profile.email}
            </a>
          </p>
          <p>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent-soft transition-colors">
              {profile.linkedinLabel}
            </a>
          </p>
          <p>{profile.location}</p>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 mt-12 pt-6 border-t border-line">
        <p className="text-faint text-sm text-center">
          © {year} {profile.fullName}. Built with Next.js + Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
