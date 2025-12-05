import { Link } from 'react-router-dom'

import CartItemRow from '../components/cart/CartItemRow'
import DestinationSelector from '../components/cart/DestinationSelector'
import OrderSummary from '../components/cart/OrderSummary'
import ShippingSelector from '../components/cart/ShippingSelector'
import { useCart } from '../context/CartContext'

/**
 * Shopping cart view with shipping options and summary.
 */
const CartView = () => {
  const { items } = useCart()

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Cart</p>
        <h1 className="font-display text-3xl">Your curated wardrobe lineup.</h1>
        <p className="text-sm text-brand-muted">Edit quantities, pick a destination, and review shipping before checkout.</p>
      </div>
      {items.length === 0 ? (
        <div className="rounded-3xl border border-gray-100 bg-white p-6 text-center">
          <p className="font-semibold text-brand">Your cart is empty.</p>
          <p className="text-sm text-brand-muted">Add pieces from the browse view to continue.</p>
          <Link
            to="/browse"
            className="mt-4 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white"
          >
            Jump to Browse
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] xl:gap-10">
          <div className="space-y-4">
            <div className="hidden rounded-3xl border border-gray-100 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-muted md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
              <span>Item</span>
              <span>Details</span>
              <span className="text-right">Price</span>
              <span className="text-right">Quantity</span>
              <span className="text-right">Subtotal</span>
            </div>
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
          </div>
          <div className="space-y-4">
            <ShippingSelector />
            <DestinationSelector />
            <OrderSummary />
          </div>
        </div>
      )}
    </div>
  )
}

export default CartView


