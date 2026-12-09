const variantStyles = {
  primary:
    'btn-shine bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600 text-white shadow-md shadow-purple-600/20 hover:shadow-xl hover:shadow-purple-600/35 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]',
  secondary:
    'bg-purple-50 text-purple-700 border border-purple-200/80 hover:bg-purple-100/80 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/70 dark:hover:bg-purple-900/50',
  outline:
    'bg-white text-slate-800 border border-slate-200/90 hover:border-purple-300 hover:text-purple-700 hover:bg-purple-50/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] dark:bg-slate-900/80 dark:text-slate-100 dark:border-slate-700/80 dark:hover:border-purple-500/60 dark:hover:text-purple-300 shadow-2xs',
  ghost:
    'text-slate-600 hover:text-purple-600 hover:bg-purple-50/60 active:scale-[0.97] dark:text-slate-300 dark:hover:text-purple-300 dark:hover:bg-purple-950/40',
}

const sizeStyles = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3.5 text-sm sm:text-base gap-2.5',
}

function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  target,
  rel,
  type = 'button',
  disabled = false,
  onClick,
  ...rest
}) {
  const baseClasses = `inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
    disabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : 'cursor-pointer'
  } ${variantStyles[variant] || variantStyles.primary} ${
    sizeStyles[size] || sizeStyles.md
  } ${className}`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
        className={baseClasses}
        onClick={onClick}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={baseClasses}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
