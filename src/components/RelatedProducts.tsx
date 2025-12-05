import type { Product } from '../types'
import ProductCard from './ProductCard'

interface RelatedProductsProps {
  products: Product[]
}

/**
 * Grid of suggested products based on category/gender.
 */
const RelatedProducts = ({ products }: RelatedProductsProps) => {
  if (!products.length) return null
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl">You may also love</h3>
        <p className="text-sm text-brand-muted">Curated by shared categories</p>
      </div>
      <div className="overflow-x-auto pb-2 sm:overflow-visible">
        <div className="grid min-w-[640px] gap-6 sm:min-w-0 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default RelatedProducts

