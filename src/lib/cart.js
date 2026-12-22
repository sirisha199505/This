import { allProducts } from '../data/products.js'
import { createStore } from './store.js'

/**
 * The cart: { productId: quantity }, remembered on this device. It never holds prices;
 * when checkout arrives the backend must look those up and re-check every quantity.
 */
const KEY = 'this-cart'
export const MAX_QUANTITY = 20

export const cart = createStore({})
export const cartOpen = createStore(false)

/** Stored data can be stale or tampered with, so only known products and sane numbers get in. */
const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) ?? {}
    return Object.fromEntries(
      allProducts
        .map(({ id }) => [id, saved[id]])
        .filter(([, quantity]) => Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY),
    )
  } catch {
    return {}
  }
}

/** Loads the saved cart and keeps it in step with other open tabs. */
export function startCart() {
  const load = () => cart.set(read())
  const onStorage = (e) => e.key === KEY && load()
  load()
  window.addEventListener('storage', onStorage)
  return () => window.removeEventListener('storage', onStorage)
}

export function setQuantity(id, quantity) {
  const { [id]: _, ...rest } = cart.get()
  const next = quantity > 0 ? { ...rest, [id]: Math.min(quantity, MAX_QUANTITY) } : rest
  cart.set(next)
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage is full or blocked: the cart still works until the page is closed.
  }
}

export const addToCart = (id) => setQuantity(id, (cart.get()[id] ?? 0) + 1)
export const countItems = (items) => Object.values(items).reduce((sum, quantity) => sum + quantity, 0)
export const cartLines = (items) => allProducts.filter(({ id }) => items[id]).map((product) => ({ product, quantity: items[product.id] }))
/** null until every price in the cart is known. */
export const cartTotal = (lines) => (lines.some(({ product }) => product.price === null) ? null : lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0))
