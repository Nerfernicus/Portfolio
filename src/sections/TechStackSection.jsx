import React, { useRef, useEffect, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { TECH_STACK } from '../data/portfolio'

/* ── SectionHeader ────────────────────────────────────────── */
function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="text-center mb-14">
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

/* ── Category Icons ───────────────────────────────────────── */
function CategoryIcon({ type }) {
  if (type === 'languages') return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
  if (type === 'tools') return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
  if (type === 'frameworks') return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  )
  if (type === 'learning') return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
  return null
}

/* ── Single tech chip — NO percentage, orbit border on hover ─ */
function TechChip({ name, icon, color, index, sectionVisible }) {
  const [hovered, setHovered] = useState(false)
  const delay = `${index * 0.055}s`

  return (
    <div
      className="relative rounded-[12px] cursor-default group"
      style={{
        opacity: sectionVisible ? 1 : 0,
        transform: sectionVisible ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.96)',
        transition: `opacity 0.4s ease ${delay}, transform 0.4s ease ${delay}`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Orbit border ring (shown on hover) */}
      {hovered && (
        <div
          className="absolute rounded-[12px] pointer-events-none z-10"
          style={{ inset: -1, overflow: 'hidden' }}
        >
          <div
            className="absolute"
            style={{
              inset: '-100%',
              background: `conic-gradient(
                from 0deg,
                transparent 0deg,
                transparent 255deg,
                rgba(217,119,6,0) 270deg,
                rgba(245,158,11,0.95) 300deg,
                rgba(217,119,6,0) 330deg,
                transparent 360deg
              )`,
              animation: 'orbitSpin 2s linear infinite',
            }}
          />
          <div
            className="absolute rounded-[12px]"
            style={{ inset: 1.5, background: '#0b1829' }}
          />
        </div>
      )}

      {/* Card surface */}
      <div
        className="relative flex flex-col items-center gap-2.5 px-3 py-4 rounded-[12px] overflow-hidden transition-all duration-300 z-20"
        style={{
          background: hovered
            ? 'linear-gradient(145deg, #0f2040, #0b1829)'
            : '#0b1829',
          border: hovered
            ? `1px solid ${color}40`
            : '1px solid rgba(59,130,246,0.1)',
          boxShadow: hovered
            ? `0 8px 28px rgba(0,0,0,0.4), 0 0 0 0.5px ${color}30`
            : 'none',
        }}
      >
        {/* Color accent line top */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
            opacity: hovered ? 1 : 0.4,
          }}
        />

        {/* Icon container */}
        <div
          className="relative w-10 h-10 rounded-[9px] flex items-center justify-center flex-shrink-0 overflow-hidden transition-all duration-300"
          style={{
            background: hovered ? `${color}15` : '#0f1e33',
            border: `1px solid ${hovered ? color + '40' : 'rgba(59,130,246,0.12)'}`,
            boxShadow: hovered ? `0 0 12px ${color}25` : 'none',
          }}
        >
          <img
            src={icon}
            alt={name}
            className="w-6 h-6 object-contain block transition-transform duration-300 group-hover:scale-110"
            onError={e => {
              e.currentTarget.style.display = 'none'
              e.currentTarget.nextSibling.style.display = 'flex'
            }}
          />
          <span
            className="text-[0.65rem] font-extrabold uppercase w-full h-full items-center justify-center text-center"
            style={{ display: 'none', color: '#94a3b8' }}
          >
            {name[0]}
          </span>
        </div>

        {/* Name */}
        <span
          className="text-[0.75rem] font-semibold text-center leading-tight transition-colors duration-300 px-1"
          style={{ color: hovered ? '#eef2ff' : '#94a3b8', whiteSpace: 'nowrap' }}
        >
          {name}
        </span>
      </div>
    </div>
  )
}

