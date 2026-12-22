import { memo, useId, useState } from 'react'
import { playCrunch } from '../lib/sound.js'
import Button from './Button.jsx'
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
 * Hovering, focusing or tapping lifts the packet and reveals the summary.
 * `onShowMore(product, element)` receives the packet element so the detail view can grow from it.
 */
function ProductCard({ product, look, onShowMore, className = '' }) {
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
          <ProductPack product={product} look={look} className="block w-full" />
        </button>
        <div id={panelId} className="card-panel absolute -inset-x-3 -bottom-6 lg:-inset-x-8 z-10 rounded-[1.8rem_1.4rem_2rem_1.5rem] bg-cream p-4 text-center text-ink">
          <p className="text-lg leading-snug">{product.description}</p>
          {product.claims.length > 0 && (
            <ul className="mt-2 flex flex-wrap justify-center gap-1.5">
              {product.claims.map((claim) => (
                <li key={claim} className="rounded-full bg-forest px-3 py-0.5 text-sm font-bold text-cream">{claim}</li>
              ))}
            </ul>
          )}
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
      <h3 className="mt-8 lg:mt-5 text-center font-display text-2xl leading-tight">{product.name}</h3>
    </article>
  )
}

export default memo(ProductCard)
