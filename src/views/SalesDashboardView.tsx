import { useMemo } from 'react'

import Leaderboard from '../components/dashboard/Leaderboard'
import PieGroup from '../components/dashboard/PieGroup'
import SalesTable from '../components/dashboard/SalesTable'
import { useProducts } from '../context/ProductContext'
import { pieDataBy, salesByCategory, topProfitable, topSelling } from '../utils/sales'

const palette = ['#111827', '#f59e0b', '#6366f1', '#ef4444', '#10b981', '#0ea5e9']

/**
 * Admin-only dashboard summarizing sales performance.
 */
const SalesDashboardView = () => {
  const { products, loading } = useProducts()

  const selling = useMemo(() => topSelling(products, 10), [products])
  const profitable = useMemo(() => topProfitable(products, 10), [products])
  const categoryRows = useMemo(() => salesByCategory(products), [products])
  const genderPie = useMemo(() => pieDataBy(products, 'gender'), [products])
  const categoryPie = useMemo(() => pieDataBy(products, 'category').slice(0, 6), [products])
  const overview = useMemo(() => {
    const totalUnits = products.reduce((sum, product) => sum + product.sales.total, 0)
    const totalRevenue = products.reduce((sum, product) => sum + product.sales.total * product.price, 0)
    const totalProfit = products.reduce((sum, product) => sum + product.profit, 0)
    const categoriesTracked = new Set(products.map((product) => product.category)).size
    return { totalUnits, totalRevenue, totalProfit, categoriesTracked }
  }, [products])

  if (loading) {
    return <p className="text-brand-muted">Loading dashboard...</p>
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Admin</p>
        <h1 className="font-display text-3xl">Sales intelligence</h1>
        <p className="text-sm text-brand-muted">
          Live insights generated from the clothing dataset — handy for merchandising decisions.
        </p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Units sold', value: overview.totalUnits.toLocaleString() },
          { label: 'Revenue', value: `$${overview.totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
          { label: 'Profit', value: `$${overview.totalProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}` },
          { label: 'Categories tracked', value: overview.categoriesTracked },
        ].map((stat) => (
          <div key={stat.label} className="rounded-3xl border border-gray-100 bg-white p-4 text-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">{stat.label}</p>
            <p className="mt-2 text-2xl font-semibold text-brand">{stat.value}</p>
          </div>
        ))}
      </section>
      <section className="space-y-4">
        <header>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Products</p>
          <h2 className="font-display text-2xl">Leaderboard</h2>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          <Leaderboard title="Top sellers" subtitle="Units sold" items={selling} valueKey="sales" />
          <Leaderboard
            title="Most profitable"
            subtitle="Gross profit"
            items={profitable}
            valueKey="profit"
          />
        </div>
      </section>
      <section className="space-y-4">
        <header>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Categories</p>
          <h2 className="font-display text-2xl">Sales & profit</h2>
        </header>
        <SalesTable rows={categoryRows} />
      </section>
      <section className="space-y-4">
        <header>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Mix</p>
          <h2 className="font-display text-2xl">Composition</h2>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          <PieGroup title="Sales by gender" data={genderPie} colors={palette} />
          <PieGroup title="Sales by category" data={categoryPie} colors={palette} />
        </div>
      </section>
    </div>
  )
}

export default SalesDashboardView


