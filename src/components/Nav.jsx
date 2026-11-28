import { useEffect, useState } from 'react'
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import KnightMark from './KnightMark'

const sections = ['experience', 'work', 'projects', 'skills', 'contact']

const systemDark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches

const Nav = ({ t, onToggleLang, readPref, writePref }) => {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    const saved = readPref('theme')
    return saved ? saved === 'dark' : systemDark()
  })

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  const toggleTheme = () => {
    setDark((d) => {
      writePref('theme', d ? 'light' : 'dark')
      return !d
    })
  }

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="Mübarek Albayatı">
          <KnightMark size={36} className="brand-knight" />
          <span className="brand-name">
            Mübarek <b>Albayatı</b>
          </span>
        </a>

        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Ana menü">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="chip-btn" onClick={onToggleLang} lang={t.langLabel === 'English' ? 'en' : 'tr'}>
            {t.langLabel === 'English' ? 'EN' : 'TR'}
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={t.themeLabel} title={t.themeLabel}>
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
export default Nav
