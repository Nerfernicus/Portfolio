import React, { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { PROJECTS } from '../data/portfolio'
import styles from './WorksSection.module.css'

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

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  // First sentence only
  const firstSentence = project.description.match(/^[^.!?]*[.!?]/)
  const preview = firstSentence ? firstSentence[0] : project.description
  const hasMore = project.description.length > preview.length

  return (
    <div
      className={`${styles.card} reveal`}
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
    >
      <div className={styles.imageWrap}>
        <img
          src={project.image}
          alt={project.name}
          className={styles.cardImg}
          loading="lazy"
        />
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardName}>{project.name}</h3>

        <div className={styles.techList}>
          {project.tech.map((t) => (
            <span key={t} className={styles.techBadge}>{t}</span>
          ))}
        </div>

        <div className={styles.descWrap}>
          <p className={styles.cardDesc}>
            {expanded ? project.description : preview}
          </p>
          {hasMore && (
            <button
              className={styles.toggleBtn}
              onClick={() => setExpanded(v => !v)}
            >
              {expanded ? 'See less ↑' : 'See more ↓'}
            </button>
          )}
        </div>

        <div className={styles.cardActions}>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnOutline}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            Repo
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btn} ${styles.btnPrimary}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            View
          </a>
        </div>
      </div>
    </div>
  )
}

export default function WorksSection() {
  const ref = useScrollReveal()

  return (
    <section id="works" className={styles.section} ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="My Portfolio"
          title="Featured"
          highlight="Projects"
          subtitle="A collection of projects showcasing my skills and experience."
        />

        <div className={styles.grid}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
