import { useEffect, useRef } from 'react'
import { gajabLines } from '../data/content.js'
import { photos } from '../data/photos.js'
import { sections } from '../data/sections.js'
import { useSpeech } from '../hooks/useSpeech.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import { activeSection, onScrollProgress } from '../lib/scroll.js'
import { useStore } from '../lib/store.js'
import ClimbingGajab from './ClimbingGajab.jsx'
import SpeechBubble from './SpeechBubble.jsx'

const LAST = sections.length - 1
const PHONE_CHIPS = 18

const Chip = ({ active, className, style }) => (
  <img src={photos.chip} alt="" width="132" height="77" style={style} className={`transition-transform duration-300 ease-crunch ${active ? 'scale-[1.4]' : ''} ${className}`} />
)

/** Scroll indicator: GAJAB climbs a rope of chips, one chip per section. Slim on phones, full size on desktop. */
export default function ChipLadder() {
  const active = useStore(activeSection)
  const phoneChip = Math.round((sections.findIndex(({ id }) => id === active) / LAST) * (PHONE_CHIPS - 1))
  const track = useRef(null)
  const climber = useRef(null)
  const line = useSpeech(gajabLines, active === 'home', { first: 3500 })

  useEffect(() => {
    const still = prefersReducedMotion()
    // He is small on a phone, so there he keeps climbing on the spot between scrolls too.
    const restless = !still && window.matchMedia('(pointer: coarse)').matches
    const setY = gsap.quickSetter(climber.current, 'y', 'px')
    let progress = 0
    // He heaves himself along: two pulls for every section travelled.
    const pull = () => climber.current?.style.setProperty('--climb', Math.sin(progress * LAST * Math.PI * 4 + (restless ? gsap.ticker.time * 3 : 0)).toFixed(3))
    if (restless) gsap.ticker.add(pull)
    const stop = onScrollProgress((now) => {
      progress = now
      setY(progress * track.current.offsetHeight)
      if (!still) pull()
    })
    return () => {
      stop()
      gsap.ticker.remove(pull)
    }
  }, [])

  return (
    <nav aria-label="Page sections" className="fixed bottom-24 right-6 top-38 z-40 hidden w-16 lg:block slim:bottom-27 slim:right-0.5 slim:top-31 slim:block slim:w-14">
      <div ref={track} className="relative h-full">
        <div className="absolute -inset-y-5 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-[#eeb04a] slim:w-1" />
        {/* Phones: evenly spaced steps he can reach. The section links below stay, unseen, as tap areas. */}
        {Array.from({ length: PHONE_CHIPS }, (_, i) => (
          <Chip key={i} active={i === phoneChip} className="absolute left-1/2 hidden w-9 -translate-x-1/2 -translate-y-1/2 slim:block" style={{ top: `${(i / (PHONE_CHIPS - 1)) * 100}%` }} />
        ))}
        <ol>
          {sections.map(({ id, label }, i) => (
            <li key={id} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: `${(i / LAST) * 100}%` }}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="group relative grid h-9 w-16 place-items-center slim:w-14">
                <Chip active={active === id} className="w-13 group-hover:scale-125 slim:invisible" />
                <span className="pointer-events-none absolute right-full z-10 mr-3 w-max translate-x-2 rounded-full bg-berry px-4 py-1 font-extrabold text-cream opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <div ref={climber} className="pointer-events-none absolute right-1/2 top-0 w-32 xl:w-38 slim:right-2.5 slim:w-18">
          {/* Lifted so his hands, not the top of his head, are level with the chip: his feet stay on screen at the last one. */}
          <div className="relative -translate-y-[45%]">
            <ClimbingGajab />
            <SpeechBubble text={line} tail="right" className="absolute bottom-[58%] right-[78%] w-max max-lg:hidden" />
          </div>
        </div>
      </div>
    </nav>
  )
}
