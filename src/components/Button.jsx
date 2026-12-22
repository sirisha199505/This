const LOOKS = {
  berry: 'bg-berry text-cream hover:bg-[#7d0b4e]',
  mustard: 'bg-mustard text-berry hover:bg-[#ffd05c]',
  cream: 'bg-cream text-berry hover:bg-white',
}

/** One button for the whole site. Renders a link when given `href`. */
export default function Button({ look = 'berry', className = '', href, ...props }) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-2.5 text-lg font-extrabold leading-tight transition duration-200 ease-crunch hover:scale-[1.04] active:scale-95 disabled:pointer-events-none disabled:opacity-55 ${LOOKS[look]} ${className}`
  return href ? <a href={href} className={classes} {...props} /> : <button type="button" className={classes} {...props} />
}
