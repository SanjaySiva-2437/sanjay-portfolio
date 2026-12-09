import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import Reveal from './Reveal'

type Props = {
  id: string
  tag: string
  title: string
  children: ReactNode
}

export default function Section({ id, tag, title, children }: Props) {
  return (
    <section id={id} className="scroll-mt-16 px-6 py-24 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-sm text-neon-cyan mb-2">&gt; {tag}</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">{title}</h2>
        </Reveal>

        {/* Neon line that draws itself under the heading */}
        <motion.div
          className="h-[2px] w-32 mt-4 mb-10 origin-left bg-linear-to-r from-neon-pink to-neon-cyan shadow-[0_0_12px_#ff2a6d]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        />

        <Reveal delay={0.15}>{children}</Reveal>
      </div>
    </section>
  )
}