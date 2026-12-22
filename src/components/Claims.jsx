/** A product's approved claims, coloured to suit whichever page they sit on. */
export default function Claims({ items, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((claim) => (
        <li key={claim} className="rounded-full bg-(--text) px-3.5 py-0.5 text-base font-bold text-(--page)">{claim}</li>
      ))}
    </ul>
  )
}
