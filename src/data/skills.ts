export type SkillGroup = {
  title: string
  tag: string
  items: string[]
}

// TODO: add or remove anything so this matches what you actually know
export const skillGroups: SkillGroup[] = [
  {
    title: 'AI / Machine Learning',
    tag: 'neural.implant',
    items: ['Python', 'TensorFlow / Keras', 'Computer Vision', 'MediaPipe', 'OpenCV', 'LLM fine-tuning (QLoRA)', 'Ollama', 'RAG'],
  },
  {
    title: 'Backend',
    tag: 'core.daemon',
    items: ['FastAPI', 'SQLAlchemy', 'SQLite', 'REST APIs', 'Jinja2', 'OCR (Tesseract)', 'PDF generation', 'SMTP email'],
  },
  {
    title: 'Frontend & Apps',
    tag: 'interface.mod',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Electron', 'Flutter', 'Framer Motion'],
  },
  {
    title: 'Tools & Deployment',
    tag: 'ops.kit',
    items: ['Git & GitHub', 'PyInstaller', 'electron-builder', 'Vercel', 'GitHub Pages', 'ESP32 / Wokwi'],
  },
]