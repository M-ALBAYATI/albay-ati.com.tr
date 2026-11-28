import { useId } from 'react'

// "Albay atı" logosu: alan adına (albay-ati) gönderme yapan satranç atı.
// Üzerinden arada bir ışık geçer; hareket azaltma açıksa durur.
const BASE = 'M16 54h32v-3.5l-3-3.5H19l-3 3.5z'
const HEAD =
  'M20.5 47C21 41.5 23.5 37 28 33.5L22.5 31.5 16.5 33C13 33.5 10.5 31 11.8 27.8L18.5 18.5C20.8 15.6 23.6 13.6 26.6 12.6L27.6 7.5 31.6 11.2C39.6 12 45.8 18.6 46.6 27.2 47.2 34.4 45.6 41.4 44 47Z'
const MANE =
  'M31.6 11.2C39.6 12 45.8 18.6 46.6 27.2 47.2 34.4 45.6 41.4 44 47H40.5C42.5 40.5 43.2 33.6 42.2 27.4 41.2 20.4 37.2 14.8 31.6 11.2Z'
const FACE = 'M18.5 18.5C20.8 15.6 23.6 13.6 26.6 12.6L27.6 7.5 31.6 11.2C28 12.6 25 15.4 23 19.4L18.5 18.5Z'

const KnightMark = ({ size = 34, className = '' }) => {
  const id = useId().replace(/:/g, '')
  const bg = `kbg${id}`
  const ring = `kring${id}`
  const head = `khead${id}`
  const clip = `kclip${id}`
  const shine = `kshine${id}`
  return (
    <svg className={`knight ${className}`} viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a1748" />
          <stop offset="1" stopColor="#140d26" />
        </linearGradient>
        <linearGradient id={ring} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0abfc" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id={head} x1="0.15" y1="0.1" x2="0.85" y2="1">
          <stop offset="0" stopColor="#f5c2fd" />
          <stop offset=".45" stopColor="#d946ef" />
          <stop offset="1" stopColor="#9333ea" />
        </linearGradient>
        <linearGradient id={shine} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={`${BASE}${HEAD}`} />
        </clipPath>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bg})`} stroke={`url(#${ring})`} strokeWidth="2" />
      <path d={BASE} fill="#a855f7" />
      <path d={HEAD} fill={`url(#${head})`} />
      <path d={MANE} fill="#7e22ce" opacity=".45" />
      <path d={FACE} fill="#fdf4ff" opacity=".55" />
      <circle cx="23.6" cy="20.4" r="1.9" fill="#140d26" />
      <circle cx="14.6" cy="28.4" r="1" fill="#140d26" opacity=".7" />
      <g clipPath={`url(#${clip})`}>
        <rect className="knight-shine" x="-30" y="0" width="18" height="64" fill={`url(#${shine})`} />
      </g>
    </svg>
  )
}
export default KnightMark
