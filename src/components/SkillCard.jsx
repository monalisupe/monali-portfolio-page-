import { Code2, Database, Layout, Server, Wrench } from 'lucide-react'

const iconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
}

function SkillCard({ category }) {
  const Icon = iconMap[category.icon] || Code2

  return (
    <div className="group relative bg-white dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-[0_14px_40px_-15px_rgba(124,58,237,0.18)] hover:-translate-y-1 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3.5">
          <div className="flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-purple-600/10 to-indigo-600/15 dark:from-purple-500/20 dark:to-indigo-500/15 text-purple-600 dark:text-purple-400 border border-purple-200/60 dark:border-purple-700/40 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-300">
            <Icon size={20} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
              {category.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
              {category.subtitle}
            </p>
          </div>
        </div>

        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
          {category.skills.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70 group-hover:border-purple-200 dark:group-hover:border-purple-700/60 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default SkillCard
