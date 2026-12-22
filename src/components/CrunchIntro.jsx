import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion, useMotion } from '../lib/motion.js'
import { playBreak, soundIsBlocked, unlockSound, wakeSpeakers } from '../lib/sound.js'
import Photo from './Photo.jsx'

const HALVES = [
  { side: -1, chip: 'chipLeft', x: 0, y: 193, width: 771, height: 748 },
  { side: 1, chip: 'chipRight', x: 745, y: 0, width: 927, height: 806 },
]
const PIXELS = { chipLeft: [964, 935], chipRight: [1159, 1008] }
const CRUMBS = Array.from({ length: 22 }, (_, i) => ({
  angle: (i / 22) * Math.PI * 2 + (i % 3) * 0.2,
  reach: 24 + ((i * 7) % 5) * 7,
  size: 0.8 + ((i * 5) % 4) * 0.6,
}))
/** How far each half shifts, as a share of its own width, so the broken edges meet as one whole chip. */
const JOINED = { chipLeft: 8, chipRight: 6.7 }

/** Overfills the screen when wide, so the photo's edges stay hidden while the halves are joined; on upright phones the chip turns diagonal to fill the height. */
const STAGE = 'absolute left-1/2 top-1/2 w-[max(112vw,199vh)] max-w-none -translate-x-1/2 -translate-y-1/2 portrait:w-[max(122svh,190vw)] portrait:-rotate-[58deg]'

/** Phones stay silent until tapped, so there the chip waits this long for a tap, then breaks by itself. */
const TAP_WAIT = 8000
const wantsTap = () => window.matchMedia('(pointer: coarse)').matches && soundIsBlocked()

/** Resolves when the photos can be painted, or after a moment so a slow network never holds the page. */
const photosReady = (images) => {
  const load = images.map((image) => image.decode())
  return Promise.race([Promise.allSettled(load), new Promise((done) => setTimeout(done, 1200))])
}

/** The Big Crunch: the chip snaps in two and flies apart while the site fades in behind it. */
export default function CrunchIntro({ onDone }) {
  const ref = useRef(null)
  const crack = useRef(null)
  const [waiting, setWaiting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion()) onDone()
  }, [onDone])

  useMotion(ref, () => {
    const vmin = Math.min(window.innerWidth, window.innerHeight) / 100
    const side = (i) => HALVES[i].side
    const upright = window.innerHeight > window.innerWidth
    const apart = (i) => side(i) * window.innerWidth * (upright ? 0.9 : 1)
    const rise = (i) => (upright ? -side(i) * window.innerHeight : 0)
    const tl = gsap.timeline({ paused: true, onComplete: onDone })
    tl.set('.intro-chip', { xPercent: (i) => -side(i) * JOINED[HALVES[i].chip] })
      .from('.intro-stage', { scale: 1.35, opacity: 0, duration: 0.4, ease: 'power3.out' })
      .add(() => {
        if (!wantsTap()) return
        tl.pause()
        setWaiting(true)
        const timer = setTimeout(() => crack.current(), TAP_WAIT)
        crack.current = () => {
          clearTimeout(timer)
          setWaiting(false)
          tl.play()
        }
      }, 0.5)
      // Bend, bend... snap.
      .to('.intro-chip', { rotate: (i) => side(i) * 2.5, y: -14, duration: 0.09, repeat: 4, yoyo: true, transformOrigin: (i) => (i ? '4% 65%' : '101% 44%') }, 0.6)
      .add(() => playBreak(), 1.05)
      .to('.intro-chip', { xPercent: 0, duration: 0.1, ease: 'power4.out' }, 1.05)
      .fromTo('.intro-stage', { x: -1.6 * vmin }, { x: 0, duration: 0.45, ease: 'elastic.out(1.4, 0.18)' }, 1.05)
      .to('.intro-crumb', {
        x: (i) => Math.cos(CRUMBS[i].angle) * CRUMBS[i].reach * vmin,
        y: (i) => Math.sin(CRUMBS[i].angle) * CRUMBS[i].reach * vmin + 26 * vmin,
        rotate: (i) => i * 90,
        opacity: 1,
        duration: 0.95,
        ease: 'power2.out',
      }, 1.05)
      .to('.intro-crumb', { opacity: 0, duration: 0.25 }, 1.75)
      .to('.intro-backdrop', { opacity: 0, duration: 0.45, ease: 'power1.inOut' }, 1.35)
      .to('.intro-chip-layer', { x: apart, y: rise, rotate: (i) => side(i) * 6, duration: 0.9, ease: 'power3.in' }, 1.3)
      .from(document.querySelectorAll('[data-intro-pop]'), { scale: 0.4, rotate: -14, duration: 0.55, ease: 'back.out(2)', stagger: 0.08 }, 1.9)

    wakeSpeakers()
    let alive = true
    photosReady(gsap.utils.toArray('.intro-chip')).then(() => alive && tl.play())
    return () => {
      alive = false
      crack.current = () => {}
    }
  })

  return (
    <div ref={ref} className="intro fixed inset-0 z-[70] overflow-hidden">
      <div className="intro-backdrop absolute inset-0 bg-mustard portrait:bg-[#5a0320]" aria-hidden="true">
        <svg viewBox="0 0 1672 941" className={STAGE}>
          <path d="M0 136C90 70 170 30 252 0H1672V786C1560 850 1450 900 1345 941H0Z" fill="#5a0320" />
        </svg>
      </div>
      <div className="intro-stage absolute inset-0" aria-hidden="true">
        {HALVES.map(({ side, chip, x, y, width, height }) => (
          <div key={side} className="intro-chip-layer absolute inset-0">
            <div className={`${STAGE} aspect-[1672/941]`}>
              <Photo
                name={chip}
                eager
                sizes="(orientation: portrait) 130vw, 70vw"
                width={PIXELS[chip][0]}
                height={PIXELS[chip][1]}
                className="intro-chip absolute max-w-none"
                style={{ left: `${x / 16.72}%`, top: `${y / 9.41}%`, width: `${width / 16.72}%`, height: `${height / 9.41}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute left-1/2 top-1/2" aria-hidden="true">
        {CRUMBS.map((c, i) => (
          <i
            key={i}
            className="intro-crumb absolute rounded-[40%_60%_55%_45%] bg-[#e8932a] opacity-0"
            style={{ width: `${c.size}vmin`, height: `${c.size * 0.8}vmin` }}
          />
        ))}
      </div>
      {waiting && (
        <button type="button" onClick={() => unlockSound().then(() => crack.current())} className="absolute inset-0 grid place-items-end justify-center pb-[10svh]">
          <span className="tap-prompt rounded-full bg-mustard px-9 py-4 font-shout text-4xl uppercase leading-none text-berry shadow-[0_5px_0_var(--color-ink)]">Tap to crack!</span>
        </button>
      )}
    </div>
  )
}
