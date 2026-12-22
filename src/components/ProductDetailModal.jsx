import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { allProducts, getCategory } from '../data/products.js'
import { getSection } from '../data/sections.js'
import { gsap, useMotion } from '../lib/motion.js'
import Claims from './Claims.jsx'
import Dialog from './Dialog.jsx'
import ImageArrows from './ImageArrows.jsx'
import Pending from './Pending.jsx'
import ProductBuy from './ProductBuy.jsx'
import ProductPack from './ProductPack.jsx'
import { FloatingIngredients } from './Snacks.jsx'

const Fact = ({ title, value, children }) => (
  <div className="border-t-3 border-dashed border-ink/25 py-4">
    <h3 className="mb-1 font-display text-xl text-rust">{title}</h3>
    {value?.length ? children : <Pending>To be added once the brand confirms it</Pending>}
  </div>
)

/** `selection`: { product, from } where `from` is the packet's position on the page. */
export default function ProductDetailModal({ selection, onSelect, onClose }) {
  const { product, from } = selection
  const category = getCategory(product.categoryId)
  const pack = useRef(null)
  const neighbour = (by) => allProducts[(allProducts.indexOf(product) + by + allProducts.length) % allProducts.length]
  const previous = neighbour(-1)
  const next = neighbour(1)

  // The packet flies from where it stood on the page into the overlay.
  useMotion(pack, () => {
    if (!from) return
    const to = pack.current.getBoundingClientRect()
    gsap.from(pack.current, {
      x: from.left + from.width / 2 - (to.left + to.width / 2),
      y: from.top + from.height / 2 - (to.top + to.height / 2),
      scale: from.width / to.width,
      duration: 0.7,
      ease: 'power3.inOut',
    })
  })

  return (
    <Dialog
      label={product.name}
      onClose={onClose}
      origin={from && { x: from.left + from.width / 2, y: from.top + from.height / 2 }}
      className="theme-cream page-colours"
    >
      <div className="grid min-h-full grid-cols-[minmax(0,1fr)] lg:grid-cols-[5fr_6fr]">
        <div className={`theme-${getSection(category.id).theme === 'cream' ? 'mustard' : getSection(category.id).theme} page-colours relative grid place-items-center overflow-hidden px-6 py-10 lg:sticky lg:top-0 lg:h-[calc(90dvh-6px)]`}>
          <FloatingIngredients
            items={[
              [product.particles[0], 8, 12, 80],
              [product.particles[1], 76, 18, 64],
              [product.particles[1], 10, 74, 60],
              [product.particles[0], 78, 72, 88],
            ]}
          />
          <ImageArrows
            previousLabel={`Previous: ${previous.name}`}
            nextLabel={`Next: ${next.name}`}
            onPrevious={() => onSelect(previous)}
            onNext={() => onSelect(next)}
          />
          <div ref={pack} className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={product.id}
                initial={{ opacity: 0, x: 120, rotate: 14 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -120, rotate: -14 }}
                transition={{ duration: 0.25 }}
              >
                <ProductPack product={product} className="w-[min(13rem,46vw)] lg:w-[min(38svh,26vw)]" />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="px-6 py-8 lg:px-12 lg:py-14" aria-live="polite">
          <p className="text-lg font-extrabold text-berry">{category.name}</p>
          <h2 className="shout pr-12 text-5xl text-rust lg:text-7xl">{product.name}</h2>
          <p className="mt-2 text-2xl font-extrabold">{product.flavour}</p>
          <p className="mb-5 mt-3 max-w-prose text-xl">{product.description}</p>
          <Claims items={product.claims} />
          <ProductBuy product={product} className="mb-6 mt-5" />
          <Fact title="Ingredients" value={product.ingredients}>{product.ingredients?.join(', ')}</Fact>
          <Fact title="Nutrition per 100 g" value={product.nutrition}>
            <dl className="grid max-w-sm grid-cols-2">
              {product.nutrition?.map(({ label, per100g }) => (
                <div key={label} className="contents">
                  <dt>{label}</dt>
                  <dd className="text-right font-extrabold">{per100g}</dd>
                </div>
              ))}
            </dl>
          </Fact>
          <Fact title="Allergens" value={product.allergens}>{product.allergens?.join(', ')}</Fact>
          <Fact title="Pack sizes" value={product.packSizes}>{product.packSizes?.join(', ')}</Fact>
        </div>
      </div>
    </Dialog>
  )
}
