import React, { useEffect } from 'react'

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
      className="fixed inset-0 z-[200] bg-[rgba(3,8,18,0.92)] backdrop-blur-xl flex items-center justify-center p-6 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Image: ${image.alt}`}
    >
      {/* Close button */}
      <button
        className="absolute top-5 right-6 w-10 h-10 rounded-full bg-[#0b1829] border border-[rgba(59,130,246,0.12)] text-[#94a3b8] text-base flex items-center justify-center transition-all duration-300 hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb]"
        onClick={onClose}
        aria-label="Close image"
      >
        <span>✕</span>
      </button>

      {/* Image body */}
      <div
        className="flex flex-col items-center gap-3.5 max-w-[85vw] max-h-[85vh] animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="max-w-full max-h-[78vh] object-contain rounded-[14px] border border-[rgba(59,130,246,0.12)]"
          style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.7)' }}
        />
        <p className="text-[0.85rem] text-[#94a3b8] tracking-[0.04em]">{image.alt}</p>
      </div>
    </div>
  )
}
