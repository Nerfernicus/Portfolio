import React, { useCallback, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import ImageModal from '../components/ImageModal'
import { ojtInfo, ojtStory, ojtPhotos } from '../data/ojt'

function SectionHeader({ eyebrow, title, highlight }) {
  return (
    <div className="text-center mb-14">
      {eyebrow && (
        <p className="inline-flex items-center justify-center gap-3.5 text-[0.73rem] font-bold tracking-[0.18em] uppercase text-[#60a5fa] mb-4">
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
          {eyebrow}
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
        </p>
      )}
      <h2
        className="font-bold text-[#eef2ff] tracking-tight"
        style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.85rem, 4vw, 3.1rem)' }}
      >
        {title}{' '}
        {highlight && (
          <span style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #c2620a 60%, #a84f08 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {highlight}
          </span>
        )}
      </h2>
    </div>
  )
}

function Label({ children, tone = 'amber' }) {
  const bar = tone === 'amber'
    ? 'linear-gradient(to bottom, #f59e0b, #c2620a)'
    : 'linear-gradient(to bottom, rgba(96,165,250,0.8), rgba(37,99,235,0.4))'
  return (
    <div className="flex items-center gap-2.5 mb-6">
      <span className="block w-[3px] h-4 rounded-full" style={{ background: bar }} />
      <h3 className={`text-[0.72rem] uppercase tracking-[0.18em] font-bold ${tone === 'amber' ? 'text-[#f59e0b]' : 'text-[#4b5e7e]'}`}>
        {children}
      </h3>
    </div>
  )
}

function CameraIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </svg>
  )
}

/* Carousel styles live here so nothing else in the project needs editing.
   Pausing is pure CSS (:hover) — no React re-renders while it scrolls. */
const CAROUSEL_CSS = `
  @keyframes ojtMarquee {
    from { transform: translate3d(0, 0, 0); }
    to   { transform: translate3d(-50%, 0, 0); }
  }
  .ojt-track {
    animation: ojtMarquee var(--ojt-duration, 70s) linear infinite;
    will-change: transform;
    backface-visibility: hidden;
  }
  .ojt-carousel:hover .ojt-track,
  .ojt-carousel:focus-within .ojt-track { animation-play-state: paused; }
  .ojt-card { contain: layout paint; }
  @media (prefers-reduced-motion: reduce) {
    .ojt-viewport { overflow-x: auto !important; }
    .ojt-track { animation: none; }
  }
`

function PhotoCard({ photo, index, onOpen, hidden }) {
  return (
    <figure
      className="ojt-card m-0 mr-5 shrink-0 rounded-[16px] overflow-hidden border border-[rgba(59,130,246,0.12)] bg-[#0b1829]"
      style={{ width: 'min(320px, 70vw)' }}
      aria-hidden={hidden || undefined}
    >
      {photo.src ? (
        <button
          type="button"
          className="block w-full aspect-[16/10] overflow-hidden bg-[#040b18] cursor-zoom-in"
          onClick={() => onOpen({ src: photo.src, alt: photo.caption })}
          tabIndex={hidden ? -1 : 0}
          aria-label={`Enlarge: ${photo.caption}`}
        >
          <img src={photo.src} alt={hidden ? '' : photo.caption} loading="lazy" decoding="async" draggable="false" className="w-full h-full object-cover" />
        </button>
      ) : (
        <div className="w-full aspect-[16/10] flex flex-col items-center justify-center gap-2.5 text-[#4b5e7e] bg-[#0a1626] border-b border-dashed border-[rgba(59,130,246,0.18)]">
          <CameraIcon />
          <span className="text-[0.7rem] uppercase tracking-[0.18em] font-bold">Photo {index + 1}</span>
        </div>
      )}
      <figcaption className="px-4 py-3 text-[0.85rem] text-[#94a3b8] flex items-center gap-2.5">
        <span className="text-[0.68rem] font-bold text-[#f59e0b] tracking-[0.1em]">{String(index + 1).padStart(2, '0')}</span>
        {photo.caption}
      </figcaption>
    </figure>
  )
}

