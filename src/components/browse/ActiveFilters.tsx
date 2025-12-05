import type { ActiveFilter } from '../../utils/filters'
import type { FilterState } from '../../types'

interface ActiveFiltersProps {
  chips: ActiveFilter[]
  onRemove: (type: keyof FilterState, value: string) => void
  onClear: () => void
}

/**
 * Shows removable chips for every active filter so shoppers can clear criteria inline.
 * Lives above the Browse grid and reflects both manual toggles and preset tile links.
 */
const ActiveFilters = ({ chips, onRemove, onClear }: ActiveFiltersProps) => (
  <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-brand/10 bg-brand-light/60 px-4 py-4">
    <span className="text-sm font-semibold text-brand">Active Filters</span>
    {chips.length === 0 && <p className="text-sm text-brand-muted">None selected</p>}
    {chips.map((chip) => (
      <button
        key={`${chip.type}-${chip.value}`}
        onClick={() => onRemove(chip.type, chip.value)}
        className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white px-3 py-1 text-xs font-semibold text-brand shadow-sm transition hover:border-brand"
      >
        {chip.label}
        <span aria-hidden>×</span>
      </button>
    ))}
    {chips.length > 0 && (
      <button onClick={onClear} className="text-sm font-semibold text-brand-muted underline">
        Clear all
      </button>
    )}
  </div>
)

export default ActiveFilters

