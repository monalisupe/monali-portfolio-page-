function SpotlightCard({
  as: Component = 'div',
  className = '',
  children,
  style,
  tilt = false,
  ...rest
}) {
  const handleMouseMove = (event) => {
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    el.style.setProperty('--spot-x', `${x}px`)
    el.style.setProperty('--spot-y', `${y}px`)
    el.style.setProperty('--spot-opacity', '1')

    if (
      tilt &&
      typeof window !== 'undefined' &&
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      const px = x / rect.width - 0.5
      const py = y / rect.height - 0.5
      const rotateY = (px * 5.5).toFixed(2)
      const rotateX = (-py * 5.5).toFixed(2)
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    }
  }

  const handleMouseLeave = (event) => {
    const el = event.currentTarget
    el.style.setProperty('--spot-opacity', '0')
    if (tilt) {
      el.style.transform = ''
    }
  }

  return (
    <Component
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card ${tilt ? 'tilt-card' : ''} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  )
}

export default SpotlightCard
