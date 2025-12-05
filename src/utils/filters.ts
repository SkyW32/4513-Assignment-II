import type { FilterState, Product, SortOption } from '../types'

export const emptyFilters: FilterState = {
  gender: [],
  category: [],
  sizes: [],
  colors: [],
}

export const sortLabels: Record<SortOption, string> = {
  featured: 'Featured',
  name: 'Name (A-Z)',
  price: 'Price',
  category: 'Category',
}

const includesIgnoreCase = (value: string, list: string[]) =>
  list.some((entry) => entry.toLowerCase() === value.toLowerCase())

export const matchesFilters = (product: Product, filters: FilterState) => {
  if (filters.gender.length && !includesIgnoreCase(product.gender, filters.gender)) {
    return false
  }
  if (
    filters.category.length &&
    !includesIgnoreCase(product.category, filters.category)
  ) {
    return false
  }
  if (
    filters.sizes.length &&
    !product.sizes.some((size) => includesIgnoreCase(size, filters.sizes))
  ) {
    return false
  }
  if (
    filters.colors.length &&
    !product.color.some((c) => includesIgnoreCase(c.name, filters.colors))
  ) {
    return false
  }
  return true
}

export const filterProducts = (products: Product[], filters: FilterState) =>
  products.filter((product) => matchesFilters(product, filters))

export const sortProducts = (products: Product[], sort: SortOption) => {
  if (sort === 'featured') return products
  const sorted = [...products]
  switch (sort) {
    case 'name':
      sorted.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'price':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'category':
      sorted.sort((a, b) => a.category.localeCompare(b.category))
      break
  }
  return sorted
}

export const toggleFilter = (filters: FilterState, key: keyof FilterState, value: string) => {
  const current = filters[key]
  return current.includes(value)
    ? current.filter((item) => item !== value)
    : [...current, value]
}

export interface ActiveFilter {
  label: string
  type: keyof FilterState
  value: string
}

export const getActiveFilters = (filters: FilterState): ActiveFilter[] =>
  (Object.entries(filters) as [keyof FilterState, string[]][])
    .flatMap(([type, values]) => values.map((value) => ({ type, value, label: value })))

