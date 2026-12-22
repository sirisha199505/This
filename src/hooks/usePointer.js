import { gsap, useMotion } from '../lib/motion.js'

/** Desktop only: children with data-depth drift with the mouse, nearer layers further. */
export function useParallax(ref) {
  useMotion(ref, ({ desktop }) => {
    if (!desktop) return
    const layers = gsap.utils.toArray('[data-depth]', ref.current).map((el) => ({
      depth: Number(el.dataset.depth),
      x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
    }))
    const move = (e) => {
      const dx = e.clientX / window.innerWidth - 0.5
      const dy = e.clientY / window.innerHeight - 0.5
      layers.forEach((l) => {
        l.x(dx * l.depth)
        l.y(dy * l.depth)
      })
    }
    const el = ref.current
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  })
}

/** Desktop only: GAJAB's pupils follow the mouse. Moves the SVG pupils directly. */
export function useEyeFollow(svgRef) {
  useMotion(svgRef, ({ desktop }) => {
    if (!desktop) return
    const x = gsap.quickTo('.gj-pupil', 'x', { duration: 0.35, ease: 'power2' })
    const y = gsap.quickTo('.gj-pupil', 'y', { duration: 0.35, ease: 'power2' })
    const visible = { now: false }
    const observer = new IntersectionObserver(([e]) => (visible.now = e.isIntersecting))
    observer.observe(svgRef.current)
    const look = (e) => {
      if (!visible.now) return
      const box = svgRef.current.getBoundingClientRect()
      const dx = e.clientX - (box.left + box.width / 2)
      const dy = e.clientY - (box.top + box.height * 0.3)
      const far = Math.hypot(dx, dy) || 1
      const pull = Math.min(1, far / 200)
      // At rest he already looks inward, so the travel is kept small and inside the eye.
      x((dx / far) * pull * 4)
      y((dy / far) * pull * 7)
    }
    window.addEventListener('pointermove', look, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', look)
    }
  })
}
