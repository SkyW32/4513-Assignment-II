import dayjs from 'dayjs'

import type { Product, ProductWithMetrics } from '../types'

const monthsBack = 6

const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

const getSeedFromId = (id: string) =>
  id.split('').reduce((acc, char, index) => acc + char.charCodeAt(0) * (index + 1), 0)

const buildMonthlySales = (baseUnits: number, seed: number) => {
  const monthLabels = Array.from({ length: monthsBack }).map((_, idx) =>
    dayjs().subtract(monthsBack - idx - 1, 'month').format('MMM')
  )
  return monthLabels.map((month, idx) => {
    const variance = seededRandom(seed + idx) * 0.3 + 0.85
    return {
      month,
      units: Math.max(5, Math.round((baseUnits / monthsBack) * variance)),
    }
  })
}

export const withMetrics = (product: Product): ProductWithMetrics => {
  const seed = getSeedFromId(product.id)
  const grossMargin = product.price - product.cost
  const profit = grossMargin * product.sales.total
  const inventoryTurns = Number((product.sales.total / 52).toFixed(1))
  const monthlySales = buildMonthlySales(product.sales.total, seed)

  return {
    ...product,
    grossMargin,
    profit,
    inventoryTurns,
    monthlySales,
  }
}

export const topSelling = (products: ProductWithMetrics[], limit = 10) =>
  [...products]
    .sort((a, b) => b.sales.total - a.sales.total)
    .slice(0, limit)

export const topProfitable = (products: ProductWithMetrics[], limit = 10) =>
  [...products].sort((a, b) => b.profit - a.profit).slice(0, limit)

export const salesByCategory = (products: ProductWithMetrics[]) => {
  const map = new Map<
    string,
    { category: string; units: number; revenue: number; profit: number }
  >()
  products.forEach((product) => {
    if (!map.has(product.category)) {
      map.set(product.category, { category: product.category, units: 0, revenue: 0, profit: 0 })
    }
    const current = map.get(product.category)!
    current.units += product.sales.total
    current.revenue += product.sales.total * product.price
    current.profit += product.profit
  })
  return Array.from(map.values()).sort((a, b) => b.units - a.units)
}

export const pieDataBy = (
  products: ProductWithMetrics[],
  key: 'gender' | 'category'
) => {
  const map = new Map<string, number>()
  products.forEach((product) => {
    map.set(key === 'gender' ? product.gender : product.category, 0)
  })
  products.forEach((product) => {
    const mapKey = key === 'gender' ? product.gender : product.category
    const previous = map.get(mapKey) ?? 0
    map.set(mapKey, previous + product.sales.total)
  })
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }))
}

export const relatedProducts = (
  products: Product[],
  current: Product,
  limit = 4
) =>
  products
    .filter(
      (product) =>
        product.id !== current.id &&
        (product.category === current.category || product.gender === current.gender)
    )
    .slice(0, limit)

