import { Link } from 'react-router-dom'

import CategoryGrid from '../components/CategoryGrid'
import Hero from '../components/Hero'
import { womensCategories } from '../data/categories'

const buildFilterSearch = (filters: { gender?: string[]; category?: string[] }) => {
  const params = new URLSearchParams()
  if (filters.gender?.length) params.set('gender', filters.gender.join(','))
  if (filters.category?.length) params.set('category', filters.category.join(','))
  const query = params.toString()
  return `/browse${query ? `?${query}` : ''}`
}

/**
 * Womenswear gateway view with curated hero and categories.
 */
const WomenLandingView = () => {
  const womensStories = [
    {
      title: 'Gallery openings',
      description: 'Pair liquid satin dresses with architectural outerwear.',
      filters: { gender: ['womens'], category: ['Dresses'] },
    },
    {
      title: 'Weekday commute',
      description: 'Sharp tailoring layered with textured knits for Calgary winters.',
      filters: { gender: ['womens'], category: ['Outerwear'] },
    },
    {
      title: 'Weekend escape',
      description: 'Relaxed separates and accessories for mountain getaways.',
      filters: { gender: ['womens'], category: ['Accessories'] },
    },
  ]

  return (
    <div className="space-y-16">
      <Hero
        eyebrow="Women · FW capsule"
        title="Fluid silhouettes and refined textures."
        subtitle="Discover dresses, outerwear, and accessories that move effortlessly from gallery nights to alpine escapes."
        ctaLabel="Browse womenswear"
        ctaTo="/browse?gender=womens"
        image="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=2000&q=80"
        stats={[
          { label: 'New arrivals', value: '12 styles' },
          { label: 'Colour story', value: 'Fig · clay · moon' },
          { label: 'Fits available', value: '00-16' },
        ]}
      />
      <CategoryGrid title="Shop by category" tiles={womensCategories} />
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Style prompts</p>
            <h2 className="font-display text-2xl">Quick journeys</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {womensStories.map((story) => (
            <Link
              key={story.title}
              to={buildFilterSearch(story.filters)}
              className="rounded-3xl border border-gray-100 bg-white/80 p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
            >
              <h3 className="font-semibold text-brand">{story.title}</h3>
              <p className="mt-2 text-sm text-brand-muted">{story.description}</p>
              <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand">
                View looks &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default WomenLandingView


