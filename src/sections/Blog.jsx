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
      <ul className="mt-10 grid lg:mt-6 gap-6 md:grid-cols-3">
        {blogPosts.map(({ title, photo, url }) => {
          const Tag = url ? 'a' : 'article'
          return (
            <li key={title} data-reveal>
              <Tag {...(url && { href: url })} className="block h-full overflow-hidden rounded-[2rem_1.6rem_2.2rem_1.8rem] bg-cream">
                <img src={photos[photo]} alt="" width="360" height="360" loading="lazy" decoding="async" className="aspect-[4/3] w-full lg:aspect-auto lg:h-[36svh] object-cover" />
                <div className="p-6 lg:py-4">
                  <h3 className="font-display text-2xl leading-tight">{title}</h3>
                  <p className="mt-2 text-lg font-bold text-rust">{url ? 'Read more' : 'Coming soon'}</p>
                </div>
              </Tag>
            </li>
          )
        })}
      </ul>
    </StorybookSection>
  )
}
