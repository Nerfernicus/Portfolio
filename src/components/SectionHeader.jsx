import React from 'react'
import styles from './SectionHeader.module.css'

/**
 * Reusable section header with eyebrow label, title, and optional subtitle.
 */
export default function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className={`${styles.wrapper} reveal`}>
      {eyebrow && (
        <p className={styles.eyebrow}>
          <span className={styles.line} />
          {eyebrow}
          <span className={styles.line} />
        </p>
      )}
      <h2 className={styles.title}>
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}
