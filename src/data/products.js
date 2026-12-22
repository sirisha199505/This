/**
 * Product catalogue: the only place product facts live.
 *
 * null / [] means the brand has not supplied or approved it yet. The detail view
 * then says so; nothing is ever guessed. `claims` must hold approved claims only.
 * `particles` are decorative drawings, not an ingredient list.
 */
const unverified = {
  image: null,
  ingredients: null,
  nutrition: null, // e.g. [{ label: 'Protein', per100g: '…' }]
  packSizes: null,
  allergens: null,
  claims: [],
}

export const categories = [
  {
    id: 'hatke-shots',
    name: 'Hatke Shots',
    tagline: 'Small. Round. Gone before you know it.',
    pack: 'rust',
    products: [
      {
        id: 'ragi-peanut-shots',
        name: 'Ragi Peanut Shots',
        description: 'The peanut you grew up with, wearing a crunchy ragi coat.',
        particles: ['peanut', 'shot'],
      },
      {
        id: 'makhana-shots',
        name: 'Makhana Shots',
        description: 'Makhana, but thoda hatke. Made for tossing up and catching.',
        particles: ['makhana', 'shot'],
      },
      {
        id: 'edamame-shots',
        name: 'Edamame Shots',
        description: 'Edamame drops into the Indian snack dabba and fits right in.',
        particles: ['edamame', 'shot'],
      },
    ],
  },
  {
    id: 'hatke-chips',
    name: 'Hatke Chips',
    tagline: 'Same loud crunch. New story.',
    pack: 'berry',
    products: [
      {
        id: 'protein-chips',
        name: 'Protein Chips',
        description: 'Everything you love about opening a packet of chips, with a twist inside.',
        particles: ['chip', 'chip'],
      },
    ],
  },
  {
    id: 'hatke-trail-mix',
    name: 'Hatke Trail Mix',
    tagline: 'Four mixes for wherever the day goes.',
    pack: 'mustard',
    products: [
      {
        id: 'anti-oxidant-mix',
        name: 'Anti-oxidant Mix',
        description: 'A colourful handful for the slow part of the afternoon.',
        particles: ['seed', 'leaf'],
      },
      {
        id: 'mega-omega-mix',
        name: 'Mega-Omega Mix',
        description: 'Big name, small handful. Keep it on the desk, guard it from colleagues.',
        particles: ['seed', 'nut'],
      },
      {
        id: 'protein-mix',
        name: 'Protein Mix',
        description: 'The one that goes in the gym bag, the office bag and every other bag.',
        particles: ['nut', 'peanut'],
      },
      {
        id: 'high-energy-mix',
        name: 'High-Energy Mix',
        description: 'For long drives, longer meetings and the trek you agreed to.',
        particles: ['nut', 'seed'],
      },
    ],
  },
].map((category) => ({
  ...category,
  products: category.products.map((p) => ({ ...unverified, ...p, categoryId: category.id })),
}))

export const getCategory = (id) => categories.find((c) => c.id === id)
export const allProducts = categories.flatMap((c) => c.products)
