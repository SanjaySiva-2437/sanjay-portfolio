import { useState } from 'react'
import Section from '../components/Section'

const EMAIL = 'sanjaysiva2405@gmail.com'

const channels = [
  { label: 'GitHub', handle: 'SanjaySiva-2437', href: 'https://github.com/SanjaySiva-2437' },
  { label: 'LinkedIn', handle: 'sanjay-siva', href: 'https://www.linkedin.com/in/sanjay-siva-250a64288/' },
  // Delete the next line if you don't want your number public
  { label: 'Phone', handle: '+91 84380 25816', href: 'tel:+918438025816' },
  { label: 'Resume', handle: 'resume.pdf', href: '/resume.pdf' },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard
      .writeText(EMAIL)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
      .catch(() => {})
  }

  return (
    <Section id="contact" tag="ping sanjay" title="Uplink">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: call to action */}
        <div>
          <p className="text-lg text-muted leading-relaxed max-w-lg">
            Looking for an engineer who can take an AI idea all the way to a working product? Open a
            channel. I usually reply within a day.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="block mt-8 font-display text-xl sm:text-2xl md:text-3xl font-bold text-neon-cyan glow-cyan break-all hover:text-neon-yellow transition-colors"
          >
            {EMAIL}
          </a>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href={`mailto:${EMAIL}`}
              className="font-hud text-lg font-bold bg-neon-pink text-void px-6 py-3 rounded hover:brightness-110"
            >
              Send a message
            </a>
            <button
              onClick={copyEmail}
              className="font-hud text-lg font-bold border border-neon-cyan text-neon-cyan px-6 py-3 rounded hover:bg-neon-cyan hover:text-void transition-colors"
            >
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
          </div>
        </div>

        {/* Right: terminal panel */}
        <div className="bg-panel/80 backdrop-blur-sm border border-line rounded-lg overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
            <span className="h-3 w-3 rounded-full bg-neon-pink" />
            <span className="h-3 w-3 rounded-full bg-neon-yellow" />
            <span className="h-3 w-3 rounded-full bg-neon-cyan" />
            <p className="font-mono text-xs text-muted ml-3">uplink.sh</p>
          </div>

          <div className="p-5 font-mono text-sm space-y-4">
            <p className="text-muted">
              <span className="text-neon-pink">$</span> ./list-channels
            </p>
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') || c.href.endsWith('.pdf') ? '_blank' : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border border-line rounded px-4 py-3 hover:border-neon-cyan transition-colors"
              >
                <span className="text-neon-cyan">{c.label}</span>
                <span className="text-muted group-hover:text-ink truncate">{c.handle} →</span>
              </a>
            ))}
            <p className="text-muted">
              <span className="text-neon-pink">$</span>{' '}
              <span className="inline-block w-2 h-4 bg-neon-cyan align-middle animate-pulse" />
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}