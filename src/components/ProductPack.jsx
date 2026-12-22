import { photos } from '../data/photos.js'

const PACKS = {
  rust: { bag: '#c14126', panel: '#f8c13b', text: '#62023b' },
  berry: { bag: '#7a1550', panel: '#fdf0d0', text: '#62023b' },
  mustard: { bag: '#f8c13b', panel: '#fdf0d0', text: '#2b352a' },
}

const crimp = (y, dir) => Array.from({ length: 12 }, (_, i) => `L${10 + (i + 0.5) * (200 / 12)} ${y + dir * 8}L${10 + (i + 1) * (200 / 12)} ${y}`)
const BAG = `M10 14${crimp(14, -1).join('')}C204 90 204 220 210 290${crimp(290, 1).map((_, i) => `L${210 - (i + 0.5) * (200 / 12)} 298L${210 - (i + 1) * (200 / 12)} 290`).join('')}C16 220 16 90 10 14Z`

/** Real packaging when `product.image` exists; otherwise an obviously labelled stand-in. */
export default function ProductPack({ product, look, className = '' }) {
  if (product.image) {
    return <img src={product.image} alt={`${product.name} packet`} width="440" height="620" loading="lazy" decoding="async" className={`h-auto ${className}`} />
  }
  const { bag, panel, text } = PACKS[look]
  const words = product.name.split(' ')
  const lines = words.length > 2 ? words : [words.slice(0, -1).join(' '), words.at(-1)]
  const longest = Math.max(...lines.map((line) => line.length))
  const size = Math.min(lines.length > 2 ? 27 : 33, 250 / longest)
  return (
    <svg viewBox="0 0 220 310" className={className} role="img" aria-label={`${product.name}: placeholder packet, final artwork to come`}>
      <path d={BAG} fill={bag} stroke="#14100e" strokeWidth="4" strokeLinejoin="round" />
      <path d="M12 34H208M12 270H208" stroke="#14100e" strokeWidth="2" strokeDasharray="5 5" opacity=".5" />
      <path d="M36 66C70 44 150 48 184 62C196 110 194 160 188 206C150 226 70 224 34 208C26 160 26 110 36 66Z" fill={panel} stroke="#14100e" strokeWidth="3" />
      <image href={photos.logoSmall} x="62" y="60" width="96" height="58" />
      <text textAnchor="middle" fill={text} className="shout" fontSize={size}>
        {lines.map((line, i) => (
          <tspan key={i} x="110" y={150 + i * size}>{line}</tspan>
        ))}
      </text>
      <g transform="rotate(-4 110 246)">
        <rect x="30" y="232" width="160" height="26" rx="4" fill="#fff" stroke="#14100e" strokeWidth="2" />
        <text x="110" y="250" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14100e">PACK ART TO COME</text>
      </g>
    </svg>
  )
}
