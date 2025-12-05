import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import AdminProductDrawer from '../components/AdminProductDrawer'
import Breadcrumbs from '../components/Breadcrumbs'
import QuantitySelector from '../components/QuantitySelector'
import RelatedProducts from '../components/RelatedProducts'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import { relatedProducts } from '../utils/sales'
import { productImage } from '../utils/images'

/**
 * Detailed product information view.
 */
const ProductView = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { products, getProductById, loading } = useProducts()
  const { addItem } = useCart()
  const { loggedIn } = useAuth()

  const product = productId ? getProductById(productId) : undefined
  const [quantity, setQuantity] = useState(1)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? '')
  const [selectedColor, setSelectedColor] = useState(product?.color[0]?.name ?? '')

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0])
      setSelectedColor(product.color[0]?.name ?? '')
      setQuantity(1)
    }
  }, [product])

  const related = useMemo(() => {
    if (!product) return []
    return relatedProducts(products, product, 4)
  }, [product, products])

  if (loading) {
    return <p className="text-brand-muted">Loading product...</p>
  }

  if (!product) {
    return (
      <div className="space-y-4">
        <p className="font-semibold text-brand">Product not found.</p>
        <button onClick={() => navigate('/browse')} className="underline">
          Return to browse
        </button>
      </div>
    )
  }

  const readyToAdd = Boolean(selectedSize && selectedColor)

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return
    addItem(product, { size: selectedSize, color: selectedColor, quantity })
    toast.success(`${product.name} added to cart`)
  }

  return (
    <div className="space-y-12">
      <Breadcrumbs segments={[product.gender === 'mens' ? 'Menswear' : 'Womenswear', product.category, product.name]} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-100">
            <img
              src={productImage(product)}
              alt={product.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute left-6 top-6 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              {product.gender === 'mens' ? 'Menswear' : 'Womenswear'}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {product.color.slice(0, 3).map((color) => (
              <div
                key={color.name}
                className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white/80 p-3"
              >
                <span
                  className="h-8 w-8 rounded-full border"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden
                />
                <div>
                  <p className="text-sm font-semibold text-brand">{color.name}</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">In palette</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6 rounded-[2.5rem] border border-gray-100 bg-white p-6 shadow-xl">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">{product.category}</p>
            <h1 className="font-display text-4xl">{product.name}</h1>
            <p className="text-sm text-brand-muted">{product.description}</p>
            <div className="rounded-2xl bg-brand px-5 py-4 text-white shadow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">Price</p>
              <p className="font-display text-3xl">${product.price.toFixed(2)}</p>
              <p className="text-sm text-white/70">Complimentary tailoring included</p>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-brand">Select size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    selectedSize === size
                      ? 'border-brand bg-brand text-white'
                      : 'border-gray-200 text-brand hover:border-brand/50'
                  }`}
                  aria-pressed={selectedSize === size}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-sm font-semibold text-brand">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.color.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition ${
                    selectedColor === color.name ? 'border-brand bg-brand-light/60' : 'border-gray-200'
                  }`}
                  aria-pressed={selectedColor === color.name}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-white"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden
                  />
                  {color.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <button
              onClick={handleAddToCart}
              disabled={!readyToAdd}
              className="flex-1 rounded-full bg-brand-accent px-5 py-3 font-semibold text-brand transition hover:bg-brand-accent/90 disabled:opacity-40"
            >
              Add to cart
            </button>
            {loggedIn && (
              <button
                onClick={() => setDrawerOpen(true)}
                className="rounded-full border border-gray-200 px-4 py-3 text-sm font-semibold text-brand"
              >
                Admin analytics
              </button>
            )}
          </div>
          <dl className="grid gap-3 rounded-2xl bg-brand-light/60 p-4 text-sm text-brand">
            <div className="flex items-center justify-between">
              <dt className="text-brand-muted">Material</dt>
              <dd className="font-semibold">{product.material}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-brand-muted">Domestic sales</dt>
              <dd className="font-semibold">{product.sales.domestic}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-brand-muted">International sales</dt>
              <dd className="font-semibold">{product.sales.international}</dd>
            </div>
          </dl>
        </div>
      </div>
      <RelatedProducts products={related} />
      <AdminProductDrawer product={loggedIn ? product : null} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  )
}

export default ProductView

