import { Fragment, useRef } from 'react'
import { enterOnView, gsap, useMotion } from '../lib/motion.js'

/** Heading whose words tumble into place the first time it is scrolled to. */
export default function AnimatedText({ as: Tag = 'h2', children, className = '' }) {
  const ref = useRef(null)
  useMotion(ref, () =>
    enterOnView(ref.current, ref.current.children, { yPercent: 60, rotate: () => gsap.utils.random(-10, 10), stagger: 0.07 }),
  )
  return (
    <Tag ref={ref} className={className}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="inline-block">{word}</span>
        </Fragment>
      ))}
    </Tag>
  )
}
