import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import ChipLadder from './components/ChipLadder.jsx'
import CrunchIntro from './components/CrunchIntro.jsx'
import Header from './components/Header.jsx'
import MobileNavigation from './components/MobileNavigation.jsx'
import { SnackSprite } from './components/Snacks.jsx'
import { cartOpen, startCart } from './lib/cart.js'
import { introRun } from './lib/intro.js'
import { watchScroll } from './lib/scroll.js'
import { closeProduct, selection, swapProduct } from './lib/selection.js'
import { prepareSound } from './lib/sound.js'
import { useStore } from './lib/store.js'
import Blog from './sections/Blog.jsx'
import BrandStory from './sections/BrandStory.jsx'
import Footer from './sections/Footer.jsx'
import HeroSection from './sections/HeroSection.jsx'
import MeetGajab from './sections/MeetGajab.jsx'
import PlaySection from './sections/PlaySection.jsx'
import ProductWorlds from './sections/ProductWorlds.jsx'
import ShopBy from './sections/ShopBy.jsx'
import SustainabilitySection from './sections/SustainabilitySection.jsx'

const motionFeatures = () => import('./lib/motionFeatures.js').then((m) => m.default)

/** Each page sits in its own boundary so the browser can wake them up one at a time. */
const pages = [HeroSection, ShopBy, ProductWorlds, BrandStory, MeetGajab, SustainabilitySection, PlaySection, Blog]

const ProductDetailModal = lazy(() => import('./components/ProductDetailModal.jsx'))

function ProductDetail() {
  const selected = useStore(selection)
  return (
    <Suspense>
      <AnimatePresence>
        {selected && <ProductDetailModal key="detail" selection={selected} onSelect={swapProduct} onClose={closeProduct} />}
      </AnimatePresence>
    </Suspense>
  )
}

const CartPanel = lazy(() => import('./components/CartPanel.jsx'))

function Cart() {
  const open = useStore(cartOpen)
  return (
    <Suspense>
      <AnimatePresence>{open && <CartPanel key="cart" onClose={() => cartOpen.set(false)} />}</AnimatePresence>
    </Suspense>
  )
}

function Intro() {
  const run = useStore(introRun)
  const [finishedRun, setFinishedRun] = useState(-1)
  const done = useCallback(() => setFinishedRun(run), [run])
  return finishedRun < run && <CrunchIntro key={run} onDone={done} />
}

export default function App() {
  useEffect(watchScroll, [])
  useEffect(prepareSound, [])
  useEffect(startCart, [])

  return (
    <LazyMotion features={motionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <SnackSprite />
        <a href="#main" className="inked fixed left-4 top-2 z-[60] -translate-y-24 rounded-full bg-cream px-5 py-2 font-extrabold text-berry focus:translate-y-0">
          Skip to content
        </a>
        <Header />
        <main id="main">
          {pages.map((Page, i) => (
            <Suspense key={i}>
              <Page />
            </Suspense>
          ))}
        </main>
        <Suspense>
          <Footer />
        </Suspense>
        <ChipLadder />
        <MobileNavigation />
        <ProductDetail />
        <Cart />
        <Intro />
      </MotionConfig>
    </LazyMotion>
  )
}
