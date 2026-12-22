import { useRef } from 'react'
import Button from '../components/Button.jsx'
import ClimbingGajab from '../components/ClimbingGajab.jsx'
import Icon from '../components/Icon.jsx'
import Photo from '../components/Photo.jsx'
import { FloatingIngredients } from '../components/Snacks.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { heroBadges } from '../data/content.js'
import { useParallax } from '../hooks/usePointer.js'

const FLOATERS = [
  ['makhana', 62, 40, 104, 60],
  ['makhana', 35, 62, 76, 40],
  ['chip', 76, 24, 84, 34],
]

/** The little hand-drawn "ta-da" strokes from the brand artwork. */
const Sparks = ({ className }) => (
  <svg viewBox="0 0 80 70" className={className} aria-hidden="true" stroke="var(--color-mustard)" strokeWidth="11" strokeLinecap="round">
    <path d="M8 58L40 8M34 62L72 38" />
  </svg>
)

const Badges = () => (
  <ul className="flex divide-x-2 divide-berry/30">
    {heroBadges.map(({ icon, lines }) => (
      <li key={icon} className="whitespace-nowrap px-4 max-[22rem]:px-2 max-[22rem]:text-sm text-center font-extrabold leading-tight first:pl-0 sm:px-7">
        <span className="mx-auto mb-1.5 grid size-14 place-items-center rounded-[1.4rem] bg-mustard/35">
          <Icon name={icon} className="size-8" />
        </span>
        {lines[0]} <br />
        {lines[1]}
      </li>
    ))}
  </ul>
)

export default function HeroSection() {
  const ref = useRef(null)
  useParallax(ref)

  return (
    <StorybookSection id="home" labelledBy="hero-title" className="overflow-hidden text-berry">
      <div ref={ref} className="relative flex min-h-svh flex-col px-5 pt-26 lg:justify-center lg:pt-22 lg:px-14 lg:pb-8">
        <svg viewBox="0 0 1440 420" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[42%] w-full lg:w-[calc(100%+13rem)]" aria-hidden="true">
          <path d="M1440 90C1290 150 1220 250 1090 300C1000 336 900 340 820 420H1440Z" fill="#fbdc92" />
          <path d="M860 420C900 300 960 120 1050 110C1130 104 1100 230 1170 260C1230 290 1230 380 1210 420Z" fill="#f8c13b" />
          <path d="M0 300C40 280 70 310 66 350C64 372 90 366 120 372C170 380 200 396 210 420H0Z" fill="#f8c13b" />
        </svg>

        <div className="relative z-10 lg:max-w-[46%]">
          <div className="relative w-fit origin-left -rotate-6">
            <h1 id="hero-title" className="shout whitespace-nowrap max-[24.5rem]:text-[min(3.6rem,calc((100vw-5.5rem)/5.25))]! text-[clamp(3.6rem,min(7.6vw,13.5svh),9rem)]">
              Healthy <br />
              Snacking, <br />
              <span className="text-rust">Thoda Hatke!</span>
            </h1>
            <svg viewBox="0 0 320 24" className="ml-[30%] mt-1 w-[62%]" aria-hidden="true">
              <path d="M6 16C90 2 220 2 314 14" fill="none" stroke="var(--color-mustard)" strokeWidth="9" strokeLinecap="round" />
            </svg>
            <Sparks className="absolute left-[78%] top-[6%] w-[15%]" />
          </div>
          <p className="mb-6 mt-5 max-w-md text-xl font-bold leading-snug">
            Discover your favourite Indian snacks with a deliciously unexpected twist.
          </p>
          <Badges />
          <div className="mt-7 flex flex-wrap gap-2 sm:gap-3">
            <Button href="#shop" className="max-sm:gap-2 max-sm:px-4 max-sm:text-base">
              Explore Our Snacks <Icon name="arrow" />
            </Button>
            <Button href="#gajab" look="mustard" className="max-sm:px-4 max-sm:text-base">Meet GAJAB</Button>
          </div>
        </div>

        <FloatingIngredients items={FLOATERS} className="max-lg:hidden" />
        <div className="relative mx-auto mt-auto w-[min(100%,34rem)] pt-10 lg:absolute lg:bottom-0 lg:right-[15%] lg:w-[min(43%,74svh)] lg:pt-0">
          {/* Only where the chip ladder, which has its own GAJAB, does not fit: phones held sideways. */}
          <ClimbingGajab title="GAJAB, an elephant in glasses and a superhero cape, climbing" className="relative z-10 -mb-[14%] ml-auto block w-[42%] lg:hidden slim:hidden" />
          <div data-depth="16">
            <Photo name="bowl" eager alt="A berry-coloured bowl piled high with seasoned makhana" width={720} height={446} className="w-full" />
          </div>
        </div>
      </div>
    </StorybookSection>
  )
}
