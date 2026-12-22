const PATHS = {
  arrow: 'M4 12H20M13 5L20 12L13 19',
  cart: 'M2 4H5L8 15H18L21 7H6M9 20H9.01M17 20H17.01',
  bowl: 'M3 11H21C21 16 17 20 12 20S3 16 3 11ZM7 11C6 8 9 6 11 8C11 5 15 5 15 8C18 7 19 9 17 11',
  bolt: 'M13 2L5 13H11L9 22L19 10H13Z',
  leaf: 'M4 20C3 10 10 4 20 4C21 14 14 21 6 18M4 20C8 14 11 11 15 9',
}

export default function Icon({ name, className = 'size-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
