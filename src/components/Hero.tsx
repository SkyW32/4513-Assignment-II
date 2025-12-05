import { Link } from 'react-router-dom'

interface HeroProps {
  title: string
  subtitle: string
  ctaLabel: string
  ctaTo: string
  image: string
  eyebrow?: string
  stats?: Array<{ label: string; value: string }>
}

/**
 * Full-width hero banner for landing pages with optional stat callouts.
 */
const Hero = ({ eyebrow, title, subtitle, ctaLabel, ctaTo, image, stats }: HeroProps) => (
  <section className="relative isolate overflow-hidden rounded-[2.75rem] bg-brand text-white shadow-2xl ring-1 ring-black/10">
    <img
      src={image}
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/30 to-black/10" aria-hidden />
    <div className="relative z-10 flex flex-col gap-8 px-8 py-16 sm:px-10 lg:px-16">
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.4em] text-white/70">{eyebrow}</p>
      )}
      <div className="max-w-3xl space-y-5">
        <h1 className="font-display text-4xl leading-tight md:text-6xl">{title}</h1>
        <p className="text-base text-white/80 md:text-lg">{subtitle}</p>
      </div>
      <div className="flex flex-wrap gap-4">
        <Link
          to={ctaTo}
          className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-light hover:text-brand"
        >
          {ctaLabel}
        </Link>
      </div>
      {stats && stats.length > 0 && (
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur"
            >
              <dt className="text-xs uppercase tracking-[0.4em] text-white/70">{stat.label}</dt>
              <dd className="text-2xl font-semibold text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  </section>
)

export default Hero


