import { AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { photos } from '../data/photos.js'
import { sections } from '../data/sections.js'
import { activeSection, onScrollProgress } from '../lib/scroll.js'
import { useStore } from '../lib/store.js'
import Dialog from './Dialog.jsx'
import GajabMascot from './GajabMascot.jsx'
import SoundToggle from './SoundToggle.jsx'

/**
 * The chip ladder for small screens: a GAJAB button whose ring fills with scroll
 * progress, opening the full ladder with touch-sized rungs.
 */
export default function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const active = useStore(activeSection)
  const ring = useRef(null)

  useEffect(() => onScrollProgress((p) => (ring.current.style.strokeDashoffset = 1 - p)), [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    // Wait until the dialog has released the page before scrolling it.
    setTimeout(() => {
      window.location.hash = ''
      window.location.hash = id
    }, 480)
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-40 size-16 rounded-full bg-cream shadow-[0_4px_0_var(--color-ink)] active:translate-y-1 lg:hidden"
      >
        <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="none" stroke="#14100e" strokeWidth="6" />
          <circle ref={ring} cx="32" cy="32" r="29" fill="none" stroke="#f8c13b" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
        </svg>
        <GajabMascot className="gajab-icon absolute inset-0 m-auto w-11" />
      </button>

      <AnimatePresence>
        {open && (
          <Dialog label="Menu" onClose={() => setOpen(false)} origin={{ x: window.innerWidth - 48, y: window.innerHeight - 48 }} className="theme-mustard page-colours">
            <nav aria-label="Menu" className="flex min-h-full flex-col justify-between px-6 py-5">
              <ol className="relative">
                <li aria-hidden="true" className="absolute inset-y-4 left-3 w-9 border-x-4 border-ink/70" />
                {sections.map(({ id, label }) => (
                  <li key={id} className="relative">
                    <a
                      href={`#${id}`}
                      onClick={(e) => go(e, id)}
                      aria-current={active === id ? 'location' : undefined}
                      className="flex min-h-11 items-center gap-4 font-display text-2xl leading-tight aria-[current]:text-rust"
                    >
                      <img src={photos.chip} alt="" width="132" height="77" className="w-13 shrink-0" />
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
              <SoundToggle className="mt-3 self-start" />
            </nav>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  )
}
