import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import AnimatedText from '../components/AnimatedText.jsx'
import FrontOfPack from '../components/FrontOfPack.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { photos } from '../data/photos.js'
import { getProduct } from '../data/products.js'
import { shopTabs } from '../data/shop.js'
import { openProductById } from '../lib/selection.js'

const Round = ({ label, note, photo, href, productId }) => {
  const Tag = href ? 'a' : 'button'
  const action = href ? { href } : { type: 'button', onClick: (e) => openProductById(productId, e.currentTarget.firstElementChild) }
  return (
    <Tag {...action} className="group block w-full text-center">
      <span className="relative mx-auto block aspect-square w-full max-w-60 lg:max-w-[36svh] overflow-hidden rounded-full bg-berry ring-0 ring-berry ring-offset-4 ring-offset-mustard transition-all duration-300 group-hover:ring-6 group-focus-visible:ring-6">
        <img src={photos[photo]} alt="" width="360" height="360" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 ease-crunch group-hover:rotate-6 group-hover:scale-115" />
        {productId && (
          <span className="theme-berry page-colours absolute inset-0 grid place-content-center p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
            <FrontOfPack product={getProduct(productId)} />
          </span>
        )}
      </span>
      <span className="mt-3 block text-[0.95rem] sm:mt-4 sm:text-lg font-extrabold uppercase leading-tight tracking-wide">{label}</span>
      {note && <span className="block font-semibold">{note}</span>}
    </Tag>
  )
}

export default function ShopBy() {
  const [tab, setTab] = useState(shopTabs[0])

  return (
    <StorybookSection id="shop" labelledBy="shop-title" className="px-5 pb-20 pt-10 lg:py-6 lg:px-14">
      <div className="mx-auto w-full max-w-6xl">
        <div id="shop-title">
          <AnimatedText className="shout text-[clamp(4rem,min(9vw,16svh),9rem)]">Shop by</AnimatedText>
        </div>
        <svg viewBox="0 0 220 12" className="mt-2 w-44" aria-hidden="true">
          <path d="M2 6Q12 -4 22 6T42 6T62 6T82 6T102 6T122 6T142 6T162 6T182 6T202 6T218 6" fill="none" stroke="var(--color-rust)" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div role="group" aria-label="Shop by" className="-ml-4 mt-6 flex flex-wrap items-center gap-1">
          {shopTabs.map((t) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={t === tab}
              onClick={() => setTab(t)}
              className="min-h-11 rounded-full px-3.5 text-lg sm:px-5 sm:text-xl font-extrabold transition-colors hover:bg-berry/10 aria-pressed:bg-berry aria-pressed:text-cream"
            >
              {t.name}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <m.ul
            key={tab.name}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mt-10 flex flex-wrap sm:min-h-72 lg:mt-8 justify-center gap-x-[4%] lg:justify-start gap-y-8 sm:gap-x-8 lg:flex-nowrap lg:gap-x-12"
          >
            {tab.items.map((item) => (
              <li key={item.label} data-reveal className={`${tab.items.length === 3 ? 'w-[29%]' : 'w-[calc(50%-0.75rem)]'} sm:w-[28%] lg:w-[36svh] lg:shrink`}>
                <Round {...item} />
              </li>
            ))}
          </m.ul>
        </AnimatePresence>
      </div>
    </StorybookSection>
  )
}
