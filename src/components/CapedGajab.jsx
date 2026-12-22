import { useRef } from 'react'
import { gsap, useMotion } from '../lib/motion.js'
import Photo from './Photo.jsx'

/** The cape's place in the full picture, in picture pixels, with room to billow above and below. */
const PICTURE = { width: 1101, height: 857 }
const CAPE = { left: 300, width: 320, height: 480 }
const ROOM = 60
const STRIP = 2

/** How far each strip of cloth lifts: still at his neck, widest at the tips, the wave running outwards. */
const lift = (x, time) => {
  const loose = Math.max(0, 1 - x / 295)
  return loose ** 1.3 * (40 * Math.sin(time * 4.2 - loose * 4.6) + 11 * Math.sin(time * 6.7 - loose * 8))
}

const share = (part, whole) => `${(part / whole) * 100}%`

/** GAJAB on his bowl of trail mix, cape flying. The still cape shows until, or unless, motion takes over. */
export default function CapedGajab({ className = '' }) {
  const ref = useRef(null)

  useMotion(ref, () => {
    const canvas = ref.current.querySelector('canvas')
    const cloth = ref.current.querySelector('.cape')
    const ctx = canvas.getContext('2d')

    const wave = (time) => {
      if (!cloth.complete || !cloth.naturalWidth) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let x = 0; x < CAPE.width; x += STRIP) {
        // Each strip is drawn a touch wide so neighbours overlap instead of showing a hairline.
        ctx.drawImage(cloth, x, 0, STRIP + 1, CAPE.height, x, ROOM + lift(x, time), STRIP + 1, CAPE.height)
      }
      cloth.style.opacity = 0
    }

    const observer = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(wave)
      if (entry.isIntersecting) gsap.ticker.add(wave)
    })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      gsap.ticker.remove(wave)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      cloth.style.opacity = ''
    }
  })

  const left = share(CAPE.left, PICTURE.width)
  const width = share(CAPE.width, PICTURE.width)
  return (
    <div
      ref={ref}
      role="img"
      aria-label="GAJAB standing hands on hips on a bowl heaped with trail mix, his cape flying"
      className={`relative aspect-[1101/857] ${className}`}
    >
      <canvas
        width={CAPE.width}
        height={CAPE.height + ROOM * 2}
        className="absolute max-w-none"
        style={{ left, width, top: share(-ROOM, PICTURE.height), height: share(CAPE.height + ROOM * 2, PICTURE.height) }}
      />
      <Photo name="gajabCape" width={CAPE.width} height={CAPE.height} className="cape absolute top-0 max-w-none" style={{ left, width }} />
      <Photo name="gajabBowl" width={PICTURE.width} height={PICTURE.height} className="absolute inset-0 size-full" />
    </div>
  )
}
