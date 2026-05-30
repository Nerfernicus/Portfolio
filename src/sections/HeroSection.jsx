import React, { useState } from 'react'
import { PERSONAL } from '../data/portfolio'
import useScrollReveal from '../hooks/useScrollReveal'
import styles from './HeroSection.module.css'


function PhotoCard({ name, src }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={styles.photoStack}>
      <div className={styles.cardBack} aria-hidden="true" />
      <div className={styles.cardMain}>
        {(!loaded || failed) && (
          <div className={styles.placeholder}>
            <div className={styles.placeholderRing}>
              <span className={styles.placeholderInitials}>{initials}</span>
            </div>
            <p className={styles.placeholderHint}>
              Add your photo at<br />
              <code>/src/assets/Profile Img.jpg</code>
            </p>
          </div>
        )}
        {!failed && (
          <img
            src={src}
            alt={name}
            className={styles.photo}
            style={{ opacity: loaded ? 1 : 0 }}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className={styles.badge}>BSIT · PLV</div>
    </div>
  )
}

function InfoStrip() {
  return (
    <div className={styles.infoStrip}>
      <div className={styles.infoItem}>
        <span className={styles.infoIcon}>🎮</span>
        <div>
          <p className={styles.infoLabel}>Goal</p>
          <p className={styles.infoValue}>Frontend Dev &amp; PM</p>
        </div>
      </div>
      <div className={styles.statusRow}>
        <span className={styles.statusDot} />
        <span className={styles.statusText}>Open for Internship</span>
      </div>
    </div>
  )
}

export default function HeroSection() {
  const ref = useScrollReveal('-200px 0px -50px 0px')

  return (
    <section id="home" className={styles.section} ref={ref}>
      <div className={styles.gridBg}    aria-hidden="true" />
      <div className={styles.glowRight} aria-hidden="true" />
      <div className={styles.glowLeft}  aria-hidden="true" />

      <div className={`container ${styles.inner}`}>

        {/* LEFT COLUMN */}
        <div className={styles.textCol}>
          <div className={`${styles.introBlock} reveal`}>
            <p className={styles.introTitle}>{PERSONAL.title}</p>
            <p className={styles.introBio}>{PERSONAL.bio[0]}</p>
          </div>

          <h1 className={`${styles.name} reveal reveal-delay-1`}>
            <span className={styles.nameFirst}>
              {PERSONAL.name.split(' ')[0]}
            </span>
            <span className={styles.nameLast}>
              {PERSONAL.name.split(' ').slice(1).join(' ')}
            </span>
          </h1>

          <div className={`${styles.actions} reveal reveal-delay-2`}>
            <a href="#works"   className={styles.btnPrimary}>View My Works</a>
            <a href="#contact" className={styles.btnGhost}>Get In Touch</a>
            <a
              href="/CV/Dela Cruz_Raphael_Resume.pdf"
              download
              className={styles.btnCV}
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

        {/* RIGHT COLUMN */}
        <div className={styles.mediaCol}>
          <div className={`${styles.rightCard} reveal reveal-delay-1`}>
            <PhotoCard name={PERSONAL.name} src={PERSONAL.profileImg} />
            <InfoStrip />
          </div>
        </div>

      </div>
    </section>
  )
}
