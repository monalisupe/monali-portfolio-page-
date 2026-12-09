import { useEffect, useState } from 'react'

export function useCountUp(targetValue, shouldStart, { durationMs = 1100 } = {}) {
  const numericMatch = String(targetValue).match(/^(\d+(?:\.\d+)?)(.*)$/)
  const targetNum = numericMatch ? Number(numericMatch[1]) : null
  const suffix = numericMatch ? numericMatch[2] : ''
  const decimals = numericMatch && numericMatch[1].includes('.')
    ? numericMatch[1].split('.')[1].length
    : 0

  const [display, setDisplay] = useState(() => {
    if (targetNum === null) return String(targetValue)
    return `0${suffix}`
  })

  useEffect(() => {
    if (!shouldStart || targetNum === null) return undefined

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      const id = requestAnimationFrame(() => setDisplay(String(targetValue)))
      return () => cancelAnimationFrame(id)
    }

    let frameId = 0
    const startTime = performance.now()

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = targetNum * eased
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : String(Math.round(current))
      setDisplay(`${formatted}${suffix}`)

      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      } else {
        setDisplay(String(targetValue))
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [shouldStart, targetNum, targetValue, decimals, suffix, durationMs])

  return targetNum === null ? String(targetValue) : display
}
