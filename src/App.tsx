const swatches = [
  { name: 'void', cls: 'bg-void' },
  { name: 'panel', cls: 'bg-panel' },
  { name: 'line', cls: 'bg-line' },
  { name: 'neon-pink', cls: 'bg-neon-pink' },
  { name: 'neon-cyan', cls: 'bg-neon-cyan' },
  { name: 'neon-yellow', cls: 'bg-neon-yellow' },
  { name: 'ink', cls: 'bg-ink' },
  { name: 'muted', cls: 'bg-muted' },
]

function App() {
  return (
    <main className="min-h-screen px-6 py-16 max-w-4xl mx-auto space-y-10">
      <h1 className="font-display text-5xl md:text-7xl font-black text-neon-pink glow-pink">
        SANJAY.SYS
      </h1>

      <p className="font-hud text-2xl font-semibold text-neon-cyan glow-cyan">
        AI/ML &amp; Backend Engineer
      </p>

      <p className="font-mono text-sm text-muted">
        &gt; initializing operator profile... <span className="text-neon-yellow">OK</span>
      </p>

      <p className="text-lg max-w-2xl">
        Body text in Inter. This stays plain and readable so recruiters can
        actually read about your projects.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {swatches.map((s) => (
          <div key={s.name} className="border border-line rounded-md overflow-hidden">
            <div className={`${s.cls} h-16`} />
            <p className="font-mono text-xs p-2 text-muted">{s.name}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default App