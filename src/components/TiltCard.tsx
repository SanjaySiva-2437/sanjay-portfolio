import { useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

type Props = {
  children: ReactNode
  className?: string
  glow?: 'pink' | 'cyan'
}

const glowColor = {
  pink: 'rgba(255, 42, 109, 0.16)',
  cyan: 'rgba(5, 217, 232, 0.16)',
}

export default function TiltCard({ children, className = '', glow = 'cyan' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // Mouse position inside the card, from 0 to 1 (0.5 = centre)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  // Convert mouse position into a gentle springy tilt
  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 })

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    x.set(px)
    y.set(py)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }

  const handleLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Spotlight that follows the cursor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glowColor[glow]}, transparent 60%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  )
}