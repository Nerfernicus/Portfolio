import React, { useState, useEffect } from 'react'
import { NAV_LINKS, BRAND_NAME } from '../data/portfolio'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]     = useState('#home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  const handleClick = (href) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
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
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={`${styles.drawerLink} ${active === href ? styles.drawerLinkActive : ''}`}
            onClick={() => handleClick(href)}
          >
            {label}
          </a>
        ))}
        <a
          href="/CV/Dela Cruz_Raphael_Resume.pdf"
          download
          className={styles.drawerCv}
          onClick={() => setMenuOpen(false)}
        >
          ↓ Download CV
        </a>
        <a href="#contact" className={styles.drawerCta} onClick={() => handleClick('#contact')}>
          Let's Talk
        </a>
      </div>
    </header>
  )
}