/* ── Category row — orbit border on the card ──────────────── */
function CategoryRow({ category, iconType, items, animVariant = 'default', sectionVisible, delay }) {
  const [hovered, setHovered] = useState(false)

  // Choose orbit color and speed based on variant
  const orbitConfig = {
    default: { color: 'rgba(217,119,6,0.9)', speed: '4s', dir: 'orbitSpin' },
    alt:     { color: 'rgba(96,165,250,0.85)', speed: '5.5s', dir: 'orbitSpinReverse' },
    slow:    { color: 'rgba(167,139,250,0.8)', speed: '6.5s', dir: 'orbitSpin' },
  }
  const cfg = orbitConfig[animVariant] ?? orbitConfig.default

  return (
    <div
      className="relative rounded-[20px] transition-all duration-500"
      style={{
        opacity: sectionVisible ? 1 : 0,
        transform: sectionVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Orbiting border glow */}
      <div
        className="absolute rounded-[20px] pointer-events-none"
        style={{ inset: -1, overflow: 'hidden', zIndex: 0 }}
      >
        <div
          className="absolute"
          style={{
            inset: '-100%',
            background: `conic-gradient(
              from 0deg,
              transparent 0deg,
              transparent 250deg,
              ${cfg.color.replace('0.9', '0')} 265deg,
              ${cfg.color} 300deg,
              ${cfg.color.replace('0.9', '0')} 335deg,
              transparent 360deg
            )`,
            animation: `${cfg.dir} ${cfg.speed} linear infinite`,
            opacity: hovered ? 1 : 0.55,
            transition: 'opacity 0.4s ease',
          }}
        />
        {/* Inset mask — matches the card bg */}
        <div
          className="absolute rounded-[20px]"
          style={{ inset: 1.5, background: '#0f1e33' }}
        />
      </div>

      {/* Card surface */}
      <div
        className="relative z-10 rounded-[20px] transition-all duration-300"
        style={{
          background: hovered
            ? 'linear-gradient(145deg, #111e35, #0d1a2e)'
            : '#0f1e33',
          border: '1px solid transparent',
          padding: '28px 32px',
          boxShadow: hovered
            ? '0 12px 40px rgba(0,0,0,0.5)'
            : '0 2px 12px rgba(0,0,0,0.2)',
        }}
      >
        {/* Category header */}
        <div className="flex items-center gap-3 mb-6">
          {/* Icon badge */}
          <div
            className="w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0 transition-all duration-300"
            style={{
              background: hovered ? 'rgba(217,119,6,0.12)' : '#0b1829',
              border: `1px solid ${hovered ? 'rgba(217,119,6,0.3)' : 'rgba(59,130,246,0.12)'}`,
              color: '#d97706',
            }}
          >
            <CategoryIcon type={iconType} />
          </div>

          {/* Category name */}
          <h3 className="text-[0.62rem] font-extrabold tracking-[0.28em] text-[#94a3b8] uppercase">
            {category}
          </h3>

          {/* Spacer line */}
          <div
            className="flex-1 h-px ml-1 transition-opacity duration-300"
            style={{
              background: 'linear-gradient(90deg, rgba(59,130,246,0.15), transparent)',
              opacity: hovered ? 0.8 : 0.4,
            }}
          />

          {/* Count badge */}
          <span
            className="text-[0.65rem] font-bold rounded-full px-2.5 py-[3px] transition-all duration-300"
            style={{
              color: hovered ? '#f59e0b' : '#d97706',
              background: hovered ? 'rgba(245,158,11,0.12)' : 'rgba(194,98,10,0.06)',
              border: `1px solid ${hovered ? 'rgba(245,158,11,0.35)' : 'rgba(194,98,10,0.18)'}`,
            }}
          >
            {items.length}
          </span>
        </div>

        {/* Chips grid */}
        <div
          className="grid gap-2.5 max-md:gap-2"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))' }}
        >
          {items.map((item, i) => (
            <TechChip
              key={item.name}
              name={item.name}
              icon={item.icon}
              color={item.color}
              index={i}
              sectionVisible={sectionVisible}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Main section ─────────────────────────────────────────── */
export default function TechStackSection() {
  const ref = useScrollReveal()
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Assign orbit variants to each category
  const variants = ['default', 'alt', 'slow']

  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-[#07111f]"
      style={{ padding: '64px 0 96px' }}
      ref={(el) => { ref.current = el; sectionRef.current = el }}
    >
      {/* Top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-40"
        style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }}
      />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.025) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Ambient corner glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '10%', right: '-80px',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '5%', left: '-80px',
          width: 360, height: 360,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(194,98,10,0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1140px] mx-auto px-8 max-md:px-5 max-[480px]:px-4 relative z-10">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Skills"
          highlight="Overview"
          subtitle="Technologies and tools I work with — hover to explore."
        />

        <div className="flex flex-col gap-4">
          {TECH_STACK.map((cat, i) => (
            <CategoryRow
              key={cat.category}
              {...cat}
              animVariant={variants[i % variants.length]}
              sectionVisible={visible}
              delay={`${i * 0.15}s`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
