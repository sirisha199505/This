import Photo from './Photo.jsx'

export default function ProductPack({ product, className = '' }) {
  return <Photo name={product.photo} width={476} height={955} alt={`${product.name} packet, ${product.flavour}`} className={`h-auto ${className}`} />
}
