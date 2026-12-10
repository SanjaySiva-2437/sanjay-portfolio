import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import Typewriter from '../components/Typewriter'

// Load the WebGL scene separately so the rest of the page opens instantly
const DepthCity = lazy(() => import('../three/DepthCity'))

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
    <section id="top" className="relative min-h-screen flex items-center px-6 pt-16 overflow-hidden">
      {/* Still image shows instantly while the 3D scene loads */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.06]"
        style={{ backgroundImage: "url('/hero/city.jpg')" }}
      />

      {/* Depth-parallax video scene */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      >
        <Suspense fallback={null}>
          <DepthCity />
        </Suspense>
      </motion.div>

      {/* Overlays so the text stays readable */}
      <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-void/90 via-void/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 pointer-events-none bg-linear-to-t from-void to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 pointer-events-none bg-linear-to-b from-void/80 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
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

          <motion.p variants={item} className="text-lg text-ink/85 mt-6 max-w-xl">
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
              className="font-hud text-lg font-bold border border-neon-cyan text-neon-cyan bg-void/40 backdrop-blur-sm px-6 py-3 rounded hover:bg-neon-cyan hover:text-void transition-colors"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>

        {/* Right side reserved for the character later */}
        <div className="hidden md:block" />
      </div>
    </section>
  )
}