export type Project = {
  id: string
  title: string
  tagline: string
  description: string
  role?: string
  stack: string[]
  status: 'In production' | 'Live' | 'Completed' | 'In progress'
  featured?: boolean
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'docgen',
    title: 'DocGen',
    tagline: 'Offline AI document automation, running in production',
    description:
      "A fully offline desktop platform that replaced ACA Technologies' manual paperwork workflow. Upload a purchase order and a hybrid extraction pipeline (rule-based patterns plus a QLoRA fine-tuned TinyLlama served locally through Ollama, with OCR for scanned files) pulls out every field. From there it generates branded POs, MOUs, invoices, offer letters and certificates as PDFs, manages trainers, interns and finances, and emails documents straight from the app. It ships as a single Windows installer with the model, OCR engine and headless Chromium bundled in, so it runs with no internet connection and no cloud costs.",
    role: 'Solo build: extraction pipeline, FastAPI backend, Electron + React frontend and packaging',
    stack: [
      'Python',
      'FastAPI',
      'SQLite',
      'Ollama',
      'TinyLlama (QLoRA)',
      'Tesseract OCR',
      'Playwright',
      'Electron',
      'React',
      'TypeScript',
    ],
    status: 'In production',
    featured: true,
    // TODO: check this is your personal DocGen repo URL
    links: [{ label: 'GitHub', href: 'https://github.com/SanjaySiva-2437/Doc-Gen' }],
  },
  {
    id: 'handspan',
    title: 'HandSpan',
    tagline: 'Real-time Indian Sign Language translation in the browser',
    description:
      'Translates Indian Sign Language into text and speech live from a webcam. MediaPipe tracks hand and body landmarks every frame, a deep learning model classifies two-handed ISL signs (a harder problem than one-handed ASL), and each recognised word is shown on screen and spoken aloud. Trained on the INCLUDE ISL dataset plus self-recorded clips, and deployed as a web app anyone can try.',
    role: 'Solo build: data collection, model training, real-time inference and deployment',
    // TODO: check this stack matches what you actually used
    stack: ['Python', 'MediaPipe', 'TensorFlow', 'OpenCV', 'JavaScript', 'Text-to-Speech'],
    status: 'Live',
    links: [
      // TODO: check the repo name and live URL (update both if you renamed it to HandSpan)
      { label: 'GitHub', href: 'https://github.com/SanjaySiva-2437/HandSpan-ISL-Translator' },
      { label: 'Live demo', href: 'https://sanjaysiva-2437.github.io/HandSpan-ISL-Translator/' },
    ],
  },
  {
    id: 'cattlego',
    title: 'CattleGo',
    tagline: 'Cattle breed identification with a RAG-powered assistant',
    description:
      "Point a phone at a cow and CattleGo identifies its breed with a custom-trained vision model. A retrieval-augmented chatbot then answers follow-up questions about that breed, grounded in a knowledge base so its answers come from real sources rather than the model's guesswork. Delivered as a cross-platform Flutter app.",
    role: 'Solo build: model training, Flutter app and RAG chatbot',
    // TODO: add the model and RAG tools you used (e.g. framework, vector store)
    stack: ['Python', 'Deep Learning', 'Computer Vision', 'Flutter', 'RAG'],
    status: 'Completed',
    links: [{ label: 'GitHub', href: 'https://github.com/SanjaySiva-2437/CattleGo' }],
  },
]