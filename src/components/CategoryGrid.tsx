import { Link } from 'react-router-dom'

import type { CategoryTile } from '../data/categories'

interface CategoryGridProps {
  title: string
  tiles: CategoryTile[]
}

/**
 * Displays preset filters as visual tiles.
 */
const CategoryGrid = ({ title, tiles }: CategoryGridProps) => (
  <section className="space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Categories</p>
        <h2 className="font-display text-2xl">{title}</h2>
      </div>
      <p className="text-sm text-brand-muted">Each tile opens Browse with filters applied.</p>
    </div>
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {tiles.map((tile) => (
        <Link
          key={tile.name}
          to={{
            pathname: '/browse',
            search:
              '?' +
              new URLSearchParams({
                gender: tile.presetFilters.gender.join(','),
                category: tile.presetFilters.category.join(','),
              }).toString(),
          }}
          className="group relative isolate overflow-hidden rounded-3xl bg-black text-white shadow-xl transition hover:-translate-y-1"
        >
          <img
            src={tile.image}
            alt={tile.name}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition group-hover:from-black/80" />
          <div className="relative flex h-64 flex-col justify-end p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/70">Featured</p>
            <h3 className="text-2xl font-semibold">{tile.name}</h3>
            <p className="mt-1 text-sm text-white/80">{tile.description}</p>
            <span className="mt-3 inline-flex items-center text-sm font-semibold">
              Shop category →
            </span>
          </div>
        </Link>
      ))}
    </div>
  </section>
)

export default CategoryGrid

