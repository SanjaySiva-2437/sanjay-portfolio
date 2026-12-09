import Section from '../components/Section'
import Reveal from '../components/Reveal'
import TiltCard from '../components/TiltCard'
import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <Section id="skills" tag="ls ./loadout" title="Loadout">
      <div className="grid sm:grid-cols-2 gap-6">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.1}>
            <TiltCard
              glow="pink"
              className="h-full bg-panel/80 backdrop-blur-sm border border-line rounded-lg p-6 hover:border-neon-pink transition-colors"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h3 className="font-hud text-2xl font-bold text-ink">{g.title}</h3>
                <p className="font-mono text-xs text-neon-pink">{g.tag}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-xs bg-void border border-line rounded px-2 py-1 group-hover:border-neon-pink/40 transition-colors"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}