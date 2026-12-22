import { useStore } from '../lib/store.js'
import { soundOn, toggleSound } from '../lib/sound.js'

export default function SoundToggle({ className = '' }) {
  const on = useStore(soundOn)
  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={on}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-bold ${className}`}
    >
      <svg viewBox="0 0 32 24" className="w-7" aria-hidden="true">
        <path d="M3 9H8L15 3V21L8 15H3Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d={on ? 'M20 8C22 10 22 14 20 16M25 5C29 9 29 15 25 19' : 'M20 8L28 16M28 8L20 16'} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      Crunch mode {on ? 'on' : 'off'}
    </button>
  )
}
