import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../lib/api'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubscribe = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const result = await api.subscribe({ email })
      setMessage(result.message)
      setEmail('')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <footer className="mt-20 bg-[var(--color-brand)] text-white">
      <div className="section-shell grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr_1fr]">
        <div className="space-y-6">
          <img
            src="https://alumni.jnec.org/assets/images/LogoMGM.svg"
            alt="MGM University"
            className="h-28 w-auto opacity-75"
          />
          <div className="space-y-2 text-base leading-8 text-white/90">
            <p>MGM Campus, CIDCO, N-6, Chhatrapati Sambhajinagar - 431003</p>
            <p>Maharashtra, India</p>
            <p>Tel: 0240-6481000</p>
            <p>Email: principal@jnec.ac.in</p>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-semibold">Useful Links</h3>
          <div className="mt-3 h-1 w-18 rounded-full bg-[var(--color-accent)]" />
          <div className="mt-8 grid grid-cols-2 gap-4 text-lg text-white/90">
            <Link to="/">Home</Link>
            <Link to="/search">Alumni Search</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/connect">Connect Series</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-semibold">Subscribe</h3>
          <div className="mt-3 h-1 w-18 rounded-full bg-[var(--color-accent)]" />
          <p className="mt-8 text-lg leading-8 text-white/90">
            Don&apos;t miss new alumni updates, chapter meet announcements, and mentorship opportunities.
          </p>
          <form onSubmit={handleSubscribe} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="Email Address"
              className="min-w-0 flex-1 rounded-none border border-white/30 bg-[rgba(255,255,255,0.92)] px-5 py-4 text-[var(--color-ink)] outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="border border-white/40 bg-[var(--color-brand-deep)] px-7 py-4 font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'Saving...' : 'Subscribe'}
            </button>
          </form>
          {message ? <p className="mt-3 text-sm text-white/80">{message}</p> : null}
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-white/75">
        © Designed & developed for the college alumni community
      </div>
    </footer>
  )
}

export default Footer
