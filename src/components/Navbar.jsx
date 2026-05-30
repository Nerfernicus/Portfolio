import React, { useState, useEffect, useRef } from 'react'
import { NAV_LINKS, BRAND_NAME } from '../data/portfolio'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [active, setActive]       = useState('#home')
  const [menuOpen, setMenuOpen]   = useState(false)
  const headerRef                 = useRef(null)

  /* ── Scroll → scrolled state ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Active section via IntersectionObserver ── */
  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.querySelector(href)
    ).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  /* ── Click outside → close menu ── */
  useEffect(() => {
    if (!menuOpen) return
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [menuOpen])

  /* ── Lock body scroll when menu open ── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  /* ── Close menu on scroll (mobile UX) ── */
  useEffect(() => {
    if (!menuOpen) return
    const handleScroll = () => setMenuOpen(false)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  const handleClick = (href) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuOpen : ''}`}
    >
      <div className={`${styles.inner} container`}>

        {/* Brand */}
        <a href="#home" className={styles.brand} onClick={() => handleClick('#home')}>
          <span className={styles.brandDot} />
          <span className={styles.brandName}>{BRAND_NAME}</span>
        </a>

        {/* Desktop nav */}
        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={`${styles.link} ${active === href ? styles.linkActive : ''}`}
              onClick={() => handleClick(href)}
            >
              {label}
              <span className={styles.linkLine} />
            </a>
          ))}
        </nav>

        {/* CV Download */}
        <a
          href="/CV/Dela Cruz_Raphael_Resume.pdf"
          download
          className={styles.cvBtn}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          CV
        </a>

        {/* CTA */}
        <a href="#contact" className={styles.ctaBtn} onClick={() => handleClick('#contact')}>
          Let's Talk
        </a>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={`${styles.drawerLink} ${active === href ? styles.drawerLinkActive : ''}`}
            onClick={() => handleClick(href)}
            tabIndex={menuOpen ? 0 : -1}
          >
            {label}
          </a>
        ))}
        <a
          href="/CV/Dela Cruz_Raphael_Resume.pdf"
          download
          className={styles.drawerCv}
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          ↓ Download CV
        </a>
        <a
          href="#contact"
          className={styles.drawerCta}
          onClick={() => handleClick('#contact')}
          tabIndex={menuOpen ? 0 : -1}
        >
          Let's Talk
        </a>
      </div>
    </header>
  )
}
