import Section from './Section'

const Skills = ({ t }) => (
  <Section id="skills" kicker={t.kicker} title={t.title}>
    <div className="skills">
      {t.groups.map(([group, items]) => (
        <div key={group} className="skill-row">
          <h3>{group}</h3>
          <ul className="skill-list">
            {items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="skill-row">
        <h3>{t.languages}</h3>
        <ul className="skill-list">
          {t.langs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
)
export default Skills
