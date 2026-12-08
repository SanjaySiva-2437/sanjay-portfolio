export default function Hero() {
  return (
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
            Placeholder intro. One or two lines about what you build. We'll write this properly soon.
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
  )
}