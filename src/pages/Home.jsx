import { ArrowRight, CalendarDays, Handshake, Trophy, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { campusImage, featuredStories, focusAreas, stats } from '../data/site'

const Home = () => {
  return (
    <div>
      <section className="page-section bg-[var(--color-paper)]">
        <div className="section-shell grid min-h-[calc(100vh-92px)] items-center gap-10 py-10 lg:grid-cols-[0.88fr_1.12fr] lg:py-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.38em] text-[var(--color-brand-soft)]">
              Alumni Association
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.04] text-[var(--color-brand)] md:text-6xl">
              Reconnect graduates. Mentor students. Grow one strong alumni network.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[rgba(44,38,33,0.76)]">
              A responsive alumni portal for registrations, search, mentorship, stories, and official college updates,
              designed around the visual language of MGM and JNEC.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-full bg-[var(--color-brand)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--color-brand-deep)]"
              >
                Join the Network
              </Link>
              <Link
                to="/search"
                className="rounded-full border border-[var(--color-brand)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-brand)] transition hover:bg-[var(--color-brand)] hover:text-white"
              >
                Explore Alumni
              </Link>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="overflow-hidden rounded-[2.2rem] border border-[rgba(122,74,38,0.1)] bg-white shadow-[0_18px_36px_rgba(73,51,33,0.08)]">
              <img
                src={campusImage}
                alt="JNEC building"
                className="h-[340px] w-full object-cover object-[42%_54%] md:h-[440px] lg:h-[520px]"
              />
            </div>

            <div className="ml-auto max-w-sm rounded-[2rem] bg-[var(--color-brand)] p-8 text-white shadow-[0_18px_36px_rgba(73,51,33,0.16)]">
              <p className="text-xs uppercase tracking-[0.34em] text-white/70">JNEC Alumni Portal</p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight">
                From campus memories to mentorship, jobs, and chapter connections.
              </h3>
              <p className="mt-4 text-base leading-7 text-white/82">
                A cleaner hero with the official JNEC building photo as content, not as a faded background.
              </p>
            </div>
          </div>
        </div>

        <div className="section-shell pb-10 lg:pb-14">
          <div className="grid gap-4 rounded-[2rem] bg-[rgba(255,253,249,0.92)] p-5 shadow-[0_18px_36px_rgba(73,51,33,0.08)] sm:grid-cols-2 xl:grid-cols-4 xl:p-6">
            {stats.map((item) => (
              <div key={item.label} className="rounded-[1.2rem] border border-[rgba(122,74,38,0.08)] bg-white px-5 py-4">
                <p className="text-3xl font-semibold text-[var(--color-brand)]">{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[var(--color-brand-soft)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section bg-[var(--color-paper)] py-16">
        <div className="section-shell grid gap-6 lg:grid-cols-3">
        {focusAreas.map(({ title, text }, index) => {
          const icons = [Users, CalendarDays, Handshake]
          const Icon = icons[index]
          return (
            <article key={title} className="rounded-[1.8rem] border border-[rgba(122,74,38,0.1)] bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(122,74,38,0.12)] text-[var(--color-brand)]">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-[var(--color-brand)]">{title}</h3>
              <p className="mt-4 text-base leading-8 text-[rgba(44,38,33,0.78)]">{text}</p>
            </article>
          )
        })}
        </div>
      </section>

      <section className="page-section bg-[var(--color-brand)] py-16 text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Why this portal matters</p>
            <h3 className="mt-5 text-4xl font-semibold leading-tight">
              The alumni office, departments, and graduates can finally collaborate from one home base.
            </h3>
            <p className="mt-6 text-lg leading-8 text-white/80">
              The interface carries the same brown-and-cream tone from your screenshots, while the
              structure is upgraded for modern use across desktop and mobile.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-brand)]"
            >
              Contact Coordinators
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {featuredStories.map((story) => (
              <article key={story.name} className="rounded-[1.7rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Trophy size={20} />
                </div>
                <h4 className="mt-5 text-2xl font-semibold">{story.name}</h4>
                <p className="mt-2 text-sm uppercase tracking-[0.14em] text-white/65">{story.role}</p>
                <p className="mt-5 text-base leading-8 text-white/82">&quot;{story.quote}&quot;</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
