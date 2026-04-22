import { useState } from 'react'
import { coordinators } from '../data/site'
import { api } from '../lib/api'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      const result = await api.sendContact(form)
      setStatus(result.message)
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page-section split-panel lg:grid-cols-[0.44fr_0.56fr]">
      <div className="bg-[var(--color-paper)] px-5 py-10 md:px-10 lg:px-14">
        <div className="mx-auto max-w-lg">
          <img
            src="https://alumni.jnec.org/assets/images/LogoMGM.svg"
            alt="MGM University"
            className="mx-auto h-36 w-auto opacity-70"
          />

          <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-md space-y-6">
            <label className="block">
              <span className="mb-2 block text-lg">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-lg">Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-lg">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full resize-none border border-[var(--color-line)] px-5 py-4 outline-none focus:border-[var(--color-brand)]"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--color-brand)] px-6 py-4 text-xl font-semibold text-white transition hover:bg-[var(--color-brand-deep)] disabled:cursor-not-allowed disabled:opacity-75"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {status ? <p className="text-sm text-[var(--color-brand)]">{status}</p> : null}
          </form>
        </div>
      </div>

      <div className="bg-[var(--color-brand)] px-5 py-10 text-white md:px-10 lg:px-14">
        <div className="section-shell w-full max-w-none">
          <h2 className="text-4xl font-semibold">JNEC Alumni Engagement Office</h2>
          <div className="mt-8 space-y-1 text-lg leading-9 text-white/90">
            <p className="text-2xl font-semibold">Dr. Aarti R. Salunke</p>
            <p>Head, JNEC-Alumni Engagement</p>
            <p>Phone: 7755947279</p>
            <p>Email: jnec.alumni@mgmu.ac.in</p>
          </div>

          <h3 className="mt-10 text-3xl font-semibold">Department Coordinators for you</h3>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {coordinators.map(([department, name, phone]) => (
              <article key={department} className="space-y-1 text-lg leading-9 text-white/92">
                <p className="text-[1.85rem] font-medium leading-tight">{department}</p>
                <p>{name}</p>
                <p>{phone}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
