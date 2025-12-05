import { useMemo } from 'react'

import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../context/ProductContext'
import { Link } from 'react-router-dom'

/**
 * Landing page with hero and featured assortment.
 */
const HomeView = () => {
  const { products, loading } = useProducts()

  const featured = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.sales.total - a.sales.total)
        .slice(0, 4),
    [products]
  )

  const highlights = [
    {
      title: 'Canadian design language',
      description: 'Sketched in Calgary and Montreal, inspired by the Rockies and coast.',
      detail: 'In-house atelier',
    },
    {
      title: 'Responsible materials',
      description: 'Organic cotton, recycled cashmere, and traceable down across every drop.',
      detail: '68% low-impact fabrics',
    },
    {
      title: 'Complimentary tailoring',
      description: 'Two weeks of adjustments with our partner studios on every apparel purchase.',
      detail: 'Available in 24 cities',
    },
  ]

  return (
    <div className="space-y-16">
      <Hero
        eyebrow="New seasonal capsule"
        title="Everyday luxury, designed in Canada."
        subtitle="Meridian Collective curates elevated essentials for modern wardrobes using premium textiles, intuitive layering, and thoughtful tailoring."
        ctaLabel="Shop the catalog"
        ctaTo="/browse"
        image="https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=2000&q=80"
        stats={[
          { label: 'Styles online', value: `${products.length}` },
          { label: '48hr dispatch', value: 'Express shipping' },
          { label: 'Admin tools', value: 'Sales dashboard' },
        ]}
      />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-3xl border border-gray-100 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">{item.detail}</p>
            <h3 className="mt-2 font-display text-2xl text-brand">{item.title}</h3>
            <p className="mt-2 text-sm text-brand-muted">{item.description}</p>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Spotlight</p>
            <h2 className="font-display text-3xl">Featured styles</h2>
          </div>
          <Link to="/browse" className="text-sm font-semibold text-brand underline-offset-4 hover:underline">
            Browse everything
          </Link>
        </div>
        {loading ? (
          <p className="text-brand-muted">Loading products...</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default HomeView


