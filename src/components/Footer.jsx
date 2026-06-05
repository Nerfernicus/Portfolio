import React from 'react'
import { PERSONAL, BRAND_NAME } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-8 border-t border-[rgba(59,130,246,0.1)] bg-[#040b18]">
      <div className="w-full max-w-[1140px] mx-auto px-8 flex items-center gap-6 flex-wrap max-md:px-5 max-[480px]:px-4">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#d97706]" />
          <span
            className="text-base font-bold text-[#eef2ff]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {BRAND_NAME}
          </span>
        </div>

        {/* Copyright */}
        <p className="text-[0.8rem] text-[#4b5e7e] ml-auto max-[560px]:ml-0 max-[560px]:order-3 max-[560px]:w-full">
          © {year} {PERSONAL.name}. All rights reserved.
        </p>

        {/* Back to top */}
        <a
          href="#home"
          className="flex items-center gap-1.5 text-[0.8rem] font-semibold text-[#94a3b8] border border-[rgba(59,130,246,0.12)] rounded-full px-3.5 py-[7px] hover:text-[#f59e0b] hover:border-[rgba(194,98,10,0.4)] hover:bg-[rgba(194,98,10,0.06)] transition-all duration-300"
          aria-label="Back to top"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
          Back to top
        </a>
      </div>
    </footer>
  )
}
