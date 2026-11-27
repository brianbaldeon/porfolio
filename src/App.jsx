import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import ScrollProgress from './components/ui/ScrollProgress'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-paper text-ink transition-colors duration-300 dark:bg-ink-deep dark:text-paper">
        <ScrollProgress />
        <Navbar />
        <main className="overflow-x-clip">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
