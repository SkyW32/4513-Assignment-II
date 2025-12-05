import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

interface PieGroupProps {
  title: string
  data: Array<{ name: string; value: number }>
  colors: string[]
}

/**
 * Simple pie chart wrapper for dashboard insights.
 */
const PieGroup = ({ title, data, colors }: PieGroupProps) => (
  <div className="space-y-3 rounded-3xl border border-gray-100 bg-white p-4">
    <h4 className="font-display text-lg">{title}</h4>
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie dataKey="value" data={data} outerRadius={80} label>
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
    <div className="space-y-1 text-sm">
      {data.map((entry, index) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: colors[index % colors.length] }}
          />
          <span className="text-brand">{entry.name}</span>
          <span className="text-brand-muted">{entry.value} units</span>
        </div>
      ))}
    </div>
  </div>
)

export default PieGroup


