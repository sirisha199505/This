import Icon from './Icon.jsx'

const Arrow = ({ label, onClick, className }) => (
  <button
    type="button"
    aria-label={label}
    onClick={onClick}
    className={`absolute top-1/2 z-10 -mt-6 grid size-12 place-items-center rounded-full bg-cream text-berry shadow-[0_3px_0_var(--color-ink)] transition-transform duration-200 ease-crunch hover:scale-110 active:translate-y-0.5 ${className}`}
  >
    <Icon name="arrow" />
  </button>
)

/** Previous and next, sitting on a picture. The element around them must be positioned. */
export default function ImageArrows({ previousLabel, nextLabel, onPrevious, onNext }) {
  return (
    <>
      <Arrow label={previousLabel} onClick={onPrevious} className="left-3 [&_svg]:rotate-180" />
      <Arrow label={nextLabel} onClick={onNext} className="right-3" />
    </>
  )
}
