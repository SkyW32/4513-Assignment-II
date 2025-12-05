import type { SortOption } from '../../types'
import { sortLabels } from '../../utils/filters'

interface SortMenuProps {
  value: SortOption
  onChange: (option: SortOption) => void
  resultCount: number
}

/**
 * Dropdown that controls the Browse view sort order (featured, name, price, category)
 * while also reporting the current result count for quick feedback.
 */
const SortMenu = ({ value, onChange, resultCount }: SortMenuProps) => (
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3">
    <p className="text-sm text-brand-muted">
      Showing <span className="font-semibold text-brand">{resultCount}</span> styles
    </p>
    <label className="text-sm font-semibold text-brand">
      Sort by
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
        className="ml-3 rounded-full border border-gray-200 px-4 py-1 text-sm font-medium text-brand focus:outline-none focus:ring-2 focus:ring-brand"
      >
        {Object.entries(sortLabels).map(([key, label]) => (
          <option key={key} value={key}>
            {label}
          </option>
        ))}
      </select>
    </label>
  </div>
)

export default SortMenu

