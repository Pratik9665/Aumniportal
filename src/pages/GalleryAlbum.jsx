import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { cityAlbums } from '../data/site'

const GalleryAlbum = () => {
  const { citySlug } = useParams()
  const album = cityAlbums.find((item) => item.slug === citySlug)

  if (!album) {
    return (
      <section className="page-section py-14">
        <div className="section-shell">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand-soft)]">Gallery</p>
          <h2 className="mt-3 text-4xl font-semibold text-[var(--color-brand)]">Album not found</h2>
          <Link
            to="/gallery"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--color-brand)] px-6 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Back to Gallery
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="page-section py-14">
      <div className="section-shell">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-soft)]"
        >
          <ArrowLeft size={16} />
          Back to Gallery
        </Link>

        <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand-soft)]">Alumni Meet Photos</p>
            <h2 className="mt-3 text-4xl font-semibold text-[var(--color-brand)]">{album.city}</h2>
          </div>
          <p className="text-sm text-[rgba(44,38,33,0.7)]">
            Showing {album.images.length} official image{album.images.length > 1 ? 's' : ''}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {album.images.map((image, index) => (
            <article
              key={`${album.slug}-${index}`}
              className="overflow-hidden rounded-[1.8rem] border border-[rgba(122,74,38,0.12)] bg-white shadow-[0_16px_32px_rgba(73,51,33,0.07)]"
            >
              <img
                src={image}
                alt={`${album.city} alumni meet ${index + 1}`}
                className="h-72 w-full object-cover"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GalleryAlbum
