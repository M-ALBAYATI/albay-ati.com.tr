import { useEffect, useState } from 'react'
import { atlas, jobradar, ui } from './content'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Work from './components/Work'
import Featured from './components/Featured'
import { AtlasBrand, JobRadarBrand } from './components/Brands'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

const read = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* depolama kapalıysa sessizce geç */
  }
}

const initialLang = () => {
  const saved = read('lang')
  if (saved === 'tr' || saved === 'en') return saved
  return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en'
}

const App = () => {
  const [lang, setLang] = useState(initialLang)
  const t = ui[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    write('lang', lang)
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'tr' ? 'en' : 'tr'))

  return (
    <>
      <Nav t={t} onToggleLang={toggleLang} readPref={read} writePref={write} />
      <main>
        <Hero t={t} />
        <Experience t={t.experience} />
        <Work t={t.work} />
        <Featured id="atlas" t={t.featured} media={atlas} brand={<AtlasBrand />} />
        <Featured
          id="jobradar"
          t={t.jobradar}
          media={jobradar}
          brand={<JobRadarBrand />}
          reverse
          tinted={false}
        />
        <Projects t={t} lang={lang} />
        <Skills t={t.skills} />
        <Contact t={t.contact} />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {t.footer}
        </div>
      </footer>
    </>
  )
}
export default App
