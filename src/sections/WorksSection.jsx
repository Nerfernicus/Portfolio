import React, { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { PROJECTS } from '../data/portfolio'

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

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false)

  const firstSentence = project.description.match(/^[^.!?]*[.!?]/)
  const preview = firstSentence ? firstSentence[0] : project.description
  const hasMore = project.description.length > preview.length

  return (
    /* Outer wrapper — handles hover translate & group detection */
    <div className="relative group transition-all duration-300 hover:-translate-y-2" style={{ borderRadius: '16px' }}>

      {/* Animated border shell — 2px padding reveals spinning gradient */}
      <div className="relative rounded-[16px] overflow-hidden" style={{ padding: '2px' }}>

        {/* Spinning orange conic-gradient border */}
        <div
          className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{ transition: 'opacity 0.6s ease', borderRadius: '16px', overflow: 'hidden' }}
          aria-hidden="true"
        >
          <div
            style={{
              position: 'absolute',
              top: '-50%', left: '-50%',
              width: '200%', height: '200%',
              background: 'conic-gradient(from 0deg, transparent 0deg, transparent 90deg, rgba(245,158,11,0.25) 140deg, #f59e0b 175deg, #fbbf24 195deg, #c2620a 215deg, rgba(245,158,11,0.25) 260deg, transparent 310deg, transparent 360deg)',
              animation: 'rotateBorder 2.6s linear infinite',
            }}
          />
        </div>

        {/* Card */}
        <div className="relative z-10 bg-[#0b1829] rounded-[14px] overflow-hidden flex flex-col group-hover:shadow-[0_24px_56px_rgba(0,0,0,0.5)]">

          {/* Image */}
          <div className="w-full aspect-video overflow-hidden bg-[#040b18]">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover transition-transform duration-[550ms] group-hover:scale-[1.05]"
              loading="lazy"
            />
          </div>

          {/* Body */}
          <div className="px-[26px] py-6 max-[480px]:px-[18px] max-[480px]:py-[18px_18px_20px] flex flex-col gap-3.5 flex-1">
            <h3
              className="text-[1.08rem] font-bold text-[#eef2ff] leading-[1.3]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.name}
            </h3>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[0.68rem] font-bold tracking-[0.06em] uppercase text-[#60a5fa] bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.22)] px-2.5 py-[3px] rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2 flex-1">
              <p className="text-[0.875rem] text-[#94a3b8] leading-[1.75] flex-1">
                {expanded ? project.description : preview}
              </p>
              {hasMore && (
                <button
                  className="self-start text-[0.78rem] font-bold text-[#d97706] bg-none border-none p-0 cursor-pointer tracking-[0.04em] transition-colors duration-300 hover:text-[#f59e0b]"
                  onClick={() => setExpanded(v => !v)}
                >
                  {expanded ? 'See less ↑' : 'See more ↓'}
                </button>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2.5 mt-1.5 pt-4 border-t border-[rgba(59,130,246,0.12)] max-[480px]:flex-wrap">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-[9px] rounded-[8px] text-[0.8rem] font-semibold tracking-[0.04em] text-[#94a3b8] border border-[rgba(59,130,246,0.12)] bg-transparent transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(59,130,246,0.38)] hover:text-[#eef2ff] max-[480px]:flex-1 max-[480px]:justify-center max-[480px]:min-w-[100px]"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                Repo
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-[9px] rounded-[8px] text-[0.8rem] font-semibold tracking-[0.04em] bg-[#2563eb] text-white border border-transparent transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d4ed8] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] max-[480px]:flex-1 max-[480px]:justify-center max-[480px]:min-w-[100px]"
                style={{ boxShadow: '0 4px 16px rgba(37,99,235,0.25)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                View
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function WorksSection() {
  const ref = useScrollReveal()

  return (
    <section
      id="works"
      className="relative overflow-hidden bg-[#07111f]"
      style={{ padding: '88px 0' }}
      ref={ref}
    >
      {/* Top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-40"
        style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }}
      />

      {/* Ambient glow bottom-left */}
      <div
        className="absolute pointer-events-none rounded-full hidden md:block"
        style={{
          bottom: -100, left: -100, width: 480, height: 480,
          background: 'radial-gradient(circle, rgba(194,98,10,0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1140px] mx-auto px-8 max-md:px-5 max-[480px]:px-4 relative z-10">
        <SectionHeader
          eyebrow="My Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="A collection of projects showcasing my skills and experience."
        />

        <div
          className="grid gap-8 max-[720px]:grid-cols-1 max-[480px]:gap-5 mt-2"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))' }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
