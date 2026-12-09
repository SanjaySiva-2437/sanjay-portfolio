import type { Project } from '../data/projects'
import TiltCard from './TiltCard'

const statusStyle: Record<Project['status'], string> = {
  'In production': 'text-neon-yellow border-neon-yellow',
  Live: 'text-neon-cyan border-neon-cyan',
  Completed: 'text-muted border-line',
  'In progress': 'text-neon-pink border-neon-pink',
}

export default function ProjectCard({ project }: { project: Project }) {
  const p = project

  return (
    <TiltCard
      glow="cyan"
      className="h-full bg-panel/80 backdrop-blur-sm border border-line rounded-lg p-6 hover:border-neon-cyan transition-colors"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h3 className="font-display text-xl md:text-2xl font-bold group-hover:text-neon-cyan transition-colors">
          {p.title}
        </h3>
        <span className={`font-mono text-xs border rounded px-2 py-1 ${statusStyle[p.status]}`}>
          {p.status}
        </span>
      </div>

      <p className="font-hud text-lg font-semibold text-neon-pink mb-3">{p.tagline}</p>
      <p className="text-muted leading-relaxed">{p.description}</p>

      {p.role && (
        <p className="mt-4 text-sm">
          <span className="font-mono text-neon-cyan">role: </span>
          <span className="text-ink">{p.role}</span>
        </p>
      )}

      {p.stack.length > 0 && (
        <ul className="flex flex-wrap gap-2 mt-5">
          {p.stack.map((s) => (
            <li key={s} className="font-mono text-xs bg-void border border-line rounded px-2 py-1">
              {s}
            </li>
          ))}
        </ul>
      )}

      {p.links.length > 0 && (
        <div className="flex flex-wrap gap-5 mt-6">
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="font-hud text-lg font-bold text-neon-cyan hover:text-neon-yellow transition-colors"
            >
              {l.label} →
            </a>
          ))}
        </div>
      )}
    </TiltCard>
  )
}