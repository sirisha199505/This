import { photos } from '../data/photos.js'

/** A brand photo. `width` is its real pixel width; phones get the smaller copy if one exists. */
export default function Photo({ name, width, height, alt = '', eager = false, sizes = '(min-width: 64rem) 50vw, 90vw', ...props }) {
  const small = photos[`${name}Small`]
  return (
    <img
      src={photos[name]}
      srcSet={small && `${small} ${Math.round(width * 0.55)}w, ${photos[name]} ${width}w`}
      sizes={small && sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? undefined : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      {...props}
    />
  )
}
