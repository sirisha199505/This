import { useCallback, useEffect, useRef, useState } from 'react'
import AnimatedText from '../components/AnimatedText.jsx'
import Button from '../components/Button.jsx'
import GajabMascot from '../components/GajabMascot.jsx'
import SpeechBubble from '../components/SpeechBubble.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { gajabTricks } from '../data/content.js'
import { useEyeFollow } from '../hooks/usePointer.js'
import { playGajab, unlockSound } from '../lib/sound.js'

const tricks = Object.keys(gajabTricks)
const buttons = tricks.filter((t) => gajabTricks[t].label)
const secrets = tricks.filter((t) => gajabTricks[t].secret)

/** GAJAB on stage: tap parts of him, use the buttons, or press him repeatedly by keyboard. */
function GajabStage() {
  const svg = useRef(null)
  const [trick, setTrick] = useState(null)
  const [found, setFound] = useState([])
  const keyboardTurn = useRef(0)
  useEyeFollow(svg)

  useEffect(() => {
    if (!trick) return
    const timer = setTimeout(() => setTrick(null), 2200)
    return () => clearTimeout(timer)
  }, [trick])

  const perform = useCallback((name) => {
    setTrick(name)
    unlockSound().then(() => playGajab(name)) // the first tap on a phone is also what allows sound
    if (gajabTricks[name].secret) setFound((f) => (f.includes(name) ? f : [...f, name]))
  }, [])

  const tap = (e) => {
    // detail is 0 for keyboard presses, which have no position: cycle through everything.
    if (e.detail === 0) return perform(tricks[keyboardTurn.current++ % tricks.length])
    perform(e.target.closest('[data-part]')?.dataset.part ?? 'wave')
  }

  const current = gajabTricks[trick]
  return (
    <div className="relative flex flex-col items-center rounded-[2.2rem_1.8rem_2.6rem_2rem] bg-rust px-4 pb-6 lg:pb-4 pt-20 text-cream lg:pt-14 lg:row-span-2">
      <SpeechBubble text={current?.line} live className="absolute left-1/2 top-4 z-10 w-max max-lg:-translate-x-1/2" />
      <button type="button" onClick={tap} aria-label="Play with GAJAB" className="w-[min(82%,25rem)] lg:w-[36svh]">
        <GajabMascot svgRef={svg} pose={current?.pose} className={trick ? `is-${trick}` : ''} />
      </button>
      <div className="mt-6 flex flex-wrap lg:mt-3 justify-center gap-3">
        {buttons.map((name) => (
          <Button key={name} look="mustard" onClick={() => perform(name)}>{gajabTricks[name].label}</Button>
        ))}
      </div>
      <p className="mt-5 text-center lg:mt-3 text-lg font-bold">
        {found.length === secrets.length ? 'You found every secret. GAJAB is smiling!' : `Tap around him to find his secrets: ${found.length} of ${secrets.length}`}
      </p>
    </div>
  )
}

const Panel = ({ className = '', children }) => (
  <div data-reveal className={`flex flex-col justify-center rounded-[2rem_2.4rem_1.8rem_2.2rem] p-7 lg:p-9 ${className}`}>
    {children}
  </div>
)

export default function MeetGajab() {
  return (
    <StorybookSection id="gajab" labelledBy="gajab-title" className="px-5 pb-20 pt-10 lg:py-6 lg:px-14">
      <div id="gajab-title">
        <AnimatedText className="font-display text-[clamp(2.6rem,min(4.5vw,9svh),5.6rem)] leading-none">
          Meet GAJAB. Not Your Ordinary Elephant.
        </AnimatedText>
      </div>
      <div className="mt-10 grid gap-5 lg:mt-6 lg:grid-cols-[1.25fr_1fr]">
        <GajabStage />
        <Panel className="bg-cream text-berry">
          <h3 className="shout text-5xl text-rust lg:text-6xl">Gaj + Gajab</h3>
          <p className="mt-3 text-xl font-semibold">Gaj means elephant. Gajab means wonderful. Put them together and you get one wonderful elephant.</p>
        </Panel>
        <Panel className="bg-berry text-cream">
          <h3 className="shout text-5xl text-mustard lg:text-6xl">His mission</h3>
          <p className="mt-3 text-xl font-semibold">Glasses on, cape on. GAJAB is here to rescue snack time from boring.</p>
        </Panel>
      </div>
    </StorybookSection>
  )
}
