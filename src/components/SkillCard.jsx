import { Code2, Layout, Server, Database, Wrench } from 'lucide-react'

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
    <div className="group relative bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-purple-300 dark:hover:border-purple-500/50 hover:shadow-[0_14px_40px_-15px_rgba(124,58,237,0.18)] hover:-translate-y-1">
      <div className="flex items-start gap-4 mb-5">
        <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-purple-600/10 to-violet-600/15 dark:from-purple-500/20 dark:to-violet-500/15 text-purple-600 dark:text-purple-400 border border-purple-200/60 dark:border-purple-700/40 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-purple-600 group-hover:to-violet-600 group-hover:text-white transition-all duration-300">
          <Icon size={22} strokeWidth={2} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {category.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            {category.subtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-medium bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70 group-hover:border-purple-200 dark:group-hover:border-purple-700/60 transition-colors"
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
