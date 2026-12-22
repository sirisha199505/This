/**
 * Product catalogue: the only place product facts live.
 *
 * null means the brand has not supplied it yet; the site then says so and nothing is
 * guessed. `claims` are the brand-approved ones, exactly as printed on each pack.
 * `price` is in rupees and for display only: the backend must set the price charged.
 * `photo` is a name from photos.js. `particles` are decorative, not an ingredient list.
 */
const unverified = {
  price: null,
  ingredients: null,
  nutrition: null, // e.g. [{ label: 'Protein', per100g: '…' }]
  packSizes: null,
  allergens: null,
}

export const categories = [
  {
    id: 'roasted-makhana',
    name: 'Roasted Makhana',
    tagline: 'Light. Round. Gone before you know it.',
    products: [
      {
        id: 'roasted-makhana',
        name: 'Roasted Makhana',
        flavour: 'Himalayan Salt',
        description: 'Roasted makhana with Himalayan salt. Made for tossing up and catching.',
        photo: 'packRoastedMakhana',
        claims: ['Protein Rich', 'No Palm Oil', 'Baked Not Fried'],
        particles: ['makhana', 'leaf'],
      },
    ],
  },
  {
    id: 'hatke-chips',
    name: 'Hatke Chips',
    tagline: 'Same loud crunch. New story.',
    products: [
      {
        id: 'ragi-chips',
        name: 'Ragi Chips',
        flavour: 'South Indian Spices',
        description: 'Ragi, but as chips, with South Indian spices. Good luck sharing.',
        photo: 'packRagiChips',
        claims: ['High Fiber', 'No Palm Oil', 'Baked Not Fried'],
        particles: ['chip', 'leaf'],
      },
      {
        id: 'multigrain-chips',
        name: 'Multigrain Chips',
        flavour: 'Creamy Herbs',
        description: 'Multigrain chips with creamy herbs. Three corners, zero boring bits.',
        photo: 'packMultigrainChips',
        claims: ['Source of Protein', 'No Palm Oil', 'Baked Not Fried'],
        particles: ['chip', 'leaf'],
      },
    ],
  },
  {
    id: 'jowar-puffs',
    name: 'Jowar Puffs',
    tagline: 'Puffed up, and proud of it.',
    products: [
      {
        id: 'jowar-puffs',
        name: 'Jowar Puffs',
        flavour: 'Tangy Tomato',
        description: 'Jowar puffs with tangy tomato. Keep it on the desk, guard it from colleagues.',
        photo: 'packJowarPuffs',
        claims: ['High Fiber', 'Protein Rich', 'No Palm Oil'],
        particles: ['chip', 'leaf'],
      },
    ],
  },
].map((category) => ({
  ...category,
  products: category.products.map((p) => ({ ...unverified, ...p, categoryId: category.id })),
}))

export const getCategory = (id) => categories.find((c) => c.id === id)
export const allProducts = categories.flatMap((c) => c.products)
export const getProduct = (id) => allProducts.find((p) => p.id === id)
