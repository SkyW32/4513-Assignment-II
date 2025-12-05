import { Link } from 'react-router-dom'

import type { ProductWithMetrics } from '../../types'

interface LeaderboardProps {
  title: string
  subtitle: string
  items: ProductWithMetrics[]
  valueKey: 'sales' | 'profit'
}

/**
 * Reusable leaderboard block for dashboard.
 */
const Leaderboard = ({ title, subtitle, items, valueKey }: LeaderboardProps) => (
  <div className="space-y-4 rounded-3xl border border-gray-100 bg-white p-5">
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">{subtitle}</p>
      <h3 className="font-display text-xl">{title}</h3>
    </div>
    <ol className="space-y-3">
      {items.map((product, index) => (
        <li key={product.id} className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <span className="h-7 w-7 rounded-full bg-brand text-center text-xs font-semibold leading-7 text-white">
              {index + 1}
            </span>
            <div>
              <Link to={`/product/${product.id}`} className="font-semibold text-brand underline-offset-4 hover:underline">
                {product.name}
              </Link>
              <p className="text-xs text-brand-muted">{product.category}</p>
            </div>
          </div>
          <span className="font-semibold text-brand">
            {valueKey === 'sales'
              ? `${product.sales.total} units`
              : `$${product.profit.toFixed(0)}`}
          </span>
        </li>
      ))}
    </ol>
  </div>
)

export default Leaderboard

