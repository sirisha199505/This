import { useLayoutEffect, useRef } from 'react'
import * as m from 'motion/react-m'

/**
 * Every overlay on the site. Built on the native <dialog>, so the browser handles
 * focus trapping, Escape, and making the page behind inert. Closing returns focus
 * to the opener and the page never moves. Render inside <AnimatePresence>.
 * `origin` ({x, y}) is the point the overlay grows from.
 */
export default function Dialog({ label, onClose, origin, className = '', children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  const at = origin ? `${origin.x}px ${origin.y}px` : '50% 50%'
  const closed = { clipPath: `circle(0% at ${at})` }

  return (
    <m.dialog
      ref={ref}
      aria-label={label}
      initial={closed}
      animate={{ clipPath: `circle(150% at ${at})` }}
      exit={closed}
      transition={{ duration: 0.45, ease: [0.5, 0, 0.2, 1] }}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 m-0 grid size-full max-h-none max-w-none place-items-center bg-transparent"
    >
      <div className={`relative h-[90dvh] w-[92vw] overflow-y-auto overscroll-contain rounded-[2.4rem_1.8rem_2.6rem_2rem] ${className}`}>
        <div className="pointer-events-none sticky top-0 z-20 flex h-0 justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pointer-events-auto m-3 grid size-12 place-items-center rounded-full bg-cream text-ink transition-transform hover:rotate-90"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </m.dialog>
  )
}
