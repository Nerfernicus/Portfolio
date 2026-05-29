import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import EducationTimeline from '../components/EducationTimeline'
import { PERSONAL } from '../data/portfolio'
import styles from './AboutSection.module.css'

function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="section-header reveal">
      {eyebrow && (
        <p className="section-eyebrow">
          <span className="section-line" />
          {eyebrow}
          <span className="section-line" />
        </p>
      )}
      <h2 className="section-title">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

export default function AboutSection() {
  const ref = useScrollReveal()

  return (
    <section id="about" className={styles.section} ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="Who I Am"
          title="About"
          highlight="Me"
          subtitle="A passionate IT student with a love for game development and technology."
        />

        {/* ── Split-screen two-column layout ───────────── */}
        <div className={styles.grid}>

          {/* Left: Bio */}
          <div className={styles.leftCol}>
            <div className={`${styles.bioCard} reveal reveal-delay-1`}>
              <p className={styles.bioEyebrow}>My Story</p>
              {PERSONAL.aboutBio.map((p, i) => (
                <p key={i} className={styles.bioPara}>{p}</p>
              ))}
            </div>
          </div>

          {/* Right: Education timeline */}
          <div className={styles.rightCol}>
            <div className={`${styles.educationWrap} reveal reveal-delay-2`}>
              <p className={styles.subsectionLabel}>Educational Background</p>
              <EducationTimeline />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
