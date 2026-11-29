import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiCpu, FiLock } from 'react-icons/fi'
import { Tags } from './Section'

// Öne çıkan proje bloğu: Atlas, JobRadar ve 3D Portfolio aynı bileşeni kullanır.
// Üçü de "Projeler" bölümünde, tek başlık altında art arda durur.
// media: { shots, demo?, overview?, source? }  —  brand: projenin kendi başlığı (Brands.jsx); yoksa adı yazılır
// t: metinler (kicker, name, text, points, tags, ai?, demo?, overview?, source?, note?)
const Featured = ({ id, t, media, brand, reverse = false }) => {
  const [shot, setShot] = useState(0)
  const current = media.shots[shot]
  const mainHref = media.demo || media.source

  return (
    <article className={`featured theme-${id}`} id={id}>
      <div className={reverse ? 'featured-card reverse' : 'featured-card'}>
        <div className="featured-copy">
          <p className="kicker">{t.kicker}</p>
          {brand ? (
            <>
              <h3 className="sr-only">{t.name}</h3>
              {brand}
            </>
          ) : (
            <h3 className="featured-name">{t.name}</h3>
          )}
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
              {media.overview && (
                <a className="btn btn-ghost" href={media.overview} target="_blank" rel="noreferrer">
                  {t.overview}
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
          {media.shots.length > 1 && (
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
          )}
        </div>
      </div>
    </article>
  )
}
export default Featured
