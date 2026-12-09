import { useEffect, useRef } from 'react'

function AmbientCursor() {
  const glowRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const hasFinePointer = window.matchMedia?.('(pointer: fine)').matches

    if (prefersReducedMotion || !hasFinePointer) return undefined

    const node = glowRef.current
    if (!node) return undefined

    let targetX = -400
    let targetY = -400
    let currentX = -400
    let currentY = -400
    let rafId = 0
    let isVisible = false

    const handleMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (!isVisible) {
        isVisible = true
        node.style.opacity = '1'
      }
    }

    const handleLeave = () => {
      isVisible = false
      node.style.opacity = '0'
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.14
      currentY += (targetY - currentY) * 0.14
      node.style.transform = `translate3d(${currentX - 220}px, ${currentY - 220}px, 0)`
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 w-[440px] h-[440px] rounded-full opacity-0 transition-opacity duration-500 hidden lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(139, 92, 246, 0.10) 0%, rgba(99, 102, 241, 0.04) 40%, transparent 70%)',
      }}
    />
  )
}

export default AmbientCursor
