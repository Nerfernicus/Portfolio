import React, { useState, useEffect, useRef } from 'react'
import { NAV_LINKS, BRAND_NAME } from '../data/portfolio'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]     = useState('#home')
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef               = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) => document.querySelector(href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`) }) },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [menuOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const handleScroll = () => setMenuOpen(false)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  const handleClick = (href) => { setActive(href); setMenuOpen(false) }

  return (
    <header
      ref={headerRef}
      className={[
        'fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 font-body',
        scrolled
          ? 'bg-[rgba(4,11,24,0.95)] backdrop-blur-md shadow-[0_1px_0_rgba(194,98,10,0.15),0_8px_32px_rgba(0,0,0,0.5)] py-3'
          : 'bg-transparent py-5',
        menuOpen ? 'bg-[#040b18]' : '',
      ].join(' ')}
    >
      <div className="w-full max-w-[1140px] mx-auto px-8 flex items-center justify-between gap-4 max-md:px-5 max-[480px]:px-4">

        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 flex-shrink-0"
          onClick={() => handleClick('#home')}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#d97706] animate-nav-pulse" />
          <span
            className="text-[1.2rem] font-bold text-[#eef2ff] tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {BRAND_NAME}
          </span>
        </a>

        {/* Desktop Nav + Actions */}
        <div className="flex items-center gap-6 ml-auto max-md:hidden">
          <nav className="flex items-center gap-9" aria-label="Primary">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={[
                  'relative text-sm font-medium pb-1 transition-colors duration-300 group',
                  active === href ? 'text-[#eef2ff]' : 'text-[#94a3b8] hover:text-[#eef2ff]',
                ].join(' ')}
                onClick={() => handleClick(href)}
              >
                {label}
                <span
                  className={[
                    'absolute bottom-0 left-0 right-0 h-px transition-transform duration-300 origin-left',
                    active === href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  ].join(' ')}
                  style={{ background: 'linear-gradient(90deg, #c2620a, #f59e0b)' }}
                />
              </a>
            ))}
          </nav>

          {/* CV Button */}
          <a
            href="/CV/Dela Cruz_Raphael_Resume.pdf"
            download
            className="flex items-center gap-1.5 px-4 py-[7px] rounded-full text-[0.8rem] font-bold tracking-wide text-[#f59e0b] border-[1.5px] border-[#d97706] bg-[rgba(194,98,10,0.08)] hover:bg-[rgba(194,98,10,0.2)] hover:border-[#f59e0b] hover:text-white transition-all duration-300 flex-shrink-0"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            CV
          </a>

          {/* Let's Talk CTA */}
          <a
            href="#contact"
            className="inline-flex items-center px-[22px] py-2 rounded-full text-sm font-semibold bg-[#2563eb] text-white hover:bg-[#3b82f6] hover:shadow-[0_0_24px_rgba(37,99,235,0.35)] hover:-translate-y-px transition-all duration-300 flex-shrink-0"
            onClick={() => handleClick('#contact')}
          >
            Let's Talk
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="hidden max-md:flex flex-col justify-center items-center gap-[5px] ml-auto p-2 w-10 h-10 rounded-md relative z-[1001] flex-shrink-0"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`block w-[22px] h-0.5 bg-[#eef2ff] rounded-sm transition-all duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`block w-[22px] h-0.5 bg-[#eef2ff] rounded-sm transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-[22px] h-0.5 bg-[#eef2ff] rounded-sm transition-all duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          'hidden max-md:flex flex-col bg-[#040b18] overflow-hidden transition-all duration-[380ms]',
          menuOpen
            ? 'max-h-[480px] opacity-100 pointer-events-auto px-6 py-5 pb-7 border-t border-[rgba(59,130,246,0.1)]'
            : 'max-h-0 opacity-0 pointer-events-none px-6 py-0 border-t border-transparent',
        ].join(' ')}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={[
              'py-3.5 text-[1.05rem] font-medium border-b border-[rgba(59,130,246,0.1)] block transition-all duration-300',
              active === href
                ? 'text-[#f59e0b] pl-1.5'
                : 'text-[#94a3b8] hover:text-[#f59e0b] hover:pl-1.5',
            ].join(' ')}
            onClick={() => handleClick(href)}
            tabIndex={menuOpen ? 0 : -1}
          >
            {label}
          </a>
        ))}
        <a
          href="/CV/Dela Cruz_Raphael_Resume.pdf"
          download
          className="py-3.5 text-[1.05rem] font-semibold text-[#f59e0b] border-b border-[rgba(59,130,246,0.1)] block hover:pl-1.5 transition-all duration-300"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          ↓ Download CV
        </a>
        <a
          href="#contact"
          className="mt-5 py-3 text-center rounded-[14px] bg-[#2563eb] text-white font-semibold text-[0.95rem] block hover:bg-[#3b82f6] transition-colors duration-300"
          onClick={() => handleClick('#contact')}
          tabIndex={menuOpen ? 0 : -1}
        >
          Let's Talk
        </a>
      </div>
    </header>
  )
}
