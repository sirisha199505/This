import { AnimatePresence } from 'motion/react'
import { lazy, Suspense, useState } from 'react'
import AnimatedText from '../components/AnimatedText.jsx'
import Button from '../components/Button.jsx'
import Photo from '../components/Photo.jsx'
import SoundToggle from '../components/SoundToggle.jsx'
import StorybookSection from '../components/StorybookSection.jsx'

const OVERLAYS = {
  game: lazy(() => import('../components/SnackGame.jsx')),
  quiz: lazy(() => import('../components/SnackQuiz.jsx')),
}

const PlayCard = ({ title, text, photo, action, className }) => (
  <div data-reveal className={`relative overflow-hidden rounded-[2.4rem_2rem_2.8rem_1.9rem] p-7 lg:px-9 lg:py-6 ${className}`}>
    <Photo name={photo} width={360} height={360} className="absolute -bottom-10 -right-8 w-36 rounded-full lg:h-[78%] lg:max-h-[42svh] lg:w-auto" />
    <div className="relative">
      <h3 className="shout text-5xl lg:text-[min(3vw,6.5svh)]">{title}</h3>
      <p className="mb-6 mt-3 max-w-xs lg:max-w-sm lg:mb-4 lg:mt-1 text-xl font-semibold">{text}</p>
      {action}
    </div>
  </div>
)

export default function PlaySection() {
  const [open, setOpen] = useState(null)
  const Overlay = OVERLAYS[open]

  return (
    <StorybookSection id="play" labelledBy="play-title" className="px-5 pb-20 pt-10 lg:py-6 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
        <div id="play-title">
            <AnimatedText className="font-display text-[clamp(2.6rem,min(5.4vw,10svh),6rem)] leading-none text-accent">Go on, play with your food.</AnimatedText>
          </div>
    
        <SoundToggle className="bg-cream/15 px-5" />
      </div>
      <div className="mt-6 grid gap-5 lg:mt-4 lg:grid-cols-[1.35fr_1fr]">
        <PlayCard
          title="Catch the Crunch"
          text="Snacks are falling. You have a bowl. You know what to do."
          photo="roundMakhana"
          className="bg-mustard text-berry lg:row-span-2"
          action={<Button onClick={() => setOpen('game')}>Play the game</Button>}
        />
        <PlayCard
          title="What’s your snack type?"
          text="Three quick questions, one snack match."
          photo="roundJowarPuffs"
          className="bg-cream text-rust"
          action={<Button onClick={() => setOpen('quiz')}>Take the quiz</Button>}
        />
        <PlayCard
          title="Make GAJAB smile"
          text="He is hiding four little secrets."
          photo="roundChips"
          className="bg-rust text-cream"
          action={<Button look="cream" href="#gajab">Find them</Button>}
        />
      </div>
      <Suspense>
        <AnimatePresence>{Overlay && <Overlay key={open} onClose={() => setOpen(null)} />}</AnimatePresence>
      </Suspense>
    </StorybookSection>
  )
}
