interface SalesRow {
  category: string
  units: number
  revenue: number
  profit: number
}

interface SalesTableProps {
  rows: SalesRow[]
}

/**
 * Table summarizing category performance.
 */
const SalesTable = ({ rows }: SalesTableProps) => (
  <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg">
    <table className="w-full table-fixed text-left">
      <caption className="px-4 py-3 text-left text-xs uppercase tracking-[0.3em] text-brand-muted">
        Sales &amp; profit by category
      </caption>
      <thead className="bg-brand text-white text-xs uppercase tracking-[0.3em]">
        <tr>
          <th className="px-4 py-3 text-left">Category</th>
          <th className="px-4 py-3 text-right">Units</th>
          <th className="px-4 py-3 text-right">Revenue</th>
          <th className="px-4 py-3 text-right">Profit</th>
        </tr>
      </thead>
      <tbody className="text-sm">
        {rows.map((row, index) => (
          <tr
            key={row.category}
            className={`border-b border-gray-100 last:border-0 ${index % 2 === 0 ? 'bg-brand-light/40' : ''}`}
          >
            <td className="px-4 py-4 font-semibold text-brand">{row.category}</td>
            <td className="px-4 py-4 text-right font-mono text-brand">{row.units}</td>
            <td className="px-4 py-4 text-right font-mono text-brand">${row.revenue.toFixed(0)}</td>
            <td className="px-4 py-4 text-right font-mono text-brand">${row.profit.toFixed(0)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default SalesTable


