import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ShoppingCart, LogOut, LogIn } from 'lucide-react'

import AboutDialog from '../components/AboutDialog'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductContext'
import loadingGif from '../assets/loading.gif'

const baseLinks = [
  { label: 'Home', to: '/' },
  { label: 'Women', to: '/women' },
  { label: 'Men', to: '/men' },
  { label: 'Browse', to: '/browse' },
]

/**
 * Global chrome with navigation, footer, and about dialog wiring.
 */
const AppLayout = ({ children }: { children: ReactNode }) => {
  const { itemCount } = useCart()
  const { loggedIn, logout } = useAuth()
  const { loading } = useProducts()
  const [aboutOpen, setAboutOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    ...baseLinks,
    ...(loggedIn
      ? [
          {
            label: 'Sales Dashboard',
            to: '/admin/sales',
          },
        ]
      : []),
  ]

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-brand text-white shadow-sm' : 'text-brand-muted hover:text-brand'
    }`

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-light to-white">
      {loading && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-white/90" role="status" aria-live="polite" aria-label="Loading catalog">
          <div className="flex flex-col items-center gap-4 text-brand">
            <img src={loadingGif} alt="Animated loading indicator" className="h-24 w-24" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Loading collection
            </p>
          </div>
        </div>
      )}
      <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4">
          <Link to="/" className="font-display text-2xl text-brand transition hover:text-brand-accent">
            Meridian Collective
          </Link>
          <nav className="order-3 mt-3 flex w-full items-center gap-2 overflow-x-auto rounded-full border border-gray-100 bg-white px-3 py-2 text-sm font-semibold text-brand/80 sm:order-none sm:mt-0 sm:w-auto sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
            {navItems.map((link) => (
              <NavLink key={link.to} to={link.to} className={(args) => navLinkClasses(args)}>
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={() => setAboutOpen(true)}
              className="rounded-full px-4 py-2 text-sm font-semibold text-brand hover:text-brand/80"
            >
              About
            </button>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-brand transition hover:border-brand"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs text-white">
                {itemCount}
              </span>
            </Link>
            {loggedIn ? (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand/90"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand/90"
              >
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:py-16" role="main">
        {children}
      </main>

      <footer className="border-t border-gray-100 bg-white/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-brand-muted md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="font-display text-lg text-brand">Meridian Collective</p>
            <p>COMP 4513 Assignment II · Retail SPA</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => setAboutOpen(true)} className="font-semibold text-brand underline-offset-4 hover:underline">
              About this project
            </button>
            <a
              href="https://github.com/skylarw/comp4513-a2"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              GitHub repo
            </a>
            <Link to="/browse" className="font-semibold text-brand underline-offset-4 hover:underline">
              Shop the catalog
            </Link>
          </div>
          <p className="text-xs text-brand-muted">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>

      <AboutDialog open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  )
}

export default AppLayout

