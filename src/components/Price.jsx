import Pending from './Pending.jsx'

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export default function Price({ value, pending = 'Price to be added' }) {
  return value === null ? <Pending>{pending}</Pending> : <span className="text-xl font-extrabold tabular-nums">{rupees.format(value)}</span>
}
