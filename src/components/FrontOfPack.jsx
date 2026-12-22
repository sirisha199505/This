import Claims from './Claims.jsx'
import Pending from './Pending.jsx'

/** What a shopper would read on the packet: its claims, then its ingredients. */
export default function FrontOfPack({ product: { claims, ingredients } }) {
  return (
    <>
      <Claims items={claims} className="justify-center" />
      <p className="mt-2.5 text-base font-semibold">{ingredients ? `Ingredients: ${ingredients.join(', ')}` : <Pending>Ingredients to be added</Pending>}</p>
    </>
  )
}
