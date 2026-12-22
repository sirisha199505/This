export const gajabLines = [
  'THIS is so good!',
  'THIS is so tasty!',
  'THIS is Thoda Hatke!',
  'Boring snacks? Not today!',
  'Ready for something Hatke?',
  'Snack smart. Stay Hatke.',
]

/** Runs along the one wavy banner. */
export const phrases = [
  'THIS IS HATKE',
  'SNACK SMART',
  'GOODNESS WITH A TWIST',
  'CRUNCH INTO SOMETHING DIFFERENT',
  'HEALTHY CAN BE FUN',
]

export const storyBeats = [
  { title: 'Snack time got boring.', text: 'So THIS exists. Healthy Indian snacks that are still fun to open.', photo: 'roundChips', theme: 'cream' },
  { title: 'Healthier, minus the lecture.', text: 'You want to switch to something better. We want that switch to taste like a treat.', photo: 'roundMakhana', theme: 'mustard' },
  { title: 'Good snacks at a fair price.', text: 'Eating better should fit an everyday budget. So we keep THIS affordable.', photo: 'roundMix2', theme: 'berry' },
  { title: 'You know it. Then you don’t.', text: 'Peanuts in ragi. Makhana as shots. Familiar snacks with a surprise inside.', photo: 'roundMix4', theme: 'cream' },
  { title: 'Conscious all the way round.', text: 'Sustainable practices and growth built on values, not just on volume.', photo: 'roundPlant', theme: 'forest' },
]

export const consciousIdeas = [
  { title: 'All-round, not add-on', text: 'We look at sustainability across the whole business, not one corner of it.' },
  { title: 'Growth with values', text: 'We want to get bigger by doing things properly.' },
  { title: 'Better for more people', text: 'A healthier choice only counts if people can afford to make it.' },
]

/** What GAJAB does when each part of him is tapped, or when the buttons are used. */
export const gajabTricks = {
  wave: { label: 'Wave', pose: 'wave', line: 'Namaste! I’m GAJAB.' },
  blink: { label: 'Blink', pose: 'idle', line: 'Blink and the snacks are gone.' },
  celebrate: { label: 'Celebrate', pose: 'celebrate', line: 'THIS is so good!' },
  ear: { pose: 'idle', line: 'I heard a packet open!', secret: true },
  trunk: { pose: 'idle', line: 'Hehe! That tickles.', secret: true },
  glasses: { pose: 'idle', line: 'I see snacks.', secret: true },
  cape: { pose: 'jump', line: 'Up, up and a-crunch!', secret: true },
}

export const quiz = {
  questions: [
    {
      text: 'It’s 4 pm. What are you reaching for?',
      answers: [
        { text: 'Something I can pop one by one', category: 'hatke-shots' },
        { text: 'The loudest crunch in the room', category: 'hatke-chips' },
        { text: 'A bit of everything', category: 'hatke-trail-mix' },
      ],
    },
    {
      text: 'Pick a snacking style.',
      answers: [
        { text: 'Toss it up, catch it', category: 'hatke-shots' },
        { text: 'Straight from the packet', category: 'hatke-chips' },
        { text: 'A handful on the move', category: 'hatke-trail-mix' },
      ],
    },
    {
      text: 'Where is the snack going?',
      answers: [
        { text: 'Into a bowl for friends', category: 'hatke-shots' },
        { text: 'The sofa. Match is on.', category: 'hatke-chips' },
        { text: 'My bag, for later', category: 'hatke-trail-mix' },
      ],
    },
  ],
  results: {
    'hatke-shots': { title: 'You are a Hatke Popper!', text: 'One more, one more, just one more.' },
    'hatke-chips': { title: 'You are a Hatke Cruncher!', text: 'If it doesn’t make noise, is it even a snack?' },
    'hatke-trail-mix': { title: 'You are a Hatke Explorer!', text: 'Why choose one thing when you can have the mix?' },
  },
}

/** Benefit badges in the hero. Food claims (no palm oil, protein rich, baked…) join only once approved. */
export const heroBadges = [
  { icon: 'bowl', lines: ['Crunchy &', 'Delicious'] },
  { icon: 'bolt', lines: ['Party', 'Ready'] },
  { icon: 'leaf', lines: ['Conscious', 'Snacking'] },
]

/** Set `url` when a post is published; until then the card says it is on its way. */
export const blogPosts = [
  { title: 'What is makhana, anyway?', photo: 'roundMakhana', url: null },
  { title: 'How to share a packet of chips (or not)', photo: 'roundChips', url: null },
  { title: 'Five places to stash a trail mix', photo: 'roundMix1', url: null },
]
