import Navbar from './components/Navbar'
import Section from './components/Section'
import Background from './components/Background'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'

function App() {
  return (
    <>
      <Background />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />

        <Section id="contact" tag="ping sanjay" title="Uplink">
          <p className="text-muted">Contact section placeholder.</p>
        </Section>
      </main>

      <footer className="border-t border-line px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-muted">
          <p>© 2026 Sanjay Siva</p>
          <p>Built with React, TypeScript, Tailwind &amp; Vite</p>
        </div>
      </footer>
    </>
  )
}

export default App