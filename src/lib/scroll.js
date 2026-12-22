import { sections } from '../data/sections.js'
import { createStore } from './store.js'
import { ScrollTrigger } from './motion.js'

/** Desktop screens tall enough for every page to fit; there, one page shows at a time. */
const ONE_PAGE = '(min-width: 64rem) and (min-height: 560px) and (pointer: fine)'

export const activeSection = createStore(sections[0].id)

/** Progress goes to plain callbacks, not state, so scrolling never re-renders React. */
const progressListeners = new Set()
let progress = 0

export function onScrollProgress(fn) {
  progressListeners.add(fn)
  fn(progress)
  return () => progressListeners.delete(fn)
}

/**
 * Watches the page and publishes the active section plus ladder progress (0–1).
 * Progress moves evenly from chip to chip, so GAJAB always reaches a section's
 * chip exactly when the page reaches that section, however tall sections are.
 */
export function watchScroll() {
  let stops = []

  const measure = () => {
    const max = ScrollTrigger.maxScroll(window)
    stops = sections.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return 0
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
      return Math.max(0, Math.min(el.getBoundingClientRect().top + window.scrollY - margin, max))
    })
  }

  const update = () => {
    const y = window.scrollY
    const last = stops.length - 1
    let i = stops.findLastIndex((top) => y >= top)
    i = Math.max(0, Math.min(i, last))
    const span = i < last ? stops[i + 1] - stops[i] : 0
    progress = (i + (span > 0 ? Math.min(1, Math.max(0, (y - stops[i]) / span)) : 0)) / last
    progressListeners.forEach((fn) => fn(progress))

    const line = y + window.innerHeight * 0.4
    const current = y >= stops[last] - 2 ? last : Math.max(0, stops.findLastIndex((top) => line >= top))
    activeSection.set(sections[current].id)
  }

  const trigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: update,
    onRefresh: () => {
      measure()
      update()
    },
  })
  /**
   * Scrolling itself is never touched. Once it has stopped between two pages, this
   * carries on to the nearer edge of the page the visitor was heading for. A page
   * taller than the screen (the story) scrolls freely until its end.
   */
  let restingAt = window.scrollY
  const settle = () => {
    const y = window.scrollY
    const down = y > restingAt
    restingAt = y
    if (!window.matchMedia(ONE_PAGE).matches || document.querySelector('dialog[open]')) return
    const i = stops.findLastIndex((top) => y >= top - 2)
    const [from, to] = [stops[i], stops[i + 1]]
    if (to === undefined || y - from <= 2 || to - y <= 2) return
    const tall = to - from > window.innerHeight * 1.4
    const end = tall ? to - window.innerHeight * 0.85 : from
    if (tall && y <= end + 2) return
    window.scrollTo({ top: down ? to : end })
  }
  window.addEventListener('scrollend', settle)

  measure()
  update()
  let alive = true
  document.fonts?.ready.then(() => alive && ScrollTrigger.refresh())

  return () => {
    alive = false
    window.removeEventListener('scrollend', settle)
    trigger.kill()
  }
}
