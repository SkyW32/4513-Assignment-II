import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import { X } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import type { ProductWithMetrics } from '../types'

interface AdminProductDrawerProps {
  product: ProductWithMetrics | null
  open: boolean
  onClose: () => void
}

const metricFormatter = (value: number) => Intl.NumberFormat('en', { maximumFractionDigits: 0 }).format(value)

/**
 * Slide-in analytics drawer used by admins on the product page to inspect profitability, velocity,
 * and trend charts for the currently selected item. Powered by Recharts and only mounted when logged in.
 */
const AdminProductDrawer = ({ product, open, onClose }: AdminProductDrawerProps) => {
  const revenue = product ? product.sales.total * product.price : 0
  const cost = product ? product.sales.total * product.cost : 0
  const marketSplit = product
    ? [
        { type: 'Domestic', value: product.sales.domestic },
        { type: 'International', value: product.sales.international },
      ]
    : []

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <div className="flex h-full w-[380px] flex-col gap-6 bg-white p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Admin insights</p>
            <h3 className="font-display text-xl">{product?.name ?? 'Select a style'}</h3>
          </div>
          <IconButton onClick={onClose} size="small">
            <X className="h-4 w-4" />
          </IconButton>
        </div>
        {product ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-brand/90 p-4 text-white">
                <p className="text-xs uppercase tracking-widest text-white/70">Units sold</p>
                <p className="text-2xl font-semibold">{metricFormatter(product.sales.total)}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-xs uppercase tracking-widest text-brand-muted">Profit</p>
                <p className="text-2xl font-semibold text-brand">${metricFormatter(product.profit)}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-xs uppercase tracking-widest text-brand-muted">Revenue</p>
                <p className="text-lg font-semibold text-brand">${metricFormatter(revenue)}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-xs uppercase tracking-widest text-brand-muted">Cost basis</p>
                <p className="text-lg font-semibold text-brand">${metricFormatter(cost)}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-xs uppercase tracking-widest text-brand-muted">Gross margin</p>
                <p className="text-lg font-semibold text-brand">${product.grossMargin.toFixed(2)}</p>
              </div>
              <div className="rounded-2xl border border-gray-100 p-4">
                <p className="text-xs uppercase tracking-widest text-brand-muted">Inventory turns</p>
                <p className="text-lg font-semibold text-brand">{product.inventoryTurns}</p>
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-brand">Monthly velocity</p>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={product.monthlySales}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="units"
                    stroke="#f59e0b"
                    fillOpacity={1}
                    fill="url(#colorSales)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              <p className="text-sm font-semibold text-brand">Market split</p>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={marketSplit}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="type" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#111827" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : (
          <p className="text-sm text-brand-muted">
            Select a product to reveal performance insights, including profitability and sales trends.
          </p>
        )}
      </div>
    </Drawer>
  )
}

export default AdminProductDrawer

