import { Quote } from 'lucide-react'
import { useEffect, useState } from 'react'
import { api } from '../lib/api'

const Connect = () => {
  const [stories, setStories] = useState([])
  const [message, setMessage] = useState('Loading alumni stories...')

  useEffect(() => {
    const loadStories = async () => {
      try {
        const result = await api.getStories()
        setStories(result.stories)
        setMessage('')
      } catch (error) {
        setMessage(error.message)
      }
    }

    loadStories()
  }, [])

  return (
    <section className="page-section">
      <div className="bg-[var(--color-brand)] py-16 text-white">
        <div className="section-shell">
          <p className="text-sm uppercase tracking-[0.3em] text-white/60">Connect Alumni Series</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight">
            Feature alumni journeys, mentorship offers, and city chapter energy in one curated stream.
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/80">
            This route is ready for spotlight interviews, webinar recaps, and alumni success stories that
            students can explore by department and domain.
          </p>
        </div>
      </div>

      {message ? <p className="section-shell mt-6 text-sm text-[var(--color-brand)]">{message}</p> : null}

      <div className="section-shell grid gap-6 py-10 lg:grid-cols-2">
        {stories.map((story) => (
          <article
            key={story.id}
            className="flex h-full flex-col rounded-[1.8rem] border border-[rgba(122,74,38,0.12)] bg-white p-7 shadow-[0_16px_32px_rgba(73,51,33,0.07)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(122,74,38,0.1)] text-[var(--color-brand)]">
                <Quote size={22} />
              </div>
              <div className="rounded-full bg-[rgba(122,74,38,0.08)] px-4 py-2 text-sm font-medium text-[var(--color-brand)]">
                Theme: {story.theme}
              </div>
            </div>

            <div>
              <h3 className="mt-6 text-2xl font-semibold leading-tight text-[var(--color-brand)]">
                {story.title}
              </h3>
              <p className="mt-3 text-sm uppercase tracking-[0.16em] text-[var(--color-brand-soft)]">
                {story.speaker} • {story.batch}
              </p>
            </div>

            <p className="mt-5 flex-1 text-base leading-8 text-[rgba(44,38,33,0.78)]">{story.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Connect
