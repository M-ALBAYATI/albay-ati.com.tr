import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi'
import { atlas, jobradar, miniProjects, portfolio3d, reactProjects } from '../content'
import { AtlasBrand, JobRadarBrand } from './Brands'
import Featured from './Featured'
import Section, { Tags } from './Section'

// '2024-04' → "Nis 2024" / "Apr 2024"
const formatDate = (ym, lang) => {
  if (!ym) return ''
  const [y, m] = ym.split('-').map(Number)
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', { month: 'short', year: 'numeric' }).format(
    new Date(y, m - 1, 1),
  )
}

const ArchiveCard = ({ p, labels, lang }) => (
  <article className="card project small">
    <a className="project-img" href={p.url || p.source} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
      <img src={p.img} alt="" loading="lazy" />
    </a>
    <div className="project-body">
      <div className="project-head">
        <h3>{p.title}</h3>
        <span className="date-badge mono">{formatDate(p.date, lang)}</span>
      </div>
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

const Projects = ({ t, lang }) => {
  const [showAll, setShowAll] = useState(false)
  const r = t.react
  const s = t.side
  // Büyük React projeleri önce, ardından alıştırmalar; hepsi küçük kartlarla, tarihli
  const archive = [...reactProjects, ...miniProjects]
  const visible = showAll ? archive : archive.slice(0, 8)

  return (
    <Section id="projects" kicker={t.showcase.kicker} title={t.showcase.title}>
      {/* En iyi 3 proje, tek başlık altında */}
      <Featured id="atlas" t={t.featured} media={atlas} brand={<AtlasBrand />} />
      <Featured id="jobradar" t={t.jobradar} media={jobradar} brand={<JobRadarBrand />} reverse />
      <Featured id="portfolio3d" t={t.portfolio3d} media={portfolio3d} />

      <div className="side">
        <p className="kicker">{s.kicker}</p>
        <h3 className="sub-title">{s.title}</h3>
        <div className="side-grid">
          {s.items.map((item) => (
            <a key={item.name} className="card side-card" href={item.url} target="_blank" rel="noreferrer">
              <div>
                <div className="project-head">
                  <h4>{item.name}</h4>
                  <span className="date-badge mono">{formatDate(item.date, lang)}</span>
                </div>
                <p>{item.text}</p>
                <Tags items={item.tags} />
              </div>
              <FaGithub className="side-icon" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="archive">
        <p className="kicker">{r.kicker}</p>
        <h3 className="sub-title">{r.title}</h3>
        <p className="archive-note">{r.note}</p>
        <div className="project-grid mini">
          {visible.map((p) => (
            <ArchiveCard key={p.title} p={p} labels={r} lang={lang} />
          ))}
        </div>
        {archive.length > 8 && (
          <button className="btn btn-ghost show-more" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
            {showAll ? r.showLess : `${r.showAll} (${archive.length})`}
            <FiChevronDown className={showAll ? 'flip' : ''} />
          </button>
        )}
      </div>
    </Section>
  )
}
export default Projects
