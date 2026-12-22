import { useRef } from 'react'
import AnimatedText from '../components/AnimatedText.jsx'
import Photo from '../components/Photo.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { consciousIdeas } from '../data/content.js'
import { gsap, useMotion } from '../lib/motion.js'

/** Where the plant leaves the bag, as a share of the photo's height. */
const SOIL = '53.6%'

/** The sprout grows out of its snack bag as the page scrolls: one photo, split at the soil. */
const PacketPlant = () => {
  const ref = useRef(null)
  useMotion(ref, () => {
    gsap.from('.sprout', {
      scale: 0.12,
      rotate: -5,
      transformOrigin: `45.5% ${SOIL}`,
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'top 25%', scrub: 0.8 },
    })
  })
  const photo = { name: 'plant', width: 620, height: 1025, className: 'h-full w-full' }
  return (
    <div ref={ref} className="relative mx-auto aspect-[620/1025] w-[min(62vw,20rem)] lg:h-[76svh] lg:w-auto">
      <div className="sprout absolute inset-0" style={{ clipPath: `inset(-10% -10% calc(100% - ${SOIL}) -10%)` }}>
        <Photo {...photo} />
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(${SOIL} 0 0 0)` }}>
        <Photo {...photo} alt="A green plant growing out of a snack bag" />
      </div>
    </div>
  )
}

export default function SustainabilitySection() {
  return (
    <StorybookSection id="conscious" labelledBy="conscious-title" className="px-5 pb-20 pt-10 lg:py-6 lg:px-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div id="conscious-title">
            <AnimatedText className="font-display text-[clamp(2.6rem,min(6vw,11svh),5.6rem)] leading-none text-rust">Good snacks. Good sense.</AnimatedText>
          </div>
          <ul className="mt-10 space-y-8 lg:mt-7 lg:space-y-5">
            {consciousIdeas.map(({ title, text }) => (
              <li key={title} data-reveal className="max-w-xl">
                <h3 className="shout text-4xl lg:text-5xl">{title}</h3>
                <p className="mt-1 text-xl font-semibold">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <PacketPlant />
      </div>
    </StorybookSection>
  )
}
