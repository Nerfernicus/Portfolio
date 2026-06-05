import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

/* ── SectionHeader ───────────────────────────────────────── */
function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="text-center mb-12">
      {eyebrow && (
        <p className="inline-flex items-center justify-center gap-3.5 text-[0.73rem] font-bold tracking-[0.18em] uppercase text-[#60a5fa] mb-4">
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
          {eyebrow}
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
        </p>
      )}
      <h2
        className="font-bold text-[#eef2ff] tracking-tight mb-4"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 4vw, 3.1rem)' }}
      >
        {title}{' '}
        {highlight && (
          <span style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #c2620a 60%, #a84f08 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="text-[#94a3b8] max-w-[520px] mx-auto text-base leading-[1.85]">
          {subtitle}
        </p>
      )}
    </div>
  )
}

/* ── Contact link data ───────────────────────────────────── */
const LINKS = [
  {
    id: 'gmail',
    label: 'Gmail',
    value: 'raphaeldelacruz0909@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=raphaeldelacruz0909@gmail.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
      </svg>
    ),
    color: '#ea4335',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Nerfernicus',
    href: 'https://github.com/Nerfernicus',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
    color: '#6e5494',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/your-profile',
    href: 'https://linkedin.com/in/your-profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M20.447 20.452H17.21v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.985V9h3.112v1.561h.046c.434-.82 1.494-1.685 3.076-1.685 3.291 0 3.898 2.166 3.898 4.984v6.592zM5.337 7.433a1.808 1.808 0 1 1 0-3.617 1.808 1.808 0 0 1 0 3.617zm1.559 13.019H3.776V9h3.12v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    color: '#0a66c2',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    value: 'Raphael Dela Cruz',
    href: 'https://web.facebook.com/raphael.delacruz.5686',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
      </svg>
    ),
    color: '#1877f2',
  },
  {
    id: 'phone',
    label: 'Contact Number',
    value: '+63 995 501 5206',
    href: 'tel:+639955015206',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.08 6.08l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    color: '#22c55e',
  },
]

/* ── Social item ─────────────────────────────────────────── */
function SocialItem({ label, value, href, icon, color }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-[13px] max-[480px]:px-3 max-[480px]:py-2.5 max-[480px]:gap-2.5 rounded-[10px] bg-[rgba(255,255,255,0.09)] border border-[rgba(255,255,255,0.13)] transition-all duration-200 hover:bg-[rgba(255,255,255,0.16)] hover:translate-x-1 group"
      aria-label={`${label}: ${value}`}
    >
      {/* Icon */}
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-white"
        style={{ background: color }}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex-1 flex flex-col gap-px min-w-0">
        <span className="text-[0.61rem] font-bold tracking-[0.1em] uppercase text-[rgba(255,255,255,0.55)]">
          {label}
        </span>
        <span className="text-[0.82rem] max-[480px]:text-[0.72rem] font-medium text-[rgba(255,255,255,0.95)] whitespace-nowrap overflow-hidden text-ellipsis">
          {value}
        </span>
      </div>

      {/* Arrow */}
      <svg
        className="text-[rgba(255,255,255,0.45)] flex-shrink-0 transition-all duration-200 group-hover:text-[rgba(255,255,255,0.9)] group-hover:translate-x-1"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14"
      >
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </a>
  )
}

/* ── Main component ──────────────────────────────────────── */
export default function ContactSection() {
  const ref = useScrollReveal()

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#040b18]"
      style={{ padding: '128px 0 96px' }}
      ref={ref}
    >
      {/* Top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-45"
        style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }}
      />

      {/* Background glow */}
      <div
        className="absolute pointer-events-none hidden md:block"
        style={{
          bottom: -100,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 700,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(194,98,10,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1140px] mx-auto px-8 max-md:px-5 max-[480px]:px-4 relative z-10">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Work"
          highlight="Together"
          subtitle="Have a question or want to collaborate? I'd love to hear from you."
        />

        {/* Centered card */}
        <div className="flex justify-center">
          <div
            className="relative rounded-[24px] overflow-hidden flex flex-col w-full max-w-[560px]"
            style={{
              background: 'linear-gradient(145deg, #1e3a8a, #1e40af, #1d4ed8)',
              border: '1px solid rgba(255,255,255,0.06)',
              padding: '36px 32px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}
          >
            {/* Amber top accent */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[24px] z-10"
              style={{ background: 'linear-gradient(90deg, #c2620a, #f59e0b)' }}
            />

            {/* Decorative circles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
              <div className="absolute rounded-full bg-[rgba(255,255,255,0.05)]" style={{ bottom: -60, right: -60, width: 220, height: 220 }} />
              <div className="absolute rounded-full bg-[rgba(255,255,255,0.04)]" style={{ bottom: -20, right: 40, width: 130, height: 130 }} />
            </div>

            <p
              className="text-[1.25rem] font-bold text-white mb-[22px] relative z-10"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Connect With Me
            </p>

            <div className="flex flex-col gap-2.5 relative z-10">
              {LINKS.map((link) => (
                <SocialItem key={link.id} {...link} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
