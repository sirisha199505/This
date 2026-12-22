import { brand } from '../data/brand.js'
import { getSection, navSections } from '../data/sections.js'
import { activeSection } from '../lib/scroll.js'
import { useStore } from '../lib/store.js'
import Button from './Button.jsx'
import CartButton from './CartButton.jsx'

export default function Header() {
  const active = useStore(activeSection)
  const lit = getSection(active).under ?? active
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-berry">
      <div className="flex h-17 items-center justify-between gap-3 bg-cream sm:gap-6 px-4 lg:px-14">
        <a href="#home" data-intro-pop className="shrink-0">
          <img src="/logo.svg" alt={brand.fullName} width="99" height="60" className="h-15 w-auto" />
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-5 whitespace-nowrap text-base lg:gap-10 lg:text-[1.45rem] xl:gap-14">
            {navSections.map(({ id, nav }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={lit === id ? 'true' : undefined} className="crisp-link font-extrabold uppercase tracking-wide">
                  {nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <Button href="#shop" className="min-h-11 whitespace-nowrap px-5 text-base max-[22rem]:px-4! uppercase lg:px-7 lg:text-xl">Shop Now</Button>
          <CartButton />
        </div>
      </div>
      <div className="crimp" />
    </header>
  )
}
