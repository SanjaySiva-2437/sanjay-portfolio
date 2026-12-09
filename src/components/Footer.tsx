export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-muted">
        <p>© 2026 Sanjay Siva</p>
        <p>
          Built with React, TypeScript, Tailwind &amp; Vite <span className="text-neon-pink">//</span>{' '}
          <a href="#top" className="hover:text-neon-cyan">back to top ↑</a>
        </p>
      </div>
    </footer>
  )
}