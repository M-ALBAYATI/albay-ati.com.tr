import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'
import { links } from '../content'

const Contact = ({ t }) => (
  <section className="section contact" id="contact">
    <div className="container contact-inner">
      <p className="kicker">{t.kicker}</p>
      <h2>{t.title}</h2>
      <p className="lead">{t.text}</p>
      <a className="btn btn-primary btn-lg" href={`mailto:${links.email}`}>
        <FiMail /> {t.email}
      </a>
      <p className="mono contact-mail">{links.email}</p>
      <ul className="socials center">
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
      </ul>
    </div>
  </section>
)
export default Contact
