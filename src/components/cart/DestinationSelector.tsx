import { destinationOptions } from '../../data/destinations'
import { useCart } from '../../context/CartContext'

/**
 * Selects the shipping destination (Canada, US, International) which drives tax rules.
 */
const DestinationSelector = () => {
  const { destination, setDestination, itemCount } = useCart()
  const disabled = itemCount === 0

  return (
    <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">Destination</p>
        <p className="text-sm text-brand-muted">GST applies only to Canadian orders.</p>
      </div>
      <div className="space-y-3">
        {destinationOptions.map((option) => (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 ${
              destination === option.id ? 'border-brand bg-brand-light/60' : 'border-gray-100'
            } ${disabled ? 'opacity-60' : ''}`}
          >
            <div>
              <p className="font-semibold text-brand">{option.label}</p>
              <p className="text-xs uppercase tracking-widest text-brand-muted">{option.description}</p>
            </div>
            <input
              type="radio"
              disabled={disabled}
              name="destination"
              value={option.id}
              checked={destination === option.id}
              onChange={() => setDestination(option.id)}
              className="h-4 w-4 accent-brand"
            />
          </label>
        ))}
      </div>
    </div>
  )
}

export default DestinationSelector

