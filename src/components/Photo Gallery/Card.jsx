import { Link } from 'react-router-dom'

const Card = ({ url, location, path, photoCount = 0 }) => {
  return (
    <Link to={path} className="block h-full">
      <div className="h-full overflow-hidden rounded-[1.8rem] border border-[rgba(122,74,38,0.12)] bg-white shadow-[0_16px_32px_rgba(73,51,33,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(73,51,33,0.12)]">
        <img 
          src={url} 
          alt={`Photos of ${location}`} 
          className="h-64 w-full object-cover"
        />

        <div className="px-6 py-6 text-center">
          <h3 className="text-2xl font-semibold text-[var(--color-brand)]">{location}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.14em] text-[var(--color-brand-soft)]">
            Alumni Meet
          </p>
          <p className="mt-4 text-sm text-[rgba(44,38,33,0.65)]">Total Photos - {photoCount}</p>
        </div>
      </div>
    </Link>
  )
}

export default Card
