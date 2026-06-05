import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import EducationTimeline from '../components/EducationTimeline'
import { PERSONAL } from '../data/portfolio'

function SectionHeader({ eyebrow, title, highlight }) {
  return (
    <div className="text-center mb-14">
      {eyebrow && (
        <p className="inline-flex items-center justify-center gap-3 text-[0.73rem] uppercase tracking-[0.18em] text-[#60a5fa] font-bold mb-4">
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
          {eyebrow}
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
        </p>
      )}
      <h2
        className="font-bold text-[#eef2ff] tracking-tight"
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
    </div>
  )
}

export default function AboutSection() {
  const ref = useScrollReveal()

  return (
    <section
      id="about"
      className="py-24 max-[480px]:py-[60px] bg-[#040b18] text-[#eef2ff] relative overflow-hidden"
      ref={ref}
    >
      {/* Top separator line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-50"
        style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }}
      />

      {/* Ambient glow left */}
      <div
        className="absolute pointer-events-none rounded-full hidden md:block"
        style={{
          top: '10%', left: -180, width: 460, height: 460,
          background: 'radial-gradient(circle, rgba(194,98,10,0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      {/* Ambient glow right */}
      <div
        className="absolute pointer-events-none rounded-full hidden md:block"
        style={{
          bottom: '10%', right: -180, width: 460, height: 460,
          background: 'radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1140px] mx-auto px-8 max-md:px-5 max-[480px]:px-4">
        <SectionHeader
          eyebrow="Who I Am"
          title="About"
          highlight="Me"
        />

        {/* Two-column grid — items-center vertically aligns the bio card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-[900px]:gap-10 items-center">

          {/* Left: Bio card */}
          <div
            className="relative rounded-[24px] overflow-hidden border border-[rgba(59,130,246,0.12)] p-9 max-[480px]:p-6 transition-all duration-300 hover:border-[rgba(194,98,10,0.35)] group"
            style={{
              background: 'linear-gradient(145deg, #08131f 0%, #0b1829 100%)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
            }}
          >
            {/* Amber top accent — visible on hover */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(90deg, transparent, #d97706 40%, transparent)' }}
            />
            {/* Corner amber glow */}
            <div
              className="absolute -top-10 -right-10 w-[160px] h-[160px] pointer-events-none opacity-60"
              style={{ background: 'radial-gradient(circle, rgba(194,98,10,0.1) 0%, transparent 70%)' }}
            />
            {/* Bottom-left blue glow */}
            <div
              className="absolute -bottom-10 -left-10 w-[140px] h-[140px] pointer-events-none opacity-50"
              style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
            />

            {/* Label */}
            <div className="flex items-center gap-2.5 mb-6">
              <span
                className="block w-[3px] h-4 rounded-full"
                style={{ background: 'linear-gradient(to bottom, #f59e0b, #c2620a)' }}
              />
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#f59e0b] font-bold">
                My Story
              </p>
            </div>

            {PERSONAL.aboutBio.map((p, i) => (
              <p key={i} className="text-[#94a3b8] text-[0.935rem] leading-[1.85] mb-4 last:mb-0">
                {p}
              </p>
            ))}
          </div>

          {/* Right: Education */}
          <div className="md:border-l md:border-[rgba(59,130,246,0.15)] md:pl-10 w-full max-[900px]:border-l-0 max-[900px]:border-t max-[900px]:border-[rgba(59,130,246,0.12)] max-[900px]:pt-10 max-[480px]:pt-8">
            {/* Label */}
            <div className="flex items-center gap-2.5 mb-6">
              <span
                className="block w-[3px] h-4 rounded-full"
                style={{ background: 'linear-gradient(to bottom, rgba(96,165,250,0.8), rgba(37,99,235,0.4))' }}
              />
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#4b5e7e] font-bold">
                Educational Background
              </p>
            </div>
            <EducationTimeline />
          </div>

        </div>
      </div>
    </section>
  )
}
