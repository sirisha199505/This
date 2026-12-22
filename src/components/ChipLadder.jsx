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

/** Scroll indicator: GAJAB climbs a rope of chips, one chip per section. Slim on phones, full size on desktop. */
export default function ChipLadder() {
  const active = useStore(activeSection)
  const track = useRef(null)
  const climber = useRef(null)
  const line = useSpeech(gajabLines, active === 'home', { first: 3500 })

  useEffect(() => {
    const still = prefersReducedMotion()
    const setY = gsap.quickSetter(climber.current, 'y', 'px')
    return onScrollProgress((progress) => {
      setY(progress * track.current.offsetHeight)
      // He heaves himself along: two pulls for every section travelled.
      if (!still) climber.current.style.setProperty('--climb', Math.sin(progress * LAST * Math.PI * 4).toFixed(3))
    })
  }, [])

  return (
    <nav aria-label="Page sections" className="fixed bottom-24 right-6 top-38 z-40 hidden w-16 lg:block slim:bottom-27 slim:right-0.5 slim:top-31 slim:block slim:w-14">
      <div ref={track} className="relative h-full">
        <div className="absolute -inset-y-5 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-[#eeb04a] slim:w-1" />
        {/* On a tall phone the sections sit far apart, so a chip halfway keeps every step within his reach. */}
        {sections.slice(1).map(({ id }, i) => (
          <img
            key={id}
            src={photos.chip}
            alt=""
            width="132"
            height="77"
            className="absolute left-1/2 hidden w-9 -translate-x-1/2 -translate-y-1/2 slim:[@media(height>=640px)]:block"
            style={{ top: `${((i + 0.5) / LAST) * 100}%` }}
          />
        ))}
        <ol>
          {sections.map(({ id, label }, i) => (
            <li key={id} className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: `${(i / LAST) * 100}%` }}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className="group relative grid h-9 w-16 place-items-center slim:w-14">
                <img
                  src={photos.chip}
                  alt=""
                  width="132"
                  height="77"
                  className={`w-13 slim:w-9 transition-transform duration-300 ease-crunch group-hover:scale-125 ${active === id ? 'scale-[1.4]' : ''}`}
                />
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
