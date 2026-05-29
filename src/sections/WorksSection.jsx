import React, { useState, useCallback, useEffect } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { GALLERY } from '../data/portfolio'
import styles from './WorksSection.module.css'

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

/* ── Inlined: ImageModal ─────────────────────────────────── */
/* Styles live in WorksSection.module.css (.modalOverlay, .modalCloseBtn, etc.) */
function ImageModal({ image, onClose }) {
  useEffect(() => {
    if (!image) return
    const handler = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image: ${image.alt}`}
    >
      <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close image">
        <span>✕</span>
      </button>
      <div className={styles.modalBody} onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.alt} className={styles.modalImg} />
        <p className={styles.modalCaption}>{image.alt}</p>
      </div>
    </div>
  )
}

/* ── Gallery Item ─────────────────────────────────────────── */
function GalleryItem({ img, index, onClick }) {
  return (
    <button
      className={`${styles.item} reveal`}
      style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
      onClick={() => onClick(img)}
      aria-label={`View ${img.alt}`}
    >
      <img
        src={img.src}
        alt={img.alt}
        className={styles.itemImg}
        loading="lazy"
        onError={(e) => {
          e.target.parentElement.style.background = 'var(--bg-elevated)'
          e.target.style.display = 'none'
        }}
      />
      <div className={styles.itemOverlay}>
        <div className={styles.zoomCircle}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
          </svg>
        </div>
        <p className={styles.itemCaption}>{img.alt}</p>
      </div>
    </button>
  )
}

/* ── Category Block ──────────────────────────────────────── */
function CategoryBlock({ category, images, onSelect }) {
  return (
    <div className={styles.categoryBlock}>
      <div className={`${styles.categoryHeader} reveal`}>
        <h3 className={styles.categoryTitle}>{category}</h3>
        <span className={styles.categoryCount}>{images.length} works</span>
      </div>
      <div className={styles.grid}>
        {images.map((img, i) => (
          <GalleryItem key={img.src} img={img} index={i} onClick={onSelect} />
        ))}
      </div>
    </div>
  )
}

/* ── Section ─────────────────────────────────────────────── */
export default function WorksSection() {
  const ref = useScrollReveal()
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section id="works" className={styles.section} ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="My Portfolio"
          title="Selected"
          highlight="Works"
          subtitle="A collection of projects and training outputs showcasing my skills and creativity."
        />

        {GALLERY.map(({ id, category, images }) => (
          <CategoryBlock
            key={id}
            category={category}
            images={images}
            onSelect={setSelected}
          />
        ))}
      </div>

      <ImageModal image={selected} onClose={closeModal} />
    </section>
  )
}
