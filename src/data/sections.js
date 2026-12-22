/**
 * The page, in order. Navigation, the chip ladder, page colours and the
 * dividers all read from this list, so a section is only ever described once.
 * `nav` puts a section in the header; `under` keeps that header link lit for
 * the sections that belong to it. `banner` runs the brand phrases along its top.
 */
export const sections = [
  { id: 'home', label: 'Home', theme: 'cream' },
  { id: 'shop', label: 'Shop by', nav: 'Our Snacks', theme: 'mustard' },
  { id: 'hatke-shots', label: 'Hatke Shots', under: 'shop', theme: 'forest', banner: true },
  { id: 'hatke-chips', label: 'Hatke Chips', under: 'shop', theme: 'cream' },
  { id: 'hatke-trail-mix', label: 'Hatke Trail Mix', under: 'shop', theme: 'berry' },
  { id: 'story', label: 'The Hatke Story', nav: 'About Us', theme: 'rust' },
  { id: 'gajab', label: 'Meet GAJAB', under: 'story', theme: 'mustard' },
  { id: 'conscious', label: 'Our Conscious Approach', nav: 'Goodness', theme: 'cream' },
  { id: 'play', label: 'Play with THIS', theme: 'berry' },
  { id: 'blog', label: 'Blog', nav: 'Blog', theme: 'mustard' },
  { id: 'contact', label: 'Contact Us', theme: 'forest' },
]

export const navSections = sections.filter((s) => s.nav)

export const getSection = (id) => {
  const index = sections.findIndex((s) => s.id === id)
  return { ...sections[index], previous: sections[index - 1], next: sections[index + 1] }
}
