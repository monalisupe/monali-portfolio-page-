function SectionTitle({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto'

  return (
    <div className={`flex flex-col max-w-2xl mb-14 ${alignment}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-700 dark:text-purple-300 bg-purple-50/90 dark:bg-purple-950/60 border border-purple-200/70 dark:border-purple-800/60 px-3.5 py-1.5 rounded-full mb-4 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionTitle
