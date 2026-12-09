import { useInView } from '../hooks/useInView'

function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  const [ref, isVisible] = useInView()
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <div
      ref={ref}
      className={`flex flex-col max-w-2xl mb-14 ${alignment}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-purple-300 bg-purple-50/90 dark:bg-purple-950/60 border border-purple-200/70 dark:border-purple-800/60 px-3.5 py-1.5 rounded-full mb-4 shadow-2xs transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600 dark:bg-purple-400" />
          </span>
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] transition-all duration-600 delay-75 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 h-1 rounded-full bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 transition-all duration-700 delay-150 ${
          isVisible ? 'w-16 opacity-100' : 'w-0 opacity-0'
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed transition-all duration-600 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
