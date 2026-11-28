import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowDown, FiMail } from 'react-icons/fi'
import { links } from '../content'
import HeroBackdrop from './HeroBackdrop'
import TraceCard from './TraceCard'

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

        <TraceCard title={h.traceTitle} trace={h.trace} />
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
