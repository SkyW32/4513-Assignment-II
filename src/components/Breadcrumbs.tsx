interface BreadcrumbsProps {
  segments: string[]
}

/**
 * Lightweight breadcrumbs display (non-interactive per requirements).
 */
const Breadcrumbs = ({ segments }: BreadcrumbsProps) => {
  const trail = ['Home', ...segments]
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.3em] text-brand-muted">
        {trail.map((segment, index) => (
          <li key={`${segment}-${index}`} className="flex items-center gap-2">
            <span className={index === trail.length - 1 ? 'font-semibold text-brand' : ''}>{segment}</span>
            {index < trail.length - 1 && <span className="text-brand-muted/60">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumbs


