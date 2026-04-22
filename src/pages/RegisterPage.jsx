import { useState } from 'react'
import { Link } from 'react-router-dom'
import { campusImage } from '../data/site'
import { api } from '../lib/api'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
  graduationYear: '',
  currentCompany: '',
  password: '',
  confirmPassword: '',
}

const RegisterPage = () => {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (form.password !== form.confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const result = await api.register(form)
      setMessage(result.message)
      setForm(initialForm)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page-section split-panel lg:grid-cols-[1.12fr_0.88fr]">
      <div className="relative min-h-[42vh] lg:min-h-[calc(100vh-92px)]">
        <img src={campusImage} alt="Campus view" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03),rgba(122,74,38,0.14))]" />
      </div>

      <div className="bg-[var(--color-paper)] px-5 py-10 md:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-xl">
          <img
            src="https://alumni.jnec.org/assets/images/LogoMGM.svg"
            alt="MGM University"
            className="mx-auto h-24 w-auto opacity-70"
          />
          <h2 className="mt-6 text-center text-4xl font-semibold leading-tight text-[var(--color-ink)]">
            Register to Become a Member
          </h2>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="First Name" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            <input name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Last Name" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="Email ID" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            <div className="grid gap-5 md:grid-cols-2">
              <input name="department" value={form.department} onChange={handleChange} required placeholder="Department" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
              <input name="graduationYear" value={form.graduationYear} onChange={handleChange} required placeholder="Graduation Year" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            </div>
            <input name="currentCompany" value={form.currentCompany} onChange={handleChange} required placeholder="Current Company / Role" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            <input name="password" type="password" minLength="6" value={form.password} onChange={handleChange} required placeholder="Password (minimum 6 characters)" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            <input name="confirmPassword" type="password" minLength="6" value={form.confirmPassword} onChange={handleChange} required placeholder="Confirm Password" className="border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]" />
            <button
              type="submit"
              disabled={loading}
              className="mt-2 bg-[var(--color-brand)] px-6 py-4 text-lg font-semibold text-white transition hover:bg-[var(--color-brand-deep)] disabled:cursor-not-allowed disabled:opacity-75"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>

          {message ? <p className="mt-4 text-center text-sm text-[var(--color-brand)]">{message}</p> : null}

          <p className="mt-8 text-center text-base text-[var(--color-brand)]">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold underline underline-offset-4">
              Click to login
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default RegisterPage
