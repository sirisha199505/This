/**
 * The "Shop by" tabs. Each item either scrolls to a category (`href`) or opens a
 * product (`productId`). `photo` is a name from photos.js.
 */
export const shopTabs = [
  {
    name: 'Categories',
    items: [
      { label: 'Roasted Makhana', photo: 'roundMakhana', href: '#roasted-makhana' },
      { label: 'Hatke Chips', photo: 'roundChips', href: '#hatke-chips' },
      { label: 'Jowar Puffs', photo: 'roundJowarPuffs', href: '#jowar-puffs' },
    ],
  },
  {
    name: 'Nutrition',
    items: [
      { label: 'Protein Rich', note: 'Roasted Makhana', photo: 'roundRoastedMakhana', productId: 'roasted-makhana' },
      { label: 'High Fiber', note: 'Ragi Chips', photo: 'roundRagiChips', productId: 'ragi-chips' },
      { label: 'Source of Protein', note: 'Multigrain Chips', photo: 'roundMultigrainChips', productId: 'multigrain-chips' },
      { label: 'Fiber and protein', note: 'Jowar Puffs', photo: 'roundJowarPuffs', productId: 'jowar-puffs' },
    ],
  },
  {
    name: 'Mood',
    items: [
      { label: 'Popping one by one', photo: 'roundMakhana', href: '#roasted-makhana' },
      { label: 'Loud crunching', photo: 'roundChips', href: '#hatke-chips' },
      { label: 'Something tangy', photo: 'roundJowarPuffs', href: '#jowar-puffs' },
    ],
  },
]
