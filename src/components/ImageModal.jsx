import React, { useEffect } from 'react'
import styles from './ImageModal.module.css'

export default function ImageModal({ image, onClose }) {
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
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image: ${image.alt}`}
    >
      <button className={styles.closeBtn} onClick={onClose} aria-label="Close image">
        <span>✕</span>
      </button>

      <div className={styles.body} onClick={(e) => e.stopPropagation()}>
        <img src={image.src} alt={image.alt} className={styles.img} />
        <p className={styles.caption}>{image.alt}</p>
      </div>
    </div>
  )
}
