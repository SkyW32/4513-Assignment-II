import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'

/**
 * Simple credential gate for admin-only features.
 */
const LoginView = () => {
  const { login, loggedIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = (location.state as { from?: { pathname: string } } | undefined)?.from
    ?.pathname ?? '/'
  const [email, setEmail] = useState('admin@comp4513.ca')
  const [password, setPassword] = useState('fashion-forward')
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const success = await login(email, password)
    if (!success) {
      setError('Invalid credentials. Hint: check the assignment brief.')
      return
    }
    navigate(redirectTo)
  }

  useEffect(() => {
    if (loggedIn) {
      navigate(redirectTo, { replace: true })
    }
  }, [loggedIn, navigate, redirectTo])

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-gray-100 bg-white p-8 shadow-xl">
      <div className="space-y-2 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Admin Access</p>
        <h1 className="font-display text-3xl">Sign in</h1>
        <p className="text-sm text-brand-muted">
          This login is simulated for COMP 4513 to unlock the dashboard and drawer tooling.
        </p>
      </div>
      <div className="rounded-2xl bg-brand-light/60 p-4 text-sm text-brand">
        <p className="font-semibold text-brand">Demo credentials</p>
        <p>admin@comp4513.ca / fashion-forward</p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-semibold text-brand">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-2"
          />
        </label>
        <label className="block text-sm font-semibold text-brand">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-2"
          />
        </label>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <div className="space-y-3">
          <button type="submit" className="w-full rounded-full bg-brand px-4 py-3 font-semibold text-white">
            Login
          </button>
          <button
            type="button"
            className="w-full rounded-full border border-gray-200 px-4 py-3 text-sm font-semibold text-brand"
          >
            Register (coming soon)
          </button>
        </div>
      </form>
    </div>
  )
}

export default LoginView

