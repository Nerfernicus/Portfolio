import React from 'react'
import { PERSONAL, BRAND_NAME } from '../data/portfolio' // CHANGE BRAND — edit BRAND_NAME in data/portfolio.js
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.brandDot} />
          <span className={styles.brandName}>{BRAND_NAME}</span>
        </div>
        <p className={styles.copy}>
          © {year} {PERSONAL.name}. All rights reserved.
        </p>
        <a href="#home" className={styles.backTop} aria-label="Back to top">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="18 15 12 9 6 15"/>
          </svg>
          Back to top
        </a>
      </div>
    </footer>
  )
}
