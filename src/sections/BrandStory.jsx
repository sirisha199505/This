import AnimatedText from '../components/AnimatedText.jsx'
import Photo from '../components/Photo.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { storyBeats } from '../data/content.js'

/** Story pages stack over each other as you scroll, using plain sticky positioning. */
export default function BrandStory() {
  return (
    <StorybookSection id="story" labelledBy="story-title" className="px-5 pb-8 pt-10 lg:pb-24 lg:px-14">
      <div id="story-title">
        <AnimatedText className="shout text-[clamp(4rem,min(10vw,17svh),9rem)] text-accent">The Hatke Story</AnimatedText>
      </div>
      <ol className="mx-auto mt-10 w-full max-w-5xl">
        {storyBeats.map(({ title, text, photo, theme }, i) => (
          <li
            key={title}
            className={`theme-${theme} page-colours sticky mb-10 max-lg:last:mb-0 grid min-h-[min(26rem,62svh)] items-center gap-4 rounded-[2.6rem_2rem_3rem_2.2rem] p-7 sm:grid-cols-[1.7fr_1fr] lg:p-12`}
            style={{ top: `${5.5 + i * 1.1}rem`, rotate: `${[-1.2, 0.9, -0.6, 1.1, 0][i]}deg` }}
          >
            <div>
              <h3 className="font-display text-[clamp(2.2rem,5vw,4.4rem)] leading-[1.02]">{title}</h3>
              <p className="mt-4 max-w-md text-xl font-semibold lg:text-2xl">{text}</p>
            </div>
            <div className="mx-auto w-40 sm:w-full sm:max-w-64">
              <Photo name={photo} width={360} height={360} className="aspect-square w-full rounded-full object-cover" />
            </div>
          </li>
        ))}
      </ol>
    </StorybookSection>
  )
}
