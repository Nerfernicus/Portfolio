import React from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import EducationTimeline from '../components/EducationTimeline'
import { PERSONAL, SKILLS } from '../data/portfolio'
import styles from './AboutSection.module.css'

/* ── Inlined: SectionHeader ─────────────────────────────── */
/* Styles live in global.css (.section-header, .section-eyebrow, etc.) */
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

/* ── Inlined: SkillCard ─────────────────────────────────── */
/* Styles live in AboutSection.module.css (.skillCard, .skillIconWrap, etc.) */
function SkillCard({ label, icon, color, delay = 0 }) {
  return (
    <div
      className={`${styles.skillCard} reveal`}
      style={{ '--accent': color, transitionDelay: `${delay}s` }}
    >
      <div className={styles.skillIconWrap}>
        <img
          src={icon}
          alt={`${label} icon`}
          className={styles.skillIcon}
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>
      <span className={styles.skillLabel}>{label}</span>
      <div className={styles.skillGlow} aria-hidden="true" />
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

        {/* ── Two-column layout ─────────────────────────────── */}
        <div className={styles.grid}>

          {/* Left: Bio + Skills */}
          <div className={styles.leftCol}>
            {/* Bio card */}
            <div className={`${styles.bioCard} reveal reveal-delay-1`}>
              <p className={styles.bioEyebrow}>My Story</p>
              {PERSONAL.bio.map((p, i) => (
                <p key={i} className={styles.bioPara}>{p}</p>
              ))}
            </div>

            {/* Skills */}
            <div className={`${styles.skillsWrap} reveal reveal-delay-2`}>
              <p className={styles.subsectionLabel}>Technical Skills</p>
              <div className={styles.skillsGrid}>
                {SKILLS.map((skill, i) => (
                  <SkillCard
                    key={skill.label}
                    {...skill}
                    delay={i * 0.1}
                  />
                ))}
              </div>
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
