import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

import { useCart } from '../../context/CartContext'

/**
 * Displays subtotal, tax, shipping, and checkout action.
 */
const OrderSummary = () => {
  const { subtotal, tax, shipping, total, clearCart, itemCount, destination, shippingCost } = useCart()
  const navigate = useNavigate()

  const handleCheckout = () => {
    if (itemCount === 0) return
    clearCart()
    toast.success('Order placed! Your cart is cleared.')
    navigate('/')
  }

  const rows = [
    { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
    {
      label: `${shipping.label} shipping`,
      value: shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`,
    },
    {
      label: destination === 'canada' ? 'GST (5%)' : 'Tax',
      value: `$${tax.toFixed(2)}`,
    },
  ]

  return (
    <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">
          Order summary
        </p>
        <p className="text-sm text-brand-muted">{itemCount} items in bag · {destination.toUpperCase()}</p>
      </div>
      <dl className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between text-sm">
            <dt className="text-brand-muted">{row.label}</dt>
            <dd className="font-semibold text-brand">{row.value}</dd>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-lg font-semibold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </dl>
      <button
        onClick={handleCheckout}
        disabled={itemCount === 0}
        className="w-full rounded-full bg-brand px-4 py-3 text-white disabled:opacity-40"
      >
        Checkout now
      </button>
    </div>
  )
}

export default OrderSummary


