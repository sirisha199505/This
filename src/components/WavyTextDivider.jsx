import { useId, useRef } from 'react'
import { gsap, ScrollTrigger, useMotion } from '../lib/motion.js'

const WAVE = 'M-40 78C140 10 300 10 480 70S820 130 1000 70S1300 14 1480 78'

/** The organic top edge of a page. Given `phrases`, they run along the wave in a loop; at the crests they rise a little over the page above. */
export default function WavyTextDivider({ phrases }) {
  const ref = useRef(null)
  const id = useId()
  const line = phrases && `${phrases.join('  •  ')}  •  `

  useMotion(ref, () => {
    if (!phrases) return
    let run
    // Measured once the brand font is in, so the loop joins up exactly.
    const start = () => {
      run?.kill()
      const loop = ref.current.querySelector('textPath').getSubStringLength(0, line.length)
      run = gsap.fromTo('textPath', { attr: { startOffset: 0 } }, { attr: { startOffset: -loop }, duration: loop / 90, ease: 'none', repeat: -1, paused: !trigger.isActive })
    }
    const trigger = ScrollTrigger.create({ trigger: ref.current, onToggle: ({ isActive }) => run?.paused(!isActive) })
    let alive = true
    document.fonts.ready.then(() => alive && start())
    return () => {
      alive = false
      run?.kill()
    }
  })

  return (
    <svg ref={ref} viewBox="0 0 1440 150" className="-mb-px block w-full min-w-[760px] overflow-visible" aria-hidden="true">
      <path id={id} d={WAVE} fill="none" />
      <path d={`${WAVE}V152H-40Z`} transform="translate(0 20)" fill="var(--page)" />
      {phrases && (
        <text className="font-shout" fontSize="50" letterSpacing="3" fill="var(--divider)" dy="4" xmlSpace="preserve">
          <textPath href={`#${id}`} startOffset="0">{line + line}</textPath>
        </text>
      )}
    </svg>
  )
}
