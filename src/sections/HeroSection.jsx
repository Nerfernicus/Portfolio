import React, { useState } from 'react'
import { PERSONAL } from '../data/portfolio'

function PhotoCard({ name, src }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div
      className="relative w-full max-w-[320px] mx-auto group"
      style={{ filter: 'drop-shadow(0 0 28px rgba(194,98,10,0.22))' }}
    >
      {/* Back card — animated blue border, same speed & direction as orange */}
      <div
        className="absolute rounded-[26px] overflow-hidden"
        style={{ top: 16, left: 16, right: -16, bottom: -16, padding: '2px' }}
        aria-hidden="true"
      >
        {/* Spinning blue gradient — fades in on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{ transition: 'opacity 0.6s ease', borderRadius: '26px', overflow: 'hidden' }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-50%', left: '-50%',
              width: '200%', height: '200%',
              background: 'conic-gradient(from 0deg, transparent 0deg, transparent 90deg, rgba(96,165,250,0.25) 140deg, #60a5fa 175deg, #93c5fd 195deg, #3b82f6 215deg, rgba(96,165,250,0.25) 260deg, transparent 310deg, transparent 360deg)',
              animation: 'rotateBorder 2.6s linear infinite',
            }}
          />
        </div>
        {/* Inner fill */}
        <div
          className="relative rounded-[24px] w-full h-full"
          style={{ background: 'linear-gradient(145deg, rgba(37,99,235,0.08), rgba(11,24,41,0.9))' }}
        />
      </div>

      {/* Animated border shell — 2px padding reveals the spinning gradient as a border */}
      <div className="relative z-10 rounded-[26px] overflow-hidden" style={{ padding: '2px' }}>

        {/* Spinning conic-gradient border — fades in on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
          style={{ transition: 'opacity 0.6s ease', borderRadius: '26px', overflow: 'hidden' }}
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

        {/* Main card */}
        <div
          className="relative rounded-[24px] overflow-hidden bg-[#0f1e33] aspect-[3/4] transition-all duration-400"
          style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.55), inset 0 0 40px rgba(194,98,10,0.04)' }}
        >
          {/* Bottom vignette */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[38%] pointer-events-none z-20"
            style={{ background: 'linear-gradient(to top, rgba(194,98,10,0.28) 0%, rgba(11,24,41,0.18) 55%, transparent 100%)' }}
          />

          {/* Placeholder */}
          {(!loaded || failed) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <div className="w-[90px] h-[90px] rounded-full border-2 border-dashed border-[#d97706] flex items-center justify-content-center">
                <span
                  className="text-[2rem] font-bold text-[#d97706] w-full text-center"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {initials}
                </span>
              </div>
              <p className="text-[0.72rem] text-[#4b5e7e] leading-relaxed">
                Add your photo at<br />
                <code className="text-[#d97706] text-[0.68rem]">/src/assets/Profile Img.jpg</code>
              </p>
            </div>
          )}

          {!failed && (
            <img
              src={src}
              alt={name}
              className="w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-[1.03]"
              style={{ opacity: loaded ? 1 : 0 }}
              onLoad={() => setLoaded(true)}
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>

      {/* Badge */}
      <div
        className="absolute bottom-5 -right-4 bg-[#2563eb] text-white text-[0.68rem] font-bold tracking-[0.1em] px-[14px] py-[6px] rounded-full whitespace-nowrap z-20"
        style={{ boxShadow: '0 4px 16px rgba(37,99,235,0.45)' }}
      >
        BSIT · PLV
      </div>
    </div>
  )
}

