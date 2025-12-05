import { Trash2 } from 'lucide-react'

import { useCart } from '../../context/CartContext'
import type { CartItem } from '../../types'
import { productImage } from '../../utils/images'
import QuantitySelector from '../QuantitySelector'

interface CartItemRowProps {
  item: CartItem
}

/**
 * Renders a single cart line item with image, size/color metadata, quantity selector, and remove CTA.
 * Consumed exclusively by the Cart view but intentionally lean so it can be reused in future mini-carts.
 */
const CartItemRow = ({ item }: CartItemRowProps) => {
  const { updateQuantity, removeItem } = useCart()
  const subtotal = item.product.price * item.quantity

  return (
    <article className="grid gap-4 rounded-3xl border border-gray-100 bg-white p-4 shadow-sm md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-center">
      <div className="flex items-center gap-4">
        <img
          src={productImage(item.product)}
          alt={item.product.name}
          className="h-28 w-28 rounded-2xl object-cover"
          loading="lazy"
        />
        <div className="space-y-1">
          <p className="font-semibold text-brand">{item.product.name}</p>
          <p className="text-sm text-brand-muted md:hidden">
            Size {item.size} · {item.color}
          </p>
          <p className="text-sm font-semibold text-brand md:hidden">${item.product.price.toFixed(2)} each</p>
        </div>
      </div>
      <div className="hidden text-sm text-brand-muted md:block">
        <p>Size {item.size}</p>
        <p>Color {item.color}</p>
      </div>
      <div className="hidden text-right font-semibold text-brand md:block">
        ${item.product.price.toFixed(2)}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 md:flex-col md:items-end">
        <QuantitySelector value={item.quantity} onChange={(qty) => updateQuantity(item.id, qty)} max={10} />
        <button
          onClick={() => removeItem(item.id)}
          className="inline-flex items-center gap-2 rounded-full border border-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-500"
        >
          <Trash2 className="h-4 w-4" />
          Remove
        </button>
      </div>
      <div className="text-right font-display text-2xl text-brand">${subtotal.toFixed(2)}</div>
    </article>
  )
}

export default CartItemRow

