import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { api } from '../lib/api'

const Aluminisearch = () => {
  const [filters, setFilters] = useState({ q: '', department: '', graduationYear: '' })
  const [alumni, setAlumni] = useState([])
  const [message, setMessage] = useState('Loading alumni directory...')

  const loadAlumni = async (nextFilters = filters) => {
    try {
      const result = await api.getAlumni(nextFilters)
      setAlumni(result.alumni)
      setMessage(result.alumni.length ? '' : 'No alumni matched your search.')
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    loadAlumni()
  }, [])

  const handleChange = (event) => {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    loadAlumni(filters)
  }

  return (
    <section className="page-section py-12">
      <div className="section-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand-soft)]">Search Alumni</p>
            <h2 className="mt-3 text-4xl font-semibold text-[var(--color-brand)]">Find graduates by name, batch, or department</h2>
          </div>
          <div className="rounded-full bg-[rgba(122,74,38,0.08)] p-4 text-[var(--color-brand)]">
            <Search size={26} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <input
            name="q"
            value={filters.q}
            onChange={handleChange}
            placeholder="Search by name, company, or location"
            className="border border-[var(--color-line)] bg-white px-5 py-4 outline-none focus:border-[var(--color-brand)]"
          />
          <input
            name="department"
            value={filters.department}
            onChange={handleChange}
            placeholder="Department"
            className="border border-[var(--color-line)] bg-white px-5 py-4 outline-none focus:border-[var(--color-brand)]"
          />
          <input
            name="graduationYear"
            value={filters.graduationYear}
            onChange={handleChange}
            placeholder="Graduation Year"
            className="border border-[var(--color-line)] bg-white px-5 py-4 outline-none focus:border-[var(--color-brand)]"
          />
          <button
            type="submit"
            className="bg-[var(--color-brand)] px-8 py-4 font-semibold text-white transition hover:bg-[var(--color-brand-deep)]"
          >
            Search
          </button>
        </form>

        {message ? <p className="mt-6 text-sm text-[var(--color-brand)]">{message}</p> : null}

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {alumni.map((person) => (
            <article
              key={person.id}
              className="overflow-hidden rounded-[1.8rem] border border-[rgba(122,74,38,0.12)] bg-white shadow-[0_16px_32px_rgba(73,51,33,0.07)] transition hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(73,51,33,0.12)]"
            >
              <div className="bg-[rgba(122,74,38,0.05)] px-6 py-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)] text-lg font-semibold text-white">
                    {person.firstName?.[0]}
                    {person.lastName?.[0]}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-2xl font-semibold text-[var(--color-brand)]">
                      {person.firstName} {person.lastName}
                    </h3>
                    <p className="mt-1 text-sm uppercase tracking-[0.12em] text-[var(--color-brand-soft)]">
                      {person.department}
                    </p>
                    <p className="mt-2 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand)]">
                      Batch {person.graduationYear}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 px-6 py-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-soft)]">
                    Current Role
                  </p>
                  <p className="mt-2 text-lg font-medium text-[var(--color-ink)]">{person.currentRole}</p>
                  <p className="mt-1 text-sm leading-6 text-[rgba(44,38,33,0.74)]">
                    {person.currentCompany} • {person.location}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[rgba(122,74,38,0.1)] px-4 py-2 text-sm font-medium text-[var(--color-brand)]">
                    {person.expertise}
                  </span>
                </div>

                <div className="border-t border-[rgba(122,74,38,0.1)] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-soft)]">
                    Contact
                  </p>
                  <a
                    href={`mailto:${person.email}`}
                    className="mt-2 inline-block break-all text-sm font-medium text-[var(--color-brand)] underline underline-offset-4"
                  >
                    {person.email}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Aluminisearch
