import Section from '../components/Section'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section id="experience" tag="history" title="Experience Log">
      <ol className="relative border-l-2 border-line ml-3 space-y-10">
        {experience.map((e) => (
          <li key={e.role + e.org} className="relative pl-8 md:pl-10">
            {/* Timeline node */}
            <span className="absolute -left-[9px] top-2 flex h-4 w-4">
              {e.current && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-neon-pink opacity-60 animate-ping" />
              )}
              <span
                className={`relative inline-flex h-4 w-4 rounded-full border-2 ${
                  e.current
                    ? 'bg-neon-pink border-neon-pink shadow-[0_0_12px_#ff2a6d]'
                    : 'bg-void border-neon-cyan'
                }`}
              />
            </span>

            <div className="bg-panel/80 backdrop-blur-sm border border-line rounded-lg p-6 hover:border-neon-cyan transition-colors">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-hud text-2xl font-bold text-ink">{e.role}</h3>
                <p className="font-mono text-xs text-neon-cyan whitespace-nowrap">{e.period}</p>
              </div>
              <p className="font-hud text-lg font-semibold text-neon-pink mt-1">
                {e.org}
                {e.current && (
                  <span className="ml-3 font-mono text-xs text-neon-yellow align-middle">● ACTIVE</span>
                )}
              </p>

              <ul className="mt-4 space-y-2 text-muted">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="font-mono text-neon-cyan">&gt;</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-2 mt-5">
                {e.tags.map((t) => (
                  <li key={t} className="font-mono text-xs bg-void border border-line rounded px-2 py-1">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}