function PhotoCarousel({ onOpen }) {
  const duration = `${ojtPhotos.length * 7}s`

  return (
    <div
      className="ojt-carousel relative rounded-[20px] overflow-hidden border border-[rgba(59,130,246,0.12)] bg-[#07111f]"
      role="region"
      aria-roledescription="carousel"
      aria-label="OJT photo documentation"
    >
      <style>{CAROUSEL_CSS}</style>

      {/* Edge fades (kept inside the container, not the full screen) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 max-md:w-8 z-10" style={{ background: 'linear-gradient(90deg, #07111f, rgba(7,17,31,0))' }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 max-md:w-8 z-10" style={{ background: 'linear-gradient(270deg, #07111f, rgba(7,17,31,0))' }} aria-hidden="true" />

      <div className="ojt-viewport overflow-hidden py-5 pl-5">
        <div className="ojt-track flex w-max" style={{ '--ojt-duration': duration }}>
          {ojtPhotos.map((p, i) => (
            <PhotoCard key={`a-${i}`} photo={p} index={i} onOpen={onOpen} />
          ))}
          {/* duplicate set → seamless loop */}
          {ojtPhotos.map((p, i) => (
            <PhotoCard key={`b-${i}`} photo={p} index={i} onOpen={onOpen} hidden />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function OJTSection() {
  const ref = useScrollReveal()
  const [modalImage, setModalImage] = useState(null)
  const closeModal = useCallback(() => setModalImage(null), [])

  const overview = [
    ['Company', ojtInfo.company],
    ['Department', ojtInfo.department],
    ['Role', ojtInfo.role],
    ['Duration', `${ojtInfo.period} (${ojtInfo.duration})`],
    ['Location', ojtInfo.location],
  ]

  return (
    <section id="ojt" className="relative overflow-hidden bg-[#07111f]" style={{ padding: '88px 0' }} ref={ref}>
      {/* Top separator */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-40"
        style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }}
      />
      {/* Ambient glows */}
      <div
        className="absolute pointer-events-none rounded-full hidden md:block"
        style={{ top: '6%', right: -160, width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute pointer-events-none rounded-full hidden md:block"
        style={{ bottom: '4%', left: -160, width: 460, height: 460, background: 'radial-gradient(circle, rgba(194,98,10,0.07) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1140px] mx-auto px-8 max-md:px-5 max-[480px]:px-4 relative z-10">
        <SectionHeader eyebrow="On-the-Job Training" title="My OJT" highlight="Experience" />

        {/* Built like About: story card left, overview right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
          <div
            className="relative rounded-[24px] overflow-hidden border border-[rgba(59,130,246,0.12)] p-9 max-[480px]:p-6 transition-all duration-300 hover:border-[rgba(194,98,10,0.35)] group"
            style={{ background: 'linear-gradient(145deg, #08131f 0%, #0b1829 100%)', boxShadow: '0 24px 60px rgba(0,0,0,0.35)' }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: 'linear-gradient(90deg, transparent, #d97706 40%, transparent)' }}
            />
            <div
              className="absolute -top-10 -right-10 w-[160px] h-[160px] pointer-events-none opacity-60"
              style={{ background: 'radial-gradient(circle, rgba(194,98,10,0.1) 0%, transparent 70%)' }}
            />
            <div
              className="absolute -bottom-10 -left-10 w-[140px] h-[140px] pointer-events-none opacity-50"
              style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)' }}
            />

            <div className="relative">
              <div className="flex items-center gap-2.5 mb-6">
                <span className="block w-[3px] h-4 rounded-full" style={{ background: 'linear-gradient(to bottom, #f59e0b, #c2620a)' }} />
                <p className="text-[0.72rem] uppercase tracking-[0.18em] text-[#f59e0b] font-bold">My OJT Story</p>
              </div>
              {ojtStory.map((p, i) => (
                <p key={i} className="text-[#94a3b8] text-[0.935rem] leading-[1.85] mb-4 last:mb-0">{p}</p>
              ))}
            </div>
          </div>

          <div className="md:border-l md:border-[rgba(59,130,246,0.15)] md:pl-10 w-full max-[900px]:border-l-0 max-[900px]:border-t max-[900px]:border-[rgba(59,130,246,0.12)] max-[900px]:pt-10 max-[480px]:pt-8">
            <Label tone="blue">OJT Overview</Label>
            <dl className="flex flex-col">
              {overview.map(([label, value]) => (
                <div key={label} className="py-3.5 border-b border-[rgba(59,130,246,0.12)] first:pt-0 last:border-b-0 last:pb-0">
                  <dt className="text-[0.68rem] uppercase tracking-[0.14em] font-bold text-[#4b5e7e] mb-1">{label}</dt>
                  <dd className="text-[0.95rem] text-[#eef2ff] leading-[1.6]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Photo documentation */}
        <Label>Photo Documentation</Label>
        <PhotoCarousel onOpen={setModalImage} />
      </div>

      <ImageModal image={modalImage} onClose={closeModal} />
    </section>
  )
}