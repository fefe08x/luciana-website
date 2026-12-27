import { About } from './components/About'
import { Approach } from './components/Approach'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { useLanguage } from './hooks/useLanguage'

function App() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="relative min-h-screen overflow-x-clip bg-cream">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-sage-dark focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cream"
      >
        {t.nav.skipToContent}
      </a>

      <Navbar language={language} onLanguageChange={setLanguage} t={t} />

      <main id="contenido" tabIndex={-1}>
        <Hero t={t} />
        <About language={language} t={t} />
        <Education language={language} t={t} />
        <Approach language={language} t={t} />
        <Contact t={t} />
      </main>

      <Footer t={t} />
    </div>
  )
}

export default App
