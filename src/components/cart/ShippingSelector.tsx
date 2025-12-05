import { useCart } from '../../context/CartContext'
import { shippingOptions, FREE_SHIPPING_THRESHOLD } from '../../data/shipping'

/**
 * Lets shoppers pick from the three shipping tiers (standard/express/priority) and pushes the
 * selection back through CartContext so the summary + checkout math stay in sync.
 */
const ShippingSelector = () => {
  const { shipping, setShipping, freeShipping, itemCount } = useCart()
  const disabled = itemCount === 0

  return (
    <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">Shipping</p>
        <p className="text-sm text-brand-muted">
          {freeShipping
            ? `Merchandise over $${FREE_SHIPPING_THRESHOLD} qualifies for complimentary shipping.`
            : `Orders over $${FREE_SHIPPING_THRESHOLD} ship free. Choose a speed that fits.`}
        </p>
      </div>
      <div className="space-y-3">
        {shippingOptions.map((option) => (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 ${
              shipping.id === option.id ? 'border-brand bg-brand-light/50' : 'border-gray-100'
            } ${disabled ? 'opacity-60' : ''}`}
          >
            <div>
              <p className="font-semibold text-brand">{option.label}</p>
              <p className="text-xs uppercase tracking-widest text-brand-muted">{option.eta}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-brand">
                {freeShipping || option.price === 0 ? 'Free' : `$${option.price.toFixed(2)}`}
              </span>
              <input
                type="radio"
                name="shipping"
                disabled={disabled}
                checked={shipping.id === option.id}
                onChange={() => setShipping(option.id)}
                className="h-4 w-4 accent-brand"
              />
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}

export default ShippingSelector


