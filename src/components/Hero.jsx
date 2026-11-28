import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowDown, FiMail } from 'react-icons/fi'
import { links } from '../content'
import HeroBackdrop from './HeroBackdrop'

const Hero = ({ t }) => {
  const h = t.hero
  return (
    <section className="hero" id="top">
      <HeroBackdrop />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{h.eyebrow}</p>
          <h1>
            <span className="hello">{h.hello}</span>
            {h.title}
          </h1>
          <p className="lead">{h.lead}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              {h.ctaProjects} <FiArrowDown />
            </a>
            <a className="btn btn-ghost" href="#contact">
              {h.ctaContact}
            </a>
          </div>
          <ul className="socials">
            <li>
              <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </li>
            <li>
              <a href={`mailto:${links.email}`} aria-label="E-mail">
                <FiMail />
              </a>
            </li>
          </ul>
        </div>

        <figure className="trace" aria-label={h.traceTitle}>
          <figcaption className="trace-head">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="mono">{h.traceTitle}</span>
          </figcaption>
          <ol className="trace-list">
            {h.trace.map(([layer, tech], i) => (
              <li key={layer} style={{ '--i': i }}>
                <span className="trace-node" aria-hidden="true" />
                <span className="trace-layer">{layer}</span>
                <span className="trace-tech mono">{tech}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>

      <div className="container">
        <dl className="stats">
          {t.stats.map(([num, label]) => (
            <div key={label} className="stat">
              <dt className="stat-num">{num}</dt>
              <dd className="stat-label">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
export default Hero
