const Section = ({ id, kicker, title, note, children, className = '' }) => (
  <section id={id} className={`section ${className}`}>
    <div className="container">
      <header className="section-head">
        <p className="kicker">{kicker}</p>
        {title && <h2>{title}</h2>}
        {note && <p className="section-note">{note}</p>}
      </header>
      {children}
    </div>
  </section>
)
export default Section

export const Tags = ({ items }) => (
  <ul className="tags">
    {items.map((tag) => (
      <li key={tag}>{tag}</li>
    ))}
  </ul>
)
