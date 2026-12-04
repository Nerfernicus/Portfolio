import React, { useCallback, useEffect, useRef, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import ImageModal from '../components/ImageModal'
import { ojtInfo, ojtStats, ojtSkills, ojtWeeks, ojtPhotos } from '../data/ojt'

function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="text-center mb-12">
      {eyebrow && (
        <p className="inline-flex items-center justify-center gap-3.5 text-[0.73rem] font-bold tracking-[0.18em] uppercase text-[#60a5fa] mb-4">
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
          {eyebrow}
          <span className="block w-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, #d97706, transparent)' }} />
        </p>
      )}
      <h2
        className="font-bold text-[#eef2ff] tracking-tight mb-4"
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
      {subtitle && (
        <p className="text-[#94a3b8] max-w-[620px] mx-auto text-base leading-[1.85]">{subtitle}</p>
      )}
    </div>
  )
}

function SubLabel({ children, tone = 'amber' }) {
  const bar = tone === 'amber'
    ? 'linear-gradient(to bottom, #f59e0b, #c2620a)'
    : 'linear-gradient(to bottom, rgba(96,165,250,0.8), rgba(37,99,235,0.4))'
  return (
    <div className="flex items-center gap-2.5 mb-6">
      <span className="block w-[3px] h-4 rounded-full" style={{ background: bar }} />
      <h3 className={`text-[0.72rem] uppercase tracking-[0.18em] font-bold ${tone === 'amber' ? 'text-[#f59e0b]' : 'text-[#60a5fa]'}`}>
        {children}
      </h3>
    </div>
  )
}

function CameraIcon() {
  return (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </svg>
  )
}

