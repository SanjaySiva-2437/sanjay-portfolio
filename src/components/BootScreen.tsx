import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const LINES = [
  { text: '> initializing SANJAY.SYS kernel', ok: false },
  { text: '> loading neural modules ..........', ok: true },
  { text: '> mounting /projects ..............', ok: true },
  { text: '> compiling loadout ...............', ok: true },
  { text: '> establishing uplink .............', ok: true },
  { text: '> decrypting operator profile .....', ok: true },
  { text: '> ACCESS GRANTED', ok: false },
]

type Props = {
  onDone: () => void
}

export default function BootScreen({ onDone }: Props) {
  const [count, setCount] = useState(0)

  // Stop the page scrolling while booting
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  // Print one line at a time, then finish
  useEffect(() => {
    if (count < LINES.length) {
      const t = setTimeout(() => setCount((c) => c + 1), 280)
      return () => clearTimeout(t)
    }
    const t = setTimeout(onDone, 600)
    return () => clearTimeout(t)
  }, [count, onDone])

  // Any key skips
  useEffect(() => {
    const skip = () => onDone()
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [onDone])

  const pct = Math.round((count / LINES.length) * 100)

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-void flex items-center justify-center px-6 cursor-pointer"
      onClick={onDone}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.6 }}
      role="status"
      aria-live="polite"
    >
      <div className="bg-scanlines absolute inset-0 pointer-events-none" />

      <div className="relative w-full max-w-xl font-mono text-sm">
        <p className="font-display text-2xl md:text-3xl font-bold text-neon-pink glow-pink mb-8">
          <span className="glitch" data-text="SANJAY.SYS">SANJAY.SYS</span>
        </p>

        <ul className="space-y-2 min-h-[13rem]">
          {LINES.slice(0, count).map((l, i) => (
            <li
              key={l.text}
              className={i === LINES.length - 1 ? 'text-neon-yellow font-semibold' : 'text-muted'}
            >
              {l.text}
              {l.ok && <span className="text-neon-cyan"> OK</span>}
            </li>
          ))}
        </ul>

        <div className="mt-6 h-1 bg-line rounded overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-neon-pink to-neon-cyan transition-[width] duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex justify-between gap-4 mt-3 text-xs text-muted">
          <span>{pct}%</span>
          <span>tap or press any key to skip</span>
        </div>
      </div>
    </motion.div>
  )
}