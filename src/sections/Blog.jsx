import AnimatedText from '../components/AnimatedText.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { blogPosts } from '../data/content.js'
import { photos } from '../data/photos.js'

export default function Blog() {
  return (
    <StorybookSection id="blog" labelledBy="blog-title" className="px-5 pb-20 pt-10 lg:py-6 lg:px-14">
      <div id="blog-title">
        <AnimatedText className="shout text-[clamp(4rem,min(9vw,15svh),8rem)]">Snack reads</AnimatedText>
      </div>
      <ul className="mt-10 grid gap-4 md:gap-6 lg:mt-6 md:grid-cols-3">
        {blogPosts.map(({ title, photo, url }) => {
          const Tag = url ? 'a' : 'article'
          return (
            <li key={title} data-reveal>
              <Tag {...(url && { href: url })} className="flex h-full items-center overflow-hidden md:block rounded-[2rem_1.6rem_2.2rem_1.8rem] bg-cream">
                <img src={photos[photo]} alt="" width="360" height="360" loading="lazy" decoding="async" className="aspect-square w-[38%] shrink-0 object-cover md:aspect-[4/3] md:w-full lg:aspect-auto lg:h-[36svh]" />
                <div className="p-4 md:p-6 lg:py-4">
                  <h3 className="font-display text-xl leading-tight md:text-2xl">{title}</h3>
                  <p className="mt-1.5 font-bold md:text-lg text-rust">{url ? 'Read more' : 'Coming soon'}</p>
                </div>
              </Tag>
            </li>
          )
        })}
      </ul>
    </StorybookSection>
  )
}
