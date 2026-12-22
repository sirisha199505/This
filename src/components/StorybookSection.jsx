import { useRef } from 'react'
import { phrases } from '../data/content.js'
import { getSection } from '../data/sections.js'
import { useInView } from '../hooks/useInView.js'
import { enterOnView, gsap, useMotion } from '../lib/motion.js'
import WavyTextDivider from './WavyTextDivider.jsx'

/**
 * One page of the storybook. The page above shows behind it while it swings down
 * flat, like turning a page on a wall calendar. Native scrolling is never touched.
 * Also reveals any [data-reveal] child and pauses decoration while off screen.
 */
export default function StorybookSection({ id, as: Tag = 'section', labelledBy, className = '', children }) {
  const { theme, previous, next, banner } = getSection(id)
  const previousTheme = previous?.theme
  // The page above the running banner is a little shorter, so the banner peeks in below it.
  const height = next?.banner ? 'lg:min-h-[calc(100svh-4.8rem-9vw)]' : 'lg:min-h-[calc(100svh-4.8rem)]'
  const ref = useRef(null)
  const active = useInView(ref, '10% 0px')

  useMotion(ref, ({ desktop }) => {
    if (previousTheme) {
      gsap.from('[data-sheet]', {
        rotateX: desktop ? -16 : -9, // pages are longer on phones, so they need less tilt
        transformPerspective: 1600,
        transformOrigin: '50% 0%',
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top 45%', scrub: true },
      })
    }
    const stops = gsap.utils.toArray('[data-reveal]').map((el) => enterOnView(el, el, { y: 46, rotate: 1.5 }))
    return () => stops.forEach((stop) => stop())
  })

  return (
    <Tag
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      data-active={active}
      className={`storybook relative overflow-x-clip theme-${previousTheme ?? theme}`}
      style={{ backgroundColor: 'var(--page)' }}
    >
      <div data-sheet className="relative" style={{ '--divider': previousTheme && 'var(--text)' }}>
        <div className={`theme-${theme}`}>
          {previousTheme && <WavyTextDivider phrases={banner && phrases} />}
          <div className={`page-colours relative lg:flex lg:flex-col lg:justify-center lg:pr-52 slim:pr-17 ${height} ${className}`}>{children}</div>
        </div>
      </div>
    </Tag>
  )
}
