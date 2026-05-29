import React, { useRef, useEffect, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { TECH_STACK } from '../data/portfolio'
import styles from './TechStackSection.module.css'

/* ── Inlined: SectionHeader ─────────────────────────────── */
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

/* ── SVG Category Icons (no emojis) ─────────────────────── */
function CategoryIcon({ type }) {
  if (type === 'languages') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
  if (type === 'tools') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
  if (type === 'learning') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
    // Add this alongside the other icon types:
  if (type === 'frameworks') return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
    </svg>
  )
  return null
}

/* ── Skill levels ────────────────────────────────────────── */
const SKILL_LEVELS = {
  'HTML':       90,
  'CSS':        80,
  'C#':         75,
  'Java':       50,
  'JavaScript': 50,
  'TypeScript': 20,
  'Python':      5,
  'VS Code':    88,
  'Git':        78,
  'GitHub':     78,
  'Figma':      55,
  'Jira':       60,
  'Firebase':   50,
  'Appwrite':   35,
  'React':      40,
  'React Native': 30,
}

function barColor(level) {
  if (level >= 80) return '#22c55e'
  if (level >= 50) return '#f59e0b'
  return '#3b82f6'
}

/* ── Single tech chip in row layout ─────────────────────── */
function TechChip({ name, icon, color, level = 60, index }) {
  const chipRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const barCol = barColor(level)

  useEffect(() => {
    const el = chipRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 60)
          obs.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [index])

  return (
    <div
      className={`${styles.chip} ${visible ? styles.chipVisible : ''}`}
      ref={chipRef}
      style={{ '--chip-color': color, '--bar-color': barCol, transitionDelay: `${index * 0.06}s` }}
      title={`${name} — ${level}%`}
    >
      <div className={styles.chipIcon}>
        <img
          src={icon}
          alt={name}
          onError={e => {
            // Show first letter as fallback
            e.currentTarget.style.display = 'none'
            e.currentTarget.nextSibling.style.display = 'flex'
          }}
        />
        <span className={styles.chipFallback} style={{ display: 'none' }}>
          {name[0]}
        </span>
      </div>
      <span className={styles.chipName}>{name}</span>
      <div className={styles.chipBar}>
        <div
          className={styles.chipFill}
          style={{ width: visible ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  )
}

/* ── Category row ────────────────────────────────────────── */
function CategoryRow({ category, iconType, items, delay }) {
  return (
    <div
      className={`${styles.categoryRow} reveal`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className={styles.categoryLabel}>
        <span className={styles.categoryIcon}>
          <CategoryIcon type={iconType} />
        </span>
        <h3 className={styles.categoryTitle}>{category.toUpperCase()}</h3>
        <span className={styles.categoryCount}>{items.length}</span>
      </div>
      <div className={styles.chipsGrid}>
        {items.map((item, i) => (
          <TechChip
            key={item.name}
            name={item.name}
            icon={item.icon}
            color={item.color}
            level={SKILL_LEVELS[item.name] ?? 50}
            index={i}
          />
        ))}
      </div>
    </div>
  )
}

export default function TechStackSection() {
  const ref = useScrollReveal()

  return (
    <section id="stack" className={styles.section} ref={ref}>
      <div className={styles.circuitBg} aria-hidden="true" />
      <div className="container">
        <SectionHeader
          eyebrow="Tech Stack"
          title="Skills"
          highlight="Overview"
          subtitle="Technologies and tools I use — visual proficiency at a glance."
        />
        <div className={styles.categoriesWrap}>
          {TECH_STACK.map((cat, i) => (
            <CategoryRow key={cat.category} {...cat} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  )
}
