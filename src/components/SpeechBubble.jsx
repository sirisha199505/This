import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'

/** Shows one line at a time, or nothing. Decorative chatter stays out of screen readers. */
export default function SpeechBubble({ text, className = '', live = false, tail = 'left' }) {
  return (
    <div className={`pointer-events-none ${className}`} role={live ? 'status' : undefined} aria-hidden={live ? undefined : true}>
      <AnimatePresence mode="wait">
        {text && (
          <m.p
            key={text}
            initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="inked relative w-max max-w-56 origin-bottom-left rounded-[1.6rem_1.3rem_1.7rem_1.2rem] bg-cream px-4 py-2 text-center text-lg font-extrabold leading-tight text-berry"
          >
            {text}
            <svg viewBox="0 0 30 24" className={`absolute -bottom-[21px] w-7 ${tail === 'left' ? 'left-8' : 'right-6 -scale-x-100'}`} aria-hidden="true">
              <path d="M4 0C6 10 4 18 0 23C12 20 22 12 25 0" fill="var(--color-cream)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
              <path d="M5 0H24" stroke="var(--color-cream)" strokeWidth="5" />
            </svg>
          </m.p>
        )}
      </AnimatePresence>
    </div>
  )
}
