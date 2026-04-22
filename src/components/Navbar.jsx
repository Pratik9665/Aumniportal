import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/search', label: 'Alumni Search', icon: Search },
  { to: '/contact', label: 'Contact Us' },
  { to: '/connect', label: 'Connect Alumni Series' },
  { to: '/gallery', label: 'Gallery' },
]

const Navbar = ({ currentUser, onLogout }) => {
  const [open, setOpen] = useState(false)

  const baseLink =
    'rounded-full px-4 py-2 text-sm font-medium text-[var(--color-brand)] transition hover:bg-[var(--color-brand)] hover:text-white'

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(122,74,38,0.12)] bg-[rgba(255,253,249,0.95)] backdrop-blur">
      <div className="section-shell flex items-center justify-between gap-6 py-5">
        <Link to="/" className="flex items-center gap-4">
          <img
            src="https://alumni.jnec.org/assets/images/mgm-u-logo.png"
            alt="MGM University"
            className="h-14 w-auto object-contain"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--color-brand-soft)]">
              Alumni Portal
            </p>
            <h1 className="text-2xl font-semibold text-[var(--color-brand)]">
              JNEC Alumni Association
            </h1>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${baseLink} ${isActive ? 'bg-[var(--color-brand)] text-white' : ''}`
              }
            >
              <span className="flex items-center gap-2">
                {Icon ? <Icon size={15} /> : null}
                {label}
              </span>
            </NavLink>
          ))}
          {currentUser ? (
            <div className="ml-2 flex items-center gap-3">
              <div className="rounded-full bg-[rgba(122,74,38,0.08)] px-4 py-2 text-sm font-semibold text-[var(--color-brand)]">
                {currentUser.firstName} {currentUser.lastName}
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full border border-[var(--color-brand)] px-5 py-2 text-sm font-semibold text-[var(--color-brand)] transition hover:bg-[var(--color-brand)] hover:text-white"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `ml-2 rounded-full border border-[var(--color-brand)] px-5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-[var(--color-brand)] text-white'
                    : 'text-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-white'
                }`
              }
            >
              Login / Signup
            </NavLink>
          )}
        </nav>

        <button
          type="button"
          className="rounded-full border border-[var(--color-line)] p-2 text-[var(--color-brand)] lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[rgba(122,74,38,0.1)] bg-[var(--color-paper)] lg:hidden">
          <div className="section-shell flex flex-col gap-2 py-4">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--color-brand)] text-white'
                      : 'text-[var(--color-brand)] hover:bg-[rgba(122,74,38,0.08)]'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            {currentUser ? (
              <>
                <div className="rounded-2xl bg-[rgba(122,74,38,0.08)] px-4 py-3 text-sm font-semibold text-[var(--color-brand)]">
                  {currentUser.firstName} {currentUser.lastName}
                </div>
                <button
                  type="button"
                  className="rounded-2xl bg-[var(--color-brand)] px-4 py-3 text-left text-sm font-semibold text-white"
                  onClick={() => {
                    onLogout()
                    setOpen(false)
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="rounded-2xl bg-[var(--color-brand)] px-4 py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Login / Signup
              </NavLink>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
