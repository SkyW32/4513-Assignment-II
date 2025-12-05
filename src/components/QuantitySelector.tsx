interface QuantitySelectorProps {
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
}

/**
 * Shared +/- quantity selector used throughout the app.
 */
const QuantitySelector = ({ value, min = 1, max = 10, onChange }: QuantitySelectorProps) => {
  const update = (delta: number) => {
    const next = value + delta
    if (next < min || next > max) return
    onChange(next)
  }

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-2">
      <button
        onClick={() => update(-1)}
        className="text-lg font-bold text-brand"
        aria-label="Decrease quantity"
      >
        –
      </button>
      <span className="text-sm font-semibold text-brand">{value}</span>
      <button
        onClick={() => update(1)}
        className="text-lg font-bold text-brand"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}

export default QuantitySelector


