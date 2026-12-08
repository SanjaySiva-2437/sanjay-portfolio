import type { ReactNode } from 'react'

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
        <p className="font-mono text-sm text-neon-cyan mb-2">&gt; {tag}</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-10">{title}</h2>
        {children}
      </div>
    </section>
  )
}