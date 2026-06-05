import React from 'react'

export default function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="reveal text-center mb-[60px]">
      {eyebrow && (
        <p className="flex items-center justify-center gap-3.5 text-[0.75rem] font-semibold tracking-[0.14em] uppercase text-[#60a5fa] mb-3.5">
          <span
            className="block w-9 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #2563eb, transparent)' }}
          />
          {eyebrow}
          <span
            className="block w-9 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #2563eb, transparent)' }}
          />
        </p>
      )}
      <h2
        className="font-bold text-[#eef2ff] tracking-tight leading-[1.2] mb-4"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}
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
        <p className="text-base text-[#94a3b8] max-w-[520px] mx-auto leading-[1.8]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
