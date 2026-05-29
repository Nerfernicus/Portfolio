import React, { useState } from 'react'
import { EDUCATION } from '../data/portfolio'
import styles from './EducationTimeline.module.css'

function EduIcon({ type }) {
  if (type === 'graduation') return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  )
  if (type === 'school') return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  )
  if (type === 'pencil') return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  )
  // default: book
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  )
}

function TimelineItem({ item, index, isOpen, onToggle }) {
  return (
    <div
      className={`${styles.item} reveal`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {/* Timeline line & dot */}
      <div className={styles.track}>
        <div className={`${styles.dot} ${isOpen ? styles.dotActive : ''}`}>
          <EduIcon type={item.icon} />
        </div>
        {index < EDUCATION.length - 1 && <div className={styles.line} />}
      </div>

      {/* Content */}
      <button
        className={`${styles.content} ${isOpen ? styles.contentOpen : ''}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className={styles.header}>
          <div>
            <p className={styles.school}>{item.school}</p>
            <p className={styles.period}>{item.period}</p>
          </div>
          <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>›</span>
        </div>

        <div
          className={styles.detail}
          style={{ maxHeight: isOpen ? '80px' : '0' }}
          aria-hidden={!isOpen}
        >
          <p>{item.detail}</p>
        </div>
      </button>
    </div>
  )
}

export default function EducationTimeline() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id))

  return (
    <div className={styles.timeline}>
      {EDUCATION.map((item, i) => (
        <TimelineItem
          key={item.id}
          item={item}
          index={i}
          isOpen={openId === item.id}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  )
}
