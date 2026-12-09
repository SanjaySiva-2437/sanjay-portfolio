export type Experience = {
  role: string
  org: string
  period: string
  current?: boolean
  points: string[]
  tags: string[]
}

// Placeholder content: refine later
export const experience: Experience[] = [
  {
    role: 'Research Engineer',
    org: 'SRM ISD Lab',
    period: 'Jan 2026 - Present',
    current: true,
    points: [
      'Research and engineering work on applied AI systems.',
      'Building and evaluating models, then turning them into usable tools.',
    ],
    tags: ['Research', 'Deep Learning', 'Python'],
  },
  {
    role: 'Backend Developer (Client Project)',
    org: 'ACA Technologies',
    period: '2026',
    points: [
      'Built DocGen, an offline desktop platform that automates the company’s document workflow.',
      'Designed the extraction pipeline, FastAPI backend and Windows installer; now in production use.',
    ],
    tags: ['FastAPI', 'Local LLMs', 'Electron'],
  },
  {
    role: 'Software Intern',
    org: 'Stabilitas Pvt Ltd',
    period: 'May 2025 - Jun 2025',
    points: [
      'Worked on software features as part of the development team.',
      'Gained hands-on experience with real-world codebases and workflows.',
    ],
    tags: ['Software Development'],
  },
]