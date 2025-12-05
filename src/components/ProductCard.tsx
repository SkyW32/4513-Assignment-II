import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'

import { useCart } from '../context/CartContext'
import type { Product } from '../types'
import { productImage } from '../utils/images'

interface ProductCardProps {
  product: Product
}

/**
 * Renders a merch card with product imagery, metadata, and a quick add-to-cart button.
 * Shared between the Browse grid, featured sections on the home page, and related-product rails.
 */
const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart()

  const handleAddToCart = () => {
    const size = product.sizes[0]
    const color = product.color[0]?.name ?? 'Default'
    addItem(product, { size, color, quantity: 1 })
    toast.success(`${product.name} added to cart`)
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="relative block">
        <img
          src={productImage(product)}
          alt={product.name}
          className="h-64 w-full object-cover"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand">
          {product.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 px-5 py-6">
        <div className="space-y-1">
          <Link to={`/product/${product.id}`} className="font-medium text-lg text-brand">
            {product.name}
          </Link>
          <p className="text-sm text-brand-muted">{product.description.slice(0, 120)}...</p>
        </div>
        <div className="flex items-center gap-2">
          {product.color.slice(0, 3).map((color) => (
            <span
              key={color.name}
              className="h-5 w-5 rounded-full border border-white shadow-inner"
              style={{ backgroundColor: color.hex }}
            >
              <span className="sr-only">{color.name}</span>
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand-muted">Starting at</p>
            <p className="font-display text-2xl">${product.price.toFixed(2)}</p>
          </div>
          <button
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand/90"
          >
            <ShoppingBag className="h-4 w-4" />
            Add
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard

