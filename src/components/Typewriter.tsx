import { useEffect, useState } from 'react'

type Props = {
  words: string[]
}

export default function Typewriter({ words }: Props) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]

    let delay = deleting ? 40 : 80
    if (!deleting && text === word) delay = 1800 // pause on the full word
    if (deleting && text === '') delay = 300 // short pause before the next word

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true)
      } else if (deleting && text === '') {
        setDeleting(false)
        setIndex((n) => n + 1)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, index, words])

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {text}
        <span className="inline-block w-[3px] h-[0.9em] bg-neon-cyan ml-1 align-[-0.1em] animate-pulse" />
      </span>
    </>
  )
}