import React from 'react'

export default function SkillCard({ label, icon, color, delay = 0 }) {
  return (
    <div
      className="reveal relative flex flex-col items-center gap-3 py-7 px-5 bg-[#0f1e33] border border-[rgba(59,130,246,0.12)] rounded-[14px] overflow-hidden cursor-default transition-all duration-300 hover:border-[rgba(59,130,246,0.38)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] group"
      style={{ '--accent': color, transitionDelay: `${delay}s` }}
    >
      {/* Icon wrap */}
      <div className="w-14 h-14 flex items-center justify-center bg-[rgba(255,255,255,0.04)] rounded-[8px] border border-[rgba(255,255,255,0.06)]">
        <img
          src={icon}
          alt={`${label} icon`}
          className="w-9 h-9 object-contain"
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>

      {/* Label */}
      <span className="text-[0.875rem] font-semibold text-[#eef2ff] tracking-[0.02em]">{label}</span>

      {/* Glow */}
      <div
        className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-[100px] h-[60px] rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300 blur-[30px]"
        style={{ background: color }}
        aria-hidden="true"
      />
    </div>
  )
}
