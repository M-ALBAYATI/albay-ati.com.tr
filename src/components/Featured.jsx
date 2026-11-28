import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { atlas } from '../content'
import { Tags } from './Section'

const Featured = ({ t }) => {
  const [shot, setShot] = useState(0)
  return (
    <section className="section featured" id="atlas">
      <div className="container">
        <div className="featured-card">
          <div className="featured-copy">
            <p className="kicker">{t.kicker}</p>
            <div className="featured-title">
              <img src={atlas.logo} alt="" width="56" height="56" />
              <h2>{t.name}</h2>
            </div>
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
            <div className="featured-cta">
              <a className="btn btn-primary" href={atlas.demo} target="_blank" rel="noreferrer">
                {t.demo} <FiArrowUpRight />
              </a>
              <a className="btn btn-ghost" href={atlas.source} target="_blank" rel="noreferrer">
                <FaGithub /> {t.source}
              </a>
            </div>
          </div>

          <div className="featured-media">
            <a href={atlas.demo} target="_blank" rel="noreferrer" className="shot-main">
              <img src={atlas.shots[shot].src} alt={atlas.shots[shot].alt} loading="lazy" />
            </a>
            <div className="shot-thumbs" role="tablist">
              {atlas.shots.map((s, i) => (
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
