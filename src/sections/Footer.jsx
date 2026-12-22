import AnimatedText from '../components/AnimatedText.jsx'
import Button from '../components/Button.jsx'
import GajabMascot from '../components/GajabMascot.jsx'
import Pending from '../components/Pending.jsx'
import { FloatingIngredients } from '../components/Snacks.jsx'
import StorybookSection from '../components/StorybookSection.jsx'
import { brand } from '../data/brand.js'
import { sections } from '../data/sections.js'
import { replayIntro } from '../lib/intro.js'

const { email, phone, address } = brand.contact
const contactLinks = [
  { label: 'Email', text: email, url: email && `mailto:${email}` },
  { label: 'Phone', text: phone, url: phone && `tel:${phone.replaceAll(' ', '')}` },
  { label: 'Address', text: address },
]

/** A real link once the brand supplies it, a labelled gap until then. */
const LinkOrPending = ({ label, text = label, url }) => {
  if (!text || (url === null && text === label)) return <Pending>{label} to be added</Pending>
  if (!url) return <span>{text}</span>
  const external = url.startsWith('http')
  return <a href={url} className="crisp-link" {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>{text}</a>
}

const Column = ({ title, items, wide }) => (
  <div>
    <h3 className="mb-3 font-display lg:mb-1.5 text-2xl text-accent">{title}</h3>
    <ul className={`space-y-1.5 text-lg font-bold lg:space-y-1.5 lg:text-base ${wide ? 'columns-2 gap-x-6 sm:columns-1 lg:columns-2' : ''}`}>
      {items.map((item) => <li key={item.label} className="break-inside-avoid"><LinkOrPending {...item} /></li>)}
    </ul>
  </div>
)

export default function Footer() {
  return (
    <StorybookSection id="contact" as="footer" labelledBy="footer-title" className="overflow-hidden px-5 pb-24 pt-10 lg:px-14 lg:pb-6 lg:pt-4">
      <FloatingIngredients items={[['chip', 60, 4, 80], ['makhana', 82, 44, 56], ['makhana', 46, 40, 64]]} className="max-lg:hidden" />
      <div className="relative grid items-end gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div id="footer-title">
            <AnimatedText className="font-display text-[clamp(2.4rem,min(5.4vw,8svh),5.2rem)] leading-[1.02]">Life is too short for boring snacks.</AnimatedText>
          </div>
          <p className="shout mt-3 text-[clamp(4.4rem,min(12vw,17svh),11rem)] text-accent">Stay Hatke!</p>
        </div>
        <GajabMascot pose="wave" title="GAJAB waving goodbye" className="mx-auto w-[min(64vw,22rem)] lg:h-[34svh] lg:w-auto" />
      </div>
      <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:mt-6 lg:grid-cols-[1fr_1.5fr_0.8fr_1.6fr] lg:gap-6">
        <div>
          <img src="/logo-cream.svg" alt={brand.fullName} width="220" height="134" loading="lazy" className="mb-5 w-48 lg:mb-3 lg:w-36" />
          <Button look="mustard" onClick={replayIntro}>Crack the chip again</Button>
        </div>
        <Column wide title="Explore" items={sections.map(({ id, label }) => ({ label, url: `#${id}` }))} />
        <Column title="Contact us" items={contactLinks} />
        <Column wide title="Follow and read" items={[...brand.social, ...brand.legal]} />
      </div>
    </StorybookSection>
  )
}
