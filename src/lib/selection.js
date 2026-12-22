import { allProducts } from '../data/products.js'
import { createStore } from './store.js'

/** The product open in the detail view, or null. Anything on the page can open one. */
export const selection = createStore(null)

/** `element` is what was clicked; the detail view grows out of its position. */
export const openProduct = (product, element) => selection.set({ product, from: element.getBoundingClientRect() })
export const openProductById = (id, element) => openProduct(allProducts.find((p) => p.id === id), element)
export const swapProduct = (product) => selection.set({ ...selection.get(), product })
export const closeProduct = () => selection.set(null)
