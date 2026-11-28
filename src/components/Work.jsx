import { FiLock } from 'react-icons/fi'
import Section, { Tags } from './Section'

const Work = ({ t }) => (
  <Section id="work" kicker={t.kicker} title={t.title}>
    <div className="work-grid">
      {t.items.map((item, i) => (
        <article key={item.name} className="card work-card">
          <span className="work-index mono">0{i + 1}</span>
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          <Tags items={item.tags} />
        </article>
      ))}
    </div>
    <p className="private-note">
      <FiLock aria-hidden="true" /> {t.note}
    </p>
  </Section>
)
export default Work
