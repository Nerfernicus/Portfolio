import React from 'react'
import styles from './SkillCard.module.css'

export default function SkillCard({ label, icon, color, delay = 0 }) {
  return (
    <div
      className={`${styles.card} reveal`}
      style={{ '--accent': color, transitionDelay: `${delay}s` }}
    >
      <div className={styles.iconWrap}>
        <img
          src={icon}
          alt={`${label} icon`}
          className={styles.icon}
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>
      <span className={styles.label}>{label}</span>
      <div className={styles.glow} aria-hidden="true" />
    </div>
  )
}
