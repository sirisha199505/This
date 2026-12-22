import AnimatedText from '../components/AnimatedText.jsx'
import Photo from '../components/Photo.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { FloatingIngredients } from '../components/Snacks.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { categories } from '../data/products.js'
import { openProduct } from '../lib/selection.js'

/** A swipeable shelf on phones, a proper layout from tablets up. */
const SHELF = 'no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-[16vw] pb-10 pt-14 sm:grid sm:overflow-visible sm:px-0 lg:pb-0 lg:pt-10'
const SLOT = 'w-[58vw] shrink-0 snap-center sm:w-auto'

const Heading = ({ category, id, className = '' }) => (
  <div className={className}>
    <div id={id}>
      <AnimatedText className="shout text-[clamp(4.2rem,min(10vw,17svh),10rem)] text-accent">{category.name}</AnimatedText>
    </div>
    <p className="mt-3 max-w-md text-xl font-bold lg:text-2xl">{category.tagline}</p>
  </div>
)

const ShotsWorld = ({ category, titleId }) => (
  <>
    <FloatingIngredients items={[['makhana', 66, 5, 90], ['makhana', 80, 11, 60], ['makhana', 1, 50, 54], ['almond', 80, 90, 56]]} className="max-lg:hidden" />
    <Heading category={category} id={titleId} />
    <div className={`${SHELF} sm:grid-cols-3 lg:gap-12 lg:[--card:27svh]`}>
      {category.products.map((p, i) => (
        <div key={p.id} data-reveal className={`${SLOT} ${['', 'sm:mt-10 lg:mt-[3svh]', 'sm:-mt-10 lg:-mt-[5svh]'][i]}`}>
          <ProductCard product={p} look={category.pack} onShowMore={openProduct} />
        </div>
      ))}
    </div>
  </>
)

const ChipsWorld = ({ category, titleId }) => (
  <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
    <Heading category={category} id={titleId} />
    <div className="relative grid place-items-center py-14">
      <Photo name="chipSnap" alt="A crispy chip snapped in two, crumbs flying" width={1200} height={675} className="absolute h-[88%] w-full rounded-[3rem_2.2rem_3.4rem_2.4rem] object-cover" />
      <div data-reveal className="relative w-[min(52vw,14rem)]">
        <ProductCard product={category.products[0]} look={category.pack} onShowMore={openProduct} className="[&_h3]:rounded-full [&_h3]:bg-cream [&_h3]:px-5 [&_h3]:py-1" />
      </div>
    </div>
  </div>
)

const TrailWorld = ({ category, titleId }) => (
  <div className="lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-stretch lg:gap-10">
    <div className="flex flex-col justify-between gap-4">
      <Heading category={category} id={titleId} />
      <Photo name="gajabBowl" alt="GAJAB standing hands on hips on a bowl heaped with trail mix" width={1101} height={857} className="mx-auto w-full max-w-2xl lg:h-[46svh] lg:w-auto" />
    </div>
    <div className={`theme-cream page-colours relative -mx-5 rounded-[3rem] sm:mx-0 sm:px-8 ${SHELF} sm:grid-cols-2 lg:gap-y-5 lg:py-6 lg:[--card:19svh]`}>
      {category.products.map((p) => (
        <div key={p.id} data-reveal className={SLOT}>
          <ProductCard product={p} look={category.pack} onShowMore={openProduct} />
        </div>
      ))}
    </div>
  </div>
)

/** Each category gets its own stage; data, cards and detail view stay shared. */
const WORLDS = { 'hatke-shots': ShotsWorld, 'hatke-chips': ChipsWorld, 'hatke-trail-mix': TrailWorld }

export default function ProductWorlds() {
  return categories.map((category) => {
    const World = WORLDS[category.id]
    const titleId = `${category.id}-title`
    return (
      <StorybookSection key={category.id} id={category.id} labelledBy={titleId} className="px-5 pb-16 pt-10 lg:px-14 lg:py-6">
        <World category={category} titleId={titleId} />
      </StorybookSection>
    )
  })
}
