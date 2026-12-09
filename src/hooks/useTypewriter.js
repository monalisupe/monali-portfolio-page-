import { useEffect, useState } from 'react'

export function useTypewriter(
  words,
  { typingSpeed = 65, deletingSpeed = 38, pauseMs = 1900 } = {}
) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(() => words[0] || '')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words || words.length <= 1) return undefined

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return undefined

    const currentWord = words[wordIndex % words.length]

    const delay = isDeleting
      ? deletingSpeed
      : text === currentWord
        ? pauseMs
        : typingSpeed

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true)
        return
      }

      if (isDeleting && text === '') {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
        return
      }

      const nextLength = isDeleting ? text.length - 1 : text.length + 1
      setText(currentWord.slice(0, nextLength))
    }, delay)

    return () => clearTimeout(timer)
  }, [words, wordIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs])

  return text
}
