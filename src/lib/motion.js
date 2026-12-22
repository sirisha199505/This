import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, useGSAP)

const MEDIA = {
  motionOk: '(prefers-reduced-motion: no-preference)',
  desktop: '(min-width: 64rem) and (pointer: fine)',
}

export const prefersReducedMotion = () => !window.matchMedia(MEDIA.motionOk).matches

/**
 * Run GSAP code scoped to `ref`, only when the visitor accepts motion.
 * Every tween and ScrollTrigger made inside is reverted on unmount.
 */
export function useMotion(ref, animate) {
  useGSAP(
    () => {
      gsap.matchMedia(ref).add(MEDIA, ({ conditions }) => {
        if (conditions.motionOk) return animate({ desktop: conditions.desktop })
      })
    },
    { scope: ref },
  )
}

/**
 * Plays an entrance the first time `el` scrolls into view. Uses an observer rather
 * than a ScrollTrigger: dozens of these cost nothing to set up or to scroll past.
 */
export function enterOnView(el, targets, from) {
  let tween
  el.style.opacity = 0
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      el.style.opacity = ''
      // Created only now, so page load never pays for animations further down.
      tween = gsap.from(targets, { opacity: 0, duration: 0.7, ease: 'back.out(1.6)', ...from })
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  observer.observe(el)
  return () => {
    observer.disconnect()
    tween?.revert()
    el.style.opacity = ''
  }
}

export { gsap, ScrollTrigger, useGSAP }
