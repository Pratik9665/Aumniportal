import Card from '../components/Photo Gallery/Card'
import { cityAlbums } from '../data/site'

const Gallary = () => {
  return (
    <section className="page-section">
      <div className="bg-[var(--color-paper)] py-14">
        <div className="section-shell flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-brand-soft)]">Photo Gallery</p>
            <h2 className="mt-3 text-4xl font-semibold text-[var(--color-brand)]">Explore alumni meet photos city by city</h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-[rgba(44,38,33,0.76)]">
           
          </p>
        </div>
      </div>

      <div className="section-shell grid gap-6 py-10 sm:grid-cols-2 xl:grid-cols-4">
        {cityAlbums.map((album) => (
          <Card
            key={album.slug}
            url={album.coverImage}
            location={album.city}
            path={`/gallery/${album.slug}`}
            photoCount={album.photoCount}
          />
        ))}
      </div>
    </section>
  )
}

export default Gallary
