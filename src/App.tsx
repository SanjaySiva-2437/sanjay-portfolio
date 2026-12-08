import Navbar from './components/Navbar'
import Section from './components/Section'
import Background from './components/Background'
import Hero from './sections/Hero'
import Projects from './sections/Projects'

function App() {
  return (
    <>
      <Background />
      <Navbar />

      <main>
        <Hero />

        <Section id="about" tag="whoami" title="Operator Profile">
          <p className="text-muted">About section placeholder.</p>
        </Section>

        <Section id="skills" tag="ls ./loadout" title="Loadout">
          <p className="text-muted">Skills section placeholder.</p>
        </Section>

        <Projects />

        <Section id="experience" tag="history" title="Experience Log">
          <p className="text-muted">Experience timeline placeholder.</p>
        </Section>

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