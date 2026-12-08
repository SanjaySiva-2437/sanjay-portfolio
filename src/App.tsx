import Navbar from './components/Navbar'
import Section from './components/Section'
import Background from './components/Background'

function App() {
  return (
    <>
      <Background />
      <Navbar />

      <main>
        {/* HERO */}
        <section id="top" className="min-h-screen flex items-center px-6 pt-16">
          <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="font-mono text-sm text-muted mb-4">
                &gt; operator online <span className="text-neon-yellow">●</span>
              </p>
              <h1 className="font-display text-5xl md:text-7xl font-black text-neon-pink glow-pink leading-tight">
                SANJAY SIVA
              </h1>
              <p className="font-hud text-2xl md:text-3xl font-semibold text-neon-cyan glow-cyan mt-4">
                AI/ML &amp; Backend Engineer
              </p>
              <p className="text-lg text-muted mt-6 max-w-xl">
                Placeholder intro. One or two lines about what you build. We'll write this properly in the next phase.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <a
                  href="#projects"
                  className="font-hud text-lg font-bold bg-neon-pink text-void px-6 py-3 rounded hover:brightness-110"
                >
                  View projects
                </a>
                <a
                  href="#contact"
                  className="font-hud text-lg font-bold border border-neon-cyan text-neon-cyan px-6 py-3 rounded hover:bg-neon-cyan hover:text-void transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="aspect-square border border-dashed border-line rounded-lg flex items-center justify-center">
              <p className="font-mono text-sm text-muted text-center px-6">
                [ 3D city + character goes here in Phase 5 ]
              </p>
            </div>
          </div>
        </section>

        <Section id="about" tag="whoami" title="Operator Profile">
          <p className="text-muted">About section placeholder.</p>
        </Section>

        <Section id="skills" tag="ls ./loadout" title="Loadout">
          <p className="text-muted">Skills section placeholder.</p>
        </Section>

        <Section id="projects" tag="cat missions.log" title="Missions">
          <p className="text-muted">Projects section placeholder.</p>
        </Section>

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