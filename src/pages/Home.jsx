import { ArrowRight, CalendarDays, Handshake, Search, Trophy, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { campusImage, featuredStories, focusAreas, stats } from '../data/site'

const heroHighlights = ['Mentorship-ready network', 'Verified alumni connections', 'Events, jobs, and reunions']

const quickLinks = [
  {
    title: 'Build your alumni profile',
    text: 'Register in minutes and start reconnecting with your batch, branch, and mentors.',
    to: '/register',
    cta: 'Start Registration',
    icon: Users,
  },
  {
    title: 'Find alumni by branch or city',
    text: 'Search the network faster and discover people who can open real opportunities.',
    to: '/search',
    cta: 'Search Directory',
    icon: Search,
  },
]

const Home = () => {
  return (
    <div>
      <section className="page-section bg-[var(--color-paper)]">
        <div className="section-shell grid min-h-[calc(100vh-92px)] gap-8 py-8 md:gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:pt-6 lg:pb-16 xl:gap-14">
          <div className="max-w-2xl pt-1">
            <div className="inline-flex items-center rounded-full border border-[rgba(122,74,38,0.14)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-[var(--color-brand-soft)] shadow-[0_10px_24px_rgba(73,51,33,0.06)]">
              Alumni Association
            </div>
            <h2 className="mt-5 max-w-xl text-[clamp(2.7rem,6vw,5.4rem)] font-semibold leading-[0.98] text-[var(--color-brand)]">
              Reconnect graduates. Mentor students. Grow one strong alumni network.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[rgba(44,38,33,0.76)] sm:text-lg sm:leading-8">
              A responsive alumni portal for registrations, search, mentorship, stories, and official college updates,
              designed around the visual language of MGM and JNEC.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {heroHighlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-full bg-[rgba(122,74,38,0.08)] px-4 py-2 text-sm font-medium text-[var(--color-brand)]"
                >
                  {highlight}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-full bg-[var(--color-brand)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[var(--color-brand-deep)] sm:w-auto"
              >
                Join the Network
              </Link>
              <Link
                to="/search"
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-brand)] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-brand)] transition hover:bg-[var(--color-brand)] hover:text-white sm:w-auto"
              >
                Explore Alumni
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {quickLinks.map(({ title, text, to, cta, icon: Icon }) => (
                <Link
                  key={title}
                  to={to}
                  className="group rounded-[1.7rem] border border-[rgba(122,74,38,0.1)] bg-white p-5 shadow-[0_18px_36px_rgba(73,51,33,0.07)] transition hover:-translate-y-1 hover:shadow-[0_22px_40px_rgba(73,51,33,0.12)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(122,74,38,0.12)] text-[var(--color-brand)]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[var(--color-brand)]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[rgba(44,38,33,0.76)]">{text}</p>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-brand)]">
                    {cta}
                    <ArrowRight
                      size={15}
                      className="transition duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:gap-5">
            <div className="relative overflow-hidden rounded-[2.2rem] border border-[rgba(122,74,38,0.1)] bg-white shadow-[0_18px_36px_rgba(73,51,33,0.08)]">
              <img
                src={campusImage}
                alt="JNEC building"
                className="h-[280px] w-full object-cover object-[42%_54%] sm:h-[360px] md:h-[460px] lg:h-[520px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(44,38,33,0.8)] via-[rgba(44,38,33,0.16)] to-transparent p-5 sm:p-7">
                <p className="text-xs uppercase tracking-[0.3em] text-white/72">JNEC Campus Network</p>
                <p className="mt-3 max-w-md text-lg font-semibold leading-7 text-white sm:text-2xl sm:leading-8">
                  One place for alumni stories, student guidance, chapter updates, and career support.
                </p>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="rounded-[2rem] bg-[var(--color-brand)] p-6 text-white shadow-[0_18px_36px_rgba(73,51,33,0.16)] sm:p-8">
                <p className="text-xs uppercase tracking-[0.34em] text-white/70">JNEC Alumni Portal</p>
                <h3 className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
                  From campus memories to mentorship, jobs, and chapter connections.
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/82 sm:text-base">
                  The homepage now leads visitors into the network faster, with stronger actions and a cleaner visual flow.
                </p>
              </div>

              <div className="rounded-[2rem] border border-[rgba(122,74,38,0.1)] bg-[rgba(255,253,249,0.96)] p-6 shadow-[0_18px_36px_rgba(73,51,33,0.08)] sm:p-7">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-brand-soft)]">Quick Access</p>
                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-3xl font-semibold text-[var(--color-brand)]">18</p>
                    <p className="mt-1 text-sm leading-6 text-[rgba(44,38,33,0.72)]">
                      active city chapters keeping alumni visible beyond campus.
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-semibold text-[var(--color-brand)]">850+</p>
                    <p className="mt-1 text-sm leading-6 text-[rgba(44,38,33,0.72)]">
                      mentorship sessions that turn alumni presence into student confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-shell pb-10 lg:pb-14">
          <div className="grid gap-4 rounded-[2rem] bg-[rgba(255,253,249,0.92)] p-4 shadow-[0_18px_36px_rgba(73,51,33,0.08)] sm:grid-cols-2 sm:p-5 xl:grid-cols-4 xl:p-6">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.3rem] border border-[rgba(122,74,38,0.08)] bg-white px-5 py-4 transition hover:-translate-y-1 hover:shadow-[0_18px_32px_rgba(73,51,33,0.09)]"
              >
                <p className="text-3xl font-semibold text-[var(--color-brand)]">{item.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[var(--color-brand-soft)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section bg-[var(--color-paper)] py-14 sm:py-16">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand-soft)]">What alumni can do here</p>
            <h3 className="mt-4 text-3xl font-semibold leading-tight text-[var(--color-brand)] sm:text-4xl">
              A homepage that quickly shows value, not just information.
            </h3>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {focusAreas.map(({ title, text }, index) => {
              const icons = [Users, CalendarDays, Handshake]
              const Icon = icons[index]
              return (
                <article
                  key={title}
                  className="rounded-[1.8rem] border border-[rgba(122,74,38,0.1)] bg-white p-6 shadow-[0_16px_32px_rgba(73,51,33,0.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_38px_rgba(73,51,33,0.1)] sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(122,74,38,0.12)] text-[var(--color-brand)]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[var(--color-brand)]">{title}</h3>
                  <p className="mt-4 text-base leading-8 text-[rgba(44,38,33,0.78)]">{text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="page-section bg-[var(--color-brand)] py-14 text-white sm:py-16">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_18px_36px_rgba(30,20,12,0.14)] backdrop-blur sm:p-8 lg:sticky lg:top-28">
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">Why this portal matters</p>
            <h3 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              The alumni office, departments, and graduates can finally collaborate from one home base.
            </h3>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.12)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[rgba(255,255,255,0.18)]"
              >
                Contact Coordinators
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
            {featuredStories.map((story) => (
              <article
                key={story.name}
                className="flex h-full flex-col rounded-[1.7rem] border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/14"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Trophy size={20} />
                </div>
                <h4 className="mt-5 text-2xl font-semibold">{story.name}</h4>
                <p className="mt-2 text-sm uppercase tracking-[0.14em] text-white/65">{story.role}</p>
                <p className="mt-5 flex-1 text-base leading-8 text-white/82">&quot;{story.quote}&quot;</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
