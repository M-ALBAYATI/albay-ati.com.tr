import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi'
import { miniProjects, reactProjects } from '../content'
import Section, { Tags } from './Section'

const ProjectCard = ({ p, labels, small }) => (
  <article className={small ? 'card project small' : 'card project'}>
    <a
      className="project-img"
      href={p.url || p.source}
      target="_blank"
      rel="noreferrer"
      tabIndex={-1}
      aria-hidden="true"
    >
      <img src={p.img} alt="" loading="lazy" />
    </a>
    <div className="project-body">
      <h3>{p.title}</h3>
      {p.tags && <Tags items={p.tags} />}
      <div className="project-links">
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer">
            {labels.live} <FiArrowUpRight />
          </a>
        )}
        <a href={p.source} target="_blank" rel="noreferrer">
          <FaGithub /> {labels.source}
        </a>
      </div>
    </div>
  </article>
)

const Projects = ({ t }) => {
  const [showAll, setShowAll] = useState(false)
  const r = t.react
  const s = t.side
  const visibleMini = showAll ? miniProjects : miniProjects.slice(0, 4)

  return (
    <Section id="projects" kicker={r.kicker} title={r.title}>
      <div className="project-grid">
        {reactProjects.map((p) => (
          <ProjectCard key={p.title} p={p} labels={r} />
        ))}
      </div>

      <h3 className="sub-title">{r.mini}</h3>
      <div className="project-grid mini">
        {visibleMini.map((p) => (
          <ProjectCard key={p.title} p={p} labels={r} small />
        ))}
      </div>
      <button className="btn btn-ghost show-more" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
        {showAll ? r.showLess : `${r.showAll} (${miniProjects.length})`}
        <FiChevronDown className={showAll ? 'flip' : ''} />
      </button>

      <div className="side">
        <p className="kicker">{s.kicker}</p>
        <h3 className="sub-title">{s.title}</h3>
        <div className="side-grid">
          {s.items.map((item) => (
            <a key={item.name} className="card side-card" href={item.url} target="_blank" rel="noreferrer">
              <div>
                <h4>{item.name}</h4>
                <p>{item.text}</p>
                <Tags items={item.tags} />
              </div>
              <FaGithub className="side-icon" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </Section>
  )
}
export default Projects
