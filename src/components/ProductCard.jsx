import { memo, useId, useState } from 'react'
import { playCrunch } from '../lib/sound.js'
import Button from './Button.jsx'
import FrontOfPack from './FrontOfPack.jsx'
import ProductBuy from './ProductBuy.jsx'
import ProductPack from './ProductPack.jsx'
import { Snack } from './Snacks.jsx'

/** Where the ingredient drawings fly to, as [x, y, rotation]. */
const BURST = [
  ['-118px', '-70px', '-24deg'],
  ['116px', '-104px', '30deg'],
  ['-128px', '40px', '60deg'],
  ['126px', '10px', '-40deg'],
]

/**
 * Hovering, focusing or tapping lifts the packet and reveals its front-of-pack claims and ingredients.
 * `compact` leaves off the name and Add to Cart, for pages that show them alongside.
 * `onShowMore(product, element)` receives the packet element so the detail view can grow from it.
 */
function ProductCard({ product, onShowMore, compact = false, className = '' }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <article className={`card relative flex flex-col items-center ${className}`} data-open={open}>
      <div className="relative w-full max-w-[var(--card,15rem)]">
        {BURST.map(([bx, by, br], i) => (
          <div key={i} className="card-bit absolute left-1/2 top-1/3 -ml-7 w-14" style={{ '--bx': bx, '--by': by, '--br': br }}>
            <Snack type={product.particles[i % product.particles.length]} />
          </div>
        ))}
        <div className="card-shadow absolute inset-x-6 -bottom-3 h-5 rounded-[50%] bg-ink/45" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => {
            setOpen(!open)
            playCrunch(4)
          }}
          className="card-pack block w-full"
        >
          <ProductPack product={product} className="pack-sway block w-full" />
        </button>
        <div id={panelId} className="card-panel absolute -inset-x-3 -bottom-6 lg:-inset-x-8 z-10 rounded-[1.8rem_1.4rem_2rem_1.5rem] theme-cream page-colours p-4 text-center shadow-[0_8px_24px_#0004]">
          <FrontOfPack product={product} />
          <Button
            look="mustard"
            className="mt-3"
            aria-label={`Show more about ${product.name}`}
            onClick={(e) => onShowMore(product, e.currentTarget.closest('.card').querySelector('.card-pack'))}
          >
            Show More
          </Button>
        </div>
      </div>
      {!compact && (
        <div className="mt-8 text-center lg:mt-5">
          <h3 className="font-display text-lg leading-tight sm:text-2xl">{product.name}</h3>
          <p className="mb-2 font-bold">{product.flavour}</p>
          <ProductBuy product={product} className="justify-center" />
        </div>
      )}
    </article>
  )
}

export default memo(ProductCard)
