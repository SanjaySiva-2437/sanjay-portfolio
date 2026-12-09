import Section from '../components/Section'

const idRows = [
  { label: 'Name', value: 'Sanjay Siva' },
  { label: 'Class', value: 'AI/ML & Backend Engineer' },
  { label: 'Education', value: 'BTech CSE, SRM Institute of Science and Technology (final year)' },
  { label: 'Current', value: 'Research Engineer, SRM ISD Lab' },
  { label: 'Focus', value: 'Local AI, document automation, full-stack apps' },
  { label: 'Status', value: 'Open to AI engineer and software developer roles' },
]

export default function About() {
  return (
    <Section id="about" tag="whoami" title="Operator Profile">
      <div className="grid md:grid-cols-[1.3fr_1fr] gap-10 items-start">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          <p>
            I build AI systems that run where people actually work:{' '}
            <span className="text-ink">offline, on their own machines, with no cloud bills</span>. My
            most recent project, DocGen, automates a company's entire document workflow with a
            fine-tuned local LLM, and it's in production use today.
          </p>
          <p>
            I'm a final-year Computer Science student at SRM Institute of Science and Technology and a
            research engineer at the SRM ISD Lab. My work sits where machine learning meets solid
            backend engineering: training models, then wrapping them in APIs, apps and installers that
            real users can rely on.
          </p>
          <p>
            I care about software that ships. If it only works in a notebook, I'm not done yet.
          </p>
        </div>

        <div className="bg-panel/80 backdrop-blur-sm border border-neon-cyan rounded-lg overflow-hidden">
          <div className="flex items-center justify-between bg-neon-cyan text-void px-5 py-2">
            <p className="font-hud font-bold text-lg">OPERATOR ID</p>
            <p className="font-mono text-xs">#SS-2437</p>
          </div>
          <dl className="divide-y divide-line">
            {idRows.map((r) => (
              <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3">
                <dt className="font-mono text-xs text-neon-cyan pt-1">{r.label}</dt>
                <dd className="text-sm text-ink">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}