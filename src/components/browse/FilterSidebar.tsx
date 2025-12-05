import type { FilterState } from '../../types'

interface FilterSidebarProps {
  filters: FilterState
  options: {
    gender: string[]
    category: string[]
    sizes: string[]
    colors: string[]
  }
  onToggle: (type: keyof FilterState, value: string) => void
}

/**
 * Vertical filter stack exposing gender, category, size, and color toggles.
 * Used on the Browse page and fed via URL params so preset tiles can deep-link into filtered states.
 */
const FilterSidebar = ({ filters, options, onToggle }: FilterSidebarProps) => {
  const renderGroup = (label: string, type: keyof FilterState, values: string[]) => (
    <div key={type} className="space-y-3 rounded-2xl bg-brand-light p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-muted">{label}</p>
        <span className="text-xs text-brand-muted">{filters[type].length} selected</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => {
          const selected = filters[type].includes(value)
          return (
            <button
              key={value}
              onClick={() => onToggle(type, value)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                selected ? 'border-brand bg-brand text-white' : 'border-gray-200 bg-white text-brand'
              }`}
            >
              {value}
            </button>
          )
        })}
      </div>
    </div>
  )

  const totalSelected =
    filters.gender.length + filters.category.length + filters.sizes.length + filters.colors.length

  return (
    <aside className="space-y-5 rounded-3xl border border-gray-100 bg-white p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-muted">Filters</p>
        <span className="text-xs text-brand-muted">{totalSelected} total</span>
      </div>
    <div className="space-y-4">
      {renderGroup('Gender', 'gender', options.gender)}
      {renderGroup('Category', 'category', options.category)}
      {renderGroup('Sizes', 'sizes', options.sizes)}
      {renderGroup('Colors', 'colors', options.colors)}
      </div>
    </aside>
  )
}

export default FilterSidebar

