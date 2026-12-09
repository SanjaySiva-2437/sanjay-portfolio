import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import Typewriter from '../components/Typewriter'

const roles = ['AI/ML Engineer', 'Backend Developer', 'Local LLM Builder', 'Full-Stack Engineer']

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="top" className="min-h-screen flex items-center px-6 pt-16">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="font-mono text-sm text-muted mb-4">
            &gt; operator online <span className="text-neon-yellow">●</span>
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl md:text-7xl font-black text-neon-pink glow-pink leading-tight"
          >
            <span className="glitch" data-text="SANJAY SIVA">
              SANJAY SIVA
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="font-hud text-2xl md:text-3xl font-semibold text-neon-cyan glow-cyan mt-4 min-h-[1.5em]"
          >
            <Typewriter words={roles} />
          </motion.p>

          <motion.p variants={item} className="text-lg text-muted mt-6 max-w-xl">
            I build AI systems that run offline, on real machines, for real users: from fine-tuned
            local LLMs to the apps and backends around them.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="font-hud text-lg font-bold bg-neon-pink text-void px-6 py-3 rounded hover:brightness-110 hover:shadow-[0_0_24px_#ff2a6d] transition-shadow"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="font-hud text-lg font-bold border border-neon-cyan text-neon-cyan px-6 py-3 rounded hover:bg-neon-cyan hover:text-void transition-colors"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* HUD frame placeholder for the 3D scene (Phase 5) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-square"
        >
          <span className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-neon-cyan" />
          <span className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-neon-cyan" />
          <span className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-neon-pink" />
          <span className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-neon-pink" />
          <div className="absolute inset-6 border border-line rounded flex flex-col items-center justify-center gap-3 bg-panel/40">
            <p className="font-mono text-xs text-neon-cyan animate-pulse">SIGNAL INCOMING</p>
            <p className="font-mono text-sm text-muted text-center px-6">[ 3D city + character in Phase 5 ]</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}