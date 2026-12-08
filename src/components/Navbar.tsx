import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line bg-void/80 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display font-bold text-neon-pink glow-pink tracking-wider">
          SANJAY.SYS
        </a>

        <ul className="hidden md:flex gap-8 font-hud text-lg font-semibold">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-muted hover:text-neon-cyan transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden font-hud font-semibold text-neon-cyan border border-line px-3 py-1 rounded"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? 'CLOSE' : 'MENU'}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-line bg-void px-6 py-4 space-y-4 font-hud text-xl font-semibold">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-ink hover:text-neon-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}