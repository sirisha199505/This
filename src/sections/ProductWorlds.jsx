import AnimatedText from '../components/AnimatedText.jsx'
import CapedGajab from '../components/CapedGajab.jsx'
import Claims from '../components/Claims.jsx'
import Photo from '../components/Photo.jsx'
import ProductBuy from '../components/ProductBuy.jsx'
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
      <AnimatedText className="shout text-[clamp(4.2rem,min(8vw,16svh),9rem)] text-accent">{category.name}</AnimatedText>
    </div>
    <p className="mt-3 max-w-md text-xl font-bold lg:text-2xl">{category.tagline}</p>
  </div>
)

/** One product, given the whole stage. `children` stand beside the pack. */
const SoloWorld = ({ category, titleId, children }) => {
  const [product] = category.products
  return (
    <div className={`grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:gap-6 ${children ? 'lg:grid-cols-[25vw_minmax(0,1fr)_auto]' : 'lg:grid-cols-[1fr_auto]'}`}>
      <div>
        <Heading category={category} id={titleId} />
        <p className="mt-5 font-display text-3xl text-accent">{product.flavour}</p>
        <Claims items={product.claims} className="mt-3" />
        <ProductBuy product={product} look="mustard" className="mt-6" />
      </div>
      {children}
      <div data-reveal className="relative w-[min(56vw,15rem)] justify-self-center max-lg:order-1 lg:w-[36svh]">
        <ProductCard product={product} onShowMore={openProduct} compact className="[--card:100%]" />
      </div>
    </div>
  )
}

const MakhanaWorld = (props) => (
  <>
    <FloatingIngredients items={[['makhana', 52, 12, 90], ['makhana', 47, 66, 60], ['makhana', 82, 78, 74], ['makhana', 80, 8, 54]]} className="max-lg:hidden" />
    <FloatingIngredients items={[['makhana', 74, 5, 50], ['makhana', 3, 56, 56], ['makhana', 68, 91, 62], ['makhana', 5, 88, 40]]} className="lg:hidden" />
    <SoloWorld {...props} />
  </>
)

const ChipsWorld = ({ category, titleId }) => (
  <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
    <div>
      <Heading category={category} id={titleId} />
      <Photo name="chipSnap" alt="A crispy chip snapped in two, crumbs flying" width={1200} height={675} className="mt-8 aspect-video w-full rounded-[3rem_2.2rem_3.4rem_2.4rem] object-cover lg:mt-6 lg:max-h-[38svh]" />
    </div>
    <div className={`${SHELF} -mx-5 max-sm:slim:-mr-17 sm:mx-0 sm:grid-cols-2 lg:pt-6 lg:[--card:25svh]`}>
      {category.products.map((p) => (
        <div key={p.id} data-reveal className={SLOT}>
          <ProductCard product={p} onShowMore={openProduct} />
        </div>
      ))}
    </div>
  </div>
)

const PuffsWorld = (props) => (
  <SoloWorld {...props}>
    {/* Fills the space between the words and the pack, his bowl tucked just behind it. */}
    <CapedGajab className="w-full max-w-[34rem] justify-self-center lg:max-w-none max-lg:order-2 lg:-mr-[4vw] lg:w-[min(100%+4vw,92svh)] lg:self-end lg:justify-self-end" />
  </SoloWorld>
)

/** Each category gets its own stage; data, cards and detail view stay shared. */
const WORLDS = { 'roasted-makhana': MakhanaWorld, 'hatke-chips': ChipsWorld, 'jowar-puffs': PuffsWorld }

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
