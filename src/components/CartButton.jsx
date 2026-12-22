import { cart, cartOpen, countItems } from '../lib/cart.js'
import { useStore } from '../lib/store.js'
import Icon from './Icon.jsx'

export default function CartButton() {
  const count = countItems(useStore(cart))
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
        onClick={() => cartOpen.set(true)}
        className="relative grid size-11 shrink-0 lg:size-12 place-items-center rounded-full bg-mustard text-berry transition-transform duration-200 ease-crunch hover:scale-110 active:scale-95"
      >
        <Icon name="cart" />
        {count > 0 && (
          <span key={count} className="cart-count absolute -right-1.5 -top-1 grid h-6 min-w-6 place-items-center rounded-full bg-rust px-1 text-sm font-extrabold leading-none text-cream">{count}</span>
        )}
      </button>
      <span role="status" className="sr-only">{count > 0 && `${count} in your cart`}</span>
    </>
  )
}
