/**
 * The "Shop by" tabs. Each item either scrolls to a category (`href`) or opens a
 * product (`productId`). `photo` is a name from photos.js.
 */
export const shopTabs = [
  {
    name: 'Categories',
    items: [
      { label: 'Hatke Shots', photo: 'roundMakhana', href: '#hatke-shots' },
      { label: 'Hatke Chips', photo: 'roundChips', href: '#hatke-chips' },
      { label: 'Hatke Trail Mix', photo: 'roundMix1', href: '#hatke-trail-mix' },
    ],
  },
  {
    name: 'Nutrition',
    items: [
      { label: 'Protein Chips', photo: 'roundChips', productId: 'protein-chips' },
      { label: 'Protein Mix', photo: 'roundMix3', productId: 'protein-mix' },
      { label: 'Mega-Omega Mix', photo: 'roundMix4', productId: 'mega-omega-mix' },
      { label: 'Anti-oxidant Mix', photo: 'roundMix2', productId: 'anti-oxidant-mix' },
      { label: 'High-Energy Mix', photo: 'roundMix1', productId: 'high-energy-mix' },
    ],
  },
  {
    name: 'Mood',
    items: [
      { label: 'Popping one by one', photo: 'roundMakhana', href: '#hatke-shots' },
      { label: 'Loud crunching', photo: 'roundChips', href: '#hatke-chips' },
      { label: 'Snacking on the move', photo: 'roundMix1', href: '#hatke-trail-mix' },
    ],
  },
]
