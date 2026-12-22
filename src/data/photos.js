/**
 * The brand's own artwork, cut out of the supplied images. Everything refers to it by
 * file name in camelCase (chip-left.webp is `chipLeft`), so adding a photo is just
 * dropping it in the folder. A `-small` copy, when there is one, is used on phones.
 */
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' })

export const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [
    path.split('/').pop().replace('.webp', '').replace(/-(\w)/g, (_, letter) => letter.toUpperCase()),
    url,
  ]),
)
