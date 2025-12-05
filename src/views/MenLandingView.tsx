import { Link } from 'react-router-dom'

import CategoryGrid from '../components/CategoryGrid'
import Hero from '../components/Hero'
import { mensCategories } from '../data/categories'

const buildFilterSearch = (filters: { gender?: string[]; category?: string[] }) => {
  const params = new URLSearchParams()
  if (filters.gender?.length) params.set('gender', filters.gender.join(','))
  if (filters.category?.length) params.set('category', filters.category.join(','))
  const query = params.toString()
  return `/browse${query ? `?${query}` : ''}`
}

/**
 * Men's landing page with category gateway.
 */
const MenLandingView = () => {
  const mensStories = [
    {
      title: 'Office to rooftop',
      description: 'Precision suiting paired with ultralight outerwear.',
      filters: { gender: ['mens'], category: ['Outerwear'] },
    },
    {
      title: 'Weekend city ride',
      description: 'Technical knits and cropped jackets for motion.',
      filters: { gender: ['mens'], category: ['Sweaters'] },
    },
    {
      title: 'Carry-on packing list',
      description: 'Wrinkle-resistant tops and modular accessories.',
      filters: { gender: ['mens'], category: ['Accessories'] },
    },
  ]

  return (
    <div className="space-y-16">
      <Hero
        eyebrow="Men · FW capsule"
        title="Tailored statements built for city tempo."
        subtitle="Explore sharp outerwear, tactile knitwear, and engineered essentials cut for motion across Calgary, Vancouver, and beyond."
        ctaLabel="Browse menswear"
        ctaTo="/browse?gender=mens"
        image="https://images.unsplash.com/photo-1475179593777-b815d3dba9d2?auto=format&fit=crop&w=2000&q=80"
        stats={[
          { label: 'Layering guide', value: '3 climates' },
          { label: 'Colour story', value: 'Ash · midnight · amber' },
          { label: 'Footwear', value: 'Sizes 7-13' },
        ]}
      />
      <CategoryGrid title="Shop by category" tiles={mensCategories} />
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Style prompts</p>
            <h2 className="font-display text-2xl">Quick journeys</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {mensStories.map((story) => (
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

export default MenLandingView


