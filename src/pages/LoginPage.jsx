import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { campusImage } from '../data/site'
import { api } from '../lib/api'

const LoginPage = ({ onLogin, currentUser }) => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (currentUser) {
      navigate('/')
    }
  }, [currentUser, navigate])

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const result = await api.login(form)
      onLogin(result.user)
      setMessage(`${result.message} Session started for ${result.user.firstName} ${result.user.lastName}.`)
      navigate('/')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page-section split-panel lg:grid-cols-[1.18fr_0.82fr]">
      <div className="relative min-h-[38vh] lg:min-h-[calc(100vh-92px)]">
        <img src={campusImage} alt="Campus view" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.02),rgba(122,74,38,0.12))]" />
      </div>

      <div className="flex items-center bg-[var(--color-paper)] px-5 py-10 md:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-xl">
          <img
            src="https://alumni.jnec.org/assets/images/LogoMGM.svg"
            alt="MGM University"
            className="mx-auto h-24 w-auto opacity-70"
          />
          <h2 className="mt-6 text-center text-4xl font-semibold text-[var(--color-ink)]">Alumni Login</h2>
          <p className="mt-4 text-center text-base leading-7 text-[rgba(44,38,33,0.72)]">
            Sign in to access the alumni network, mentorship opportunities, and community updates.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <label className="block">
              <span className="mb-2 block text-lg text-[var(--color-ink)]">Email ID</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-none border border-[var(--color-line)] bg-white px-5 py-4 outline-none transition focus:border-[var(--color-brand)]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-lg text-[var(--color-ink)]">Password</span>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full rounded-none border border-[var(--color-line)] bg-white px-5 py-4 outline-none transition focus:border-[var(--color-brand)]"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--color-brand)] px-6 py-4 text-lg font-semibold text-white transition hover:bg-[var(--color-brand-deep)] disabled:cursor-not-allowed disabled:opacity-75"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {message ? <p className="mt-4 text-center text-sm text-[var(--color-brand)]">{message}</p> : null}

          <p className="mt-8 text-center text-base text-[var(--color-brand)]">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold underline underline-offset-4">
              Click to register
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