function PhotoCarousel({ onOpen }) {
  const trackRef = useRef(null)
  const [active, setActive] = useState(0)

  const goTo = useCallback((index) => {
    const track = trackRef.current
    if (!track) return
    const i = Math.max(0, Math.min(ojtPhotos.length - 1, index))
    const slide = track.children[i]
    if (slide) {
      track.scrollTo({
        left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
        behavior: 'smooth',
      })
    }
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2
        let best = 0
        let bestDist = Infinity
        Array.from(track.children).forEach((child, i) => {
          const dist = Math.abs(child.offsetLeft + child.clientWidth / 2 - center)
          if (dist < bestDist) { bestDist = dist; best = i }
        })
        setActive(best)
      })
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1) }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(active - 1) }
  }

  const navBtn = 'absolute top-[42%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#0b1829] border border-[rgba(59,130,246,0.12)] text-[#94a3b8] text-xl flex items-center justify-center transition-all duration-300 hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb] disabled:opacity-30 disabled:pointer-events-none max-md:hidden'

  return (
    <div>
      <div
        className="relative outline-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="OJT photo documentation"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <button type="button" className={`${navBtn} left-2`} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous photo">‹</button>
        <button type="button" className={`${navBtn} right-2`} onClick={() => goTo(active + 1)} disabled={active === ojtPhotos.length - 1} aria-label="Next photo">›</button>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ paddingInline: 'calc(50% - min(230px, 39vw))', WebkitOverflowScrolling: 'touch' }}
        >
          {ojtPhotos.map((photo, i) => {
            const isActive = i === active
            return (
              <figure
                key={i}
                className={`m-0 shrink-0 snap-center rounded-[16px] overflow-hidden border bg-[#0b1829] transition-all duration-500 ${
                  isActive
                    ? 'border-[rgba(194,98,10,0.45)] opacity-100 scale-100 shadow-[0_24px_56px_rgba(0,0,0,0.5)]'
                    : 'border-[rgba(59,130,246,0.12)] opacity-55 scale-[0.94]'
                }`}
                style={{ width: 'min(460px, 78vw)' }}
                aria-label={`Photo ${i + 1} of ${ojtPhotos.length}`}
              >
                {photo.src ? (
                  <button
                    type="button"
                    className="block w-full aspect-[16/10] overflow-hidden bg-[#040b18] cursor-zoom-in"
                    onClick={() => onOpen({ src: photo.src, alt: photo.caption })}
                    aria-label={`Enlarge: ${photo.caption}`}
                  >
                    <img src={photo.src} alt={photo.caption} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ) : (
                  <div
                    className="w-full aspect-[16/10] flex flex-col items-center justify-center gap-2.5 text-[#4b5e7e] border-b border-dashed border-[rgba(59,130,246,0.18)]"
                    style={{ background: 'repeating-linear-gradient(45deg, #07111f 0 14px, #0a1626 14px 28px)' }}
                  >
                    <CameraIcon />
                    <span className="text-[0.72rem] uppercase tracking-[0.18em] font-bold">Photo {i + 1}</span>
                  </div>
                )}
                <figcaption className="px-5 py-4 text-[0.9rem] text-[#94a3b8] flex items-center gap-2.5">
                  <span className="text-[0.7rem] font-bold text-[#f59e0b] tracking-[0.1em]">{String(i + 1).padStart(2, '0')}</span>
                  {photo.caption}
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-5">
        {ojtPhotos.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to photo ${i + 1}`}
            aria-current={i === active}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === active ? 'w-7 bg-[#d97706]' : 'w-2 bg-[rgba(59,130,246,0.25)] hover:bg-[rgba(59,130,246,0.5)]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

function WeekItem({ week, open, onToggle }) {
  return (
    <li className="relative pl-8 max-[480px]:pl-6">
      {/* timeline dot */}
      <span
        className={`absolute left-0 top-[22px] w-[11px] h-[11px] -translate-x-1/2 rounded-full border-2 transition-all duration-300 ${
          open ? 'bg-[#f59e0b] border-[#f59e0b] shadow-[0_0_12px_rgba(245,158,11,0.6)]' : 'bg-[#040b18] border-[#d97706]'
        }`}
        aria-hidden="true"
      />
      <div
        className={`rounded-[14px] border bg-[#0b1829] transition-colors duration-300 ${
          open ? 'border-[rgba(194,98,10,0.4)]' : 'border-[rgba(59,130,246,0.12)] hover:border-[rgba(59,130,246,0.38)]'
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="w-full flex items-center gap-4 px-5 py-4 text-left max-[480px]:px-4 max-[480px]:gap-3"
        >
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#f59e0b] whitespace-nowrap">
            Week {week.week}
          </span>
          <span className="flex-1 text-[0.98rem] font-semibold text-[#eef2ff]" style={{ fontFamily: 'var(--font-display)' }}>
            {week.title}
          </span>
          <span className="text-[0.75rem] text-[#4b5e7e] whitespace-nowrap max-[600px]:hidden">{week.range}</span>
          <span className={`text-[#94a3b8] text-lg leading-none transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
        </button>

        <div className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <p className="hidden max-[600px]:block px-5 max-[480px]:px-4 -mt-1 mb-2 text-[0.75rem] text-[#4b5e7e]">{week.range}</p>
            <ul className="px-5 pb-5 max-[480px]:px-4 flex flex-col gap-2.5">
              {week.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-[0.875rem] text-[#94a3b8] leading-[1.75]">
                  <span className="mt-[11px] block w-1.5 h-1.5 rounded-full bg-[#d97706] shrink-0" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function OJTSection() {
  const ref = useScrollReveal()
  const [openWeek, setOpenWeek] = useState(0)
  const [modalImage, setModalImage] = useState(null)
  const closeModal = useCallback(() => setModalImage(null), [])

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
        <SectionHeader
          eyebrow="On-the-Job Training"
          title="My OJT"
          highlight="Experience"
          subtitle={ojtInfo.intro}
        />

        {/* Info chips */}
        <ul className="flex flex-wrap justify-center gap-2.5 mb-10">
          {[
            ['Company', ojtInfo.company],
            ['Department', ojtInfo.department],
            ['Role', ojtInfo.role],
            ['Duration', ojtInfo.period],
            ['Location', ojtInfo.location],
          ].map(([label, value]) => (
            <li
              key={label}
              className="text-[0.8rem] px-4 py-2 rounded-full border border-[rgba(59,130,246,0.12)] bg-[#0b1829] text-[#eef2ff]"
            >
              <span className="text-[#4b5e7e] mr-2 uppercase text-[0.66rem] tracking-[0.12em] font-bold">{label}</span>
              {value}
            </li>
          ))}
        </ul>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-16 max-[720px]:grid-cols-2">
          {ojtStats.map((s) => (
            <div
              key={s.label}
              className="rounded-[14px] border border-[rgba(59,130,246,0.12)] bg-[#0b1829] py-6 px-4 text-center transition-colors duration-300 hover:border-[rgba(194,98,10,0.35)]"
            >
              <strong
                className="block text-[2rem] leading-none mb-2"
                style={{
                  fontFamily: 'var(--font-display)',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #c2620a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {s.value}
              </strong>
              <span className="text-[0.78rem] text-[#94a3b8] tracking-[0.04em]">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Skills */}
        <SubLabel>What I Worked On</SubLabel>
        <div className="grid grid-cols-3 gap-5 mb-16 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          {ojtSkills.map((group) => (
            <article
              key={group.title}
              className="group relative rounded-[16px] border border-[rgba(59,130,246,0.12)] p-6 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[rgba(194,98,10,0.35)]"
              style={{ background: 'linear-gradient(145deg, #08131f 0%, #0b1829 100%)' }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #d97706 40%, transparent)' }}
              />
              <h4 className="text-[1.02rem] font-bold text-[#eef2ff] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {group.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.86rem] text-[#94a3b8] leading-[1.6]">
                    <span className="mt-[9px] block w-1 h-1 rounded-full bg-[#d97706] shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Photo documentation */}
        <SubLabel tone="blue">Photo Documentation</SubLabel>
        <div className="mb-16 -mx-8 max-md:-mx-5 max-[480px]:-mx-4">
          <PhotoCarousel onOpen={setModalImage} />
        </div>

        {/* Weekly timeline */}
        <SubLabel>Weekly Progress</SubLabel>
        <ol
          className="relative flex flex-col gap-3 ml-[5px] list-none p-0 border-l"
          style={{ borderImage: 'linear-gradient(to bottom, rgba(217,119,6,0.6), rgba(59,130,246,0.2)) 1' }}
        >
          {ojtWeeks.map((w, i) => (
            <WeekItem key={w.week} week={w} open={openWeek === i} onToggle={() => setOpenWeek(openWeek === i ? -1 : i)} />
          ))}
        </ol>
      </div>

      <ImageModal image={modalImage} onClose={closeModal} />
    </section>
  )
}
