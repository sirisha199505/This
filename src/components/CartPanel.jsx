import { cart, cartLines, cartTotal, MAX_QUANTITY, setQuantity } from '../lib/cart.js'
import { useStore } from '../lib/store.js'
import Button from './Button.jsx'
import Dialog from './Dialog.jsx'
import GajabMascot from './GajabMascot.jsx'
import Price from './Price.jsx'
import ProductPack from './ProductPack.jsx'

const Step = ({ label, ...props }) => (
  <button type="button" aria-label={label} className="grid size-11 place-items-center rounded-full text-2xl font-extrabold leading-none hover:bg-berry/10 disabled:opacity-35" {...props} />
)

const Line = ({ product, quantity }) => {
  const { id, name, flavour, price } = product
  return (
    <li className="flex items-center gap-4 border-b-3 border-dashed border-current/20 py-4">
      <ProductPack product={product} className="w-14 shrink-0" />
      <div className="grow">
        <h3 className="font-display text-xl leading-tight">{name}</h3>
        <p className="mb-1.5 font-semibold">{flavour}</p>
        <Price value={price} />
      </div>
      <div className="flex flex-col items-center">
        <div className="flex items-center rounded-full border-2 border-current/30">
          <Step label={`One less ${name}`} onClick={() => setQuantity(id, quantity - 1)}>−</Step>
          <span className="min-w-7 text-center text-lg font-extrabold tabular-nums">{quantity}</span>
          <Step label={`One more ${name}`} disabled={quantity >= MAX_QUANTITY} onClick={() => setQuantity(id, quantity + 1)}>+</Step>
        </div>
        <button type="button" aria-label={`Remove ${name}`} onClick={() => setQuantity(id, 0)} className="min-h-9 px-3 font-bold underline underline-offset-4">Remove</button>
      </div>
    </li>
  )
}

export default function CartPanel({ onClose }) {
  const lines = cartLines(useStore(cart))
  return (
    <Dialog label="Your cart" onClose={onClose} origin={{ x: window.innerWidth - 60, y: 40 }} className="theme-cream page-colours max-w-2xl">
      <div className="flex min-h-full flex-col px-5 pb-7 pt-6 sm:px-9">
        <h2 className="shout pr-14 text-5xl text-rust lg:text-6xl">Your cart</h2>
        {lines.length === 0 ? (
          <div className="m-auto py-8 text-center">
            <GajabMascot className="mx-auto w-44" />
            <p className="mb-5 mt-4 font-display text-2xl">Nothing in here yet.</p>
            <Button onClick={onClose}>Find a snack</Button>
          </div>
        ) : (
          <>
            <ul className="mb-6 mt-3">
              {lines.map((line) => <Line key={line.product.id} {...line} />)}
            </ul>
            <div className="mt-auto">
              <p className="mb-4 flex items-center justify-between gap-4 text-xl font-extrabold">
                Total <Price value={cartTotal(lines)} pending="Once prices are added" />
              </p>
              <Button disabled className="w-full">Checkout</Button>
              <p className="mt-2 text-center">Online checkout is coming soon.</p>
            </div>
          </>
        )}
      </div>
    </Dialog>
  )
}
