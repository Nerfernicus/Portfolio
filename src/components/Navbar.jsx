import React, { useState, useEffect } from 'react'
import { NAV_LINKS, BRAND_NAME } from '../data/portfolio' // CHANGE BRAND — edit BRAND_NAME in data/portfolio.js
import styles from './Navbar.module.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]     = useState('#home')
  const [menuOpen, setMenuOpen] = useState(false)

  /* Track scroll position for glass-morphism effect */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Highlight active nav link based on visible section */
  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.querySelector(href)
    ).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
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
          <span />
          <span />
          <span />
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
        <a href="#contact" className={styles.drawerCta} onClick={() => handleClick('#contact')}>
          Let's Talk
        </a>
      </div>
    </header>
  )
}
