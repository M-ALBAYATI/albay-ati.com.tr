import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiCpu, FiLock } from 'react-icons/fi'
import { Tags } from './Section'

// Öne çıkan proje bloğu: Atlas ve JobRadar aynı bileşeni kullanır.
// media: { shots, demo?, source? }  —  brand: projenin kendi başlığı (Brands.jsx)
// t: metinler (kicker, name, text, points, tags, demo?, source?, note?)
const Featured = ({ id, t, media, brand, reverse = false, tinted = true }) => {
  const [shot, setShot] = useState(0)
  const current = media.shots[shot]
  const mainHref = media.demo || media.source

  return (
    <section className={`section featured theme-${id}${tinted ? ' tinted' : ''}`} id={id}>
      <div className="container">
        <div className={reverse ? 'featured-card reverse' : 'featured-card'}>
          <div className="featured-copy">
            <p className="kicker">{t.kicker}</p>
            <h2 className="sr-only">{t.name}</h2>
            {brand}
            {t.ai && (
              <p className="ai-badge">
                <FiCpu aria-hidden="true" /> {t.ai}
              </p>
            )}
            <p className="featured-text">{t.text}</p>
            <dl className="featured-points">
              {t.points.map(([title, text]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
            <Tags items={t.tags} />
            {(media.demo || media.source) && (
              <div className="featured-cta">
                {media.demo && (
                  <a className="btn btn-primary" href={media.demo} target="_blank" rel="noreferrer">
                    {t.demo} <FiArrowUpRight />
                  </a>
                )}
                {media.source && (
                  <a className="btn btn-ghost" href={media.source} target="_blank" rel="noreferrer">
                    <FaGithub /> {t.source}
                  </a>
                )}
              </div>
            )}
            {t.note && (
              <p className="private-note">
                <FiLock aria-hidden="true" /> {t.note}
              </p>
            )}
          </div>

          <div className="featured-media">
            {mainHref ? (
              <a href={mainHref} target="_blank" rel="noreferrer" className="shot-main">
                <img src={current.src} alt={current.alt} loading="lazy" />
              </a>
            ) : (
              <div className="shot-main">
                <img src={current.src} alt={current.alt} loading="lazy" />
              </div>
            )}
            <div
              className="shot-thumbs"
              role="tablist"
              style={{ gridTemplateColumns: `repeat(${media.shots.length}, 1fr)` }}
            >
              {media.shots.map((s, i) => (
                <button
                  key={s.src}
                  role="tab"
                  aria-selected={i === shot}
                  className={i === shot ? 'active' : ''}
                  onClick={() => setShot(i)}
                >
                  <img src={s.src} alt={s.alt} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Featured
