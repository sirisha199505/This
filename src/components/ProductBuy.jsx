import { addToCart, cart, MAX_QUANTITY } from '../lib/cart.js'
import { playCrunch } from '../lib/sound.js'
import { useStore } from '../lib/store.js'
import Button from './Button.jsx'
import Price from './Price.jsx'

/** Price and Add to Cart, wherever a product is shown. */
export default function ProductBuy({ product, look, className = '' }) {
  const quantity = useStore(cart)[product.id] ?? 0
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      <Price value={product.price} />
      <Button
        look={look}
        disabled={quantity >= MAX_QUANTITY}
        aria-label={`Add ${product.name} to cart${quantity ? `, ${quantity} already in it` : ''}`}
        onClick={() => {
          addToCart(product.id)
          playCrunch(4)
        }}
      >
        {quantity ? `Add another (${quantity})` : 'Add to Cart'}
      </Button>
    </div>
  )
}