function InfoStrip() {
  return (
    <div className="bg-[#0f1e33] border border-[rgba(59,130,246,0.12)] rounded-[14px] px-4 py-3.5 flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-2.5">
        <div>
          <p className="text-[0.62rem] font-bold tracking-[0.1em] uppercase text-[#4b5e7e] mb-0.5">Goal</p>
          <p className="text-[0.8rem] font-semibold text-[#eef2ff]">Frontend Dev &amp; PM</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <span
          className="w-2 h-2 rounded-full bg-[#22c55e] flex-shrink-0 animate-pulse-dot"
          style={{ boxShadow: '0 0 8px rgba(34,197,94,0.6)' }}
        />
        <span className="text-[0.75rem] font-semibold text-[#4ade80] whitespace-nowrap">Open for Internship</span>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden bg-[#040b18] pt-20"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Glow right */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '15%', right: -120, width: 640, height: 640,
          background: 'radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Glow left */}
      <div
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '5%', left: -100, width: 480, height: 480,
          background: 'radial-gradient(circle, rgba(194,98,10,0.08) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Two-column layout */}
      <div className="w-full max-w-[1140px] mx-auto px-8 max-md:px-5 max-[480px]:px-4 grid grid-cols-[1fr_400px] max-[1024px]:grid-cols-[1fr_360px] max-[860px]:grid-cols-1 gap-16 max-[860px]:gap-11 items-center pt-12 pb-16 max-[480px]:pt-4 max-[480px]:pb-8 max-[480px]:gap-8">

        {/* LEFT: Text column */}
        <div className="flex flex-col gap-[30px] max-[860px]:text-center">
          <div className="flex flex-col gap-2.5">
            <p className="text-[0.73rem] font-bold tracking-[0.2em] uppercase text-[#d97706]">
              {PERSONAL.title}
            </p>
            <p className="text-base text-[#94a3b8] leading-[1.8] max-w-[520px] max-[860px]:mx-auto">
              {PERSONAL.bio[0]}
            </p>
          </div>

          <h1 className="flex flex-col gap-0 leading-[1.05]">
            <span
              className="font-normal text-[#eef2ff] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}
            >
              {PERSONAL.name.split(' ')[0]}
            </span>
            <span
              className="font-bold tracking-[-0.02em]"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                background: 'linear-gradient(135deg, #f59e0b 0%, #c2620a 60%, #a84f08 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {PERSONAL.name.split(' ').slice(1).join(' ')}
            </span>
          </h1>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-3 max-[860px]:justify-center max-[480px]:flex-col max-[480px]:gap-2.5">
            <a
              href="#works"
              className="inline-flex items-center px-7 py-[13px] rounded-full text-[0.9rem] font-semibold bg-[#2563eb] text-white transition-all duration-300 hover:bg-[#3b82f6] hover:-translate-y-0.5 max-[480px]:w-full max-[480px]:justify-center"
              style={{ boxShadow: '0 4px 20px rgba(37,99,235,0.3)' }}
            >
              View My Works
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 rounded-full text-[0.9rem] font-semibold text-[#94a3b8] border border-[rgba(59,130,246,0.12)] transition-all duration-300 hover:text-[#eef2ff] hover:border-[rgba(59,130,246,0.38)] hover:bg-[rgba(59,130,246,0.05)] max-[480px]:w-full max-[480px]:justify-center"
            >
              Get In Touch
            </a>
            <a
              href="/CV/Dela Cruz_Raphael_Resume.pdf"
              download
              className="inline-flex items-center gap-1.5 px-5 py-[11px] rounded-full text-[0.8rem] font-bold tracking-[0.06em] text-[#f59e0b] border-[1.5px] border-[#d97706] bg-[rgba(194,98,10,0.07)] transition-all duration-300 hover:bg-[rgba(194,98,10,0.18)] hover:border-[#f59e0b] hover:text-white max-[480px]:w-full max-[480px]:justify-center"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download CV
            </a>
          </div>
        </div>

        {/* RIGHT: Media column */}
        <div className="flex flex-col items-center justify-center max-[860px]:order-first">
          <div className="flex flex-col gap-7 w-full max-[860px]:max-w-[260px] max-[860px]:mx-auto max-[480px]:max-w-[220px]">
            <PhotoCard name={PERSONAL.name} src={PERSONAL.profileImg} />
            <InfoStrip />
          </div>
        </div>

      </div>
    </section>
  )
}
