import Section from './Section'

const Experience = ({ t }) => (
  <Section id="experience" kicker={t.kicker} title={t.title}>
    <ol className="timeline">
      {t.items.map((item) => (
        <li key={item.role + item.date} className="tl-item">
          <div className="tl-date mono">{item.date}</div>
          <div className="tl-body">
            <h3>{item.role}</h3>
            <p className="tl-org">{item.org}</p>
            <ul className="tl-points">
              {item.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  </Section>
)
export default Experience
