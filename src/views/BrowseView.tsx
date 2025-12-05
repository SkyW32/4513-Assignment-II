import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import ActiveFilters from '../components/browse/ActiveFilters'
import FilterSidebar from '../components/browse/FilterSidebar'
import SortMenu from '../components/browse/SortMenu'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'
import type { FilterState, SortOption } from '../types'
import { emptyFilters, filterProducts, getActiveFilters, sortProducts, toggleFilter } from '../utils/filters'

const parseParamList = (value: string | null) =>
  value && value.length > 0 ? value.split(',').filter(Boolean) : []

const filtersFromParams = (params: URLSearchParams): FilterState => ({
  gender: parseParamList(params.get('gender')),
  category: parseParamList(params.get('category')),
  sizes: parseParamList(params.get('sizes')),
  colors: parseParamList(params.get('colors')),
})

/**
 * Primary browse experience with AND filtering and sorting.
 */
const BrowseView = () => {
  const { products, loading } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState<FilterState>(() => filtersFromParams(searchParams))
  const [sort, setSort] = useState<SortOption>('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  // keep URL and local state in sync
  useEffect(() => {
    setFilters(filtersFromParams(searchParams))
  }, [searchParams])

  const syncParams = (nextFilters: FilterState) => {
    const params = new URLSearchParams()
    Object.entries(nextFilters).forEach(([key, values]) => {
      if (values.length) {
        params.set(key, values.join(','))
      }
    })
    setSearchParams(params)
  }

  const handleToggle = (type: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const updated = { ...prev, [type]: toggleFilter(prev, type, value) }
      syncParams(updated)
      return updated
    })
  }

  const clearFilters = () => {
    setFilters(emptyFilters)
    setSearchParams(new URLSearchParams())
  }

  const filterOptions = useMemo(() => {
    const categories = Array.from(new Set(products.map((product) => product.category))).sort()
    const sizes = Array.from(new Set(products.flatMap((product) => product.sizes))).sort()
    const colors = Array.from(
      new Set(products.flatMap((product) => product.color.map((c) => c.name)))
    ).sort()
    return {
      gender: ['mens', 'womens'],
      category: categories,
      sizes,
      colors,
    }
  }, [products])

  const filtered = useMemo(() => {
    const subset = filterProducts(products, filters)
    return sortProducts(subset, sort)
  }, [products, filters, sort])

  const activeChips = getActiveFilters(filters)
  const totalSelected =
    filters.gender.length + filters.category.length + filters.sizes.length + filters.colors.length
  const closeMobileFilters = () => setMobileFiltersOpen(false)

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Browse</p>
        <h1 className="font-display text-3xl">Filter by mood, fabric, or fit.</h1>
        <p className="text-sm text-brand-muted">
          Combine any filters — the catalog updates instantly using AND logic so every item shown
          matches exactly what you selected.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 lg:hidden">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-brand"
        >
          Filters
          {totalSelected > 0 && (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs text-white">
              {totalSelected}
            </span>
          )}
        </button>
        <button
          onClick={clearFilters}
          className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          Reset filters
        </button>
      </div>
      <ActiveFilters chips={activeChips} onRemove={handleToggle} onClear={clearFilters} />
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:gap-10">
        <div className="hidden lg:block">
          <FilterSidebar filters={filters} options={filterOptions} onToggle={handleToggle} />
        </div>
        <div className="space-y-4">
          <SortMenu value={sort} onChange={setSort} resultCount={filtered.length} />
          {loading ? (
            <p className="text-brand-muted">Loading assortment...</p>
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl border border-gray-100 bg-white p-6 text-center">
              <p className="font-semibold text-brand">No styles match all filters.</p>
              <p className="text-sm text-brand-muted">Try removing a filter to broaden results.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 px-4 py-6 lg:hidden"
          role="dialog"
          aria-modal="true"
          onClick={closeMobileFilters}
        >
          <div
            className="mx-auto flex h-full max-w-md flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Filters</p>
                <p className="text-sm text-brand">{totalSelected} selected</p>
              </div>
              <button onClick={closeMobileFilters} className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <FilterSidebar filters={filters} options={filterOptions} onToggle={handleToggle} />
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 px-6 py-4">
              <button
                onClick={() => {
                  clearFilters()
                  closeMobileFilters()
                }}
                className="text-sm font-semibold text-brand-muted underline-offset-4 hover:underline"
              >
                Clear all
              </button>
              <button
                onClick={closeMobileFilters}
                className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white"
              >
                Show {filtered.length} styles
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BrowseView

