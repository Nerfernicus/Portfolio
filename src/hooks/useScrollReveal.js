import { useEffect, useRef } from 'react'

/**
 * Observes elements with the .reveal class inside the ref'd container
 * and adds .visible when they enter the viewport.
 */
export default function useScrollReveal(rootMargin = '0px 0px -80px 0px') {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets = el.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin }
    )

    targets.forEach((t) => observer.observe(t))

    return () => observer.disconnect()
  }, [rootMargin])

  return ref
}
