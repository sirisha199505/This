import { useRef } from 'react'
import AnimatedText from '../components/AnimatedText.jsx'
import Photo from '../components/Photo.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { consciousIdeas } from '../data/content.js'
import { gsap, useMotion } from '../lib/motion.js'

/** The whole sprout grows from its root, out of the snack bag, as the page scrolls in. */
const PacketPlant = () => {
  const ref = useRef(null)
  useMotion(ref, () => {
    gsap.from('.sprout', {
      scale: 0.12,
      rotate: -5,
      transformOrigin: '52% 99%',
      ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top 95%', end: 'top 40%', scrub: 0.6 },
    })
  })
  return (
    <div ref={ref} role="img" aria-label="A green plant growing out of a paper snack bag" className="relative mx-auto aspect-[599/1040] w-[min(62vw,20rem)] lg:h-[76svh] lg:w-auto">
      <Photo name="plantBag" width={433} height={462} className="absolute bottom-0 left-[16.9%] w-[72.3%]" />
      <Photo name="plantSprout" width={599} height={630} className="sprout absolute inset-x-0 top-0 w-full" />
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
